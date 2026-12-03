export default {
  id: "verify",
  num: "04",
  title: "Verification & Risk",
  loopTag: "Verification loop · Minutes to hours",
  description: "Verify candidates across a protected boundary, bind evidence to the commit SHA, and match approval rules to risk.",
  lede: "A one-line edit can correct a spelling error in documentation, weaken an authorization rule, or make a required CI check optional for every future change. Meanwhile, a coding session can implement the wrong behavior and write passing tests that expect it. Verification separates code generation from protected checks and scales approval rules to actual risk.",
  shift: {
    oldWay: "Code review and CI already guarded quality, yet uniform review queues often gave typos and permission changes the same manual process while relying on tests authored alongside the implementation.",
    newFundamental: "Treat generated changes as untrusted until verified across a protected boundary. Bind explicit pass, fail, untested, and pending evidence to the exact candidate revision, and focus human accountability on risk, architecture, boundaries, and release decisions.",
  },
  figure: "verify",
  secondaryFigure: "risk",
  mechanics: [
    {
      id: "three-verification-layers",
      title: "Combine deterministic, human, and AI-assisted independent evaluation",
      text: "Deterministic checks—unit, integration, contract, property, concurrency, architecture, security, and formal checks where justified—form the repeatable baseline. Independent evaluation may be deterministic, human, or AI-assisted depending on the risk and claim being verified. Any verifier—human or model—can be wrong, so trust depends on the provenance, independence, scope, and protection of evidence rather than an intrinsically trusted model. Self-review by the producer is useful for catching obvious issues, but does not by itself supply independent evidence.",
    },
    {
      id: "evidence-over-scores",
      title: "Treat pull requests as revision-bound evidence packets, not confidence scores",
      text: "A pull request should present original intent, key technical decisions, executed checks, maintainability assessment, and explicit gaps—not just narrate a file diff. Reject opaque “92% confidence” scores; show specific, inspectable evidence (Passed, Failed, Untested, Pending) tied to the candidate revision. Any material change to code, tests, contracts, or policies invalidates affected verdicts, and passing checks in unrelated areas never offset a failed critical invariant.",
    },
    {
      id: "risk-tiered-authority",
      title: "Confirm the risk tier against the actual candidate",
      text: "Reassess the Stage 02 tier against the concrete diff, its callers, failure modes, and how the change can be reversed or reconciled. Low-risk changes can merge automatically under standing policy. Standard features need automated checks, independent evaluation, and an accountable owner. High-risk paths—auth, money movement, migrations, tenant isolation—require domain sign-off and controlled rollout. Existing test baselines and verification policies are protected against unilateral weakening; legitimate proposals to add or amend tests or contracts are reviewed independently where material.",
    },
    {
      id: "split-merge-and-release",
      title: "Separate merge authority from release exposure—and keep humans accountable",
      text: "Entering the shared repository and exposing live users are distinct decisions. High-risk code often merges inactive behind a feature flag while a separate release owner authorizes progressive exposure. Above all, skimming an AI summary is not engineering ownership: an agent can generate the implementation, but the engineer approving it must be able to explain it, challenge its trade-offs, and debug it in production.",
    },
  ],
  table: {
    caption: "Keep upstream task intent distinct from pull request verification evidence",
    headers: ["Task intent (Stage 02)", "Pull request evidence packet (Stage 04)"],
    rows: [
      ["Why are we making this change?", "How was it implemented and what trade-offs were chosen?"],
      ["What problem should be solved?", "What system behavior actually changed?"],
      ["What outcomes and invariants are expected?", "Which checks executed on this exact SHA—and what passed, failed, or remains pending?"],
      ["Who owns the change, what is its initial risk tier, and what gates exposure?", "Does the diff change the risk tier, and what evidence supports merge vs. exposure?"],
      ["What is explicitly out of scope?", "What remains untested, uncertain, or gated behind rollout controls?"],
    ],
  },
  prEvidence: {
    id: "pr-evidence",
    title: "Pull request as an evidence packet",
    principle: "A correct implementation is not necessarily a good implementation. Verification should evaluate the change against both its intended outcome and the engineering constraints that keep the system maintainable.",
    intro: "An evidence packet makes intent, revision-bound checks, residual risk, and separated approval decisions inspectable at a glance—without collapsing incomplete production validation into an ambiguous “Verified” badge.",
    sampleNote: "Illustrative sample packet — not a live pull request or real CI run",
    pr: {
      number: "#142",
      title: "Implement self-service order cancellation",
      branch: "feature/order-cancellation -> main",
      sha: "b84c317",
      riskLevel: "High risk",
      riskDetail: "Money movement and irreversible external effects",
      intent: "Allow eligible customers to cancel paid orders before dispatch.",
      keyDecisions: [
        "Persist deterministic refund identity before calling the payment provider.",
        "Preserve existing Orders and Payments domain boundaries.",
      ],
      checks: [
        { name: "Build and static analysis", status: "passed", detail: "Compiled cleanly; lint and architecture constraints passed on b84c317" },
        { name: "Unit and integration tests", status: "passed", detail: "Orders and Payments suites passed against disposable fixtures" },
        { name: "Domain invariants", status: "passed", detail: "At most one monetary refund per order; customer ownership enforced" },
        { name: "Concurrency checks", status: "passed", detail: "Both cancel/dispatch race orderings verified cleanly" },
        { name: "Independent evaluation", status: "passed", detail: "Reviewed against original Stage 02 intent, maintainability, and scope" },
        { name: "Production pilot", status: "pending", detail: "20-order staffed cohort not yet executed; required before broad exposure" },
      ],
      owners: "Orders and Payments (illustrative)",
      releaseStrategy: "Feature flag disabled by default; controlled 20-order pilot cohort.",
      decisions: [
        {
          stage: "Candidate verification",
          state: "Pre-merge checks passed · Pilot pending",
          tone: "info",
          detail: "All protected pre-merge checks passed on SHA b84c317; production behavioral validation has not yet occurred.",
        },
        {
          stage: "Merge decision",
          state: "Approved for inactive merge",
          tone: "pass",
          detail: "Orders and Payments approve merging to main with the feature flag OFF, subject to standing policy.",
        },
        {
          stage: "Exposure decision",
          state: "Separate approval pending",
          tone: "pending",
          detail: "Release owner must separately authorize the controlled pilot cohort under Stage 02 pause and expansion criteria.",
        },
      ],
    },
    qualitiesTitle: "What makes an evidence packet useful",
    qualities: [
      "Original intent and acceptance criteria remain directly visible alongside the candidate.",
      "Evidence is specific, inspectable, and bound to the candidate revision; changes to relevant inputs invalidate or require re-evaluation of affected evidence.",
      "Risk classification describes concrete impact and failure modes rather than an opaque confidence score.",
      "Evaluation checks correctness alongside maintainability, unnecessary complexity, dependency proliferation, and conformity to established architectural patterns.",
      "Residual risk, exceptions, pending or missing evidence, accountable owners, and release conditions are explicit.",
      "Protected verification is not controlled solely by the producer; proposed test or contract changes are assessed independently where material.",
    ],
    walkthroughLink: { href: "walkthrough/#step-verify", text: "See how this PR fits into the end-to-end walkthrough" },
  },
  example: {
    title: "Order cancellation: blocked candidate a61e0d2 vs. revision b84c317",
    context: "Before revision b84c317 earned inactive merge approval above, an earlier candidate commit a61e0d2 passed sequential CI tests yet failed independent concurrency verification.",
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
  [PENDING]  Staffed 20-order production pilot (separate release-owner authorization).`,
    reading: "Sequential green CI never masked the failing race invariant on a61e0d2. Pushing b84c317 invalidated stale verdicts, required re-running protected checks, and still kept merge approval cleanly separated from production exposure.",
  },
  failures: [
    {
      when: "An evaluator reviews a candidate using only the coding session’s own summary",
      response: "Correlated blind spots produce false assurance. Provide the original intent contract, architectural constraints, actual diff, and protected test outputs independently.",
    },
    {
      when: "Teams ship a single aggregate “AI quality score” to gate merges",
      response: "Scores hide unverified critical paths behind passing trivia. Replace percentages with an explicit status matrix where critical failures always block and pending checks stay visible.",
    },
    {
      when: "A candidate PR modifies the tests, contracts, or CI rules evaluating it",
      response: "Run the protected baseline from main alongside the proposal. Legitimate features often require new or updated tests and contracts, so allow proposals while routing material verification or policy edits through independent review.",
    },
  ],
  exit: "A specific candidate revision with a transparent, non-stale verification matrix, explicit ownership of residual risk and pending evidence, and clear separation between merge approval and production exposure authorization.",
};
