export const terms = [
  { term: "Acceptance criterion", definition: "An observable condition that tells a team whether a change satisfies its intent. For cancellation, one criterion is that retrying a request returns the existing refund status.", stage: "intent" },
  { term: "Architectural boundary", definition: "A limit on what a component owns or may change. Orders can request a refund through Payments. Payments owns the refund record.", stage: "context" },
  { term: "Bounded autonomy", definition: "The decisions an agent may make within a task, together with the conditions that require it to stop and involve an engineer.", stage: "build" },
  { term: "Idempotency", definition: "The property that repeating an operation has the same intended effect as performing it once. A repeated refund request should result in one refund.", stage: "build" },
  { term: "Independent verification", definition: "An assessment derived from the agreed behavior by a reviewer or check that can challenge the builder’s assumptions.", stage: "verify" },
  { term: "Invariant", definition: "A property that must hold across every permitted sequence of events. A single order cancellation can produce at most one refund.", stage: "intent" },
  { term: "Progressive rollout", definition: "Exposing a change to a limited group, observing the outcome, then deciding whether to expand, pause, or recover.", stage: "release" },
  { term: "Reconciliation", definition: "Comparing records across systems to establish what actually happened and resolve differences. A payments engineer can match pending refunds to provider records by identity.", stage: "release" },
  { term: "Residual risk", definition: "The risk that remains after verification and safeguards. An accountable owner uses it to set the conditions for release.", stage: "approve" },
];
