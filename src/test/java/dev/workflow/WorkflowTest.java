package dev.workflow;

import java.util.Map;
import java.util.UUID;
import java.util.concurrent.Callable;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.Executors;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.server.ResponseStatusException;
import tools.jackson.databind.ObjectMapper;
import tools.jackson.databind.node.ObjectNode;

import static dev.workflow.Run.State.*;
import static org.assertj.core.api.Assertions.*;

@SpringBootTest(properties = {
        "spring.datasource.url=${TEST_DB_URL:jdbc:h2:mem:workflow;MODE=PostgreSQL;DATABASE_TO_LOWER=TRUE;DB_CLOSE_DELAY=-1}",
        "spring.datasource.username=${TEST_DB_USER:sa}", "spring.datasource.password=${TEST_DB_PASSWORD:}",
        "flow.repository=sample/payments", "flow.reviewers=pat", "flow.max-attempts=2",
        "flow.sweep-ms=3600000", "flow.linear-secret=linear-fixture", "flow.jira-secret=jira-fixture"
})
class WorkflowTest {
    @Autowired Workflow flow;
    @Autowired Store store;
    @Autowired ObjectMapper json;
    @Autowired JdbcTemplate db;
    static final String KEY = "PAY-142", ID = "custom/" + KEY;
    static final String A = "a".repeat(40), B = "b".repeat(40);

    @BeforeEach void clear() {
        for (String table : new String[]{"history", "jobs", "deliveries", "runs"}) {
            db.update("delete from " + table);
        }
    }

    String delivery() { return UUID.randomUUID().toString(); }

    void ready(String delivery) { flow.start("custom", delivery, KEY, "Idempotency", "One charge per key."); }

    Run run() { return store.read(ID).orElseThrow(); }

    Store.Job claim(String role) { return flow.claim(role).orElseThrow(); }

    ObjectNode event(String action, String sha) {
        return json.valueToTree(Map.of("action", action, "repository", Map.of("full_name", "sample/payments"),
                "pull_request", Map.of("number", 42, "base", Map.of("ref", "main"), "head", Map.of(
                        "ref", "agent/" + ID, "sha", sha, "repo", Map.of("full_name", "sample/payments")),
                        "user", Map.of("login", "agent"))));
    }

    void send(ObjectNode body) { flow.github("pull_request", delivery(), body); }

    void open() {
        ready(delivery());
        var implementer = claim("implementer");
        flow.report("implementer", implementer.id(), new Workflow.Result(null, null, null, "session-A"));
        send(event("opened", A));
    }

    void synchronize(String before, String sha) { send(event("synchronize", sha).put("before", before).put("after", sha)); }

    void result(Store.Job job, String sha, boolean ok) {
        flow.report(job.role(), job.id(), new Workflow.Result(sha, ok, ok ? "" : "Regression found", null));
    }

    ObjectNode review(String state, String user, String sha) {
        var e = event("submitted", sha);
        e.set("review", json.valueToTree(Map.of("id", 12, "commit_id", sha, "state", state,
                "user", Map.of("type", "User", "login", user), "body", "Cover overlapping calls")));
        return e;
    }

    @Test void concurrentReadyDeliveriesCreateOneJobAndOnlyOneWorkerCanClaimIt() throws Exception {
        String id = delivery();
        var gate = new CountDownLatch(1);
        try (var threads = Executors.newFixedThreadPool(2)) {
            Callable<Void> start = () -> { gate.await(); ready(id); return null; };
            var first = threads.submit(start);
            var second = threads.submit(start);
            gate.countDown();
            first.get();
            second.get();
            ready(delivery());
            var a = threads.submit(() -> flow.claim("implementer").isPresent());
            var b = threads.submit(() -> flow.claim("implementer").isPresent());
            assertThat(a.get() ^ b.get()).isTrue();
        }
        assertThat(store.history(ID)).hasSize(1);
    }

    @Test void previousRevisionCannotSatisfyEitherGate() {
        open();
        var oldEval = claim("evaluator");
        result(claim("ci"), A, true);
        synchronize(A, B);
        result(oldEval, A, true);
        var currentCi = claim("ci");
        assertThatThrownBy(() -> result(currentCi, A, true)).isInstanceOf(ResponseStatusException.class);
        assertThat(run().ci).isEqualTo(Run.Check.PENDING);
        result(currentCi, B, true);
        assertThat(run().state).isEqualTo(VALIDATING);
        var fresh = claim("evaluator");
        assertThat(fresh.payload().has("sessionId")).isFalse();
        result(fresh, B, true);
        assertThat(run().state).isEqualTo(READY_FOR_HUMAN_REVIEW);
    }

