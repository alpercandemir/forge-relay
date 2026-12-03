export default {
  id: "foundation",
  num: "01",
  title: "Foundation & Harness",
  loopTag: "Durable substrate · Shared across all loops",
  description: "Build a minimum viable, evolving foundation: discoverable context, local reasoning, repeatable commands, and enforced boundaries.",
  lede: "A customer asks to cancel an order. Orders can stop dispatch; Payments can return money. You do not need a heavy upfront platform before starting—begin with a minimum viable foundation that lets any human or agent locate context, reason locally inside clear boundaries, and run repeatable checks against disposable state, then evolve it through delivery.",
  shift: {
    oldWay: "Modularity, documentation, and local test suites already mattered, yet architectural boundaries and run commands frequently lived in senior engineers’ heads or scattered PR threads.",
    newFundamental: "An agent starts each task with only the files, permissions, and executable checks it can reach. Establish a minimum viable, continuously evolving foundation: discoverable versioned context, local reasoning boundaries, repeatable commands, and mechanical enforcement for high-impact rules.",
  },
  figure: "foundation",
  repoDesign: {
    id: "repo-design",
    title: "Designing an Agent-Ready Repository",
    principle: "A repository should be designed not only for humans to maintain, but also for agents to understand, navigate, modify, and verify safely.",
    intro: "The repository is the shared, versioned working environment for humans and agents. It should expose enough structure for a contributor to discover relevant context, understand boundaries, make a bounded change, and verify it without unnecessary archaeology.",
    disclaimer: "Illustrative layout — not a mandatory folder standard. Some projects colocate tests, contracts, or guidance beside modules; monorepos often use nested context; established repositories should retain their native conventions. Add artifacts only when the need becomes real.",
    tree: [
      { path: "project/", note: "Repository root (illustrative)", kind: "root" },
      { path: "├── AGENTS.md", note: "Agent entry point and context routing", kind: "entry" },
      { path: "├── README.md", note: "Purpose, setup, and quick start", kind: "entry" },
      { path: "├── docs/", note: "Durable shared knowledge", kind: "dir" },
      { path: "│   ├── architecture.md", note: "System map, boundaries, dependencies", kind: "doc" },
      { path: "│   ├── domain.md", note: "Domain language and business invariants", kind: "doc" },
      { path: "│   ├── conventions.md", note: "Engineering standards and patterns", kind: "doc" },
      { path: "│   ├── adr/", note: "Significant architectural decisions", kind: "doc" },
      { path: "│   └── runbooks/", note: "Operational knowledge and recovery steps", kind: "doc" },
      { path: "├── specs/", note: "Durable behavioral specifications (when useful)", kind: "spec" },
      { path: "├── contracts/", note: "API, event, and domain contracts", kind: "spec" },
      { path: "├── src/", note: "Application implementation", kind: "code" },
      { path: "├── tests/", note: "Layered verification suites", kind: "dir" },
      { path: "│   ├── unit/", note: "Local behavior", kind: "test" },
      { path: "│   ├── integration/", note: "Component interactions", kind: "test" },
      { path: "│   ├── acceptance/", note: "Observable business outcomes", kind: "test" },
      { path: "│   └── architecture/", note: "Executable structural constraints", kind: "test" },
      { path: "├── harness/", note: "Fixtures, simulators, disposable local environments", kind: "harness" },
      { path: "├── scripts/", note: "Repeatable engineering operations", kind: "harness" },
      { path: "├── .github/", note: "Example: CI, ownership, and review policies", kind: "policy" },
      { path: "└── Taskfile.yml", note: "Example: standard engineering commands", kind: "policy" },
    ],
    minimalTitle: "Compact starting point (small repository)",
    minimalIntro: "A small project does not need fifteen directories. Start with five essentials and expand only when recurring friction justifies it:",
    minimalTree: `small-project/
├── README.md        # Purpose, setup, and verification command
├── AGENTS.md        # Concise context router and key constraints
├── src/             # Implementation organized around clear modules
├── tests/           # Repeatable automated checks
└── Makefile         # Example: one standard verify command`,
    properties: [
      { label: "Discoverability", text: "A clear starting point routes humans and agents to setup, boundaries, and checks." },
      { label: "Scoped context", text: "Guidance lives close to the relevant domain or module rather than in one oversized manual." },
      { label: "Executable verification", text: "Expected behavior and key constraints can be checked locally with deterministic commands." },
      { label: "Clear ownership", text: "Code, contracts, and protected policies map to explicit accountable owners." },
      { label: "Explicit boundaries", text: "Interfaces and domain seams are visible in contracts, modules, and runtime permissions." },
      { label: "Versioned knowledge", text: "Important decisions and invariants live in source control, not ephemeral chat sessions." },
    ],
  },
  contextArchitecture: {
    id: "context-architecture",
    title: "Context architecture and progressive disclosure",
    principle: "Context should be discoverable, scoped, versioned, and loaded on demand.",
    intro: "An entry point such as AGENTS.md (or whatever equivalent file an agent tool reads) should act as a map, not an encyclopedia. Simply placing a file in a repository does not guarantee that an agent will find or load it. Explicit links to architecture docs, contracts, and module-level notes help direct retrieval, while automatic file discovery and instruction precedence depend on the specific tool in use.",
    figure: "contextRouting",
    principles: [
      "Keep global rules short, stable, and actionable.",
      "Keep domain- and module-specific context close to the relevant code when appropriate.",
      "Route agents explicitly to deeper context instead of preloading every document on every task.",
      "Maintain one authoritative source for each important rule; link to it rather than duplicating it.",
      "Capture critical decisions in versioned repository records outside chat histories and ephemeral sessions.",
      "Keep documentation synchronized with real behavior, and prefer executable constraints whenever feasible.",
      "Define applicable scope clearly and resolve conflicting instructions using documented project rules alongside the tool’s supported instruction hierarchy.",
    ],
    exampleLabel: "Illustrative entry point — not a mandatory template",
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
    principle: "Design software for local reasoning. An agent should not need to understand the entire system to safely change one part of it.",
    intro: "Cohesion, loose coupling, and explicit interfaces are established software engineering disciplines—not new inventions. Agents increase their payoff because codebase structure directly shapes the operating environment: every hidden dependency inflates the context a human or agent must gather to make a safe change.",
    figure: "localReasoning",
    exampleNote: "Illustrative scenario: if implementing a small refund rule requires inspecting 150 unrelated files to predict side effects, the bottleneck is often architectural coupling rather than model context length alone (the number is illustrative, not a benchmark). Well-structured monoliths and modular services can both support local reasoning; microservices are not inherently more agent-friendly.",
    table: {
      caption: "Architectural properties that reduce context cost for both humans and agents",
      headers: ["Property", "Practical benefit"],
      rows: [
        ["High cohesion", "Relevant behavior is easier to discover"],
        ["Loose coupling", "Change impact is contained"],
        ["Explicit contracts", "Boundaries and expected behavior are understandable"],
        ["Predictable conventions", "Existing patterns can be reused"],
        ["Limited, purposeful abstractions", "Unnecessary reasoning and navigation are reduced"],
        ["Explicit dependencies", "Impact analysis becomes easier"],
        ["Testable components", "Verification can be scoped and repeated"],
        ["Local reasoning", "A bounded change does not demand exhaustive system context"],
      ],
    },
  },
  engineeringInterface: {
    id: "engineering-interface",
    title: "Standard engineering interface",
    principle: "Every repository should expose a small, predictable, and executable engineering interface.",
    intro: "Humans and agents should invoke the same documented, repeatable commands instead of rediscovering how to build, run, lint, or verify the project in every session. Commands should be non-interactive where practical and return clear exit codes and actionable diagnostics.",
    commandsLabel: "Illustrative command surface (Taskfile shown; Make, npm scripts, Gradle, or shell scripts work equally well)",
    commands: [
      { cmd: "task setup", desc: "Prepare the local environment and dependencies" },
      { cmd: "task dev", desc: "Run the application locally against disposable state" },
      { cmd: "task build", desc: "Build the application and check compilation or types" },
      { cmd: "task test", desc: "Execute automated test suites" },
      { cmd: "task lint", desc: "Check formatting, conventions, and static rules" },
      { cmd: "task verify", desc: "Run the documented local verification checks" },
      { cmd: "task reset", desc: "Reset disposable local state only (never shared or valuable data)" },
    ],
    notes: [
      "Taskfile is purely illustrative—use Make, npm scripts, Gradle, Cargo, shell scripts, or whatever native interface the project already relies on.",
      "Reset commands must explicitly target disposable local fixtures or containers and must never silently destroy user data or shared environments.",
      "Local verification provides fast inner-loop feedback during execution; independent, protected CI verification governs the evidence used for merge and release decisions.",
    ],
  },
  mechanics: [
    {
      id: "durable-vs-disposable",
      title: "Separate durable structures from replaceable implementation",
      text: "Production-proven code has real value, so replacing it is never an end in itself. Still, put lasting engineering effort into the structures that define the system: domain ownership, interface contracts, invariants, architectural decisions, and baseline checks. When boundaries and contract tests are solid, implementation code can be evolved or regenerated cleanly whenever doing so reduces complexity and risk.",
    },
    {
      id: "guidance-vs-enforcement",
      title: "Distinguish guidance from mechanical enforcement",
      text: "Documentation explains intent and conventions; enforcement governs what is allowed to happen. A short entry file or architecture note steers contributors quickly, while rules with high blast radius—ownership boundaries, contract compatibility, authentication, secrets, and protected CI rules—belong in types, permissions, architecture tests, and policy checks.",
    },
    {
      id: "engineer-the-harness",
      title: "Pair the command interface with disposable local harnesses",
      text: "Autonomy stalls when verification is slow, flaky, or coupled to shared staging environments. Back your standard engineering interface with disposable fixtures, realistic failure simulators, and isolated workspaces (such as clean branches or worktrees where useful) so humans and agents get fast, repeatable feedback without colliding on shared state.",
    },
  ],
  table: {
    caption: "Pair lightweight guidance with deterministic enforcement wherever blast radius warrants it",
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
- Local verification: run task verify -- cancellation (or ./check cancellation --fixture disposable-provider)
- Protected paths: contracts/, tests/acceptance/, .ci/ (require domain owner review)

# Enforced database roles (verified in disposable env)
Orders role    -> write orders & refund_instructions   [ALLOWED]
Orders role    -> write payments.refund_ledger         [DENIED]
Payments role  -> write payments.refund_ledger         [ALLOWED]`,
    reading: "Any fresh engineer or agent immediately sees where to work, which contract governs the handoff, how to run a local check against disposable state, and which boundary cannot be crossed even by mistake.",
  },
  failures: [
    {
      when: "Rules exist only in prose documents",
      response: "Under retry pressure, agents can drift past soft instructions. Promote high-impact rules (ownership, compatibility, auth, secrets) into automated checks or runtime permissions.",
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
  exit: "A fresh contributor—human or agent—can open a clean checkout, find the relevant context and boundaries quickly, run a repeatable local check against disposable state, and hit a hard check on unauthorized boundary violations. Start minimal and evolve the substrate as delivery exposes gaps—see Adoption & Anti-Patterns for greenfield and existing-project bootstrapping paths.",
  exitLink: { href: "adoption/#bootstrapping", text: "See greenfield and existing-project bootstrapping" },
};
