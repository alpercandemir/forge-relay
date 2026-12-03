export default {
  id: "release",
  title: "Release & observe",
  description: "Expose the change gradually and verify the customer outcome in production.",
  intro: "An accepted cancellation can still leave someone waiting for a refund. During a limited release, follow a customer promise far enough to decide whether the next group should receive the change.",
  startTitle: "Who is watching the first group?",
  startingPoint: "The release owner takes the approved scope, the candidate revision and the conditions that would stop exposure. Orders can pause entry to the new cancellation path. Payments can look up an issued refund and reconcile it. Arrange both before the first customer enters.",
  practiceTitle: "Give each production signal a decision",
  actions: [
    {
      id: "choose-the-first-group",
      title: "Choose a cohort you can recover",
      text: "Record who can enter, which revision they receive and when observation begins. Cap exposure at a number of orders the team can reconcile by hand if necessary. Everyone outside the pilot keeps the established path. A synthetic cancellation on an isolated account can tell you whether requests reach the right handler. If it never settles money, exclude it from the count of completed customer refunds. Extend observation while that evidence is missing.",
    },
    {
      id: "define-the-outcome-and-window",
      title: "Measure the promise at the age it comes due",
      text: "Count distinct accepted cancellations. For each one, check whether the order stopped before dispatch, exactly one correct refund was issued for the original charge, and the customer sees the corresponding status. Count refunds pending beyond the expected confirmation time and record the age of the oldest. A newly accepted order has yet to reach that window. Repeated requests for the same cancellation count once.",
    },
    {
      id: "compare-with-the-existing-path",
      title: "Separate customer symptoms from possible causes",
      text: "Compare customers on the new and existing paths over the same period where their orders and provider conditions are comparable. A rise in overdue refunds on both paths points toward a shared dependency. A rise confined to the pilot warrants tracing the new handoff. Request latency, provider errors and confirmation queue depth can explain a delay. Alert the owner when a customer outcome or a money invariant requires action.",
    },
    {
      id: "plan-for-work-in-flight",
      title: "Separate intake from recovery",
      text: "Pausing exposure stops new customers entering the feature. Keep callbacks and reconciliation active for work already accepted. Before any money movement is retried, Payments checks the original charge and refund identity at the provider. Rolling back the application leaves issued refunds in effect.",
    },
  ],
  example: {
    title: "The endpoint accepted every cancellation",
    text: "For this pilot, Orders and Payments agree to investigate any refund pending for ten minutes. They select this interval using the provider's normal timing. Twenty accepted cancellations have all reached that age. Two customers still see a pending refund. Payments finds one correct refund on each of those charges.",
    artifact: `Exposure decision   Hold the next group.
Payments action     Match the two existing refunds to their requests.
Orders check        Verify both orders now display “Refund confirmed.”
Next observation    Watch the delayed confirmations reach Payments.`,
    interpretation: "Reconciliation clears the two customer-visible delays. It does not establish why confirmation lagged or how the handler will react to a later delivery. Provider issuance also leaves the customer's bank posting time outside this observation.",
  },
  decisions: {
    title: "What evidence changes the release decision?",
    cases: [
      {
        when: "The pending count grows, or the oldest pending order keeps aging.",
        response: "Hold expansion and trace one aged order. Check the provider record, the confirmation queue and the customer view. Repeat the observation after existing work has had time to finish.",
        link: { href: "stages/learn/#reconstruct-the-sequence", text: "Reconstruct an affected order" },
      },
      {
        when: "Two issued provider refunds match a single cancellation.",
        response: "Stop new admissions through the feature immediately. Keep the outstanding work observable and give Payments ownership of affected-charge reconciliation.",
      },
      {
        when: "The agreed observation window passes with sufficient completed orders.",
        response: "Review duplicate counts, overdue records, manual interventions and any difference from the comparable group. If those results satisfy the agreed limits, the release owner can authorize the next increment.",
      },
    ],
  },
  handoffTitle: "Record the decision and outstanding work",
  handoff: "Record the revision, cohort, per-order observation window, comparison and reason to hold or expand. Assign every unresolved refund to Payments and give the next reviewer one linked trace that explains what the customer experienced.",
};
