export default {
  id: "verify",
  title: "Independent verification",
  description: "Test the change against its original promise and keep the evidence with the revision that produced it.",
  intro: "An agent can implement the wrong behavior and write a test that faithfully expects it. Give an independent reviewer the original intent, the system contract, the proposed change and permission to challenge the author’s assumptions.",
  startTitle: "What belongs in the pull request?",
  startingPoint: "The task records the promise made before coding. The pull request records the behavior that changed, the implementation decision that matters and the evidence collected on the candidate. Link the two. For each consequential claim, identify a run or an observation another engineer can inspect. Record a missing observation as an open question.",
  practiceTitle: "Build evidence that can challenge the author",
  actions: [
    {
      id: "choose-a-counterexample",
      title: "Give a fresh evaluator the original problem",
      text: "Have a reviewer or a separate agent read the accepted cases and trace the change without the builder’s conversation. Ask for a sequence that would expose a broken promise and the observation that would establish it. An agent may spot a race in the diff. Record that as a hypothesis until someone exercises the sequence or demonstrates that the two writes can coincide.",
    },
    {
      id: "observe-the-owning-system",
      title: "Choose an observation at the right boundary",
      text: "Use repeatable checks for claims with crisp outcomes. For cancellation, an order record can establish who won the transition. A provider record can establish how many refunds were issued. A successful response from Orders cannot establish either fact by itself. Keep the baseline checks and evaluator instructions under independent ownership so a candidate cannot weaken the conditions used to assess it.",
    },
    {
      id: "report-the-limits",
      title: "Keep each finding with the revision it evaluates",
      text: "Record the candidate, setup, expected result and observed records. Keep an untested dependency or a conclusion drawn from code reading visible. A new commit can invalidate both a successful run and a failure. Retain earlier findings as history, rerun the affected checks and ask the responsible engineer whether the new evidence resolves each finding.",
    },
  ],
  example: {
    title: "Race dispatch against cancellation",
    text: "An earlier candidate passed sequential tests but recorded a refund instruction after dispatch had already committed. On the corrected revision the reviewer pauses cancellation after its eligibility read, lets dispatch commit, then resumes cancellation. A fresh order exercises the opposite ordering. The reviewer inspects Orders’ committed records and counts distinct refund instructions. Repeated deliveries share one instruction identity.",
    artifact: `First commit   Dispatch record   Order state   Refund instructions
Dispatch       Present           Dispatched    0
Cancellation   Absent            Cancelled     1`,
    interpretation: "Both orderings now satisfy the ownership contract. These records establish what Orders instructed Payments to do. The retry case still needs its own observation at the provider boundary.",
  },
  decisions: {
    title: "Can the engineer close the finding?",
    cases: [
      {
        when: "CI passes and the evaluator reproduces a refund on a dispatched order.",
        response: "Block the candidate and return the observed records and interleaving to the builder. On the fix, run both orderings against the same expectations and preserve the old failure in the review history.",
      },
      {
        when: "A reviewer suspects a duplicate refund, but the environment only records requests.",
        response: "Record the suspicion and the missing provider observation separately. Ask Payments to establish the effect, or keep the money-movement decision open.",
        link: { href: "stages/approve/#decisions", text: "Weigh an unresolved release risk" },
      },
    ],
  },
  handoffTitle: "What the approving engineer receives",
  handoff: "Pass on the candidate revision, actual runs, unresolved findings and their owners. The engineer introducing the change should be able to explain the contested transition, reproduce the decisive check and help investigate the failure in production.",
};
