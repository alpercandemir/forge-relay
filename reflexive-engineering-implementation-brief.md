# Reflexive Engineering — Website Evolution Brief

> Implementation specification for a coding agent working on the existing Reflexive Engineering website.

- **Repository:** https://github.com/alpercandemir/forge-relay
- **Published site:** https://alpercandemir.github.io/forge-relay/
- **Scope:** Content, information architecture, practical examples, diagrams, and supporting website UX.
- **Language:** English.
- **Status:** Proposed evolution of the existing framework; not a replacement framework.

## 1. Mission

Evolve Reflexive Engineering from an explanation of how to control an agentic software delivery lifecycle into a practical, technology-agnostic engineering operating model for humans and agents.

The existing framework explains bounded execution, independent verification, risk management, and feedback loops well. The main opportunity is to make the engineering environment itself more tangible: how teams structure repositories, expose context, design codebases, bootstrap projects, execute tasks, verify changes, and convert feedback into durable improvements.

The resulting website should answer three questions:

1. **Engineering Environment:** How do we create software environments in which humans and agents can work effectively?
2. **Engineering Execution:** How do we turn intent into verified, production-ready changes?
3. **Engineering Evolution:** How does each meaningful change improve the environment for future work?

Suggested unifying statement:

> Build engineering environments where humans and agents can deliver verified outcomes, and where every meaningful change makes the next change easier, safer, and better.

## 2. Constraints and editorial principles

Treat these as requirements throughout the implementation.

- Preserve the existing five stages: Foundation & Harness, Intent & Specification, Bounded Execution, Verification & Risk, and Production & Evolution. Do not introduce additional lifecycle stages.
- Preserve the existing three feedback loops and their intended semantics, independent verification, risk-based governance, and the distinction between merge, release, and production exposure.
- Preserve useful existing content, terminology, navigation, styling, and examples unless a deliberate improvement is needed. Inspect the actual repository before assuming paths, filenames, technologies, or page contents.
- Extend existing sections where they already cover a topic. Consolidate overlapping explanations rather than duplicating them.
- Make the model applicable to a solo developer, a small startup, and a large engineering organization. Scale enforcement with risk and organizational needs, not with arbitrary process maturity.
- Remain technology-, vendor-, and model-agnostic. GitHub, Taskfile, AGENTS.md, worktrees, and multi-agent systems may be examples, not prerequisites.
- Do not turn this into an agent skill library, prompt collection, orchestration product, mandatory template system, or prescriptive folder-layout standard.
- Do not require every change to produce new files, tickets, plans, ADRs, or human approvals. A small change can follow the same principles with much lighter ceremony.
- Prefer concise, concrete prose, realistic examples, and visual explanations over long theoretical sections. Avoid AI hype and generic marketing copy.
- Be explicit about what is a core principle, what is a recommended practice, and what is merely an illustrative implementation.
- Existing software engineering disciplines are not obsolete. Explain how agents increase the importance of established practices, rather than claiming that CI/CD, modularity, contract testing, or feedback loops are new inventions.
- Do not invent performance benchmarks or claim that these practices guarantee correctness, security, lower costs, or better model output.
- Keep the site readable, accessible, responsive, and maintainable. Reuse existing design components and tooling. Avoid new dependencies unless there is a clear benefit.

## 3. Implementation approach

Before editing:

1. Inspect repository instructions, content, site framework, navigation, visual components, build and test commands, and existing deployment configuration.
2. Map each requirement in this brief to the current site. Identify content that is already present, needs expansion, or is genuinely absent.
3. Develop a coherent content and implementation plan. Choose the smallest navigation change that makes the new material discoverable.
4. Implement the improvements in the existing project, using its conventions. Do not just generate a proposal or stop after planning.
5. Run available build, lint, test, and verification commands. Inspect representative pages at desktop and mobile sizes when the environment permits.
6. Report implemented changes, files touched, validation results, and any unresolved limitations. Do not commit or deploy unless explicitly authorized.

All copy, trees, tables, and diagrams below are reference material. Adapt presentation to the website's visual system while preserving the concepts and distinctions. Mermaid is used here as a portable diagram notation; it is not a requirement to add Mermaid to the site. Use existing diagram components, accessible HTML/CSS, or SVG where appropriate.

