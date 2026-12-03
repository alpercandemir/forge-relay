export const chapters = [
  {
    id: "context",
    title: "Architecture & context",
    description: "Give the agent a map of the system and the boundaries it must respect.",
    intro: "A change can look correct inside one service and still violate a promise made by another. Start with the part of the architecture that explains who owns the decision, the data and the side effects.",
    actions: [
      {
        title: "Trace one real request",
        text: "Follow the request from entry to its last side effect. Record where state lives, who may change it and where the operation can fail halfway through.",
      },
      {
        title: "Make the boundary enforceable",
        text: "Translate a shared engineering principle into a local rule. If each service owns its writes, name the permitted interface and use access controls to enforce it.",
      },
    ],
    example: {
      title: "Who owns a cancellation?",
      text: "Orders decides whether a paid order can still be cancelled. Payments owns the refund and communicates with the payment provider. An agent working on the order screen needs both facts.",
      artifact: `Orders     Owns dispatch and cancellation state
Payments   Owns refunds and provider references
Boundary   Orders requests a refund through Payments`,
    },
    handoff: "A short map names the owners, the allowed path between them and the rules the change must preserve.",
  },
  {
    id: "intent",
    title: "Define intent",
    description: "Describe the outcome and agree on observable examples before coding.",
    intro: "Write down what a customer should be able to do and what must hold when things go wrong. These expectations give the builder and the reviewer a common reference.",
    actions: [
      {
        title: "State the outcome",
        text: "Say who needs the change, why they need it and what they will observe. Leave implementation choices open wherever the outcome allows it.",
      },
      {
        title: "Choose the decisive cases",
        text: "Pair a normal example with a boundary case and a failure case. Ask the person who owns the behavior to settle any ambiguous result.",
      },
    ],
    example: {
      title: "Cancel a paid order before dispatch",
      text: "A customer wants to cancel their own order without calling support. The order can show a pending refund while money is in transit. A repeated cancellation must refer to the same refund.",
      artifact: `Own order, awaiting dispatch → Cancelled, refund pending
Order already dispatched    → Cancellation declined
Another customer's order    → Request denied
Same cancellation retried   → Existing refund status returned`,
    },
    handoff: "The team can describe success from the customer's point of view and tell which outcomes would make the change unacceptable.",
  },
  {
    id: "build",
    title: "Build & self-check",
    description: "Implement a small change and exercise its failure paths locally.",
    intro: "Give the agent a bounded piece of work with a clear stopping point. The engineer responsible for it should be able to explain each changed boundary and reproduce the important checks.",
    actions: [
      {
        title: "Follow the existing path",
        text: "Find a neighboring operation with the same ownership and failure modes. Make the smallest change that covers the agreed behavior, including what happens after a partial failure.",
      },
      {
        title: "Exercise the failure on purpose",
        text: "Interrupt the operation at the point of uncertainty and observe the result. If the agreed behavior requires a guarantee the system cannot provide, bring that question back to the owner.",
      },
    ],
    example: {
      title: "Retry a refund after a lost response",
      text: "Payments records a refund identity before contacting the provider. The agent simulates a successful refund whose response gets lost, then retries with the same identity inside the provider's retry window.",
      artifact: `Attempt 1   Provider accepts the refund. Response is lost.
Attempt 2   Payments resends the same refund identity.
Observed    One provider refund for the cancelled order.`,
    },
    handoff: "A focused change comes with the checks that ran, their observed results and any assumptions that need an independent challenge.",
  },
  {
    id: "verify",
    title: "Independent verification",
    description: "Challenge the change against the original intent and inspect the evidence.",
    intro: "An agent can write an implementation and a test that share the same mistaken assumption. A reviewer starts from the agreed behavior and seeks evidence that could expose that mistake.",
    actions: [
      {
        title: "Derive a fresh check",
        text: "Give the reviewer the intent, system boundaries and proposed change. Ask which plausible sequence could break a promise even if every existing test passes.",
      },
      {
        title: "Record what actually happened",
        text: "Use repeatable checks for crisp rules. A separate agent can suggest missing cases. An engineer examines unresolved findings and decides whether the evidence covers the risk.",
      },
    ],
    example: {
      title: "Race dispatch against cancellation",
      text: "The author checked orders that had already shipped. A reviewer asks what happens when dispatch begins during cancellation. They exercise both operations on the same order and inspect its final state and refund record.",
      artifact: `Dispatch wins       Shipped order, zero refund requests
Cancellation wins   Cancelled order, one refund request
Blocking outcome    A shipped order with a cancellation refund`,
    },
    handoff: "The review links each critical expectation to an observed result and identifies any uncertainty that the release owner needs to weigh.",
  },
  {
    id: "approve",
    title: "Risk-based approval",
    description: "Match the decision and the rollout conditions to the consequences of failure.",
    intro: "A small change can move real money. Use the affected customers, the cost of recovery and the strength of the evidence to decide who must approve it and how far it may go.",
    actions: [
      {
        title: "Identify the consequential decision",
        text: "Consider the worst plausible outcome and who can assess it. Give routine, reversible changes a light path. Escalate uncertain effects to someone who owns the affected system.",
      },
      {
        title: "Set conditions for exposure",
        text: "Record who accepts the remaining risk, what evidence allows a rollout and what would pause it. Readiness to merge and readiness to serve every customer are distinct decisions.",
      },
    ],
    example: {
      title: "Approve a limited refund rollout",
      text: "The payments owner reviews the lost-response and dispatch-race results. Because an issued refund is hard to reverse, the first release is limited to a small group with a named engineer watching it.",
      artifact: `Merge     Requires passing ownership, race and retry checks
Release   Payments owner approves the first customer group
Pause     Any confirmed duplicate refund stops expansion`,
    },
    handoff: "The release owner has a decision, a permitted scope and a clear condition for pausing further exposure.",
  },
  {
    id: "release",
    title: "Release & observe",
    description: "Expose the change gradually and verify the customer outcome in production.",
    intro: "Production tests assumptions that a controlled environment cannot fully reproduce. Start with a small group and watch the outcome all the way to its final side effect.",
    actions: [
      {
        title: "Measure completed work",
        text: "Pair service health with a signal that reflects what the customer received. Choose who will check that signal and when they will decide whether to expand.",
      },
      {
        title: "Prepare to recover in-flight work",
        text: "Pausing new traffic can limit further impact. Identify work already accepted and how its owner will reconcile it with the external system.",
      },
    ],
    example: {
      title: "Watch the refund reach the customer",
      text: "Cancellation requests return successfully, but some refunds stay pending past the expected confirmation window. The release owner pauses expansion and matches outstanding requests to provider records before deciding what to retry.",
      artifact: `Request signal    Cancellations accepted
Outcome signal    Refunds confirmed within the expected window
Recovery          Reconcile aged pending refunds by identity`,
    },
    handoff: "The team has an observed customer outcome, a rollout decision and a record of anything that required intervention.",
  },
  {
    id: "learn",
    title: "Close the loop",
    description: "Use production evidence to improve the next change at its source.",
    intro: "When reality differs from the expected behavior, find the earliest place that knowledge would have changed a decision. Update that part of the lifecycle while the evidence is fresh.",
    actions: [
      {
        title: "Locate the missed assumption",
        text: "Reconstruct one affected request. Ask whether the gap was in the architectural context, the stated intent, a check or the signals used during rollout.",
      },
      {
        title: "Make one durable correction",
        text: "Change the smallest rule or example that would catch a recurrence. Assign an owner and check whether the correction helps on the next release.",
      },
    ],
    example: {
      title: "Turn a delayed confirmation into a test",
      text: "The provider had issued the refunds. Some confirmations arrived after the orders had been reconciled manually. The team adds a case for late confirmation so a recovered order can safely receive the same news twice.",
      artifact: `Finding    A provider confirmation can arrive after reconciliation.
New case   Reconcile a refund, then deliver its late confirmation.
Expected   One confirmed refund, with no second payment action.`,
    },
    handoff: "Add the timing assumption to the Payments contract and carry the new case into the next verification pass.",
  },
];
