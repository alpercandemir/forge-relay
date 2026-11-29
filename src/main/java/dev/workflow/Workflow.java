package dev.workflow;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import org.springframework.http.HttpStatus;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import tools.jackson.databind.JsonNode;

import static dev.workflow.Run.Check.*;
import static dev.workflow.Run.State.*;

@Service
@Transactional
class Workflow {
    private final Store store;
    private final Settings settings;

    Workflow(Store store, Settings settings) {
        this.store = store;
        this.settings = settings;
    }

    void start(String source, String delivery, String key, String title, String requirements) {
        if (!key.matches("[A-Za-z0-9][A-Za-z0-9_-]{0,95}")) throw Access.bad("Invalid task key");
        if (!store.firstDelivery(source, delivery)) return;
        var run = new Run();
        run.id = source + "/" + key;
        run.branch = "agent/" + run.id;
        run.title = Access.required(title, "title", 1024);
        if (requirements.length() > 100000) throw Access.bad("Requirements too long");
        run.requirements = requirements;
        run.repository = settings.repository();
        run.base = settings.base();
        run.maxAttempts = settings.maxAttempts();
        if (store.insert(run)) {
            enqueue(run, "implementer");
            store.note(run, "Ready task received. Implementation attempt 1 queued.");
        }
    }

    void github(String event, String delivery, JsonNode payload) {
        var pr = payload.path("pull_request");
        if (!settings.repository().equalsIgnoreCase(payload.at("/repository/full_name").asString(""))
                || !settings.repository().equalsIgnoreCase(pr.at("/head/repo/full_name").asString(""))
                || !settings.base().equals(pr.at("/base/ref").asString(""))) return;
        var found = store.lockBranch(pr.at("/head/ref").asString(""));
        if (found.isEmpty()) return;
        var run = found.get();
        if (run.stopped() || !store.firstDelivery("github", delivery)) return;
        var sha = pr.at("/head/sha").asString("");
        var number = pr.path("number").asLong(0);
        if (!sha.matches("[0-9a-f]{40}") || number < 1) throw Access.bad("Invalid PR head or number");
        if (run.pr != 0 && number != run.pr) return;
        String action = payload.path("action").asString("");
        if (event.equals("pull_request")) {
            switch (action) {
                case "opened" -> {
                    if (run.pr == 0) newHead(run, number, sha);
                }
                case "synchronize" -> {
                    if (run.pr == 0 || (!sha.equals(run.head) && !run.head.equals(payload.path("before").asString("")))) {
                        throw Access.conflict("Missing predecessor. Redeliver PR events in order.");
                    }
                    if (!sha.equals(payload.path("after").asString(""))) throw Access.bad("Inconsistent PR head");
                    if (!sha.equals(run.head)) newHead(run, number, sha);
                }
                case "closed" -> {
                    if (run.pr == 0 || !sha.equals(run.head)) throw Access.conflict("Redeliver the head event first");
                    if (pr.path("merged").asBoolean(false) && run.state == READY_FOR_HUMAN_REVIEW && run.approvalId > 0) {
                        run.state = DONE;
                        store.note(run, "Approved head merged. Workflow complete.");
                    } else {
                        intervene(run, "PR closed without a validated, approved merge.");
                    }
                }
                default -> { return; }
            }
        } else if (event.equals("pull_request_review") && sha.equals(run.head) && run.pr == number) {
            review(run, action, payload.path("review"), pr.at("/user/login").asString(""));
        }
        store.save(run);
    }

    private void newHead(Run run, long number, String sha) {
        store.published(run);
        store.retireOpenJobs(run);
        run.pr = number;
        run.head = sha;
        run.revision++;
        run.ci = PENDING;
        run.evaluation = PENDING;
        run.approvalId = 0;
        run.state = VALIDATING;
        enqueue(run, "ci");
        enqueue(run, "evaluator");
        store.note(run, "PR #" + number + " at " + sha + ". Independent CI and fresh evaluation queued.");
    }