## 4. P0 — Foundational improvements

### 4.1 Agent-ready repository design

**Placement:** Foundation & Harness; make this readily discoverable from the overview or Quick Start.

The repository is the shared, versioned working environment for humans and agents. It should expose enough information to let an engineer or agent discover relevant context, understand architectural boundaries, make a bounded change, and verify it without unnecessary archaeology.

Suggested headline: **Designing an Agent-Ready Repository**

Suggested principle:

> A repository should be designed not only for humans to maintain, but also for agents to understand, navigate, modify, and verify safely.

Create a visual, annotated repository explorer. Show an illustrative structure such as:

```text
project/
├── AGENTS.md                  # Agent entry point and context routing
├── README.md                  # Purpose, setup, and quick start
├── docs/
│   ├── architecture.md        # System map, boundaries, dependencies
│   ├── domain.md              # Domain language and business invariants
│   ├── conventions.md         # Engineering standards and patterns
│   ├── adr/                   # Significant architectural decisions
│   └── runbooks/              # Operational knowledge
├── specs/                     # Durable behavioral specifications (if useful)
├── contracts/                 # API, event, and domain contracts
├── src/                       # Application implementation
├── tests/
│   ├── unit/                  # Local behavior
│   ├── integration/           # Component interactions
│   ├── acceptance/            # Observable business outcomes
│   └── architecture/          # Executable structural constraints
├── harness/                   # Fixtures, simulators, local environments
├── scripts/                   # Repeatable engineering operations
├── .github/                   # Example: CI, ownership, and review policies
└── Taskfile.yml               # Example: standard engineering commands
```

The exact layout is not a standard. Some projects place tests, contracts, or instructions next to modules; monorepos may use nested context; established projects should retain their native conventions. Do not require all these files or directories to exist.

A second, compact example may help show that a small project can start with a README, concise agent guidance, source code, tests, and an executable verification command. Add other artifacts only when the need becomes real.

Explain the properties that matter: discoverability, scoped context, executable verification, ownership, clear boundaries, and versioned knowledge.

**Acceptance criteria:** A reader can identify where to start, where to find domain and architecture knowledge, how to locate implementation and contracts, and how to verify work. The visual clearly states that the folder names are illustrative.

### 4.2 Context architecture and progressive disclosure

**Placement:** Foundation & Harness, adjacent to repository design.

Suggested principle:

> Context should be discoverable, scoped, versioned, and loaded on demand.

Explain that AGENTS.md (or the equivalent entry point supported by the agent) is a map, not an encyclopedia. A file's existence does not guarantee that an agent will discover or read it. Explicit references to relevant documents and module-specific instructions help direct retrieval. Actual automatic discovery and instruction precedence depend on the agent/tool; do not claim universal behavior.

Show this relationship visually:

```mermaid
flowchart TD
    T[Task / user intent] --> E[Agent entry point / context router]
    E --> A[Architecture and boundaries]
    E --> D[Domain and invariants]
    E --> C[Engineering conventions]
    A --> M[Relevant module, contracts and tests]
    D --> M
    C --> M
    M --> X[Task-specific execution context]
```

Principles:

- Keep global rules short, stable, and actionable.
- Keep domain and module-specific context close to the relevant code when appropriate.
- Route agents explicitly to deeper context rather than preloading every document.
- Maintain one authoritative source for each important rule; link to it rather than duplicating it.
- Capture critical decisions outside chat histories and ephemeral agent sessions.
- Keep documentation synchronized with actual behavior. Prefer executable constraints when feasible.
- Define applicable scope and resolve conflicting instructions using documented project rules and the agent's own supported instruction hierarchy.

Include a short example of an agent entry point, not a mandatory template:

```markdown
# Engineering context

- Start with README.md for setup and supported commands.
- Before changing a module, consult docs/architecture.md and its local guidance.
- For order or payment behavior, read docs/domain.md and the relevant contracts.
- Follow docs/conventions.md; prefer existing patterns over new abstractions.
- Run `task verify` before presenting a candidate change.
- Escalate changes that require modifying protected contracts or verification policy.
```

**Acceptance criteria:** The site explains where context lives, how a task discovers it, why explicit routing matters, and how to avoid oversized or stale instructions.

