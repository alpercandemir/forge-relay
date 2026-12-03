export default {
  id: "release",
  title: "Release & observe",
  description: "Expose the change gradually and verify the customer outcome in production.",
  intro: "A release gives the team its first chance to see whether a change keeps its promises under real conditions. Limit the first group to a size the team can help if the change goes wrong. Decide what evidence would justify inviting the next group.",
  startingPoint: "Start with the approved scope, the acceptance examples and the recovery plan. The release owner controls exposure. The Orders and Payments owners agree on how to follow an accepted cancellation from the customer's screen to the refund recorded by the provider.",
  practiceTitle: "Decide what would justify a wider rollout",
  actions: [
    {
      id: "choose-the-first-group",
      title: "Choose a group you can follow",
      text: "Pick an identifiable group and keep the existing cancellation path available to everyone else. Record when exposure began and which orders used the new path. Size the group around recovery capacity. Ten orders can still be too many if nobody is available to reconcile them.",
    },
    {
      id: "define-the-outcome-and-window",
      title: "Define a completed outcome and its time window",
      text: "For each accepted cancellation, look for a cancelled order, one refund for the correct amount and currency, and a matching customer-visible status. Give each order the agreed time for provider confirmation before counting it as overdue. Track younger pending orders separately so fresh traffic cannot hide an old backlog.",
    },
    {
      id: "plan-for-work-in-flight",
      title: "Keep a recovery path for accepted work",
      text: "Prepare a way to stop new orders entering the feature while continuing to process confirmations. An agent can help match outstanding refund identities to their original charges using a read-only extract. Payments checks the provider record and decides whether a retry is safe.",
    },
    {
      id: "compare-with-the-existing-path",
      title: "Check whether the change explains the difference",
      text: "Compare the new group with a similar group using the existing path over the same period. A provider slowdown can raise confirmation times for both. If delays cluster in the new path, follow a few affected requests to find where they diverge. Either finding helps the owner decide what can safely continue while the team investigates.",
    },
  ],
  example: {
    title: "Twenty cancellations in the first group",
    text: "Suppose the team agrees to investigate any cancellation still pending after ten minutes, based on its experience with this provider. At the review point all twenty accepted orders have had that long. The endpoint returned success for each request. The release owner checks what customers can actually see.",
    artifact: `Accepted cancellations old enough to assess    20
One correct refund and matching order status  18
Still showing a pending refund                 2
Provider lookup for those two charges          One matching refund each`,
    interpretation: "Payments can reconcile the two pending orders against the existing refunds. This sample establishes a delay in the status customers see. Provider records can confirm that a refund was issued. Bank posting times would need a separate source of evidence.",
  },
  decisions: {
    title: "Should the next group receive the change?",
    cases: [
      {
        when: "Requests succeed but refunds stay pending past the agreed window.",
        response: "Hold the current exposure. Have Payments reconcile aged records and Orders check the status customers see. Set a review time before inviting another group.",
        link: { href: "stages/learn/#reconstruct-the-sequence", text: "Reconstruct an affected order" },
      },
      {
        when: "Two provider refunds match the same cancellation.",
        response: "Stop admitting new cancellations through the feature. Keep confirmation processing active, identify every affected charge and give Payments ownership of recovery.",
      },
      {
        when: "The group meets the agreed checks and includes enough completed orders to assess.",
        response: "Record the observation window and any remaining uncertainty. The release owner can authorize the next agreed increment and repeat the comparison.",
      },
    ],
  },
  handoff: "Give the Orders and Payments owners the cohort, the observed outcomes, the exposure decision and any refund identities still awaiting reconciliation. They can use one affected order to trace where the expected behavior diverged.",
};
