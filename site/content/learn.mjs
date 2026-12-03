export default {
  id: "learn",
  title: "Close the loop",
  description: "Use production evidence to improve the next change at its source.",
  intro: "A refund can reach the right state and still generate a second round of manual work. Find the sequence that produced the surprise, then change the earliest decision where the team could reasonably have anticipated it.",
  startTitle: "Bring the incident and its original expectations",
  startingPoint: "Bring an affected order, the provider result, the state shown to the customer and any support or review work that followed. Include the original contract and acceptance cases. Orders owns the customer view. Payments owns the refund history and can establish whether money moved.",
  practiceTitle: "Find where one known fact would have changed the work",
  actions: [
    {
      id: "reconstruct-the-sequence",
      title: "Distinguish event time from observation time",
      text: "Follow a single order, original charge and refund identity. Align provider issuance, local receipt, customer-visible status and operator actions. A missing confirmation only tells you what Payments had heard by that moment. Mark uncertain ordering explicitly when clocks disagree. Remove customer details before turning the sequence into a repeatable example.",
    },
    {
      id: "locate-the-missed-assumption",
      title: "Explain both the behavior and the missed opportunity",
      text: "For refund R84, the handler sent a late confirmation to a person because the record had already been reconciled. That explains the extra review. Now read the expectations available to the builder. They allowed a pending refund and ruled out a second payment, yet left the disposition of a matching late event open. Fixing the handler alone leaves the next implementation guessing.",
    },
    {
      id: "check-the-correction",
      title: "Test the rule and its neighboring exception",
      text: "Have Payments replay the observed order of events with synthetic records. First show how the original handler reopens review. Then exercise the correction with the same identity, amount and currency. Change the amount in a second replay and require investigation. A rule that discards every late message could hide a real financial discrepancy.",
    },
  ],
  example: {
    title: "A confirmation arrives after manual recovery",
    text: "At minute twelve, an engineer established that R84 had been issued and reconciled it. Six minutes later the provider's matching confirmation landed. The customer still had one correct refund, while Payments gained an unnecessary review task. The team adds an acceptance case for the work a late event is allowed to create.",
    artifact: `Given       R84 has already been matched to its charge and confirmed.
Matching    Keep it confirmed. Acknowledge delivery. Open no new task.
Conflict    Preserve the existing refund. Route the difference to Payments.`,
    interpretation: "The revised example gives the builder a terminal state and the reviewer two distinct outcomes to challenge. On the next release, count matching late deliveries eligible for this rule, how many reopened review and how many genuine discrepancies reached an owner.",
  },
  decisions: {
    title: "What should the team keep after the correction?",
    cases: [
      {
        when: "The trace contradicts an ownership or timing assumption.",
        response: "Ask the two service owners to revise the contract at their boundary. Carry the specific consequence into the next acceptance example. A team-wide rule would add little for a provider-specific constraint.",
        link: { href: "stages/context/#record-external-guarantees", text: "Record the provider’s timing guarantee" },
      },
      {
        when: "The contract and intent were clear, but checks never replayed this ordering.",
        response: "Give the independent reviewer the failing sequence and the expected durable records. Include the conflicting-value case to exercise the point at which a human should intervene.",
        link: { href: "stages/verify/#choose-a-counterexample", text: "Design the independent check" },
      },
      {
        when: "A new alert or review rule mostly sends matching confirmations to people.",
        response: "Sample the findings with the Payments owner. Track confirmed discrepancies and minutes spent on needless review. Narrow or retire a duplicate control when the replay covers its original purpose and production observations support the change.",
      },
    ],
  },
  handoffTitle: "Check whether the correction helped",
  handoff: "Payments owns the acceptance example and paired replay. At the next cohort review, the release owner reports eligible events, unnecessary review tasks and detection time for real conflicts. A cohort with no matching late events leaves the production result open.",
};