### 4.3 Agent-friendly architecture and local reasoning

**Placement:** Foundation & Harness; cross-link from Bounded Execution.

Suggested principle:

> Design software for local reasoning. An agent should not need to understand the entire system to safely change one part of it.

Frame architecture as part of the agent's operating environment, not just a human design decision. The same design properties benefit human engineers.

| Property | Practical benefit |
|---|---|
| High cohesion | Relevant behavior is easier to discover |
| Loose coupling | Change impact is contained |
| Explicit contracts | Boundaries and expected behavior are understandable |
| Predictable conventions | Existing patterns can be reused |
| Limited, purposeful abstractions | Unnecessary reasoning and navigation are reduced |
| Explicit dependencies | Impact analysis becomes easier |
| Testable components | Verification can be scoped and repeated |
| Local reasoning | A bounded change does not demand exhaustive system context |

Create a side-by-side visual comparison:

- **High context cost:** A dense graph of modules with hidden dependencies and many cross-boundary links. Highlight one change that touches much of the graph.
- **Low context cost:** Cohesive module clusters with explicit inter-module interfaces. Highlight a change contained largely within one module.

Use captions to explain that modularity helps local reasoning but does not eliminate cross-cutting effects, integration requirements, or the need for verification. Do not imply microservices are inherently more agent-friendly than a well-structured monolith.

Example: if a small refund rule requires understanding 150 unrelated files, the problem may be architectural coupling rather than model context length alone. The number is illustrative, not a metric or benchmark.

**Acceptance criteria:** Readers understand why codebase design matters and can identify actionable architectural improvements without being pushed toward a particular architectural style.

### 4.4 Standard engineering interface

**Placement:** Foundation & Harness, integrated into existing local harness content.

Suggested principle:

> Every repository should expose a small, predictable, and executable engineering interface.

Agents and humans should use the same repeatable commands. They should not need to rediscover how to build, run, or verify the project every session.

Render a terminal-style example with clear descriptions:

```text
task setup     Prepare the local environment
task dev       Run the application locally
task build     Build the application
task test      Execute tests
task lint      Check conventions and static rules
task verify    Run the documented local verification checks
task reset     Reset disposable local state
```

Taskfile is illustrative. Make, npm scripts, Gradle, shell scripts, or existing project commands are equally valid. Commands should be documented, repeatable, non-interactive where practical, and produce meaningful exit codes and diagnostics. Reset commands must clearly target disposable local state and must not silently delete valuable data.

Explain the difference between local verification and protected CI verification: local checks give fast feedback, while independent protected checks govern the evidence used for approval.

**Acceptance criteria:** A reader can infer a minimal set of project commands and understand why this interface reduces friction for both human and agent execution.

### 4.5 Minimum Viable Reflexive Engineering / Quick Start

**Placement:** Overview or a clearly linked Quick Start page. Make it visible before the detailed lifecycle.

Suggested headline: **Start with seven practices.**

1. Make repository context discoverable.
2. Provide a repeatable local verification command.
3. Define observable intent before implementation.
4. Keep changes small and bounded.
5. Verify independently against the original intent, proportionate to risk.
6. Assign clear human accountability.
7. Feed production and review findings back into the system.

Show this as a compact checklist or numbered sequence. Optional interactive checklist state may remain local to the page; avoid unnecessary persistence, accounts, or gamification. A static accessible checklist is sufficient.

Illustrate that a three-person startup and a 500-person engineering organization can follow the same principles with different levels of automation, evidence, separation of duties, and formal approval. An independent evaluation can be a protected deterministic check, a fresh AI-assisted evaluation, or an independent human review, depending on the risk and claim being verified.

Suggested copy:

> No specific AI provider, orchestration platform, project management tool, or programming language required.

**Acceptance criteria:** A first-time reader can start adopting the framework without studying every stage, role, or diagram. No new mandatory tooling or heavy process is introduced.

## 5. P1 — Practical operating model

### 5.1 Project bootstrapping: greenfield and existing systems

**Placement:** Foundation & Harness or Adoption, with links from both when useful.

Suggested principle:

> Establish the minimum viable foundation, then evolve it through delivery.

Show two parallel paths as cards or compact flows.

