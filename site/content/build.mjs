export default {
  id: "build",
  title: "Build & self-check",
  description: "Make one bounded change and test the interruption that could duplicate its effect.",
  intro: "Payments sends a refund. The provider issues it, but the reply gets lost. The restarted worker finds a pending refund with no transfer reference. Should it send the request again? The answer depends on what the provider still remembers.",
  startTitle: "Set the bounds of the first change",
  startingPoint: "Give the builder the agreed cases, the Orders and Payments contracts, and a local provider simulator. It may change the cancellation path and its checks. The engineer owns decisions about new permissions, changes to customer eligibility and stronger assumptions about the provider. Each would change the terms under which this work was approved.",
  practiceTitle: "Make the change survive an interruption",
  actions: [
    {
      id: "bound-the-first-change",
      title: "Ask for a plan with an observable finish",
      text: "The plan should name the state transition, the external effect and the record that proves each one. A useful finish for the lost-response case is one cancelled order, one local refund and one issued transfer after the worker restarts. The agent can stop once it can reproduce those observations and account for the remaining uncertainty.",
    },
    {
      id: "follow-an-existing-operation",
      title: "Close the gap between accepting and delivering work",
      text: "Use the existing mechanism that commits an accepted order change together with work due later. If the process dies between those operations, a cancelled order could quietly lose its refund. Check that a restart can recover the refund instruction and that a refused cancellation produces none.",
    },
    {
      id: "preserve-the-refund-identity",
      title: "Tie each cancellation to one logical refund",
      text: "Have Payments persist a unique association between the cancellation and its refund before sending. Concurrent deliveries must resolve to that same record. Keep the amount, currency and request identity with it. Replaying a request safely also depends on how the provider treats that identity at the time of replay.",
    },
    {
      id: "exercise-the-failure-boundaries",
      title: "Fail the response after the provider writes",
      text: "Program the simulator to issue a transfer and drop the reply. Interrupt Payments, resume from its stored record and inspect the simulator's transfers as well as the local ledger. A simulator that drops the request before issuing the transfer exercises a different failure and can conceal a duplicate refund.",
    },
  ],
  example: {
    title: "A local run the reviewer can reproduce",
    text: "Record the interruption point with the evidence. Here, the simulator honors the provider's documented replay rules, and its transfer log survives a restart of the Payments worker.",
    artifact: `Fixture        Paid order, accepted cancellation, refund identity R17
Interrupt      After provider records transfer P88, before local confirmation
Restart        Redeliver the original refund instruction to Payments
Check          R17 confirms P88 · one transfer for the original amount`,
    interpretation: "A passing local run checks the builder's code against the simulated contract. Give the reviewer the fixture and its assumptions so they can challenge the model or exercise the actual provider test environment.",
  },
  decisions: {
    title: "Which observation should stop the local loop?",
    cases: [
      {
        when: "The worker reconstructs a new refund identity after restart.",
        response: "Keep the failing case. Trace which stored association went missing and repair that boundary before trying another provider request.",
      },
      {
        when: "A local test passes only after weakening the eligibility check.",
        response: "Keep the original assertion and capture the failing sequence. The Orders owner must settle any proposed change to the dispatch rule.",
      },
    ],
  },
  handoffTitle: "A repeatable failure and a bounded claim",
  handoff: "Attach the change, the replay fixture and the observed order, refund and provider records. Flag the assumed provider behavior and any case still awaiting independent evidence.",
};
