export default {
  id: "context",
  title: "Architecture & context",
  description: "Give the agent a map of the system and the boundaries it must respect.",
  intro: "A button labelled Cancel order looks like a small change. Behind it, two services make different promises. One can stop a parcel from shipping. The other can return money. An agent needs to know where each promise is made before it can propose a sensible change.",
  startingPoint: "Start with one request and an engineer who can follow it from entry to its last side effect. In a small application the whole path may sit inside one module. For this cancellation, bring the owners of Orders and Payments, their interface contract and a representative transaction. Compare the documented path with the writes that actually occur and the facts that survive a failure.",
  practiceTitle: "Map the decisions a change will touch",
  actions: [
    {
      id: "prepare-the-project-brief",
      title: "Give the builder a project brief it can check",
      text: "Point to the entry point for this workflow, the contract that governs it and one current check that exercises it. Ask the agent to trace the expected path and identify the first decision it has no authority to make. If it chooses the wrong owner, fix the brief or the stale contract before relying on the proposed edit.",
    },
    {
      id: "trace-the-state-changes",
      title: "Trace the state changes",
      text: "Follow an order from payment to dispatch. Locate the write that commits dispatch and the check that ties the order to its customer. Mark who can make each write. These details tell the builder where cancellation must compete with dispatch and where a customer's right to cancel can be checked.",
    },
    {
      id: "enforce-service-ownership",
      title: "Turn service ownership into a local rule",
      text: "A shared principle such as “each service owns its writes” becomes useful when an engineer can point to the permitted path. Orders sends a refund request to Payments. Payments alone updates refund records and contacts the provider. Restrict write access at that boundary and keep a contract check for the request that crosses it.",
    },
    {
      id: "record-external-guarantees",
      title: "Record where guarantees end",
      text: "Ask what happens if a refund succeeds and its response is lost. A durable refund identity lets Payments recognize its own work later. How long the provider recognizes a repeated request is a separate fact. Record the provider's documented guarantee, how to look up an uncertain outcome and who can resolve it.",
    },
  ],
  example: {
    title: "Who owns a cancellation?",
    text: "The team sketches the path for a paid order awaiting dispatch. They annotate each boundary with the decision it owns, so the agent can locate the work and the reviewer can spot an accidental change in ownership.",
    artifact: `Orders     Checks customer ownership and commits cancellation or dispatch
Handoff    An accepted cancellation carries a durable refund request
Payments   Tracks the refund identity and the provider's outcome
Recovery   Payments reconciles an uncertain refund against provider records`,
    interpretation: "This map explains who may act when two requests arrive together or a response goes missing. It leaves one question for the next stage. What should the customer see while Payments is still establishing the outcome?",
  },
  decisions: {
    title: "Where does the map need another decision?",
    cases: [
      {
        when: "Two components can each mark an order as dispatched.",
        response: "Trace both writers with the fulfillment owner and agree where dispatch becomes final. The cancellation rule needs a single authoritative decision.",
      },
      {
        when: "A refund timeout has no documented recovery path.",
        response: "Ask Payments which provider record can resolve the uncertainty. Record the owner and the lookup procedure before promising automatic retries.",
      },
    ],
  },
  handoff: "Give the change owner a short contract naming the state owners, allowed request path and recovery assumptions. They can now specify customer-visible behavior against boundaries both teams recognize.",
};