    @Test void onlyOneCorrectionIsQueuedAndBothWorkerOrdersConverge() throws Exception {
        open();
        var eval = claim("evaluator");
        var ci = claim("ci");
        try (var threads = Executors.newFixedThreadPool(2)) {
            var one = threads.submit(() -> result(eval, A, false));
            var two = threads.submit(() -> result(ci, A, true));
            one.get();
            two.get();
        }
        result(eval, A, false);
        var resume = claim("implementer").payload();
        assertThat(resume.path("sessionId").asString()).isEqualTo("session-A");
        assertThat(resume.path("findings").size()).isOne();
        assertThat(flow.claim("implementer")).isEmpty();
        synchronize(A, B);
        var nextReview = claim("evaluator");
        assertThat(nextReview.payload().path("findings").size()).isOne();
        result(nextReview, B, false);
        result(claim("ci"), B, true);
        assertThat(run().state).isEqualTo(HUMAN_INTERVENTION);
        assertThat(run().attempt).isEqualTo(2);
        assertThat(flow.claim("implementer")).isEmpty();
    }

    @Test void missingPredecessorCanBeRedeliveredAndForeignBranchesAreIgnored() {
        ready(delivery());
        String id = delivery();
        var update = event("synchronize", B).put("before", A).put("after", B);
        assertThatThrownBy(() -> flow.github("pull_request", id, update)).isInstanceOf(ResponseStatusException.class);
        var fork = event("opened", A);
        ((ObjectNode) fork.at("/pull_request/head/repo")).put("full_name", "fork/payments");
        send(fork);
        assertThat(run().revision).isZero();
        send(event("opened", A));
        flow.github("pull_request", id, update);
        flow.github("pull_request", id, update);
        assertThat(run().revision).isEqualTo(2);
    }

    @Test void changeRequestFromHumanResumesAndNewHeadRequiresNewApproval() {
        open();
        result(claim("ci"), A, true);
        result(claim("evaluator"), A, true);
        flow.github("pull_request_review", delivery(), review("approved", "outsider", A));
        assertThat(run().approvalId).isZero();
        flow.github("pull_request_review", delivery(), review("approved", "pat", A));
        assertThat(run().approvalId).isPositive();
        flow.github("pull_request_review", delivery(), review("changes_requested", "pat", A));
        assertThat(run().state).isEqualTo(CHANGES_REQUESTED);
        assertThat(claim("implementer").payload().path("findings").toString()).contains("Cover overlapping calls");
        synchronize(A, B);
        result(claim("ci"), B, true);
        result(claim("evaluator"), B, true);
        flow.github("pull_request_review", delivery(), review("approved", "pat", A));
        assertThat(run().approvalId).isZero();
        var closed = event("closed", B);
        ((ObjectNode) closed.path("pull_request")).put("merged", true);
        send(closed);
        assertThat(run().state).isEqualTo(HUMAN_INTERVENTION);
    }

    @Test void expirationSurvivesWorkerLossAndLateCallbacks() {
        ready(delivery());
        var job = claim("implementer");
        db.update("update jobs set deadline=0 where id=?", job.id());
        flow.expireJobs();
        assertThat(run().state).isEqualTo(HUMAN_INTERVENTION);
        assertThat(flow.claim("implementer")).isEmpty();
        send(event("opened", A));
        assertThat(run().state).isEqualTo(HUMAN_INTERVENTION);
    }

    @Test void authenticationFailsClosed() {
        assertThatThrownBy(() -> Access.bearer("", "Bearer ")).isInstanceOf(ResponseStatusException.class);
        assertThatThrownBy(() -> Access.bearer("evaluator", "Bearer implementer")).isInstanceOf(ResponseStatusException.class);
        assertThatThrownBy(() -> Access.signature("secret", new byte[0], "sha256=wrong", "sha256="))
                .isInstanceOf(ResponseStatusException.class);
    }
}