| Greenfield project | Existing project |
|---|---|
| Define system purpose | Discover existing architecture |
| Establish initial domain boundaries | Identify critical invariants |
| Select a minimal technology stack | Document existing conventions |
| Establish repository context | Establish repository context |
| Create the local harness | Stabilize existing tests and local harness |
| Establish a verification pipeline | Introduce independent verification |
| Deliver the first vertical slice | Pilot a meaningful bounded change |

Clarify that these are suggested starting sequences, not waterfall gates. A greenfield team should avoid months of upfront specification. An existing team should improve context and verification incrementally without stopping delivery or reorganizing the entire codebase.

**Acceptance criteria:** Both new and established projects have a clear low-ceremony entry path, with the minimum foundation distinguished from optional later improvements.

### 5.2 Human and agent responsibilities

**Placement:** Overview / Core Principles or a cross-stage operating practice.

Suggested principle:

> Execution can be delegated. Accountability cannot.

Consolidate existing builder, verifier, domain owner, and release owner roles rather than replacing them with new roles. Make clear that roles are responsibilities, not mandatory job titles or separate people for every low-risk change.

| Responsibility | Human | Agent |
|---|---|---|
| Product intent | Owns | Assists |
| Architecture decisions | Owns | Proposes / analyzes |
| Technical planning | Collaborates | Proposes / decomposes |
| Implementation | Owns outcome | Executes within scope |
| Local verification | Defines expectations | Executes checks |
| Independent evaluation | Reviews findings as needed | May evaluate independently |
| Risk acceptance | Owns policy and exceptions | Recommends / flags |
| Production monitoring | Owns response and escalation | Observes / triages within policy |
| Knowledge evolution | Approves material policy changes | Proposes improvements |

A low-risk workflow may be highly autonomous under pre-approved policies. Human accountability does not require a human click at every stage. High-risk work may require a separate accountable domain or release owner. Verification should remain independent of the producer to the extent necessary for the risk and claim involved.

**Acceptance criteria:** The reader understands what can be automated, who remains accountable, when decisions escalate, and why the framework does not require multiple full-time roles.

### 5.3 Unit of work: from intent to observed outcome

**Placement:** End-to-End Walkthrough and/or cross-stage quick reference. Extend the current walkthrough instead of creating a duplicate end-to-end story.

Create a compact visual showing one logical change through the lifecycle:

```mermaid
flowchart TD
    W[Work item: problem and outcome] --> I[Intent: boundaries, invariants, acceptance]
    I --> P[Execution plan: scope and approach]
    P --> C[Candidate implementation and local checks]
    C --> V[Independent verification: evidence and risk]
    V -->|Failed checks| C
    V -->|Accepted| M[Merge decision]
    M --> R[Release / exposure decision]
    R --> O[Observe production outcome]
    O -->|Learning| F[Update context, tests, harness or policy]
    F --> I
```

This is a task-level view of the existing lifecycle, not a new lifecycle. Preserve the original framework's feedback loop definitions. Do not suggest that all changes have to be released separately or that every production observation becomes a new task.

Explicitly distinguish durable and temporary artifacts:

| Artifact | Recommended home |
|---|---|
| Significant architecture decisions | Versioned repository / authoritative architecture record |
| Domain invariants | Repository, contracts, and executable tests |
| API/event contracts | Versioned repository or authoritative contract registry |
| Task-specific acceptance criteria | Issue, ticket, or equivalent work item |
| Implementation plan | Work item or agent session unless durable value justifies storing it |
| Temporary reasoning | Agent session; retain only useful decisions/evidence |
| Verification evidence | PR, CI, or auditable evidence system |
| Production learning | Relevant durable specification, test, runbook, or policy |

Not every task requires a separate specification, ADR, or plan file. Retain long-lived knowledge and relevant evidence, not every intermediate artifact. Preserve auditability according to the organization's risk and retention requirements.

**Acceptance criteria:** Readers can follow a single change from intent to production learning and understand what information belongs in long-term project memory.

### 5.4 PR as an evidence packet

**Placement:** Verification & Risk; link to the existing walkthrough. Reuse the existing order/refund example if present, and reconcile details with the actual domain example on the site.

Provide a realistic pull-request-style visual using accessible native site components. It need not connect to GitHub or be interactive. The following is sample data, not a real PR or real test results.

