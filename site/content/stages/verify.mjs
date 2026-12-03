export default {
  id: "verify",
  num: "04",
  title: "Verification & Risk",
  loopTag: "Verification loop · Minutes to hours",
  description: "Verify candidates across a protected boundary, bind evidence to the commit SHA, and match approval rules to risk.",
  lede: "A one-line edit can correct a spelling error in documentation, weaken an authorization rule, or make a required CI check optional for every future change. Meanwhile, an agent can implement the wrong behavior and write passing tests that expect it. Verification separates code generation from the checks that judge it, and scales approval rules to the risk of the change.",
  shift: {
    oldWay: "A single review queue asked humans to read every line of every diff—giving a typo and a permission change the same process while trusting tests written by the same author.",
    newFundamental: "Treat the coding session as an untrusted producer. Run protected checks and fresh evaluation against the exact commit SHA, report pass/fail/untested evidence explicitly, and reserve human judgment for risk, boundaries, and accountability.",
  },
  figure: "verify",
  secondaryFigure: "risk",
  mechanics: [
    {
      id: "three-verification-layers",
      title: "Combine deterministic, AI-assisted, and human verification",
      text: "Deterministic checks form the trusted kernel—unit, integration, contract, property, concurrency, architecture, security, and (for mission-critical logic) formal checks. A fresh, independent AI evaluator inspects contextual risks against the original intent without builder bias, producing evidence-backed findings rather than rubber stamps. Humans remain accountable for architecture, trade-offs, unresolved uncertainty, and final ownership.",
    },
    {
      id: "evidence-over-scores",
      title: "Treat pull requests as SHA-bound evidence packets, not confidence scores",
      text: "A pull request should document technical decisions, actual behavioral changes, executed checks, and known gaps—not narrate a file diff. Reject opaque “92% confidence” scores; show an explicit evidence register (Passed, Failed, Untested, Pending) tied to the exact commit SHA. Every new commit invalidates stale verdicts, and green checks in unrelated areas never offset a failed critical invariant.",
    },
    {
      id: "risk-tiered-authority",
      title: "Classify by blast radius, reversibility, and meta-impact",
      text: "Match control intensity to actual risk. Low-risk, bounded changes can merge automatically under standing policy; standard features need automated checks, independent evaluation, and an accountable owner; high-risk paths (auth, money, migrations, tenant isolation) demand domain sign-off and controlled rollout. Treat meta-changes—edits to CI rules, specs, or agent instructions—as high risk under the existing policy in force, and hold unknown-impact changes until callers are mapped.",
    },
    {
      id: "split-merge-and-release",
      title: "Separate merge authority from release authority—and keep humans accountable",
      text: "Entering the shared codebase and exposing live users are distinct decisions. High-risk code often merges inactive behind a gate while a separate release owner authorizes progressive exposure. Above all, reading an AI summary is not engineering ownership: AI can generate the implementation, but the engineer approving it must be able to explain it, challenge it, and debug it in production.",
    },
  ],
  table: {
    caption: "Keep upstream task intent distinct from pull request verification evidence",
    headers: ["Task intent (Stage 02)", "Pull request evidence packet (Stage 04)"],
    rows: [
      ["Why are we making this change?", "How was it implemented and what trade-offs were chosen?"],
      ["What problem should be solved?", "What system behavior actually changed?"],
      ["What outcomes and invariants are expected?", "Which checks executed on this exact SHA—and what passed or failed?"],
      ["What is explicitly out of scope?", "What remains untested, uncertain, or gated behind rollout controls?"],
    ],
  },
  example: {
    title: "Order cancellation: conflicting evidence on candidate 1, risk-gated release on candidate 2",
    context: "Candidate commit a61e0d2 passes standard sequential CI tests, yet fails independent concurrency evaluation.",
    artifact: `Candidate a61e0d2 (BLOCKED)
  [PASSED]   Build, types & sequential contract suite
  [FAILED]   Independent race check: paused cancel -> committed dispatch -> resumed cancel
             Observed: order = Dispatched, refund_instructions = 1 (expected 0)
  [UNTESTED] Live payment provider retry & expired-window reconciliation

Candidate b84c317 (APPROVED FOR INACTIVE MERGE)
  [PASSED]   All protected checks + both dispatch/cancel race orderings
  [PASSED]   Payments owner verified lost-reply replay in provider sandbox
  [DECISION] Orders & Payments approve merge with feature flag OFF.
             Release owner authorized for staffed 20-order pilot only.`,
    reading: "Sequential green CI never masked the failing race invariant. Once fixed on b84c317, stale verdicts from a61e0d2 were discarded, and merge approval remained cleanly separated from production exposure.",
  },
  failures: [
    {
      when: "An AI reviewer evaluates code using only the coding agent's own summary",
      response: "Correlated blind spots provide false assurance. Always feed the verifier the original intent contract, architectural boundaries, and actual diff/test outputs in a fresh session.",
    },
    {
      when: "Teams ship a single aggregate “AI quality score” to gate merges",
      response: "Scores hide unverified critical paths behind passing trivia. Replace percentages with a transparent status matrix where critical failures always block.",
    },
    {
      when: "A candidate PR modifies the very tests, CI workflow, or agent rules reviewing it",
      response: "Evaluate every candidate against the protected baseline already on main. Route any rule or policy modification through mandatory policy-owner review.",
    },
  ],
  exit: "A specific commit SHA with a transparent, non-stale verification matrix, explicit ownership of any remaining risk, and clear separation between merge approval and production release authorization.",
};
