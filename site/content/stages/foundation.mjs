export default {
  id: "foundation",
  num: "01",
  title: "Foundation & Harness",
  loopTag: "Durable substrate · Shared across all loops",
  description: "Locate ownership, enforce boundaries mechanically, and provide a fast local harness before coding starts.",
  lede: "A customer asks to cancel an order. Orders can stop dispatch; Payments can return money. Before handing the change to an agent, trace where each decision becomes durable, which identity has permission to write it, and how a contributor can run a check locally without touching shared environments.",
  shift: {
    oldWay: "Architectural boundaries and conventions often lived in senior engineers' heads and pull-request comments. Humans absorbed them slowly enough for reviewers to catch drift.",
    newFundamental: "An agent starts each task with only the files, permissions, and checks it can reach. Store boundaries, contracts, and decision history in version control, enforce critical limits mechanically, and provide a disposable local harness.",
  },
  figure: "foundation",
  mechanics: [
    {
      id: "durable-vs-disposable",
      title: "Separate what must survive from what can be regenerated",
      text: "Treat implementation code as derived and replaceable. Put permanent engineering effort into the structures that define the system: domain ownership, interface schemas, invariants, architectural decisions, and baseline tests. A module with clean boundaries and strong contract tests can be rewritten or replaced safely; a tangled module with no clear boundary cannot.",
    },
    {
      id: "guidance-vs-enforcement",
      title: "Distinguish guidance from enforcement",
      text: "Documentation describes what should happen; enforcement determines what is allowed to happen. A lightweight manifesto and project entry file (such as an AGENTS.md or repository map) orient contributors quickly, but rules with real blast radius must be enforced deterministically through types, permissions, architecture tests, and policy checks.",
    },
    {
      id: "engineer-the-harness",
      title: "Engineer the local harness, not just the docs",
      text: "Autonomy fails when feedback is slow, flaky, or depends on shared staging environments. Pair every editable boundary with disposable fixtures, realistic failure simulators, and fast local verification commands. Keep verification definitions and policy files under independent ownership so a coding session cannot edit the rules to pass.",
    },
    {
      id: "repo-native-context",
      title: "Keep context structured, task-routed, and isolated",
      text: "Store architectural maps, domain vocabulary, conventions, and decision records (ADRs) in the repository—not scattered across chat threads. Route contributors by task to the exact files and checks they need instead of dumping every rule into one giant prompt. Provide isolated workspaces (such as clean branches or worktrees with disposable data) so parallel agents never collide on shared state.",
    },
  ],
  table: {
    caption: "Pair lightweight guidance with deterministic enforcement wherever possible",
    headers: ["Engineering expectation", "Guidance (steers intent)", "Enforcement (blocks violation)"],
    rows: [
      ["Respect service & data boundaries", "Architecture map & ownership table", "Database role grants, network policies, architecture tests"],
      ["Preserve API & event compatibility", "Schema conventions & migration notes", "Contract tests & automated backward-compatibility checks"],
      ["Maintain tenant & auth isolation", "Security checklist & domain rules", "Authorization middleware, row-level controls, integration tests"],
      ["Control dependency proliferation", "Approved stack & simplicity principle", "Dependency allowlists, license & lockfile policies"],
      ["Protect secrets & review rules", "Contributor guidelines", "Secret scanning, CODEOWNERS & branch protection on CI/specs"],
    ],
  },
  example: {
    title: "Order cancellation: grounding ownership before coding",
    context: "A team prepares to let customers cancel paid orders before dispatch. Two domains touch the workflow: Orders and Payments.",
    artifact: `# Repository entry point (excerpt)
- Order state changes: read docs/architecture.md#order-lifecycle -> orders/cancellation/
- Refund requests: read contracts/refund-request/ before editing producer or consumer
- Local verification: run ./check cancellation --fixture disposable-provider
- Protected paths: contracts/, tests/acceptance/, .ci/ (require domain owner review)

# Enforced database roles (verified in disposable env)
Orders role    -> write orders & refund_instructions   [ALLOWED]
Orders role    -> write payments.refund_ledger         [DENIED]
Payments role  -> write payments.refund_ledger         [ALLOWED]`,
    reading: "Any fresh engineer or agent immediately sees where to work, which contract governs the handoff, how to run a local check with disposable state, and which boundary cannot be crossed even by mistake.",
  },
  failures: [
    {
      when: "Rules exist only in prose documents",
      response: "Under retry pressure, agents drift past soft instructions. Promote high-impact rules (ownership, compatibility, auth, secrets) into automated checks or runtime permissions.",
    },
    {
      when: "Context files grow into massive catch-all manuals",
      response: "Bloated instructions waste context and go stale fast. Keep the entry file short and route by task to authoritative modules, contracts, and runnable checks.",
    },
    {
      when: "Local checks require shared staging state or manual resets",
      response: "Fix the fixture before scaling agent autonomy. Unreliable environments turn local loops into noise and hide concurrency or restart bugs.",
    },
  ],
  exit: "A fresh contributor—human or agent—can open a clean checkout, locate the owning module and contract in under two minutes, run a deterministic local check against disposable state, and hit a hard error if they attempt an unauthorized boundary write.",
};