```yaml
example_pr:
  title: "Implement self-service order cancellation #142"
  branch: "feature/order-cancellation -> main"
  intent: "Allow eligible customers to cancel paid orders before dispatch."
  key_decisions:
    - "Persist refund identity before calling the payment provider."
    - "Preserve existing domain boundaries."
  risk: "High: money movement and irreversible external effects."
  candidate_sha: "b84c317" # illustrative SHA
  verification:
    build_and_static_analysis: passed
    unit_and_integration_tests: passed
    domain_invariants: passed
    concurrency_checks: passed
    independent_evaluation: passed
    production_pilot: pending
  accountable_owners: "Orders and Payments (illustrative)"
  merge_decision: "Approved for inactive merge, subject to applicable policy."
  exposure_decision: "Separate approval pending."
  release_strategy: "Feature flag disabled by default; controlled pilot cohort."
```

Visually separate candidate verification, merge approval, and production exposure. Do not use an ambiguous overall 'Verified' status that implies production validation has already occurred. Label pending evidence and the scope of each decision clearly.

Explain what makes an evidence packet useful:

- Original intent and acceptance criteria are visible.
- Evidence is specific, inspectable, and associated with the relevant candidate revision; changes to relevant inputs invalidate or require re-evaluation of affected evidence.
- Risk classification describes actual impact and failure modes, not a mysterious confidence score.
- Evaluation includes correctness, maintainability, unnecessary complexity, dependency proliferation, and conformity to established architectural patterns.
- Residual risk, exceptions, missing evidence, ownership, and release conditions are explicit.
- Protected verification is not controlled solely by the producer. A proposed test or contract change is assessed independently where needed.

Suggested copy:

> A correct implementation is not necessarily a good implementation. Verification should evaluate the change against both its intended outcome and the engineering constraints that keep the system maintainable.

**Acceptance criteria:** Readers can see what a concrete PR looks like under the framework, distinguish evidence from assertions, and understand why an approved merge does not automatically authorize production exposure.

### 5.5 Agent autonomy, permissions, and security

**Placement:** Bounded Execution; connect to Verification & Risk and existing trust wall discussion.

Suggested principle:

> Autonomy should be granted through capabilities, not assumed from instructions.

Provide a capability-policy table. The defaults below are illustrative and should be adapted to risk, environment, and organizational policy.

| Capability | Illustrative default |
|---|---|
| Read scoped source and project context | Allowed within authorized scope |
| Modify bounded implementation | Allowed in isolated workspace |
| Run local tests | Allowed within environment policy |
| Create branch / propose PR | Allowed within policy |
| Add external dependencies | Policy-controlled |
| Propose changes to protected acceptance tests | Allowed as a proposal; independent review required where material |
| Change shared CI/CD or verification policy | Protected owner approval |
| Access production secrets | Denied by default |
| Perform production mutations | Explicit authorization / protected deployment policy |

Cover least privilege, environment isolation, scoped credentials, network and tool restrictions where appropriate, and explicit approval boundaries. Treat external content and tool output as potentially untrusted input rather than automatically authoritative instructions. Minimize exposure to secrets and sensitive data.

Clarify that prompt instructions are not enforcement. The producer should not be able to silently bypass protected checks, alter approval policies, or use unrestricted credentials. Enforcement may involve repository permissions, protected CI workflows and identities, secrets boundaries, sandboxing, and deployment policies.

Do not require enterprise-grade infrastructure for every repository. Explain the minimum separation needed for the risk involved. A fresh verifier session alone does not guarantee independent or correct evaluation.

**Acceptance criteria:** Readers can distinguish an instruction boundary from an enforced permission boundary and understand how to scale autonomy without surrendering accountable control.

### 5.6 Organizational knowledge and the reflexive loop

**Placement:** Production & Evolution; cross-link from Verification & Risk and Foundation & Harness.

Expand learning beyond production incidents to include agent failures, recurring review feedback, verification failures, and developer friction. Do not create a new lifecycle loop that conflicts with the existing three; explain these as inputs into the existing learning mechanisms.

