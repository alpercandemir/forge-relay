export default {
  id: "overview",
  title: "Reflexive Engineering",
  navTitle: "Overview",
  href: "",
  group: "Framework",
  description: "An agent-assisted software lifecycle that learns from production.",
  lede: "An agent-assisted software lifecycle that learns from production. Five stages connect what a team promises users, how it verifies a change, and what it learns once people use it.",
  agreement: {
    title: "Four questions for each meaningful change",
    intro: "As implementation gets faster, teams need to be explicit about what would change their minds. Agents can implement and gather evidence within agreed limits. The team still owns the promise to users and the decision to release. Record the answers where the next engineer or agent will find them, such as the issue, pull request, or test suite.",
    questions: [
      { question: "What should someone be able to do?", answer: "Describe the outcome from the user’s perspective and name what must still hold. If the need is unclear, observe the existing workflow or run a small experiment before committing to behavior." },
      { question: "What would show we’re wrong?", answer: "Name an observation that would change the decision, then choose a check that can reveal it. For a refund, a successful API response can coexist with a duplicate transfer at the provider." },
      { question: "What happened in real use?", answer: "Agree on who will look, what they will measure, and when. Use what they observe to decide whether to continue, pause, or change the rollout." },
      { question: "What should the next change inherit?", answer: "When the evidence exposes a missing assumption, update the contract, test, or operating guidance where the next person will use it." },
    ],
  },
  references: [
    { author: "Chris Argyris", title: "Double Loop Learning in Organizations", url: "https://hbr.org/1977/09/double-loop-learning-in-organizations" },
    { author: "Fatih Arslan", title: "The Feedback Loops Behind Kubernetes", url: "https://planetscale.com/blog/the-feedback-loops-behind-kubernetes" },
    { author: "Chad Fowler", title: "The Spec Can Come Later", url: "https://chadfowler.com/regenerative-software/3mwlzitykzc27/" },
  ],
  inversions: [
    {
      num: "01",
      title: "Code is disposable; contracts are durable",
      from: "Treat source code as the primary permanent asset and patch it cautiously over time.",
      to: "Invest durability in boundaries, specifications, invariants, and verification harnesses. When implementation code tangles or drifts, tighten the spec and regenerate it cleanly.",
    },
    {
      num: "02",
      title: "Nested control loops, not a linear pipeline",
      from: "Treat software delivery as a sequence of gates that ends when a pull request merges.",
      to: "Run three feedback loops—local execution, independent verification, and production observation—that keep observed behavior aligned with intent.",
    },
    {
      num: "03",
      title: "Untrusted producer, trusted verifier",
      from: "Accept a green build where the same author wrote both the implementation and its tests.",
      to: "Separate code generation from a small, protected verification boundary. An agent that misunderstands a requirement can write passing tests for the wrong behavior.",
    },
    {
      num: "04",
      title: "Evidence and risk tiers over uniform diff review",
      from: "Require humans to inspect every line of every pull request regardless of blast radius.",
      to: "Match controls to blast radius and reversibility. Direct human judgment to intent, boundaries, high-risk invariants, and accountability rather than routine low-risk diffs.",
    },
  ],
  pillars: [
    { label: "Bounded autonomy", text: "Agents work within explicit architectural boundaries, retry budgets, and local harnesses." },
    { label: "Independent verification", text: "Protected checks and fresh evaluation challenge each candidate against original intent." },
    { label: "Risk-based supervision", text: "Human review focuses on intent, high-blast-radius changes, policy edits, and final ownership." },
    { label: "Continuous reconciliation", text: "Production behavioral signals feed back to fix the earliest upstream stage that missed an issue." },
  ],
};
