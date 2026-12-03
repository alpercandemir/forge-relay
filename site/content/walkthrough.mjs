export default {
  id: "walkthrough",
  title: "End-to-End Walkthrough",
  href: "walkthrough/",
  group: "Practical guides",
  description: "Follow a unit of work from intent to production learning, separate durable from temporary artifacts, and contrast a fast-lane fix against a full five-stage order cancellation trace.",
  lede: "A low-risk documentation edit can flow straight through standing policy. A high-risk order cancellation traces every stage and feedback loop—from bounded execution and rejected candidates to separate merge and pilot release decisions.",
  fastLane: {
    title: "Fast lane contrast · Low-risk documentation fix",
    summary: "An agent corrects a broken parameter description in an API reference page. Small changes apply the same principles with much lighter ceremony—no separate spec document, ADR, or manual approval queue.",
    steps: [
      { label: "Foundation & Policy", text: "Standing docs policy covers non-executable markdown under docs/ with path-scope enforcement." },
      { label: "Execution", text: "Agent edits the markdown sentence and runs the local link & formatting check." },
      { label: "Verification & Merge", text: "Protected CI confirms no code or contract paths changed and links resolve. Eligible for automatic merge—zero human diff queue." },
    ],
  },
  unitOfWork: {
    id: "unit-of-work",
    title: "Unit of work: from intent to observed outcome",
    intro: "This is a task-level view of the existing five-stage lifecycle and three feedback loops—not a new lifecycle. Not every change needs a separate release, and not every production observation turns into a new task.",
    figure: "taskLifecycle",
  },
  artifacts: {
    id: "artifact-lifecycle",
    title: "Durable knowledge vs. temporary artifacts",
    intro: "Not every task requires a separate specification file, architecture decision record, or persisted plan. Retain long-lived project memory and auditable evidence proportionate to risk and organizational retention requirements, and let transient scratchpad reasoning stay ephemeral.",
    table: {
      caption: "Where durable project knowledge and task-scoped artifacts belong",
      headers: ["Artifact", "Recommended home"],
      rows: [
        ["Significant architecture decisions", "Versioned repository / authoritative architecture record"],
        ["Domain invariants", "Repository, contracts, and executable tests"],
        ["API / event contracts", "Versioned repository or authoritative contract registry"],
        ["Task-specific acceptance criteria", "Issue, ticket, or equivalent work item"],
        ["Implementation plan", "Work item or agent session unless durable value justifies storing it"],
        ["Temporary reasoning", "Agent session; retain only useful decisions and evidence"],
        ["Verification evidence", "Pull request, CI, or auditable evidence system"],
        ["Production learning", "Relevant durable specification, test, runbook, or policy"],
      ],
    },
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
Local harness    task verify -- cancellation (disposable provider simulator)`,
      },
      {
        stageId: "intent",
        num: "02",
        stage: "Intent & Specification",
        loop: "Upstream contract",
        headline: "Agree on behavior, risk, and pilot criteria before coding",
        whatHappens: "Orders and Payments classify the change as high risk because retries can move money twice. They agree on both race orderings, require ownership checks before cancellation, and cap each order at one refund. They name a separate release owner, agree on the pilot criteria, and work against the frozen refund-request contract.",
        artifact: `Case A     Cancel commits first   -> dispatch refused, 1 refund due
Case B     Dispatch commits first -> cancel refused, 0 refunds due
Case C     Duplicate cancel click -> existing cancellation and refund status
Evidence   Verify both race orderings and recovery before and after replay expiry.
Pause      Pause intake on any overdue or duplicate refund. Payments reconciles.
Expand     All refunds confirmed within 10 minutes of cancellation, 0 duplicates,
           and at least 90% of customers who start an eligible cancellation finish without support.`,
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
        whatHappens: "Candidate a61e0d2 passes sequential CI tests. An independent evaluator pauses cancellation after its eligibility read, lets dispatch commit, then observes a refund instruction on a dispatched order. The candidate loops back to Stage 03. On b84c317 (PR #142), both race orderings pass and Payments verifies recovery before and after the replay window expires. Orders and Payments approve an inactive merge with the flag OFF, while the release owner separately authorizes a staffed 20-order pilot.",
        link: { href: "stages/verify/#pr-evidence", text: "Inspect the visual PR #142 evidence packet in Stage 04" },
        artifact: `SHA a61e0d2  CI: Passed | Independent race check: FAILED -> Blocked, looped back to Stage 03
SHA b84c317  CI: Passed | Both race orderings: Passed | Production pilot: PENDING
Payments     Before expiry: replay returns the original transfer.
             After 24h: look up the transfer. If unclear, hold for Payments without resending.
Authority    Orders + Payments approve inactive merge (flag OFF). Release owner approves 20 orders.`,
      },
      {
        stageId: "evolve",
        num: "05",
        stage: "Production & Evolution",
        loop: "Outer loop · hours–days",
        headline: "Pause on overdue refunds, then verify the fix in a second pilot",
        whatHappens: "Two of 20 refunds miss the ten-minute target despite healthy infrastructure. The release owner pauses intake and expansion. Payments reconciles both refunds, but a late provider webhook for R84 opens a redundant review task. The team updates the intent contract, adds a lookup for pending refunds before the deadline, and verifies the lookup and both late-event cases on a new commit. The release owner then authorizes a second 20-order pilot.",
        artifact: `First pilot    0% HTTP errors, 18 refunds confirmed within 10 minutes, 2 overdue -> HOLD
Rework         Acknowledge matching late webhooks. Alert Payments on conflicting amounts.
Second pilot   20/20 refunds confirmed within 10 minutes, 0 duplicates.
               2 matching late confirmations acknowledged, 0 redundant review tasks.
Customer goal  19/20 who started an eligible cancellation finished without support (95%).
Decision       Release owner approves the next larger cohort. The pilot met all criteria.`,
      },
    ],
  },
};
