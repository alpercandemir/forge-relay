export default {
  id: "evolve",
  num: "05",
  title: "Production & Evolution",
  loopTag: "Outer loop · Hours to days",
  description: "Verify customer outcomes during rollout, reconcile side effects safely, and convert operational and review learning into durable improvements.",
  lede: "An endpoint accepts twenty pilot cancellations with zero HTTP errors and normal latency, yet ten minutes later two customers still see “Refund pending.” Verification continues into production so teams detect behavioral regressions early, reconcile external side effects, and turn recurring friction from production, reviews, and agent runs into durable improvements.",
  shift: {
    oldWay: "Monitoring and postmortems already existed, yet verification often stopped at deployment while incidents produced reactive hotfixes or permanent checklist rules that accumulated over time.",
    newFundamental: "Roll out to recoverable cohorts, measure customer outcomes alongside infrastructure health, feed production surprises and repeated review or agent friction back into the existing feedback loops, and prune controls that create noise without catching defects.",
  },
  figure: "evolve",
  mechanics: [
    {
      id: "progressive-exposure",
      title: "Expose progressively and plan for state reconciliation",
      text: "Use feature flags, small cohorts, canaries, and safe synthetic probes to cap blast radius to a volume your team can inspect and repair. Rolling back application code leaves external side effects such as charges and emails in place. The release owner applies the agreed pause and expansion criteria, while domain owners complete or reconcile work already in flight.",
    },
    {
      id: "signals",
      title: "Verify behavioral outcomes, not just infrastructure health",
      text: "A release can show zero HTTP 500s, flat latency, and healthy CPU while silently breaking the product promise. Measure technical health and the customer outcomes agreed in Stage 02 over the same observation window. Compare against the established path to distinguish shared dependency issues from regressions in the new code.",
    },
    {
      id: "close-the-loop",
      title: "Ask two questions after every surprise—and route upstream",
      text: "Every production surprise deserves two answers: (1) how do we resolve and reconcile the immediate problem? and (2) why did our existing stages fail to prevent or detect it? Route the improvement to the earliest stage with leverage: missing context or boundary leaks update Stage 01; missing state transitions update Stage 02; untested invariants update Stage 04; visibility blind spots update Stage 05.",
    },
    {
      id: "prune-and-measure",
      title: "Prune noisy controls and measure delivery outcomes, not code volume",
      text: "Not every incident merits a new organization-wide rule. Accumulated rules slow delivery without improving reliability. Periodically audit human and automated checks for false positives and retire rules that become obsolete or contradictory. Judge delivery health by lead time, review wait time, change failure rate, rework, and recovery time—never lines of code or pull request volume.",
      link: { href: "adoption/#effectiveness", text: "See optional agent-assisted diagnostic metrics" },
    },
  ],
  table: {
    caption: "Pair infrastructure telemetry with behavioral and business signals",
    headers: ["Technical signals (system health)", "Behavioral signals (product promise)"],
    rows: [
      ["HTTP error rate & exception count", "End-to-end workflow completion rate"],
      ["API & worker latency percentiles", "Items stuck pending past expected window"],
      ["CPU, memory & queue depth", "Duplicate or inconsistent external actions"],
      ["Retry & timeout volume", "Manual support or operator intervention rate"],
      ["Service uptime & availability", "Cost per completed customer operation"],
    ],
  },
  orgLearning: {
    id: "organizational-learning",
    title: "Organizational knowledge and the reflexive loop",
    principle: "Repeated feedback is a signal that the engineering environment may be missing knowledge or enforcement.",
    intro: "Production incidents are not the only source of organizational learning. Agent failures, recurring pull-request review comments, verification failures, and everyday developer friction all feed into the same three feedback loops—pointing to concrete improvements in repository context, contracts, tests, harnesses, or capability policies that future work inherits automatically.",
    figure: "orgLearning",
    table: {
      caption: "Examples of converting recurring review feedback into durable environmental improvements",
      headers: ["Recurring problem", "Possible durable improvement"],
      rows: [
        ["Unnecessary new dependency", "Document the approved approach; add a dependency policy if warranted"],
        ["New retry implementation despite existing utility", "Route context to the existing implementation and add focused tests"],
        ["Domain logic leaks into transport layer", "Add or strengthen executable architectural constraints"],
        ["Tenant isolation is omitted", "Strengthen invariant documentation and executable acceptance checks"],
      ],
    },
    discipline: "Not every failure warrants a new global rule. Diagnose the cause first: prefer a module-local rule, better context routing, an executable check, or a codebase simplification over piling prose onto a global instruction file. Periodically remove obsolete or contradictory rules, and check that the change actually reduces recurrence rather than merely growing documentation.",
    links: [
      { href: "stages/foundation/#context-architecture", text: "Keep context scoped in Stage 01" },
      { href: "stages/verify/#pr-evidence", text: "Connect review findings from Stage 04" },
    ],
  },
  example: {
    title: "Order cancellation: green infra, overdue refunds, and closing the loop on late events",
    context: "During a 20-order pilot, HTTP errors remain at 0%. Two refunds miss the 10-minute confirmation target agreed in Stage 02.",
    artifact: `Pilot observation (20 orders at T+10m)
  Technical health    0% 5xx · p95 latency 118ms (normal)
  Customer outcome    18 confirmed · 2 still pending past 10m window
  Release owner       HOLD expansion and pause intake. Payments reconciles the 2 refunds.

Post-reconciliation surprise (Refund R84)
  T+12m   Payments matches R84 to issued provider transfer -> marks Confirmed.
  T+18m   Delayed provider webhook arrives for R84 -> handler opens a manual review task.

Rework and verification (Stages 02–04)
  Stage 02    Specify reconciliation when a confirmation is delayed and how to handle late events.
  Stage 03    Look up pending refunds before the 10-minute deadline if confirmation is missing.
  Stage 04    Verify the lookup and both late-event cases on the new commit.
              Matching transfer -> acknowledge without opening a review task.
              Conflicting amount -> preserve the recorded refund and alert Payments.

Second 20-order pilot
  Refunds     20/20 confirmed within 10 minutes, 0 duplicate transfers.
  Late events 2 matching confirmations acknowledged, 0 redundant review tasks.
  Customers   19/20 who started an eligible cancellation finished without support (95%).
  Decision    Release owner approves the next larger cohort under the Stage 02 criteria.`,
    reading: "After Payments reconciles both overdue refunds and the revised change passes independent verification, the release owner authorizes a second pilot of the same size. The follow-up cohort meets both the refund target and the goal of fewer customers needing support to cancel.",
  },
  failures: [
    {
      when: "Teams treat deployment rollback as complete incident recovery",
      response: "Code reverts do not heal external state. Pair every side-effecting feature with explicit lookup, idempotent replay, or compensating reconciliation.",
    },
    {
      when: "Every failure permanently adds a new mandatory rule or global prompt line",
      response: "Unpruned prose rules create friction and contradictions. Diagnose the root cause, prefer targeted tests or local discoverability, verify reduced recurrence, and retire obsolete controls periodically.",
    },
    {
      when: "Leadership evaluates agent adoption by commits, lines generated, or PR count",
      response: "Output metrics reward bloated diffs and review overload. Optimize for verified delivery outcomes—lead time, defect escape rate, rework, human review effort, and customer outcomes instead.",
    },
  ],
  exit: "The release owner records whether to hold or expand based on production evidence against the agreed criteria. The team converts meaningful surprises and recurring friction into durable upstream improvements and verifies that they hold in subsequent work.",
};
