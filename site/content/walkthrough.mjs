export default {
  id: "walkthrough",
  title: "End-to-End Walkthrough",
  href: "walkthrough/",
  group: "Practical guides",
  description: "Contrast an automated low-risk documentation change against a full five-stage order cancellation trace.",
  lede: "A documentation edit and a money-moving feature do not need the same path to production. First see a low-risk change take the automated path; then follow a paid order cancellation from its initial service boundary through a failed race check, a twenty-order pilot, and a late provider webhook.",
  fastLane: {
    title: "Fast lane contrast · Low-risk documentation fix",
    summary: "An agent corrects a broken parameter description in an API reference page.",
    steps: [
      { label: "Foundation & Policy", text: "Standing docs policy covers non-executable markdown under docs/ with path-scope enforcement." },
      { label: "Execution", text: "Agent edits the markdown sentence and runs the local link & formatting check." },
      { label: "Verification & Merge", text: "CI verifies no code or contract paths changed and links resolve. Eligible for automatic merge—zero human diff queue." },
    ],
  },
  feature: {
    title: "Full closed-loop trace · Self-service order cancellation",
    summary: "Customers can cancel a paid order until Orders commits it to dispatch. Two domains participate: Orders controls dispatch eligibility; Payments controls refunds and provider reconciliation.",
    timeline: [
      {
        stageId: "foundation",
        num: "01",
        stage: "Foundation & Harness",
        loop: "Durable substrate",
        headline: "Verify boundaries and disposable harness before touching code",
        whatHappens: "The repository routes contributors from its entry map straight to orders/cancellation/, payments/refunds/, and contracts/refund-request/. Database roles mechanically deny Orders from writing to the Payments refund ledger, and a local disposable provider simulator can inject dropped replies after issuing transfers.",
        artifact: `Boundary check   Orders -> refund_instructions (ALLOWED) | payments.ledger (DENIED)
Contract sample  contracts/refund-request/example.json (cancellation_id, charge_id, amount)
Local harness    ./check cancellation --fixture disposable-provider`,
      },
      {
        stageId: "intent",
        num: "02",
        stage: "Intent & Specification",
        loop: "Upstream contract",
        headline: "Settle competing transitions and invariants before coding",
        whatHappens: "Domain owners agree on three observable states (Cancelled, Refund pending, Refund confirmed), both race orderings (cancel-first vs. dispatch-first), and non-negotiable invariants (at most one monetary refund per order; customer owns the order). Both Orders and Payments workstreams can now run in parallel against the frozen refund-request contract.",
        artifact: `Case A   Cancel commits first   -> dispatch refused, 1 refund due
Case B   Dispatch commits first -> cancel refused, 0 refunds due
Case C   Duplicate cancel click -> returns original refund identity, <= 1 transfer`,
      },
      {
        stageId: "execute",
        num: "03",
        stage: "Bounded Execution",
        loop: "Inner loop · seconds–min",
        headline: "Catch a restart bug locally without weakening assertions",
        whatHappens: "On attempt 1, the builder's worker loses a provider reply, restarts, mints a fresh UUID, and triggers a duplicate transfer in the simulator. Rather than loosening the test or mocking a happy response, the builder persists a deterministic refund identity before the outbound call, re-runs the restart check cleanly, and flags expired-window lookups as an open gap.",
        artifact: `Attempt 1  FAIL  Provider recorded 2 transfers after worker restart (new UUID minted)
Attempt 2  PASS  Persisted deterministic identity R17 -> replay returned original transfer P88
Open gap   Provider replay window expires after 24h; expired-window lookup unverified locally`,
      },
      {
        stageId: "verify",
        num: "04",
        stage: "Verification & Risk",
        loop: "Verification loop · min–hours",
        headline: "Reject a passing CI candidate on a race, then split merge from release",
        whatHappens: "Candidate a61e0d2 passes standard sequential CI tests, but an independent evaluator pauses cancellation right after its eligibility read, lets dispatch commit, and reproduces a refund instruction on a dispatched order. The candidate is blocked. On fixed candidate b84c317, stale verdicts are discarded, both race orderings pass, and Payments verifies replay in the provider sandbox. Merge is approved with the feature disabled; release is restricted to a 20-order pilot.",
        artifact: `SHA a61e0d2  CI: Passed | Independent race check: FAILED -> Blocked, looped back to Stage 03
SHA b84c317  CI: Passed | Both race orderings: Passed | Provider sandbox: Passed
Authority    Merge: Orders + Payments (flag OFF) | Release: Release owner (20-order pilot)`,
      },
      {
        stageId: "evolve",
        num: "05",
        stage: "Production & Evolution",
        loop: "Outer loop · hours–days",
        headline: "Spot behavioral drift under green infra and tighten the upstream spec",
        whatHappens: "At T+10 minutes, infrastructure dashboards show 0% 5xx errors and normal latency—yet 2 of 20 pilot cancellations remain stuck in “Refund pending.” Expansion pauses while Payments reconciles the 2 transfers. Six minutes later, a delayed provider webhook for already-reconciled refund R84 arrives and opens an unnecessary manual review task. The team traces the surprise to an unspecified late-event state in Stage 02 and adds two paired regression checks in Stage 04.",
        artifact: `Pilot signal   Infra: 0% errors | Behavioral: 18 confirmed, 2 overdue -> Hold expansion
Surprise R84   Late webhook after manual reconciliation triggered redundant review task
Loop closed    Stage 02 updated (matching late event = no-op; conflicting amount = alert owner)
               Stage 04 updated with paired replay tests; next cohort tracks needless reviews`,
      },
    ],
  },
};
