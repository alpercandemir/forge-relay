export default {
  id: "learn",
  title: "Close the loop",
  description: "Use production evidence to improve the next change at its source.",
  intro: "Recovering a customer's order settles the immediate problem. A second piece of work remains. Identify what the team learned from the order, where an earlier decision depended on the missing information and how the next change will use it.",
  startingPoint: "Bring the original acceptance example, rollout decision and records for one affected order. Orders can explain the customer-visible state. Payments can explain the provider result and any manual recovery. Together they choose a sequence they can reconstruct with evidence.",
  practiceTitle: "Turn one production surprise into a reusable check",
  actions: [
    {
      id: "reconstruct-the-sequence",
      title: "Follow one order across the boundary",
      text: "Use the order, charge and refund identities to put requests, state changes and manual actions in order. Separate the time the provider issued the refund from the time Payments learned about it. Mark missing events as unknown. Similar timestamps alone cannot establish that two records describe the same refund.",
    },
    {
      id: "locate-the-missed-assumption",
      title: "Explain the failure and the gap that let it through",
      text: "Find the first observed departure from the expected behavior. Then read the acceptance example and independent check that covered this area. A handler might reject a valid late confirmation because the refund is already complete. A check that always delivers confirmation before reconciliation would miss that failure.",
    },
    {
      id: "check-the-correction",
      title: "Give the correction an owner and a trial",
      text: "Choose an owner with control over the relevant behavior. An agent can turn the timeline into a test using synthetic orders. The owner checks whether it reproduces the failure in the original implementation, then runs it against the proposed change. At the next rollout, record whether the same sequence occurred and what happened.",
    },
  ],
  example: {
    title: "A provider confirmation arrives after reconciliation",
    text: "Follow one of the two refunds that still showed as pending. Payments finds one matching provider refund and reconciles it. Later the original confirmation arrives. The handler expects a pending record, so it sends the completed refund back to the manual review queue.",
    artifact: `Minute 0     Provider issues refund R84 for the cancelled order.
Minute 12    Payments reconciles R84. Customer status becomes confirmed.
Minute 18    Confirmation for R84 arrives. A new review task opens.
Replay goal  One confirmed refund, no new task for a matching confirmation.`,
    interpretation: "The second task shows unnecessary recovery work. The provider record shows one refund. Payments adds a check for matching identity, amount and currency on a late confirmation. A conflicting amount must still reach a reviewer.",
  },
  decisions: {
    title: "Where should this finding change the next cycle?",
    cases: [
      {
        when: "Orders assumes Payments always gets immediate confirmation.",
        response: "Have both owners update the project contract with the possible event ordering and agree on the pending status customers will see. Carry that status into the next intent example.",
        link: { href: "stages/context/#record-external-guarantees", text: "Record the provider’s timing guarantee" },
      },
      {
        when: "The contract allows late delivery, but review covered only the usual order.",
        response: "Add the replay to independent verification. Keep a companion case with a mismatched amount so that clearing repeated confirmations cannot conceal a real discrepancy.",
        link: { href: "stages/verify/#choose-a-counterexample", text: "Design the independent check" },
      },
      {
        when: "The team is still manually checking a failure the replay now detects.",
        response: "Review recent examples with the person who performs the check. If the automated replay covers the original failure and the manual step contributes no further judgment, retire the duplicate work. Keep the production signal that would reveal a new variation.",
      },
    ],
  },
  handoff: "Payments owns the replay and links its results to the contract. At the next rollout, the release owner records how many late confirmations followed reconciliation, how many matched, and which needed review. If none occurred, retain the live check for the next group.",
};
