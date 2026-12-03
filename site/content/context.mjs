export default {
  id: "context",
  title: "Architecture & context",
  description: "Locate the decision, its owner and the mechanism that protects it.",
  intro: "A customer asks to cancel an order. Orders can stop dispatch. Payments can return money. Before giving an agent the change, trace where each decision becomes durable and which identity has permission to make it.",
  startTitle: "Find the write that makes the decision final",
  startingPoint: "Start with one paid order awaiting dispatch. Ask the fulfillment engineer to locate the transition that commits it to shipping. Ask the Payments engineer to locate the record that proves a refund was issued. The order screen displays both facts. Following each one back to its writer reveals the service boundary.",
  practiceTitle: "Turn the shared rule into a project contract",
  actions: [
    {
      id: "prepare-the-project-brief",
      title: "Give the agent an entry point and a boundary",
      text: "Point it to the cancellation handler, the request accepted by Payments and one existing test of that interface. Before editing, ask it to identify the two records it expects to change and which service must change each one. A proposal to update both tables from Orders exposes a missing boundary in the brief.",
    },
    {
      id: "trace-the-state-changes",
      title: "Trace the competing writer",
      text: "Follow dispatch as well as cancellation. A cancellation handler can read “awaiting dispatch” just before a warehouse request claims the order. Locate the operation where Orders chooses the winning transition. If either writer can bypass that decision, the architecture cannot yet support the customer promise.",
    },
    {
      id: "enforce-service-ownership",
      title: "Check the permissions behind the diagram",
      text: "Translate the shared principle that services own their data into a local rule. Orders may submit a refund request. Only Payments may issue that refund or modify its ledger. A contract check can catch a malformed request. Database grants determine whether the caller can sidestep the interface entirely.",
    },
    {
      id: "record-external-guarantees",
      title: "Mark the edge of the team's authority",
      text: "Payments can guarantee that a cancellation receives one local refund identity. The provider sets the conditions under which replaying that identity returns the original transfer. Put the provider's replay window, lookup method and owner beside the interface contract so the builder knows where to stop guessing.",
    },
  ],
  example: {
    title: "An ownership rule that survives a new caller",
    text: "Review the permissions in a disposable copy of the system using the same service roles as production. The business rule should still hold if someone adds a second cancellation endpoint next week.",
    artifact: `Orders role     Commit a cancellation and its refund instruction     Allowed
Orders role     Write to the Payments refund ledger                  Denied
Payments role   Record the refund and its provider reference         Allowed`,
    interpretation: "This checks who may write each record. A separate acceptance case must establish whether the right customer requested the cancellation and whether dispatch had already won.",
  },
  decisions: {
    title: "Which gap requires an owner?",
    cases: [
      {
        when: "The documented boundary and a service's effective permissions disagree.",
        response: "Ask the data owner which callers rely on the extra access. Resolve the discrepancy before an agent builds a new workflow on it.",
      },
      {
        when: "Neither owner can identify the record that settles an uncertain refund.",
        response: "Record that as an open Payments decision. The change can expose a pending state while automatic resubmission waits for a documented recovery rule.",
      },
    ],
  },
  handoffTitle: "A boundary the intent can rely on",
  handoff: "Hand the change owner the two state owners, the permitted request, the enforced write restriction and the outstanding provider assumption. These are the facts available when defining what the customer can be promised.",
};
