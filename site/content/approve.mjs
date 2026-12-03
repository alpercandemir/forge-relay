export default {
  id: "approve",
  title: "Risk-based approval",
  description: "Match the decision and the rollout conditions to the consequences of failure.",
  intro: "Approval is a decision about who might be affected, what it would take to recover and how much uncertainty remains. The same team can safely give a routine wording change and a new money movement very different paths to production.",
  startingPoint: "The change owner brings the candidate revision, independent observations and open findings. Someone who owns the affected behavior judges the consequences of a mistake. The release owner judges whether the team can detect it, stop further exposure and recover work already accepted.",
  practiceTitle: "Decide what the evidence permits",
  actions: [
    {
      id: "trace-the-consequence",
      title: "Trace the consequence of one failure",
      text: "Follow a wrong decision through its side effects. Consider how many people could be affected before anyone notices and whether restoring the previous version repairs their state. A wording correction that only changes help text can use the team’s routine checks. A similar-sized change to an eligibility rule can alter who receives money.",
    },
    {
      id: "check-the-critical-evidence",
      title: "Weigh the evidence for the costly outcome",
      text: "For each serious failure, find the independent result that addresses it on the exact revision under review. Check the assumptions in the setup and whether the observation came from the system that owns the effect. If a mandatory condition fails, return that finding to its owner with a specific requirement for reconsideration.",
    },
    {
      id: "set-release-authority",
      title: "Separate permission to merge from permission to release",
      text: "Record whether the candidate may join the shared codebase and what customer exposure is allowed. A merge with exposure deferred is meaningful only if the new behavior stays inactive, including background jobs. Name who may start, pause and expand the release and what they need to observe first.",
    },
  ],
  example: {
    title: "Approve the first cancellation cohort",
    text: "The reviewer exercises both dispatch orderings and tries to cancel another customer’s order. The latter request is denied and both services’ records are unchanged. Payments independently repeats the lost-response case in the provider’s test environment and observes one refund. An expired, uncertain request goes to reconciliation. The owners approve merging the inactive change and permit a pilot when a Payments engineer is available.",
    artifact: `Merge       Candidate reviewed by Orders and Payments
Start       Pilot accounts only, with Payments coverage
Pause       First confirmed duplicate refund
Expand      Release owner reviews the pilot’s refund outcomes`,
    interpretation: "The pilot limits how many orders the team might need to repair. It cannot reverse a refund already issued. Before expansion, the release owner needs to account for pending pilot refunds as well as completed ones.",
  },
  decisions: {
    title: "Which decision fits the remaining uncertainty?",
    cases: [
      {
        when: "A routine change meets an established low-risk policy",
        response: "Use the pre-agreed approval path and retain its check results. Escalate if the actual change crosses a boundary the policy excludes, such as modifying permissions alongside help text.",
      },
      {
        when: "A credible duplicate-payment path is still open",
        response: "Withhold customer exposure. Ask Payments for a targeted reproduction or an enforceable limit that removes the unsafe path, then have an independent reviewer assess the new evidence.",
      },
    ],
  },
  handoff: "Give the release owner a recorded decision tied to the reviewed revision, the permitted cohort, the pause condition and the names of the people responsible for expansion and recovery.",
};
