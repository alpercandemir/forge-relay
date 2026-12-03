export default {
  id: "intent",
  num: "02",
  title: "Intent & Specification",
  loopTag: "Upstream contract · Feeds builder and verifier independently",
  description: "Agree on observable outcomes, invariants, ownership, and initial risk before implementation begins.",
  lede: "At 14:06 a customer opens a paid order and sees Cancel. At 14:07 the warehouse claims the order for dispatch. At 14:08 the customer presses the button. Which event decides what the customer sees? An intent written before code answers questions like this so builders and reviewers test the same behavior.",
  shift: {
    oldWay: "Short tickets left edge cases to be resolved informally during days of manual coding, and reviewers often reconstructed expected behavior from the finished diff.",
    newFundamental: "Write observable states, invariants, and non-goals before implementation starts. When intent exists independently of code, an agent cannot quietly invent requirements to match a flawed implementation.",
  },
  figure: "intent",
  mechanics: [
    {
      id: "intent-contract",
      title: "Write a lightweight intent contract",
      text: "Capture only what is needed to eliminate ambiguity: the problem being solved, the observable user or caller outcome, concrete acceptance cases (including failure and ordering edges), system invariants that must remain untouched, and explicit non-goals. Keep it short enough to read in two minutes and store it alongside the work item or specification directory.",
    },
    {
      id: "explore-before-committing",
      title: "Explore uncertain needs before committing to behavior",
      text: "Watch a user work through the current process, review a concrete example, or run a small disposable prototype to answer a specific question. Record what changed your understanding. Agree on observable behavior and acceptance cases before building the change you intend to ship.",
    },
    {
      id: "assess-initial-risk",
      title: "Assess initial risk and assign owners before coding",
      text: "Record a provisional risk tier based on who and what could be affected, how reversible the change is, and whether it changes shared safeguards. If the impact is unknown, map the callers and recovery options before proceeding. Name the accountable owner and, for high-risk work, agree on the evidence and outcome thresholds the release owner will use. Stage 04 confirms the tier against the actual change.",
    },
    {
      id: "separate-from-implementation",
      title: "Establish expectations independently of the code",
      text: "When the same coding session writes both the implementation and its tests, any misunderstanding gets baked into both—producing a passing suite for the wrong behavior. Writing critical acceptance cases and invariants before implementation turns intent into an objective test target rather than a post-hoc justification.",
    },
    {
      id: "decompose-for-parallelism",
      title: "Decompose along contract boundaries for parallel work",
      text: "Running multiple concurrent agents on overlapping files creates merge chaos and review overload. Split larger initiatives across explicit, tested interfaces (such as an agreed schema or sample message) so each unit of work can be implemented, verified, or discarded and regenerated independently.",
    },
    {
      id: "accept-residual-judgment",
      title: "Know what should be executable vs. contextual",
      text: "Not every expectation compiles into a deterministic assertion—UX clarity, operational ergonomics, and architectural elegance require judgment. Convert critical, measurable invariants into executable acceptance checks, and state contextual expectations explicitly so reviewers know what to inspect.",
    },
  ],
  example: {
    title: "Order cancellation: settling races and invariants upfront",
    context: "Before implementation, Orders and Payments agree on the customer promise, competing transitions, and what evidence will allow the pilot to expand.",
    artifact: `Problem         Customers cannot cancel paid orders awaiting dispatch without support help.
Intent          Allow self-service cancellation until Orders commits the order to dispatch.
Initial risk    High: an incorrect retry can issue a second refund.
Owners          Orders owns cancellation. Payments owns refunds and reconciliation.
                Release owner decides when to start, pause, or expand exposure.

Observable states
  - Cancelled          Order cannot be dispatched; refund is owed.
  - Refund pending     Refund instruction recorded; provider outcome not yet confirmed.
  - Refund confirmed   Payments matched an issued provider transfer to the cancellation.

Acceptance cases
  1. Cancel commits before dispatch  -> order cancelled, dispatch refused, 1 refund due.
  2. Dispatch commits before cancel  -> order stays in dispatch, cancel refused, 0 refunds.
  3. Customer clicks Cancel twice    -> returns existing cancelled/refund status, <= 1 transfer.

Invariants
  - At most one monetary refund per cancelled order across retries and restarts.
  - A customer may cancel only their own order.

Pilot criteria
  - Before exposure, verify both race orderings and recovery before and after replay expiry.
  - Refund target: confirm every refund within 10 minutes of cancellation.
  - Pause intake on any overdue or duplicate refund. Payments reconciles in-flight work.
  - Expand only if the cohort meets the refund target with zero duplicate transfers
    and at least 90% of customers who start an eligible cancellation finish without support.

Out of scope
  - Post-dispatch returns (remains in existing returns workflow).`,
    reading: "Notice that no locking mechanism, queue technology, or table schema is dictated. The contract nails down observable truth and invariants, leaving implementation freedom to Stage 03 while giving Stage 04 exact cases to challenge.",
  },
  failures: [
    {
      when: "Acceptance criteria only describe the happy path",
      response: "Agents optimize for the stated prompt and quietly drop failure paths. Always specify at least one competing transition, retry, permission boundary, or partial failure.",
    },
    {
      when: "Specs prescribe internal implementation details instead of behavior",
      response: "Over-specifying internals makes code harder to regenerate and couples tests to structure. Specify observable states, contracts, and invariants—not private helper classes.",
    },
    {
      when: "Parallel tasks share unversioned, shifting interfaces",
      response: "Pause dependent streams and freeze a versioned interface example first. Otherwise both builders pass local tests while disagreeing at integration time.",
    },
  ],
  exit: "Before implementation, the builder and independent verifier can read the agreed outcomes, invariants, acceptance cases, and non-goals. The initial risk tier and owners are recorded, along with evidence and rollout criteria for high-risk changes.",
};
