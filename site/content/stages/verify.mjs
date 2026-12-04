export default {
  id: "verify",
  num: "04",
  title: "Verification & Risk",
  loopTag: "Verification loop · Minutes to hours",
  description: "Run checks the builder cannot weaken, tie proof to the commit SHA, and match review authority to risk.",
  lede: "A one-line diff can fix a doc typo, break an auth check, or quietly turn a required CI gate optional. Meanwhile, a coding session can ship broken logic alongside passing tests that encode the same mistake. Separate generation from protected checks and match approval rules to blast radius.",
  shift: {
    oldWay: "Uniform PR queues gave doc typos and billing edits the same manual review ritual while trusting tests authored inside the same coding session.",
    newFundamental: "Treat generated code as untrusted until checked against tests and policies the builder cannot silently edit. Tie explicit pass, fail, untested, and pending status to the exact commit SHA, and spend human review on risk, architecture, and rollout.",
  },
  figure: "verify",
  secondaryFigure: "risk",
  mechanics: [
    {
      id: "three-verification-layers",
      title: "Combine deterministic suites with independent evaluation",
      text: "Deterministic checks—unit, integration, contract, concurrency, architecture, and security suites—form the repeatable baseline. Focus protected baselines on critical invariants and contracts rather than locking every routine unit test. Independent evaluation can be deterministic, human, or a fresh AI session given only the original intent, raw diff, and test logs—applied proportionate to risk. Checking against original intent stops silent drift, not explicit owner-approved intent revisions when discovery proves an early assumption wrong.",
    },
    {
      id: "evidence-over-scores",
      title: "Make every PR a commit-checked proof, not a confidence score",
      text: "A PR should surface original intent, key trade-offs, executed checks, maintainability concerns, and explicit untested gaps—not just summarize changed files. Reject opaque “92% confidence” scores; show concrete statuses (Passed, Failed, Untested, Pending) bound to the exact commit SHA. Pushing a new commit invalidates prior verdicts, and passing trivia never cancels out a failed invariant.",
    },
    {
      id: "risk-tiered-authority",
      title: "Confirm risk tier against the actual diff",
      text: "Check the Stage 02 risk tier against what actually changed, its callers, and how easily it can be reversed. Low-risk edits can auto-merge under path policies. Standard features need automated suites, an independent check, and one owning engineer. High-risk paths—auth, money movement, migrations, tenant isolation—need domain review and staged rollout. Baseline tests and CI policies stay protected; legitimate test updates go through explicit review.",
    },
    {
      id: "split-merge-and-release",
      title: "Split merge from rollout on high-risk changes",
      text: "Landing code on main and exposing real users are different decisions. High-risk code often merges inactive behind a feature flag while rollout happens in a separate controlled step. Never mistake skimming an AI summary for ownership: the engineer approving the PR must be able to explain it, challenge its trade-offs, and debug it at 2 a.m.",
    },
  ],
  table: {
    caption: "Keep upstream task intent separate from pull request verification proof",
    headers: ["Task intent (Stage 02)", "Commit-checked PR summary (Stage 04)"],
    rows: [
      ["Why are we making this change?", "How was it built and what trade-offs were made?"],
      ["What problem should be solved?", "What system behavior actually changed?"],
      ["What outcomes and invariants are expected?", "Which checks ran on this exact SHA—and what passed, failed, or stayed pending?"],
      ["Who owns the change, what is the risk tier, and what gates rollout?", "Does the diff change the risk tier, and what proof backs merge vs. exposure?"],
      ["What is explicitly out of scope?", "What remains untested, uncertain, or gated behind a flag?"],
    ],
  },
  prEvidence: {
    id: "pr-evidence",
    title: "Pull request as commit-checked proof",
    principle: "Passing tests is not enough. Verification checks both intended behavior and whether the change keeps the codebase maintainable.",
    intro: "A clear PR summary puts original intent, SHA-bound checks, untested gaps, and separate merge vs. rollout decisions in one view—without hiding an unrun pilot behind a generic green “Verified” badge.",
    sampleNote: "Worked scenario mockup — not a live pull request or real CI capture",
    pr: {
      number: "#142",
      title: "Implement self-service order cancellation",
      branch: "feature/order-cancellation -> main",
      sha: "b84c317",
      riskLevel: "High risk",
      riskDetail: "Money movement and irreversible external side effects",
      intent: "Allow eligible customers to cancel paid orders before dispatch.",
      keyDecisions: [
        "Persist deterministic refund identity before calling the payment provider.",
        "Preserve existing Orders and Payments module boundaries.",
      ],
      checks: [
        { name: "Build and static analysis", status: "passed", detail: "Compiled cleanly; lint and architecture rules passed on b84c317" },
        { name: "Unit and integration tests", status: "passed", detail: "Orders and Payments suites passed against disposable fixtures" },
        { name: "Domain invariants", status: "passed", detail: "At most one monetary refund per order; customer ownership enforced" },
        { name: "Concurrency checks", status: "passed", detail: "Both cancel/dispatch race orderings passed" },
        { name: "Independent evaluation", status: "passed", detail: "Checked against original Stage 02 intent, scope, and maintainability" },
        { name: "Production pilot", status: "pending", detail: "20-order staffed cohort not yet run; required before wider rollout" },
      ],
      owners: "Orders and Payments (worked scenario)",
      releaseStrategy: "Feature flag OFF by default; controlled 20-order pilot cohort.",
      decisions: [
        {
          stage: "Candidate checks",
          state: "Pre-merge passed · Pilot pending",
          tone: "info",
          detail: "All protected pre-merge checks passed on SHA b84c317; production behavior has not been observed yet.",
        },
        {
          stage: "Merge decision",
          state: "Approved for inactive merge",
          tone: "pass",
          detail: "Orders and Payments approve merging to main with the feature flag OFF.",
        },
        {
          stage: "Exposure decision",
          state: "Separate approval pending",
          tone: "pending",
          detail: "Release owner separately authorizes the 20-order pilot under Stage 02 pause and expand criteria.",
        },
      ],
    },
    qualitiesTitle: "What makes PR proof genuinely useful",
    qualities: [
      "Original intent and acceptance cases sit right beside the candidate.",
      "Every check status is tied to the exact commit SHA; new commits invalidate affected results.",
      "Risk describes real failure modes and reversibility, never an opaque confidence percentage.",
      "Review checks maintainability, unnecessary complexity, and new dependencies—not just green tests.",
      "Untested gaps, pending rollouts, owners, and release conditions are impossible to miss.",
      "Protected baselines live outside the builder’s unilateral edit path; test or contract edits get independent review.",
    ],
    walkthroughLink: { href: "walkthrough/#step-verify", text: "See how this PR fits into the end-to-end walkthrough" },
  },
  example: {
    title: "Order cancellation: blocked candidate a61e0d2 vs. revision b84c317",
    context: "Illustrative scenario (fictional walkthrough): before b84c317 earned inactive merge approval, earlier commit a61e0d2 passed sequential CI yet failed an independent concurrency check.",
    artifact: `Candidate a61e0d2 (BLOCKED — returned to Stage 03)
  [PASSED]   Build, types & sequential contract suite
  [FAILED]   Independent race check: paused cancel -> committed dispatch -> resumed cancel
             Observed: order = Dispatched, refund_instructions = 1 (expected 0)
  [UNTESTED] Provider sandbox checks for lost replies and expired replay windows

Candidate b84c317 (PRE-MERGE PASSED · MERGE APPROVED INACTIVE · EXPOSURE PENDING)
  [PASSED]   All protected checks + both dispatch/cancel race orderings
  [PASSED]   Payments sandbox: replay after a lost reply returns the original transfer.
  [PASSED]   Payments sandbox after 24h: look up the original transfer.
             If the outcome is unclear, hold for Payments to reconcile without resending.
  [PENDING]  Staffed 20-order production pilot (separate release-owner approval).`,
    reading: "Sequential green CI never masked the failing race invariant on a61e0d2. Pushing b84c317 cleared stale verdicts, re-ran protected checks, and kept merge separate from production rollout.",
  },
  failures: [
    {
      when: "A verifier evaluates a PR using only the coding session’s own summary",
      response: "Shared blind spots create false assurance. Pass the original issue intent, architectural constraints, raw diff, and CI output directly.",
    },
    {
      when: "Teams gate merges on a single “AI quality score” percentage",
      response: "Aggregate scores hide unverified critical paths behind passing trivia. Replace scores with an explicit check matrix where critical failures always block.",
    },
    {
      when: "A candidate PR modifies the tests, contracts, or CI checks judging it",
      response: "Run the protected baseline from main alongside the PR. Legitimate features need test updates—allow them as explicit proposals reviewed independently.",
    },
  ],
  exit: "A specific commit SHA with fresh, tamper-resistant check results, explicit untested gaps, clear ownership, and separated merge vs. rollout decisions for high-risk work.",
  exitLink: { href: "starter-kit/#protected-verify-workflow", text: "Copy the PR template, protected CI gate, and verifier checklist" },
};
