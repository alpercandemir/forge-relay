export const terms = [
  {
    term: "Acceptance criterion",
    definition: "An observable condition that tells the team whether a change satisfies its intent. For a repeated cancellation, check the status returned to the customer and the number of refunds issued. A successful response alone leaves the second condition open.",
    stage: "intent", anchor: "describe-the-observable-outcome",
  },
  {
    term: "Architectural boundary",
    definition: "A limit on what a component owns or may change. Orders can ask Payments to issue a refund. Only Payments can record the result from the provider. Trace a write across that boundary to find whose contract and evidence the change depends on.",
    stage: "context", anchor: "enforce-service-ownership",
  },
  {
    term: "Bounded autonomy",
    definition: "The decisions an agent may make within a task and the conditions that require it to involve an engineer. An agent can choose how to implement an accepted state transition. Giving Orders permission to write payment records would change the ownership contract and needs a decision from its owners.",
    stage: "build", anchor: "bound-the-first-change",
  },
  {
    term: "Cohort",
    definition: "The identifiable group receiving a change during a rollout. Record which cancellations actually used the new path and when they entered it. That lets the release owner trace an outcome to the version and exposure decision that produced it.",
    stage: "release", anchor: "choose-the-first-group",
  },
  {
    term: "Deduplication window",
    definition: "The period during which a receiver guarantees that it can recognize a previously submitted operation. A refund identity can remain in the local database after the provider’s guarantee expires. At that point a worker with an uncertain outcome needs a lookup or reconciliation before it can safely send another request.",
    stage: "build", anchor: "preserve-the-refund-identity",
  },
  {
    term: "Idempotency",
    definition: "The property that repeating an operation has the same intended effect as performing it once. Two requests for the same cancellation may receive different status information as the refund progresses. They should still refer to the same refund and produce only one transfer.",
    stage: "build", anchor: "preserve-the-refund-identity",
  },
  {
    term: "Independent verification",
    definition: "An assessment derived from the agreed behavior by a reviewer or check that can challenge the builder’s assumptions. For a dispatch race, a reviewer can force each ordering and read the resulting order and refund records, even if the author tested only expressions of the rule in isolation.",
    stage: "verify", anchor: "observe-the-owning-system",
  },
  {
    term: "Invariant",
    definition: "A property that must hold across every permitted sequence of events. A single order cancellation can produce at most one refund. When writing a check, vary the timing of retries, restarts and confirmations and observe whether the property still holds.",
    stage: "intent", anchor: "state-the-invariants",
  },
  {
    term: "Observation window",
    definition: "The period you allow for an outcome to become observable before evaluating it. To check for overdue confirmations, count only orders old enough to have reached the agreed deadline. Keep newer pending orders visible as a separate group.",
    stage: "release", anchor: "define-the-outcome-and-window",
  },
  {
    term: "Progressive rollout",
    definition: "Releasing a change to a limited group and using its outcomes to decide whether to expand, pause or recover. Size the first group so the team can inspect affected orders and help customers if the change goes wrong.",
    stage: "release", anchor: "choose-the-first-group",
  },
  {
    term: "Reconciliation",
    definition: "Comparing records across systems to establish what happened and resolve differences. Payments can match a pending refund to a provider record using its identity, amount and currency, then update its local status without issuing another refund.",
    stage: "release", anchor: "plan-for-work-in-flight",
  },
  {
    term: "Residual risk",
    definition: "The risk that remains after verification and safeguards. A pilot might verify refund behavior for one provider while leaving other providers untested. The release owner can restrict exposure to the verified provider and record what evidence would justify expanding it.",
    stage: "approve", anchor: "set-release-authority",
  },
];
