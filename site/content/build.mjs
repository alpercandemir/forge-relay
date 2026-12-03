export default {
  id: "build",
  title: "Build & self-check",
  description: "Implement a small change and exercise its failure paths locally.",
  intro: "Give the agent a change small enough that its author can explain every new state and reproduce the important outcomes. For an order cancellation, that includes the moment the order stops being shippable and the point at which a refund becomes safe to retry.",
  startingPoint: "The responsible engineer gives the builder the accepted examples, the ownership map and a way to exercise the existing order and payment paths. Agree which parts may change. Identify the first assumption that would require a decision from another owner, such as a provider guarantee missing from the Payments contract.",
  practiceTitle: "Build one recoverable path through the system",
  actions: [
    {
      id: "bound-the-first-change",
      title: "Set a stopping point for the first change",
      text: "Ask the agent for a short plan naming the behavior it will change, the components it expects to touch and the observation that would show it is done. Give it room to choose the implementation within those boundaries. If its plan needs a new permission, a different owner or a change to an acceptance criterion, settle that decision with the responsible engineer first.",
    },
    {
      id: "follow-an-existing-operation",
      title: "Follow an existing operation before editing",
      text: "Find a comparable state transition and trace its request, persistence and recovery behavior. Use the service's existing way to commit an order change together with work that must be delivered later. If the process stops after accepting cancellation, the stored request should still tell Payments that a refund is due.",
    },
    {
      id: "preserve-the-refund-identity",
      title: "Carry one refund identity across attempts",
      text: "Have Payments record the logical refund before sending it and reuse the identity when the same cancellation arrives again. First check how the provider handles a replay. A locally stored identity survives a restart, while the provider may eventually forget an earlier request. The recovery path must account for both conditions.",
    },
    {
      id: "exercise-the-failure-boundaries",
      title: "Interrupt the path where the outcome is uncertain",
      text: "Run the accepted cases, then force a lost response after the provider has accepted a refund. Restart the worker and deliver the request again. Inspect the order state, local payment record and provider-side record. Save the inputs and observations so a reviewer can repeat the check without reconstructing the author's environment.",
    },
  ],
  example: {
    title: "Retry a refund after a lost response",
    text: "In a controlled test, Payments sends refund R17 for a cancelled order. The simulated provider accepts it, then drops the response. The engineer restarts Payments and replays the request while the provider still recognizes its identity.",
    artifact: `First attempt   Provider records R17. Response is lost.
After restart   Payments finds R17 and reuses its request identity.
Provider state  One issued refund for R17 after both attempts.
Local state     One refund record, confirmed against the provider result.`,
    interpretation: "This run exercises a restart and replay inside the provider's documented window. It leaves a different question for verification. If a worker resumes after that window, can Payments establish what happened before another transfer is authorized?",
  },
  decisions: {
    title: "When should the builder stop and ask?",
    cases: [
      {
        when: "An uncertain refund is older than the provider's replay window.",
        response: "Suspend automatic resubmission and look up the original transfer. If the available records cannot establish its outcome, assign reconciliation to Payments and keep the customer status pending.",
      },
      {
        when: "The local check passes only after weakening a dispatch assertion.",
        response: "Preserve the assertion and capture the failing sequence. Ask the order owner whether the implementation violates the agreed transition or the task needs a revised acceptance case.",
      },
    ],
  },
  handoff: "Give the independent reviewer a focused change, the exact failure sequence, observed records and the assumptions used by the provider simulation. Flag any case that still depends on evidence from another system.",
};
