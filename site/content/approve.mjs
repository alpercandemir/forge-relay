export default {
  id: "approve",
  title: "Risk-based approval",
  description: "Choose who may merge and who may release from the consequences of failure and the evidence available.",
  intro: "A one-line edit can correct a help article, change who may cancel an order or remove a required check from every future review. Start with the decision the edit affects and the work needed to recover if it is wrong.",
  startTitle: "Who can accept the remaining risk?",
  startingPoint: "The change owner brings the candidate revision, the independent findings and the first customer or system that could be affected. A domain owner judges the consequences. The release owner decides whether the team can detect a failure, stop new exposure and recover work already accepted. A small team may give both responsibilities to one engineer.",
  practiceTitle: "Choose the path the change actually needs",
  actions: [
    {
      id: "trace-the-consequence",
      title: "Classify the effect and its reach",
      text: "Identify the affected boundary, how far a bad outcome can spread and what a rollback would repair. A non-executable wording correction can follow the routine documentation policy. An ordinary business rule needs evidence from representative cases and an engineer who understands the behavior. Money movement, access decisions and changes to the review policy itself deserve their owners’ attention. If the affected callers are unknown, investigate before assigning a routine path.",
    },
    {
      id: "check-the-critical-evidence",
      title: "Apply the existing policy to this revision",
      text: "Read the required checks and approval rules from the version already in force. A fresh evaluator can identify additional risks, while the policy owner retains authority over the minimum conditions. If a required authorization case fails, record the exact unmet condition and its owner. Successful unrelated checks cannot justify releasing a path that lets one customer act on another customer’s order.",
    },
    {
      id: "set-release-authority",
      title: "Write down two permissions",
      text: "For merge, decide whether the candidate may enter the shared codebase. For release, record who can activate it, for which users, and what ends that permission. Before activation, background jobs must also respect the gate on starting new cancellations. Once orders have been accepted, pausing intake must still let their confirmations and recovery work finish. A review-policy edit may take effect as soon as it merges.",
    },
  ],
  example: {
    title: "Approve the first cancellation cohort",
    text: "On the corrected candidate the reviewer exercises both dispatch orderings. A request for another customer’s order is denied and both services’ records stay unchanged. Payments independently repeats the lost-response case in the provider’s test environment and observes one refund. An expired, uncertain request goes to reconciliation. Orders and Payments approve merging the inactive change. The release owner can start the pilot when Payments coverage is in place.",
    artifact: `Merge       Corrected candidate, cancellation disabled
Start       Pilot accounts only, with Payments coverage
Pause       First confirmed duplicate refund
Expand      Release owner reviews the pilot’s refund outcomes`,
    interpretation: "The pilot bounds the number of orders the team might have to repair. An issued refund survives a software rollback. Before expansion, the release owner must account for overdue pending refunds as well as completed ones.",
  },
  decisions: {
    title: "What if the required evidence is missing?",
    cases: [
      {
        when: "The candidate changes the policy used to classify itself.",
        response: "Apply the existing policy. Ask its owner to replay representative previously accepted and rejected changes under the proposal. Review what would newly pass before allowing the change to govern live work.",
      },
      {
        when: "The provider outcome is unknown after a retry.",
        response: "Withhold exposure to that path. Ask Payments for the provider record and the reconciliation behavior when the record cannot be found. Record who can reconsider the decision after an independent check.",
      },
    ],
  },
  handoffTitle: "The release authorization",
  handoff: "Give the release owner the reviewed revision, domain approvals, the permitted cohort and its entry and stop conditions. Name the engineer who can pause new work and the owner who will reconcile side effects already in flight.",
};
