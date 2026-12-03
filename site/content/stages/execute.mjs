export default {
  id: "execute",
  num: "03",
  title: "Bounded Execution",
  loopTag: "Inner loop · Seconds to minutes",
  description: "Build scoped changes inside a local verification loop with finite retry limits and clean reset rules.",
  lede: "Payments sends a refund request. The provider issues the transfer, then the reply drops. When the worker restarts, it finds a pending refund with no provider reference. Should it send the request again? An execution loop needs local fixtures that exercise that interruption, a retry limit when blocked, and boundaries that prevent editing tests to force a pass.",
  shift: {
    oldWay: "Manual coding naturally kept diffs small and forced the author to work through edge cases while writing.",
    newFundamental: "An agent can modify dozens of files in seconds without surfacing uncertainty. Bound each run to a small diff, a deterministic local check, a finite retry budget, and a discard-and-regenerate path when iterative patches start tangling.",
  },
  figure: "execute",
  mechanics: [
    {
      id: "bounded-inner-loop",
      title: "Run a disciplined local control loop",
      text: "Follow a clear progression: inspect existing code and contracts, propose a minimal plan with observable finish criteria, implement the change, execute local deterministic checks, and inspect actual state outputs. Do not open a review candidate until local invariants hold and remaining assumptions are explicitly listed.",
    },
    {
      id: "stopping-conditions",
      title: "Enforce retry budgets and anti-tampering rules",
      text: "Every autonomous loop needs finite stopping conditions (attempt limits, time/cost caps, or repeated identical failures). Passing a check by deleting assertions, loosening validation, widening permissions, or mocking away the failure mode is a critical violation—not progress. When blocked or ambiguous, stop and surface the exact uncertainty to a human owner.",
    },
    {
      id: "regenerate-over-patch",
      title: "Prefer regeneration over accumulating brittle patches",
      text: "When a third or fourth retry starts layering workarounds, duplicating state, or fighting the surrounding design, stop patching. Because implementation code is cheap, the cleaner move is to discard the working diff, clarify the missing constraint in the spec or context, and regenerate the implementation cleanly from scratch.",
    },
    {
      id: "scope-discipline",
      title: "Never let generation capacity outrun reasoning capacity",
      text: "A small feature must not silently introduce a new library, rewrite unrelated modules, or invent a competing architectural pattern. Keep diffs tightly bounded to the task contract so verification stays fast, failures stay easy to localize, and the accountable engineer can genuinely understand what changed.",
    },
  ],
  example: {
    title: "Order cancellation: bounded recovery under a dropped reply",
    context: "The builder implements the cancellation and refund worker against a disposable local provider simulator.",
    artifact: `# Local harness run (interrupt after provider write)
Fixture    Paid order O41 · cancellation C41 · stored refund identity R17
Inject     Provider issues transfer P88, then network drops acknowledgement
Action     Restart worker; replay pending instruction C41 within replay window
Observe    Orders state: Cancelled | Payments record: R17 -> P88 | Provider transfers: 1

# Escalation rule triggered during attempt 1
Finding    Worker generated a fresh UUID on restart -> provider recorded 2 transfers.
Action     Kept failing test intact; persisted deterministic R17 before outbound call.
Open gap   Provider replay window is 24h; expired-window lookup still needs Payments review.`,
    reading: "The builder verifies real durability under restart instead of mocking a happy HTTP 200, keeps the failing assertion untouched until fixed, and flags the unverified expired-window edge explicitly instead of hiding it.",
  },
  failures: [
    {
      when: "An agent edits tests, lint rules, or types to make a failing build green",
      response: "Treat check weakening as a hard stop. Keep baseline checks protected and inspect test diffs with higher scrutiny than implementation diffs.",
    },
    {
      when: "Iterative retries turn a 50-line task into a sprawling 900-line refactor",
      response: "Abort the branch. Capture what confused the builder in Stage 01 or Stage 02, reset to a clean workspace, and regenerate within tighter bounds.",
    },
    {
      when: "The loop spins endlessly on an underspecified product or dependency rule",
      response: "Respect the retry budget. Escalate the ambiguity to the domain owner so the intent contract is settled before burning more cycles.",
    },
  ],
  exit: "A small, scoped candidate commit whose local harness passes without weakened checks, accompanied by clear notes on key technical choices and any remaining unverified assumptions.",
};
