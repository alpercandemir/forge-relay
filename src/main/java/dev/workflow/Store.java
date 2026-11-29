package dev.workflow;

import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;

@Repository
class Store {
    record Job(String id, String runId, String role, String status, JsonNode payload, long deadline) {}
    private final JdbcTemplate db;
    private final ObjectMapper json;
    private final Settings settings;

    Store(JdbcTemplate db, ObjectMapper json, Settings settings) {
        this.db = db;
        this.json = json;
        this.settings = settings;
    }

    boolean firstDelivery(String provider, String delivery) {
        return db.update("insert into deliveries(provider, delivery_id) values (?, ?) on conflict do nothing",
                provider, Access.required(delivery, "delivery id", 180)) == 1;
    }

    boolean insert(Run run) {
        return db.update("insert into runs(id, branch, snapshot) values (?, ?, ?) on conflict do nothing",
                run.id, run.branch, json.writeValueAsString(run)) == 1;
    }

    Optional<Run> lockBranch(String branch) {
        return load("select snapshot from runs where branch=? for update", branch);
    }

    Run lock(String id) {
        return load("select snapshot from runs where id=? for update", id).orElseThrow();
    }

    Optional<Run> read(String id) {
        return load("select snapshot from runs where id=?", id);
    }

    private Optional<Run> load(String sql, String key) {
        return db.query(sql, (rs, n) -> json.readValue(rs.getString(1), Run.class), key).stream().findFirst();
    }

    void save(Run run) {
        db.update("update runs set snapshot=? where id=?", json.writeValueAsString(run), run.id);
    }

    void note(Run run, String message) {
        db.update("insert into history(run_id, message) values (?, ?)", run.id, message);
    }

    List<String> history(String id) {
        return db.queryForList("select message from history where run_id=? order by seq", String.class, id);
    }

    void enqueue(Run run, String role, Map<String, Object> payload) {
        db.update("insert into jobs(id, run_id, role, status, payload, deadline) values (?, ?, ?, 'QUEUED', ?, ?)",
                UUID.randomUUID().toString(), run.id, role, json.writeValueAsString(payload), deadline());
    }

    private long deadline() {
        return System.currentTimeMillis() + settings.timeoutSeconds() * 1000L;
    }

    Optional<Job> claim(String role) {
        var job = queryJob("""
                select * from jobs where role=? and status='QUEUED' and deadline>?
                order by seq limit 1 for update skip locked
                """, role, System.currentTimeMillis());
        return job.map(j -> {
            long expires = deadline();
            db.update("update jobs set status='RUNNING', deadline=? where id=?", expires, j.id);
            return new Job(j.id, j.runId, role, "RUNNING", j.payload, expires);
        });
    }

    Optional<Job> job(String id) {
        return queryJob("select * from jobs where id=?", id);
    }

    private Optional<Job> queryJob(String sql, Object... args) {
        return db.query(sql, (rs, n) -> new Job(rs.getString("id"), rs.getString("run_id"),
                rs.getString("role"), rs.getString("status"), json.readTree(rs.getString("payload")),
                rs.getLong("deadline")), args).stream().findFirst();
    }

    void jobStatus(String id, String status) {
        db.update("update jobs set status=?, deadline=? where id=?", status, deadline(), id);
    }

    void retireOpenJobs(Run run) {
        db.update("""
                update jobs set status='SUPERSEDED' where run_id=?
                and status in ('QUEUED','RUNNING','PUBLISHING')
                """, run.id);
    }

    void published(Run run) {
        db.update("update jobs set status='DONE' where run_id=? and role='implementer' and status='PUBLISHING'", run.id);
    }

    List<String> expiredRuns() {
        return db.queryForList("""
                select distinct run_id from jobs where deadline<=? and status in ('QUEUED','RUNNING','PUBLISHING')
                order by run_id
                """, String.class, System.currentTimeMillis());
    }

    boolean hasExpiredJob(Run run) {
        return db.queryForObject("""
                select count(*) from jobs where run_id=? and deadline<=? and status in ('QUEUED','RUNNING','PUBLISHING')
                """, Integer.class, run.id, System.currentTimeMillis()) > 0;
    }
}
