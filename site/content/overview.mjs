export default {
  id: "overview",
  title: "Closed-Loop SDLC",
  navTitle: "Overview",
  href: "",
  group: "Framework",
  description: "An engineering handbook for building, verifying, and operating software with AI agents.",
  lede: "An agent opens a pull request and every test in the suite passes. What did those tests actually verify, what assumptions did the author bake into them, and who is accountable if it breaks in production? This handbook organizes agent-assisted delivery into five stages connected by three feedback loops.",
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
