export default {
  id: "intent",
  title: "Define intent",
  description: "Describe the outcome and agree on observable examples before coding.",
  intro: "A task called “add cancellation” leaves room for several reasonable implementations. One might display Cancelled as soon as the customer clicks. Another might wait until the money comes back. Settle the meaning of a successful request while those choices are still cheap to change.",
  startingPoint: "Bring the ownership map to the engineer leading the change and the person responsible for the customer experience. Include Payments when the wording promises something about money. Together, decide who may act, when eligibility ends and which outcome the customer can rely on immediately. Record unresolved questions alongside the examples they affect.",
  practiceTitle: "Write expectations a reviewer can use",
  actions: [
    {
      id: "describe-the-observable-outcome",
      title: "Describe what the customer can observe",
      text: "Name the customer, their goal and the facts already true when they act. Describe the order they will see afterward and any later signal that completes the workflow. A customer who cancels a paid order should know whether the parcel will ship and whether the refund is still pending.",
    },
    {
      id: "settle-the-dispatch-boundary",
      title: "Settle the condition between two outcomes",
      text: "Take a case that both owners could plausibly interpret differently. Here, the customer opens the order before dispatch but presses Cancel just as dispatch begins. Ask which recorded event decides the result. Once Orders commits either transition, the other one must be declined. The time the page was opened cannot settle the race.",
    },
    {
      id: "state-the-invariants",
      title: "State what must hold on every attempt",
      text: "Include retries, interruptions and unauthorized requests. Choose an observation for each promise. A repeat request can return the existing refund status. The corresponding payment records should still show at most one refund for the cancellation. Describe the behavior outside the scope too, such as returns after dispatch, so the agent knows where to stop.",
    },
  ],
  example: {
    title: "Cancel a paid order before dispatch",
    text: "The change owner agrees on the following cases with fulfillment and Payments. Refund pending is a valid customer-visible state. Confirmation means Payments has established that the provider issued the refund.",
    artifact: `Own order, cancellation wins  → Cancelled, refund pending
Dispatch already committed    → Declined, no refund requested
Another customer's order      → Denied, order and refund records untouched
Repeat accepted cancellation  → Current status of the same refund`,
    interpretation: "Give the cases to the builder and ask it to predict the outcome if a confirmation arrives late. If its answer introduces a new refund or blocks cancellation indefinitely, the parties still disagree about the promise. Resolve that disagreement before choosing how the two services will coordinate.",
  },
  decisions: {
    title: "Which promises still need an owner?",
    cases: [
      {
        when: "Support expects the screen to say Refunded immediately.",
        response: "Ask Payments what evidence confirms the transfer. Agree on the pending and confirmed wording with support before writing the customer-facing check.",
      },
      {
        when: "The examples say cancellation must be fast.",
        response: "Identify the wait that matters to the customer. If it is the time to acknowledge the cancellation, measure that separately from the time to confirm the refund. Ask the owner to choose a threshold when one is needed.",
      },
    ],
  },
  handoff: "Give the builder and independent reviewer the same approved cases, including the dispatch boundary and money invariant. Attach the customer wording and identify who can answer any question that changes a promised outcome.",
};
