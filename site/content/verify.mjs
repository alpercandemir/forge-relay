export default {
  id: "verify",
  title: "Independent verification",
  description: "Challenge the change against the original intent and inspect the evidence.",
  intro: "A builder can misread a requirement and write passing tests for that reading. An independent reviewer starts with a fresh question. What result would convince us that this change breaks a promise to a customer?",
  startingPoint: "Give the reviewer the agreed examples, the system boundaries, the candidate revision and the builder’s results. An engineer or a second agent can design the challenge. The engineer who owns the behavior settles ambiguous expectations and decides which gaps matter.",
  practiceTitle: "Build a check from the promise",
  actions: [
    {
      id: "choose-a-counterexample",
      title: "Choose a case that could disprove the claim",
      text: "Write an expected outcome from the intent before inspecting the implementation. Look for a plausible condition the author’s checks leave open, such as two requests crossing, a lost acknowledgement or a caller acting on stale data. Pick the case with the greatest consequence if the team is wrong.",
    },
    {
      id: "observe-the-owning-system",
      title: "Observe the system that owns the fact",
      text: "Identify a record that would reveal a wrong outcome even if the request returned success. When two operations compete, control the order in which each can commit. Exercise both orderings, let queued work finish and inspect the durable effects. Repeatedly sending two requests together may exercise the same ordering every time.",
    },
    {
      id: "report-the-limits",
      title: "Record observations and limits",
      text: "Attach the revision, setup and observations to each claim. Distinguish what ran, what a reviewer inferred from reading the code and what nobody exercised. A result against a simulated dependency answers a narrower question than a result observed at the external boundary.",
    },
  ],
  example: {
    title: "Race dispatch against cancellation",
    text: "Orders owns both decisions. A reviewer pauses cancellation after it reads an eligible order, lets dispatch commit, then resumes cancellation. With a fresh order the reviewer gives cancellation the first commit. In each run they inspect the committed order and dispatch records and count distinct refund instructions recorded by Orders. Several deliveries of the same instruction share one identity.",
    artifact: `First commit   Dispatch record   Order state   Refund instructions
Dispatch       Present           Dispatched    0
Cancellation   Absent            Cancelled     1`,
    interpretation: "These observations cover both commit orderings for this candidate. Counting a refund request establishes what Orders asked Payments to do. A separate check at the provider boundary must show what happens if Payments sends that request again.",
  },
  decisions: {
    title: "What should happen to an unresolved finding?",
    cases: [
      {
        when: "A shipped order also produced a refund request",
        response: "Return the failing sequence and its records to the builder. After a fix, rerun that sequence and the opposite ordering on the new revision. Keep the original expectation so a change to the test is visible.",
      },
      {
        when: "The environment cannot reproduce one ordering",
        response: "Mark that ordering untested and explain why it matters. Ask the state owner for a way to control or inspect the contested transition. Carry the gap forward explicitly if verification ends before it is resolved.",
        link: { href: "stages/approve/#decisions", text: "Weigh an unresolved release risk" },
      },
    ],
  },
  handoff: "Give the approval owner the candidate revision, observations for each critical promise and any untested conditions. Identify the person who can resolve each open question.",
};
