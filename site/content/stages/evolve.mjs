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
      text: "Use feature flags, small cohorts, canaries, and safe synthetic probes to cap blast radius to a volume your team can inspect and repair. Remember that rolling back application code does not undo external side effects—charges issued, emails sent, or external webhooks fired remain in effect. Separate pausing new intake from completing or reconciling work already in flight.",
    },
    {
      id: "signals",
      title: "Verify behavioral outcomes, not just infrastructure health",
      text: "A release can show zero HTTP 500s, flat latency, and healthy CPU while silently breaking the product promise. Measure both technical health and domain-level outcomes over an appropriate observation window—comparing the new cohort against the established path so shared dependency hiccups are separated from regressions in the new code.",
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
    context: "During a 20-order pilot, HTTP errors remain 0%—yet 2 cancellations still display “Refund pending” after the agreed 10-minute confirmation window.",
    artifact: `Pilot observation (20 orders at T+10m)
  Technical health    0% 5xx · p95 latency 118ms (normal)
  Customer outcome    18 confirmed · 2 still pending past 10m window
  Release decision    HOLD expansion; keep intake paused; reconcile the 2 pending refunds.

Post-reconciliation surprise (Refund R84)
  T+12m   Payments matches R84 to issued provider transfer -> marks Confirmed.
  T+18m   Delayed provider webhook arrives for R84 -> handler opens a manual review task.

Upstream fix (routed to Stage 02 + Stage 04)
  New acceptance case: matching late confirmation on already-reconciled refund -> no-op ack.
  Neighboring check:   conflicting amount on late confirmation -> preserve refund & alert owner.`,
    reading: "Rather than slapping on a blanket rule that ignores all late webhooks (which would hide real financial discrepancies) or writing a company-wide memo, the team updated the intent contract and added paired regression checks.",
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
  exit: "Verified production outcomes authorize broader rollout, while every surprise updates the earliest upstream contract, harness, or check—and leaves the framework sharper rather than heavier.",
};