```mermaid
flowchart TD
    A[Agent failures] --> R[Identify the missing knowledge or control]
    B[PR feedback] --> R
    C[Production issues] --> R
    D[Developer friction] --> R
    R --> K[Improve context]
    R --> S[Improve contracts or tests]
    R --> H[Improve harness]
    R --> P[Improve policies or permissions]
    K --> N[Future work inherits the improvement]
    S --> N
    H --> N
    P --> N
```

Example recurring review feedback:

| Recurring problem | Possible durable improvement |
|---|---|
| Unnecessary new dependency | Document the approved approach; add a dependency policy if warranted |
| New retry implementation despite existing utility | Route context to the existing implementation and add focused tests |
| Domain logic leaks into transport layer | Add or strengthen architectural constraints |
| Tenant isolation is omitted | Strengthen invariant documentation and executable acceptance checks |

Suggested principle:

> Repeated feedback is a signal that the engineering environment may be missing knowledge or enforcement.

Not every failure warrants a new global rule. Diagnose the cause first; prefer a local rule, improved discoverability, an executable check, or a simplification where appropriate. Periodically remove obsolete and contradictory rules. Verify that the improvement actually reduces recurrence rather than merely increasing documentation.

**Acceptance criteria:** The learning mechanism visibly connects review, agent, developer, and production feedback to tangible improvements inherited by future work.

## 6. P2 — Advanced, optional practices

### 6.1 Agent orchestration and parallel execution

**Placement:** Bounded Execution or an optional advanced practice. Extend any existing coverage of worktrees and contract-based decomposition.

Suggested principle:

> Parallelize independent work, not overlapping reasoning.

Show an optional parallel execution example:

```mermaid
flowchart TD
    I[Approved intent] --> P[Plan and decomposition]
    P --> A[Builder A: Orders]
    P --> B[Builder B: Payments]
    P --> C[Builder C: UI]
    A --> G[Integrated candidate]
    B --> G
    C --> G
    G --> V[Independent verification]
    I -. Original intent .-> V
```

Each builder works within explicit ownership boundaries, agreed contracts, and an isolated workspace where useful. Integration must verify cross-module behavior and resolve conflicting changes. The independent evaluator receives the original intent and the integrated candidate, not merely the builders' summaries.

Use parallelism only when boundaries, dependencies, and integration costs justify it. Sequential execution is often simpler. Worktrees and orchestration engines are optional implementation mechanisms, not framework requirements. Avoid prescribing fixed numbers of agents, particular models, or products such as LangGraph.

**Acceptance criteria:** The example explains when parallel execution is valuable, where isolation and integration matter, and why the framework remains usable with a single developer and agent.

### 6.2 Engineering effectiveness and agent economics

**Placement:** Adoption or Production & Evolution, adjacent to existing delivery metrics.

Preserve existing lead time, review wait time, rework, change failure rate, and recovery metrics. Add a small set of optional diagnostics tailored to agent-assisted work. Avoid repeating metrics already on the site.

| Diagnostic | Illustrative definition |
|---|---|
| Human intervention rate | Share of agent-assisted tasks requiring unplanned human intervention |
| First-pass verification rate | Share of candidates passing their first applicable independent verification |
| Rework ratio | Share of effort spent revising work after initial implementation |
| Human review effort | Human time required to assess and approve changes |
| Cost per verified change | Attributable agent, CI, and human effort cost divided by comparable verified changes |
| Repeated failure rate | Frequency of recurring, consistently classified failure patterns |
| Escaped defects | Defects detected after the relevant verification/release boundary |

Define denominators and observation windows consistently when collecting metrics. Segment by change type and risk rather than comparing unlike tasks. Track quality, operational outcomes, and human workload alongside speed. These are diagnostics, not mandatory KPIs, performance targets, or employee ranking tools.

Illustrative example: an agent produces code in 10 minutes, but a senior engineer spends two hours reviewing it. Faster generation does not necessarily improve overall delivery effectiveness.

Suggested principle:

> Optimize for the cost and time of delivering verified outcomes, not the speed of generating code.

**Acceptance criteria:** Readers can distinguish code-generation speed from system-level delivery effectiveness and choose useful diagnostic metrics without creating a mandatory dashboard.

## 7. Refine existing claims and terminology

Audit existing wording in context. The following are recommended shifts, not blind search-and-replace instructions.

