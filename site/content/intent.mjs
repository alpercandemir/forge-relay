export default {
  id: "intent",
  title: "Define intent",
  description: "Settle the observable outcomes before the implementation exists.",
  intro: "At 14:06 a customer opens a paid order and sees Cancel. At 14:07 the warehouse claims it. At 14:08 the customer presses the button. Which event decides what the customer sees? An intent that answers this question gives a reviewer something concrete to test.",
  startTitle: "Agree on the customer promise",
  startingPoint: "The order owner and fulfillment owner agree that cancellation is available until Orders commits dispatch. The Payments owner agrees the screen may show “refund pending” after cancellation. An accepted cancellation stops shipment immediately. It promises a refund, while confirming that money was issued requires evidence from Payments.",
  practiceTitle: "Write the cases before choosing the mechanism",
  actions: [
    {
      id: "describe-the-observable-outcome",
      title: "Separate acknowledgement from completion",
      text: "Give each observable state a meaning. “Cancelled” means this order can no longer be dispatched. “Refund pending” means the refund is owed and its outcome is unresolved. “Refund confirmed” means Payments has matched an issued provider refund to the cancellation. The customer can leave and return to see the current state.",
    },
    {
      id: "settle-the-dispatch-boundary",
      title: "Specify both orders of arrival",
      text: "Start two copies of the same eligible order. In one, let cancellation commit first. In the other, let dispatch commit first. Ask the owner to say which operation succeeds, which one is refused and whether a refund is due. An agent can choose a concurrency mechanism once both outcomes are settled.",
    },
    {
      id: "state-the-invariants",
      title: "Name the properties that every history must satisfy",
      text: "An accepted cancellation owes one refund. Repeating it can issue at most one transfer in total. A customer may act only on their own order. Record the states and counts a reviewer could inspect to detect any violation. Returns for goods already dispatched stay with the existing returns workflow.",
    },
  ],
  example: {
    title: "The second click reads the original result",
    text: "Cancellation wins, but the customer closes the browser before the acknowledgement arrives. They reopen the order and press Cancel again. This case separates a customer retry from a second request for money.",
    artifact: `Before retry     Order cancelled · original refund R17 pending
Repeat request   Same customer, same order, same cancellation
Customer sees    Cancelled · refund R17 pending
After confirmation, another visit shows R17 confirmed.`,
    interpretation: "The acceptance check can compare the refund identity and count transfers after confirmation. It works with different queue, storage or locking designs. Keep the approved case available to both builder and reviewer before either starts writing tests.",
  },
  decisions: {
    title: "What would make the expected outcome ambiguous?",
    cases: [
      {
        when: "The accepted example ends at a successful response.",
        response: "Ask fulfillment whether the order can still ship and Payments whether another transfer can be issued. Add an observable expectation for each affected record.",
      },
      {
        when: "The provider has accepted the request but a confirmation never arrived.",
        response: "Have the owner specify the pending state and who resolves it. Record the evidence required before the screen can display a confirmed refund.",
      },
    ],
  },
  handoffTitle: "The same cases for builder and reviewer",
  handoff: "Give both engineers the eligible case, the two competing transitions, the repeated request and a request from the wrong customer. A change to an expected outcome goes back to its owner before implementation continues.",
};
