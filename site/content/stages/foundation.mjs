export default {
  id: "foundation",
  num: "01",
  title: "Foundation & Harness",
  loopTag: "Repo foundation · Shared across all loops",
  description: "Build a lightweight, evolving repo setup: discoverable context, cohesive modules, one repeatable verify command, and enforced boundaries.",
  lede: "A coding agent starts every session with zero tribal knowledge—only the files, permissions, and commands in the repo. You do not need a heavy upfront platform; start with a concise entry file, clear module boundaries, and one repeatable local verify command, then harden what breaks.",
  shift: {
    oldWay: "Architecture boundaries, domain rules, and run commands often lived in senior engineers’ heads, Slack threads, or stale wikis.",
    newFundamental: "An agent can only use what is discoverable and executable in the repo. Build a minimal foundation—context routing, cohesive modules for local reasoning, one verify command, and mechanical checks for rules that matter.",
  },
  figure: "foundation",
  repoDesign: {
    id: "repo-design",
    title: "Designing an Agent-Ready Repository",
    principle: "A repository should be easy for both humans and stateless agents to navigate, change in small pieces, and verify locally.",
    intro: "The repository is the shared, versioned working environment. Give contributors a clear entry point so they can find boundaries, make a scoped edit, and verify it without digging through hundreds of unrelated files.",
    disclaimer: "Illustrative layout — not a mandatory folder standard. Keep your stack’s native conventions and colocate tests or module docs where natural. The Starter Kit templates default to tests/protected/, contracts/, .github/, and agent-routed docs—remap those paths in CODEOWNERS and BASELINE_PATHS to match your repo.",
    tree: [
      { path: "project/", note: "Repository root (illustrative)", kind: "root" },
      { path: "├── AGENTS.md", note: "Short entry point and context router (protected)", kind: "policy" },
      { path: "├── README.md", note: "Purpose, setup, and quick start", kind: "entry" },
      { path: "├── docs/", note: "Durable shared knowledge", kind: "dir" },
      { path: "│   ├── architecture.md", note: "System map & boundaries (agent-routed, protected)", kind: "policy" },
      { path: "│   ├── domain.md", note: "Domain language & invariants (agent-routed, protected)", kind: "policy" },
      { path: "│   ├── conventions.md", note: "Engineering standards (agent-routed, protected)", kind: "policy" },
      { path: "│   ├── adr/", note: "Significant architectural decisions (protected)", kind: "policy" },
      { path: "│   ├── runbooks/", note: "Operational knowledge and recovery steps", kind: "doc" },
      { path: "│   └── public/", note: "External/user-facing docs (outside agent routing)", kind: "doc" },
      { path: "├── specs/", note: "Durable behavioral specs (when useful)", kind: "spec" },
      { path: "├── contracts/", note: "API, event, and domain contracts (protected)", kind: "policy" },
      { path: "├── src/", note: "Application implementation", kind: "code" },
      { path: "├── tests/", note: "Verification suites (protected + evolving)", kind: "dir" },
      { path: "│   ├── protected/", note: "Durable behavioral & invariant checks (CODEOWNERS-locked)", kind: "policy" },
      { path: "│   ├── unit/", note: "Local behavior (may evolve during refactoring)", kind: "test" },
      { path: "│   ├── integration/", note: "Component interactions", kind: "test" },
      { path: "│   ├── acceptance/", note: "Observable business outcomes", kind: "test" },
      { path: "│   └── architecture/", note: "Executable structural constraints", kind: "test" },
      { path: "├── harness/", note: "Fixtures, simulators, disposable local state", kind: "harness" },
      { path: "├── scripts/", note: "Repeatable engineering operations", kind: "harness" },
      { path: "├── .github/", note: "CI checks, CODEOWNERS, and review rules (protected)", kind: "policy" },
      { path: "└── Taskfile.yml", note: "Standard commands (or Makefile / package.json)", kind: "policy" },
    ],
    minimalTitle: "Compact starting point (small repository)",
    minimalIntro: "A small repo does not need fifteen directories. Start with five files and expand only when recurring friction justifies it:",
    minimalTree: `small-project/
├── README.md        # Purpose, setup, and verify command
├── AGENTS.md        # Concise context router and key constraints
├── src/             # Implementation organized around clear modules
├── tests/           # Repeatable automated checks
└── Makefile         # One predictable local verify command`,
    properties: [
      { label: "Discoverability", text: "One clear entry file routes humans and agents to setup, boundaries, and checks." },
      { label: "Scoped context", text: "Rules live beside the relevant module instead of piling up in one giant manual." },
      { label: "Executable checks", text: "Key invariants and conventions run locally with deterministic exit codes." },
      { label: "Clear ownership", text: "Code, contracts, and protected CI rules map to explicit owners." },
      { label: "Explicit boundaries", text: "Domain seams show up in contracts, modules, and runtime permissions." },
      { label: "Versioned memory", text: "Contracts, decisions, and routed references live in git—accessible across any model, agent, or session rather than trapped in private chat history." },
    ],
  },
  contextArchitecture: {
    id: "context-architecture",
    title: "Context routing and progressive disclosure",
    principle: "Keep global instructions short, and route agents to deeper docs only when a task touches that area.",
    intro: "Engineering knowledge belongs to the team and should remain accessible through the repository, independent of any model, agent, session, or vendor. When contracts, architectural decisions, verification commands, domain rules, and production lessons live in git—or are linked from it to authoritative external docs—teams can switch tools or models without relying on private conversation history. Treat AGENTS.md (or whatever entry file your tool reads) as a short map, not an encyclopedia, and point explicitly to module docs, contracts, and commands.",
    figure: "contextRouting",
    principles: [
      "Keep global rules short, stable, and actionable.",
      "Keep domain- and module-specific rules close to the relevant code.",
      "Route agents explicitly to deeper context instead of preloading every doc on every task.",
      "Maintain one authoritative source per rule; link to it instead of duplicating prose.",
      "Record critical decisions in git outside chat histories.",
      "Prefer executable checks (types, linters, tests) over prose whenever a rule can be enforced mechanically.",
      "Treat AGENTS.md and every engineering doc it routes agents to (architecture, domain, conventions, ADRs) as an executable instruction surface—protect them as Meta-changes with CODEOWNERS and never auto-merge them.",
      "Resolve conflicting rules with clear scope and your tool’s instruction precedence.",
    ],
    exampleLabel: "Example entry point — adapt to your stack",
    exampleTitle: "AGENTS.md (example context router)",
    exampleCode: `# Engineering context

- Start with README.md for setup and supported commands.
- Before changing a module, consult docs/architecture.md and its local guidance.
- For order or payment behavior, read docs/domain.md and the relevant contracts.
- Follow docs/conventions.md; prefer existing patterns over new abstractions.
- Run \`task verify\` before presenting a candidate change.
- Escalate changes that require modifying protected contracts or verification policy.`,
  },
  localReasoning: {
    id: "local-reasoning",
    title: "Agent-friendly architecture and local reasoning",
    principle: "Design code for local reasoning. An agent should not need to inspect the whole system to safely edit one module.",
    intro: "With coding agents, tight coupling stops being an abstract maintenance headache and becomes an immediate accuracy and context-window bottleneck. Every hidden dependency inflates the files an agent must read—and increases the odds of unintended cross-file regressions.",
    figure: "localReasoning",
    exampleNote: "Example: if changing one refund rule forces an agent to inspect dozens of unrelated files to predict side effects, the bottleneck is architectural coupling rather than model context length. Well-structured monoliths support local reasoning just as well as distributed services.",
    table: {
      caption: "Codebase properties that cut context cost for both humans and agents",
      headers: ["Property", "Practical payoff"],
      rows: [
        ["High cohesion", "Relevant behavior lives in one predictable place"],
        ["Loose coupling", "Change impact stays contained"],
        ["Explicit contracts", "Input/output boundaries are clear without reading callers"],
        ["Predictable conventions", "Existing patterns get reused instead of reinvented"],
        ["Purposeful abstractions", "Less indirection means fewer files to chase"],
        ["Explicit dependencies", "Impact analysis is fast and reliable"],
        ["Testable components", "Checks run fast against disposable state"],
        ["Local reasoning", "Safe changes do not demand whole-repo archaeology"],
      ],
    },
  },
  engineeringInterface: {
    id: "engineering-interface",
    title: "Standard command interface",
    principle: "Expose one small, predictable set of commands so every session builds and verifies the same way.",
    intro: "Humans and agents should invoke the same documented commands instead of guessing flags or test paths every session. Keep commands non-interactive where practical, with clear exit codes and actionable diagnostics.",
    commandsLabel: "Example command surface (Taskfile shown; Make, npm scripts, Gradle, or Cargo work equally well)",
    commands: [
      { cmd: "task setup", desc: "Prepare the local environment and dependencies" },
      { cmd: "task dev", desc: "Run the application locally against disposable state" },
      { cmd: "task build", desc: "Build the application and check compilation or types" },
      { cmd: "task test", desc: "Execute automated test suites" },
      { cmd: "task lint", desc: "Check formatting, conventions, and static rules" },
      { cmd: "task verify", desc: "Run the full local verification suite before opening a PR" },
      { cmd: "task reset", desc: "Reset disposable local state only (never shared data)" },
    ],
    notes: [
      "Use whatever task runner your repo already uses—Make, npm scripts, Taskfile, Gradle, or plain scripts.",
      "Scope reset commands strictly to disposable local fixtures or containers.",
      "Local verification gives fast inner-loop feedback; protected CI checks govern merge decisions.",
    ],
  },
  mechanics: [
    {
      id: "durable-vs-disposable",
      title: "Separate lasting structures from replaceable implementation",
      text: "Production-proven code has real value, so rewriting it is never a goal on its own. Put your lasting effort into module ownership, contracts, invariants, and verification harnesses. When boundaries and tests are solid, implementation code can be refactored or regenerated cleanly whenever doing so cuts complexity.",
      callout: {
        id: "deletion-test",
        title: "The Deletion Test",
        paragraphs: [
          "To spot critical behavior that exists only implicitly in code, ask: if this module needed to be replaced, could an engineer and an agent recover its critical behavior from contracts, invariants, tests, and recorded decisions? In a mature payment or order-processing module, currency rounding rules, idempotency behavior, refund limits, state transitions, and reconciliation paths often live only inside years of conditional branches.",
          "This is a diagnostic thought experiment, not an instruction to delete or rewrite working code. Existing implementation code remains a legitimate source of knowledge, complete regenerability is not a prerequisite for an agent-ready repo, and the focus is recovering critical behavior rather than reproducing every internal detail. When you do need to refactor or replace mature logic that fails this test, extract its critical behavior into checks or contracts first (the Extraction Rule); routine edits do not require this step.",
        ],
      },
      link: { href: "adoption/#extraction-rule", text: "See the Extraction Rule for mature codebases" },
    },
    {
      id: "guidance-vs-enforcement",
      title: "Move critical rules from prose into mechanical checks",
      text: "Docs explain intent and conventions; tooling enforces what is allowed to happen. A short AGENTS.md steers contributors fast, while high-impact rules—ownership seams, API compatibility, auth, secrets, and durable behavioral checks—belong in types, permissions, architecture tests, and protected CI. Protect checks according to the behavior they defend, not indiscriminately across every implementation-coupled test.",
    },
    {
      id: "engineer-the-harness",
      title: "Back your verify command with disposable fixtures",
      text: "Agent loops stall when tests are slow, flaky, or coupled to shared staging data. Pair your command interface with disposable fixtures, realistic failure simulators, and clean workspaces so every run gets fast, reproducible feedback.",
    },
  ],
  table: {
    caption: "Pair concise guidance with mechanical enforcement wherever mistakes are costly",
    headers: ["Expectation", "Guidance (steers intent)", "Enforcement (blocks violation)"],
    rows: [
      ["Respect module & data boundaries", "Architecture map & ownership notes", "Database role grants, network policies, architecture tests"],
      ["Preserve API & event compatibility", "Schema conventions & migration notes", "Contract tests & backward-compatibility checks"],
      ["Maintain tenant & auth isolation", "Security checklist & domain rules", "Authorization middleware, row-level controls, integration tests"],
      ["Control dependency sprawl", "Approved stack note", "Dependency allowlists, license & lockfile checks"],
      ["Protect secrets, durable checks & agent docs", "Contributor notes", "Secret scanning, CODEOWNERS & branch protection on CI, tests/protected/, contracts/, AGENTS.md, and agent-routed docs"],
    ],
  },
  example: {
    title: "Order cancellation: grounding ownership before coding",
    context: "Illustrative scenario (fictional walkthrough): before allowing customers to cancel paid orders, Orders and Payments expose routing, contracts, and enforced database boundaries.",
    artifact: `# Repository entry point (excerpt)
- Order state changes: read docs/architecture.md#order-lifecycle -> orders/cancellation/
- Refund requests: read contracts/refund-request/ before editing producer or consumer
- Local verification: run task verify -- cancellation (disposable provider simulator)
- Protected paths: .github/, tests/protected/, contracts/, AGENTS.md, docs/architecture.md, docs/domain.md, docs/conventions.md (CODEOWNERS-enforced)

# Enforced database roles (verified in disposable env)
Orders role    -> write orders & refund_instructions   [ALLOWED]
Orders role    -> write payments.refund_ledger         [DENIED]
Payments role  -> write payments.refund_ledger         [ALLOWED]`,
    reading: "Any fresh engineer or agent immediately sees where to work, which contract governs the handoff, how to run a local check, and which boundary cannot be crossed even by mistake.",
  },
  failures: [
    {
      when: "Critical rules live only in markdown prose",
      response: "Under retry pressure, agents drift past soft instructions. Promote high-impact rules (ownership, compatibility, auth, secrets) into automated checks or runtime permissions.",
    },
    {
      when: "AGENTS.md grows into a sprawling catch-all manual",
      response: "Bloated instructions waste context and go stale fast. Keep the entry file short, route by task to module docs, and prune stale lines regularly.",
    },
    {
      when: "Local checks depend on shared staging state or manual resets",
      response: "Fix the fixture before scaling agent autonomy. Flaky local state turns inner loops into noise and hides concurrency or restart bugs.",
    },
  ],
  exit: "A fresh engineer or agent can clone the repo, locate the relevant module and contract fast, run one repeatable local verify command against disposable state, and hit a hard check on boundary violations. Start minimal and grow the repo foundation as real work exposes gaps.",
  exitLink: { href: "adoption/#bootstrapping", text: "See greenfield and existing-project bootstrapping" },
};
