package dev.workflow;

import java.util.ArrayList;
import java.util.List;

class Run {
    enum State { IMPLEMENTING, VALIDATING, CHANGES_REQUESTED, READY_FOR_HUMAN_REVIEW, HUMAN_INTERVENTION, DONE }
    enum Check { PENDING, PASSED, FAILED }

    public String id;
    public String title;
    public String requirements;
    public String repository;
    public String base;
    public String branch;
    public long pr;
    public String head = "";
    public int revision;
    public int attempt = 1;
    public int maxAttempts;
    public String implementerSession = "";
    public State state = State.IMPLEMENTING;
    public Check ci = Check.PENDING;
    public Check evaluation = Check.PENDING;
    public long approvalId;
    public List<String> findings = new ArrayList<>();

    boolean stopped() {
        return state == State.DONE || state == State.HUMAN_INTERVENTION;
    }
}