| Existing or potentially misleading framing | Prefer |
|---|---|
| Code is disposable | Implementation is replaceable |
| Untrusted producer, trusted verifier | Untrusted generation, protected verification |
| Regenerate over patch | Regenerate when regeneration reduces complexity and risk |
| Before vs. agentic era | What becomes more important with agents |
| Independent AI evaluation | Independent evaluation: deterministic, human, or AI-assisted as appropriate |
| Foundation as a heavy prerequisite | Minimum viable, continuously evolving foundation |

Specific nuances:

- Production-proven code has value. Regeneration can introduce risk, discard useful knowledge, or increase verification cost. Prefer the approach that delivers a maintainable, verifiable outcome.
- A verifier (human or model) can be wrong. Trust depends on the quality, provenance, independence, scope, and protection of evidence, not an intrinsically trusted model.
- Existing test baselines and verification policies should be protected against unilateral weakening. New features legitimately need new or amended tests and contracts. Allow proposals, preserve independently approved intent, and require appropriate evaluation of changes to the verification criteria themselves.
- Independent checks are necessary in proportion to risk; a self-review by the producer is useful but does not by itself provide independent evidence.
- Conventional SDLC already included many of these practices. The framework's contribution is their coherent combination, scaling, and feedback in an agentic environment.

## 8. Information architecture and site design

Keep the existing five-stage lifecycle central. The following is a conceptual navigation map, not a requirement to create one page per item.

```text
Framework
├── Overview
├── Core Principles
└── Quick Start

The Five Stages
├── 01 Foundation & Harness
├── 02 Intent & Specification
├── 03 Bounded Execution
├── 04 Verification & Risk
└── 05 Production & Evolution

Practical Guides (optional grouping)
├── Agent-Ready Repositories
├── Context Architecture
├── Project Bootstrapping
├── Engineering Interface
├── Human & Agent Responsibilities
├── Task & PR Lifecycle
└── Agent Autonomy & Security

Adoption
├── End-to-End Walkthrough
├── Adoption & Anti-Patterns
└── Engineering Effectiveness
```

Prefer compact integrated sections or anchored subsections when separate pages would duplicate the stages. A Practical Guides landing page may be useful if it links to authoritative sections rather than restating them. Use cross-links to connect practical examples to their stage and feedback loop.

### Visual deliverables

Implement these visual explanations in the existing design language:

| Visual | Intended placement | Essential meaning |
|---|---|---|
| Annotated repository tree | Foundation & Harness | Discoverable project context and verification assets |
| Context routing diagram | Foundation & Harness | Task-specific context and progressive disclosure |
| Greenfield vs. existing paths | Foundation or Adoption | Two low-ceremony starting points |
| High vs. low context-cost module graph | Foundation & Harness | Local reasoning through architecture |
| Terminal command reference | Foundation & Harness | Predictable engineering interface |
| Human-agent responsibility matrix | Overview / cross-stage | Accountability versus execution |
| Task lifecycle | Walkthrough | Intent to evidence to release and learning |
| Example PR evidence packet | Verification & Risk | Evidence, revision, risk, and decision separation |
| Optional parallel execution diagram | Bounded Execution | Isolated work, integration, independent verification |
| Capability-policy matrix | Bounded Execution | Enforced permission boundaries |
| Organizational learning diagram | Production & Evolution | Repeated failures become durable improvements |
| Quick Start checklist | Overview / Quick Start | Immediate adoption |

Visual guidance:

- Prefer meaningful diagrams over decorative illustrations. Use consistent visual semantics, typography, spacing, and existing color tokens.
- Distinguish successful paths, feedback paths, protected decisions, and pending states with labels, line styles, or icons, not color alone.
- Provide text equivalents or meaningful accessible labels for diagrams. Ensure mobile readability and prevent page-wide horizontal overflow. Let complex trees or code samples scroll within their own region if necessary.
- Make important example text selectable and copyable where feasible. Avoid rasterizing code, commands, or repository trees into static images.
- Do not introduce a separate UI design system or heavy client-side dependencies solely to render these examples.
- Keep existing theme behavior intact, including light/dark modes if supported.

## 9. Project identity and repository metadata

The published site uses the identity **Reflexive Engineering** while the repository slug is `forge-relay`. The previous review also identified an older repository description referring to a Spring Boot/Jira/Linear reference workflow. Check current metadata before changing anything.