    private void review(Run run, String action, JsonNode review, String author) {
        long id = review.path("id").asLong(0);
        if (id <= 0) return;
        if (action.equals("dismissed") && id == run.approvalId) {
            run.approvalId = 0;
            store.note(run, "Approval dismissed.");
            return;
        }
        String user = review.at("/user/login").asString("");
        if (!action.equals("submitted") || !run.head.equals(review.path("commit_id").asString(""))
                || !review.at("/user/type").asString("").equals("User") || user.equalsIgnoreCase(author)
                || !settings.reviewerAllowed(user)) return;
        String decision = review.path("state").asString("");
        if (decision.equalsIgnoreCase("approved") && run.state == READY_FOR_HUMAN_REVIEW) {
            run.approvalId = id;
            store.note(run, "Human approval from " + user + " on " + run.head);
        } else if (decision.equalsIgnoreCase("changes_requested")
                && (run.state == READY_FOR_HUMAN_REVIEW || run.state == VALIDATING)) {
            run.findings.add("Human review @ " + run.head + ": " + review.path("body").asString(""));
            correct(run);
        }
    }

    Optional<Store.Job> claim(String role) {
        return store.claim(role);
    }

    record Result(String sha, Boolean passed, String feedback, String sessionId) {}

    void report(String role, String id, Result result) {
        var initial = store.job(id).filter(j -> j.role().equals(role))
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Unknown job"));
        var run = store.lock(initial.runId());
        var job = store.job(id).orElseThrow();
        if (role.equals("implementer") && List.of("DONE", "SUPERSEDED").contains(job.status())) {
            throw Access.conflict("Implementation job is no longer current");
        }
        if (List.of("DONE", "SUPERSEDED", "PUBLISHING").contains(job.status())) return;
        if (!job.status().equals("RUNNING")) throw Access.conflict("Claim the job before reporting");
        if (job.deadline() <= System.currentTimeMillis()) throw Access.conflict("Job deadline elapsed");
        if (role.equals("implementer")) {
            run.implementerSession = Access.required(result.sessionId(), "sessionId", 160);
            store.jobStatus(id, "PUBLISHING");
            store.note(run, "Implementer session recorded. Waiting for PR webhook.");
        } else {
            if (!run.head.equals(result.sha())) throw Access.conflict("Result SHA differs from job head");
            if (result.passed() == null) throw Access.bad("Missing verdict");
            if (!result.passed()) {
                run.findings.add(role + " @ " + run.head + ": " + Access.required(result.feedback(), "feedback", 10000));
            }
            var status = result.passed() ? PASSED : FAILED;
            if (role.equals("ci")) run.ci = status;
            else run.evaluation = status;
            store.jobStatus(id, "DONE");
            store.note(run, role + " " + status + " on " + run.head);
            if (run.ci != PENDING && run.evaluation != PENDING) {
                if (run.ci == PASSED && run.evaluation == PASSED) {
                    run.state = READY_FOR_HUMAN_REVIEW;
                    store.note(run, "Ready for human review.");
                } else {
                    correct(run);
                }
            }
        }
        store.save(run);
    }

    private void correct(Run run) {
        run.approvalId = 0;
        if (run.attempt >= run.maxAttempts) {
            intervene(run, "Correction budget exhausted.");
            return;
        }
        store.retireOpenJobs(run);
        run.attempt++;
        run.state = CHANGES_REQUESTED;
        enqueue(run, "implementer");
        store.note(run, "Changes requested. Implementation attempt " + run.attempt + " queued.");
    }

    private void enqueue(Run run, String role) {
        var payload = new LinkedHashMap<String, Object>();
        payload.put("title", run.title);
        payload.put("requirements", run.requirements);
        payload.put("repository", run.repository);
        payload.put("base", run.base);
        payload.put("branch", run.branch);
        payload.put("pr", run.pr);
        payload.put("sha", run.head);
        payload.put("revision", run.revision);
        payload.put("attempt", run.attempt);
        if (!role.equals("ci")) payload.put("findings", run.findings);
        if (role.equals("implementer")) payload.put("sessionId", run.implementerSession);
        store.enqueue(run, role, payload);
    }

    private void intervene(Run run, String reason) {
        store.retireOpenJobs(run);
        run.state = HUMAN_INTERVENTION;
        store.note(run, reason);
    }

    @Scheduled(fixedDelayString = "${flow.sweep-ms:15000}")
    public void expireJobs() {
        for (String id : store.expiredRuns()) {
            var run = store.lock(id);
            if (!run.stopped() && store.hasExpiredJob(run)) {
                intervene(run, "Worker deadline elapsed. Inspect runner artifacts before restarting.");
                store.save(run);
            }
        }
    }

    Map<String, Object> inspect(String id) {
        var run = store.read(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
        return Map.of("run", run, "history", store.history(id));
    }
}
