export default {
  id: "evolve",
  num: "05",
  title: "Production & Evolution",
  loopTag: "Outer loop · Hours to days",
  description: "Verify customer outcomes during rollout, reconcile side effects safely, and feed lessons back upstream.",
  lede: "An endpoint accepts twenty pilot cancellations with zero HTTP errors and normal latency, yet ten minutes later two customers still see “Refund pending.” Verification continues into production so teams detect behavioral regressions early, reconcile external side effects, and repair the upstream stage that missed the case.",
  shift: {
    oldWay: "Verification ended at deployment, and production incidents produced reactive patches or permanent checklist rules that accumulated over time.",
    newFundamental: "Roll out to a recoverable cohort, monitor customer outcomes alongside infrastructure health, route every surprise back to the earliest upstream stage that could have prevented it, and retire controls that create noise without catching defects.",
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
      title: "Ask two questions after every incident—and route upstream",
      text: "Every production issue deserves two answers: (1) how do we resolve the immediate problem? and (2) why did our existing stages fail to prevent or detect it? Route the improvement to the earliest stage with leverage: an undocumented dependency limit updates Stage 01; a missing state transition updates Stage 02; an untested invariant updates Stage 04; a blind spot updates Stage 05.",
    },
    {
      id: "prune-and-measure",
      title: "Prune noisy controls and measure delivery value, not code volume",
      text: "Not every incident merits a new organization-wide rule. Accumulated rules slow delivery without improving reliability. Continuously audit both human and AI review controls for false positives and retire checks that stop adding signal. Judge the lifecycle by delivery lead time, review wait time, change failure rate, rework, and recovery time—never lines of code or pull request volume.",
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
      when: "Every production bug permanently adds a new mandatory rule or prompt line",
      response: "Unpruned rules turn lightweight guidance into rigid friction. Favor targeted regression tests over global prose rules, and retire redundant controls quarterly.",
    },
    {
      when: "Leadership evaluates agent adoption by commits, lines generated, or PR count",
      response: "Output metrics reward bloated diffs and review overload. Measure lead time, defect escape rate, rework, and customer outcomes instead.",
    },
  ],
  exit: "The release owner records whether to hold or expand based on production evidence against the agreed criteria. The team routes surprises upstream and checks the revised behavior in a later cohort.",
};