- Align README, page titles, descriptions, Open Graph metadata, and other editable project identity elements with the current framework where they are stale.
- Suggest a concise repository description, for example: `A practical, technology-agnostic engineering operating model for humans and AI agents.`
- Do not rename the GitHub repository, change the Pages URL, alter remote settings, or publish/deploy without explicit authorization. Note remote metadata changes separately if they cannot be applied locally.

## 10. Priority and traceability

P0, P1, and P2 express importance and sequencing, not a request to skip lower-priority work. All items are in scope, but depth and presentation should remain proportional. If a topic already exists, improve it in place and explain how the requirement was satisfied.

| ID | Requirement | Priority | Value |
|---|---|---|---|
| R01 | Agent-ready repository design | P0 | Tangible engineering foundation |
| R02 | Context architecture | P0 | Efficient, discoverable knowledge |
| R03 | Agent-friendly architecture | P0 | Local reasoning and contained changes |
| R04 | Standard engineering interface | P0 | Repeatable execution and verification |
| R05 | Minimum viable framework | P0 | Immediate adoption |
| R06 | Project bootstrapping | P1 | Greenfield and brownfield applicability |
| R07 | Human-agent responsibilities | P1 | Explicit accountability |
| R08 | Unit of work and artifact lifecycle | P1 | Coherent day-to-day process |
| R09 | Realistic PR evidence packet | P1 | Concrete verification model |
| R10 | Autonomy, permissions, security | P1 | Safe operating boundaries |
| R11 | Organizational knowledge | P1 | Durable learning and framework identity |
| R12 | Optional agent orchestration | P2 | Scalable execution when justified |
| R13 | Engineering effectiveness | P2 | System-level delivery improvement |
| R14 | Refine terminology and claims | Cross-cutting | Technical credibility |
| R15 | Information architecture and visuals | Cross-cutting | Readability and practical understanding |
| R16 | Consistent project identity | Cross-cutting | Clear positioning |

## 11. Definition of done

The implementation is complete when the following are true:

- [ ] All 16 requirements have been addressed, consolidated into existing content, or explicitly reported as deferred with a reason.
- [ ] The five stages and three existing feedback loops remain coherent and central.
- [ ] The site clearly explains engineering environment, execution, and evolution as complementary concerns.
- [ ] A visual, annotated agent-ready repository structure and a context-routing example are present.
- [ ] Agent-friendly architecture and a standard engineering interface have concrete examples.
- [ ] A new visitor can find the seven-practice Quick Start directly from the main entry experience.
- [ ] Both greenfield and existing projects have a practical entry path.
- [ ] Human accountability, permission boundaries, verification independence, and protected evidence are described without overstating AI reliability.
- [ ] The task lifecycle and sample PR make intent, candidate evidence, merge, release/exposure, and learning distinguishable.
- [ ] Persistent and transient artifacts are differentiated; the framework does not mandate needless documentation.
- [ ] Optional orchestration and metrics are not presented as core prerequisites.
- [ ] Visuals match existing styling, have readable mobile layouts and accessible equivalents, and do not add unnecessary dependencies.
- [ ] Existing useful content and links are preserved; new content is reachable and avoids needless repetition.
- [ ] Available project build, lint, tests, and link checks pass, or failures and limitations are honestly reported.
- [ ] Representative pages have been inspected visually if browser access is available; otherwise state what remains unverified.
- [ ] README and local metadata are aligned where appropriate; no unauthorized remote rename, commit, or deployment has occurred.

## 12. Final delivery report

After implementation, provide a concise report with:

1. Changes made, grouped by existing stage or page.
2. Requirement coverage (R01–R16), noting any consolidations or deferrals.
3. Files changed and important design/content decisions.
4. Build, lint, test, and visual verification results, including exact commands where useful.
5. Remaining limitations, risks, or manual steps (including remote metadata if relevant).

Do not treat a generated page, a successful build, or an AI self-assessment as sufficient evidence of complete implementation. Evaluate the delivered website against the requirements in this brief.

---

**Editorial north star:** Keep Reflexive Engineering simple enough to adopt, concrete enough to implement, and rigorous enough to trust within the limits of its evidence. The goal is not more process. The goal is better engineering environments and better verified outcomes.
