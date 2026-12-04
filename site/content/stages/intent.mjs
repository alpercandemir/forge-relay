export default {
  id: "intent",
  num: "02",
  title: "Intent & Specification",
  loopTag: "Upstream contract · Feeds builder and verifier separately",
  description: "State observable outcomes, critical invariants, ownership, and initial risk before coding begins.",
  lede: "At 14:06 a customer opens a paid order and sees Cancel. At 14:07 the warehouse claims the order for dispatch. At 14:08 the customer clicks Cancel. Which event wins? Settling observable intent before coding stops an agent from inventing behavior to match a flawed draft.",
  shift: {
    oldWay: "Vague tickets worked when humans spent days coding and informally asked teammates about edge cases along the way.",
    newFundamental: "Agents fill ambiguity silently in seconds. State observable outcomes, invariants, and non-goals proportionate to risk before coding so builders and verifiers test the same promise.",
  },
  figure: "intent",
  mechanics: [
    {
      id: "intent-contract",
      title: "Write lightweight intent proportionate to risk",
      text: "Write down only what removes ambiguity: the problem, observable outcome, key acceptance cases (including failure or ordering edges), invariants that must hold, and explicit non-goals. Routine work needs only 3–5 lines in an issue or PR description—never require extra spec files for small edits. Intent is a living contract, not a waterfall freeze: if implementation or testing exposes a flawed assumption, update the intent explicitly with the owning engineer and re-verify against the revised promise instead of letting code drift silently.",
      link: { href: "walkthrough/#artifact-lifecycle", text: "See durable repo memory vs. temporary scratchpad" },
    },
    {
      id: "explore-before-committing",
      title: "Explore uncertain needs before locking behavior",
      text: "Watch a user work through the flow, inspect a real trace, or run a small disposable spike to answer a specific question. Record what changed your understanding, then agree on observable behavior before building the code you intend to ship.",
    },
    {
      id: "assess-initial-risk",
      title: "Tag initial risk and name the owner upfront",
      text: "Assign a provisional risk tier based on blast radius, reversibility, and shared safeguards. If downstream callers are unclear, map them first. Name the engineer owning the outcome—and on high-risk work, agree upfront on what rollout signal would make you pause. In Stage 04, deterministic path allowlists and CODEOWNERS enforce tier minimums mechanically, and the human reviewer confirms whether the actual diff warrants escalating to High.",
      link: { href: "#responsibilities", text: "Review human and agent responsibilities", rootRelative: true },
    },
    {
      id: "separate-from-implementation",
      title: "Prevent mirror tests by defining expectations before coding",
      text: "When the same coding session writes both implementation and tests, any misunderstanding gets encoded into both—producing a passing suite for the wrong behavior. Defining critical acceptance cases and invariants before coding creates an objective verification target.",
    },
    {
      id: "decompose-for-parallelism",
      title: "Split along frozen contracts when running parallel work",
      text: "Concurrent streams editing overlapping files create merge friction and review overload. When larger work genuinely benefits from parallel execution, split it along explicit, tested interfaces (such as a frozen schema or sample payload) so each slice can be built, verified, or reset independently.",
      link: { href: "stages/execute/#parallel-execution", text: "See optional parallel execution in Stage 03" },
    },
    {
      id: "accept-residual-judgment",
      title: "Separate executable checks from human judgment calls",
      text: "Not every expectation turns into a unit test—UX clarity, operational ergonomics, and architectural fit still need human eyes. Turn measurable invariants into executable checks, and state judgment calls explicitly so reviewers know what to look for.",
    },
  ],
  example: {
    title: "Order cancellation: settling races and invariants upfront",
    context: "Illustrative scenario (fictional walkthrough): before implementation, Orders and Payments agree on the customer promise, competing transitions, and pilot expansion criteria.",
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
    reading: "Notice that no lock type, queue product, or schema is dictated. The note settles observable truth and invariants, giving Stage 03 implementation freedom and giving Stage 04 exact cases to challenge.",
  },
  failures: [
    {
      when: "Acceptance criteria only cover the happy path",
      response: "Agents optimize for the stated prompt and quietly drop failure edges. Always include at least one competing transition, retry, permission check, or partial failure.",
    },
    {
      when: "Specs dictate private implementation internals",
      response: "Over-specifying internals makes code harder to refactor or regenerate and couples tests to private helpers. Specify observable states, contracts, and invariants instead.",
    },
    {
      when: "Parallel tasks share unversioned, shifting interfaces",
      response: "Pause dependent streams and freeze a sample interface payload first. Otherwise both builders pass local tests while breaking at integration.",
    },
  ],
  exit: "Before coding starts, the builder and independent verifier can read the expected outcomes, invariants, edge cases, and non-goals—recorded concisely in the issue or PR. Initial risk tier and owner are clear, plus rollout criteria for high-risk work.",
  exitLink: { href: "starter-kit/#intent-templates", text: "Copy the Low / Standard / High intent templates" },
};
