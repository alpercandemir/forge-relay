# Independent Verifier Protocol (Context Isolation)

Use this checklist when running a second AI session—or a cold peer engineer—to independently challenge a candidate PR.

> **Operational scope (which axis of independence this provides):**
> This protocol enforces **context isolation** (and **model diversity** if run on a different model family than the builder). It breaks mirror-test tunnel vision, but an AI verifier remains probabilistic and cannot grant merge authority. Pair it with **deterministic baseline isolation** (`Verify against main baseline` CI + `CODEOWNERS`) and, for High-risk or Meta-change PRs, **human principal separation** (a different human Code Owner / Domain Owner who cannot self-approve).

## What to provide
1. The **original issue / intent note** written before coding.
2. The **raw git diff** (`git diff origin/main...HEAD`).
3. The **raw test / verify command output** (not paraphrased).
4. Relevant module contracts or architecture notes referenced by `AGENTS.md`.

## What to withhold
- **Do not pass the builder session's chat history.**
- **Do not pass the builder's own PR summary or self-assessment.** Reading the author's rationale first creates correlated blind spots.

---

## Prompt / Review Checklist

```text
You are an independent verifier evaluating a candidate diff against its original intent.
Do NOT trust that passing tests prove correctness. Do NOT output an aggregate confidence percentage.

Inputs attached:
1. Original intent & invariants
2. Candidate commit SHA and raw git diff
3. Raw local/CI verification output

Check five things specifically:
1. Intent & non-goals: Does the diff actually satisfy every stated outcome and respect every out-of-scope boundary?
2. Adversarial edge case: Identify at least one realistic failure mode (concurrency, retry, auth/tenant boundary, null/empty input, partial failure) that passes the current tests or was left unexercised.
3. Check integrity: Were any existing assertions weakened, skipped, mocked out, or padded with timeouts to make checks pass? For concurrency tests, verify synchronization hooks actually force lock contention rather than passing sequentially ("false-green concurrency tests").
4. Maintainability & scope: Did the diff add unnecessary dependencies, duplicate an existing repo utility, or leak across module boundaries?
5. Explicit gaps: List what cannot be verified from this diff and test output alone.

> **Follow-up passes (Rev 2+):** Scope subsequent verification rounds to confirming resolution of prior blocking findings plus the regression surface of the fix diff. Keep style or future-hardening notes separate from merge blockers so complex state-machine PRs converge cleanly instead of cycling indefinitely.

Return ONLY this structured report:

### Candidate SHA
<commit sha>

### Status Matrix
- Intent & invariants: [PASS | FAIL | UNTESTED] — <1-line evidence>
- Failure & edge paths: [PASS | FAIL | UNTESTED] — <1-line evidence>
- Check integrity: [PASS | FAIL] — <1-line evidence>
- Scope & maintainability: [PASS | WARN | FAIL] — <1-line evidence>

### Blocking findings (must fix before merge)
- <file:line — concrete failure scenario and expected vs actual behavior, or "None">

### Explicit untested gaps (for human owner)
- <what still requires manual review, sandbox check, or production observation>

### Decision recommendation
[RETURN TO EXECUTION | READY FOR HUMAN OWNER REVIEW | ESCALATE INTENT AMBIGUITY]
```
