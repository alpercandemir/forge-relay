export default {
  id: "execute",
  num: "03",
  title: "Bounded Execution",
  loopTag: "Inner loop · Seconds to minutes",
  description: "Build scoped changes inside a local verification loop with capability boundaries, finite retry limits, and clean reset rules.",
  lede: "Payments sends a refund request. The provider issues the transfer, then the reply drops. When the worker restarts, it finds a pending refund with no provider reference. Should it send the request again? Bounded execution pairs local fixtures that exercise that interruption with enforced permissions, finite retries, and scope discipline.",
  shift: {
    oldWay: "Manual coding kept diffs modest by default and naturally paused authors when an edge case or permission boundary appeared.",
    newFundamental: "An agent can modify dozens of files in seconds without surfacing uncertainty. Bound every run with enforced capabilities, a small diff, repeatable local checks, a finite retry budget, and a clean regeneration option when iterative patches increase complexity.",
  },
  figure: "execute",
  mechanics: [
    {
      id: "bounded-inner-loop",
      title: "Run a disciplined local control loop",
      text: "Follow a clear progression: inspect relevant context and contracts, propose a minimal plan with observable finish criteria, implement the change, execute the standard local verification command, and inspect actual state outputs. Do not open a review candidate until local invariants hold and remaining assumptions are explicitly noted.",
    },
    {
      id: "stopping-conditions",
      title: "Enforce retry budgets and protect baseline checks",
      text: "Every autonomous loop needs finite stopping conditions—attempt limits, time or cost caps, or repeated identical failures. Passing a check by deleting assertions, loosening validation, widening permissions, or mocking away the failure mode is a serious violation, not progress. New features legitimately require proposing new or updated tests, but existing baselines stay protected and check modifications require independent review.",
    },
    {
      id: "regenerate-when-cleaner",
      title: "Regenerate when regeneration reduces complexity and risk",
      text: "Production-proven code has real value, and targeted fixes are often safer and cheaper to verify than a rewrite. Yet when a third or fourth retry starts layering workarounds, duplicating state, or fighting surrounding patterns, stop patching: discard the tangled working diff, clarify the missing constraint in context or intent, and regenerate cleanly when doing so reduces complexity and verification risk.",
    },
    {
      id: "scope-discipline",
      title: "Never let generation capacity outrun reasoning capacity",
      text: "A small feature must not silently add a new library, rewrite unrelated modules, or invent a competing architectural pattern. Keep diffs tightly bounded to cohesive module seams so local reasoning stays intact, failures stay easy to localize, and the accountable engineer can genuinely understand and own what changed.",
      link: { href: "stages/foundation/#local-reasoning", text: "See architecture for local reasoning in Stage 01" },
    },
  ],
  autonomySecurity: {
    id: "autonomy-security",
    title: "Agent autonomy, permissions, and security",
    principle: "Autonomy should be granted through capabilities, not assumed from instructions.",
    intro: "Prompt instructions and prose guidelines are helpful steering—they are never security enforcement. A coding session should not be able to silently bypass protected checks, alter approval policies, or act with unrestricted credentials. Grant least-privilege capabilities through repository permissions, protected CI workflows and identities, isolated workspaces, scoped credentials, secrets boundaries, network or tool restrictions where appropriate, and explicit deployment policies.",
    table: {
      caption: "Illustrative capability-policy matrix — adapt defaults to risk, environment, and organizational policy",
      headers: ["Capability", "Illustrative default"],
      rows: [
        ["Read scoped source and project context", { label: "Allowed within authorized scope", tone: "allow" }],
        ["Modify bounded implementation", { label: "Allowed in isolated workspace", tone: "allow" }],
        ["Run local tests", { label: "Allowed within environment policy", tone: "allow" }],
        ["Create branch / propose PR", { label: "Allowed within policy", tone: "allow" }],
        ["Add external dependencies", { label: "Policy-controlled", tone: "policy" }],
        ["Propose changes to protected acceptance tests", { label: "Allowed as a proposal; independent review required where material", tone: "review" }],
        ["Change shared CI/CD or verification policy", { label: "Protected owner approval", tone: "protected" }],
        ["Access production secrets", { label: "Denied by default", tone: "deny" }],
        ["Perform production mutations", { label: "Explicit authorization / protected deployment policy", tone: "deny" }],
      ],
    },
    guardrails: [
      {
        title: "Treat external content and tool outputs as untrusted input",
        text: "Issues, PR comments, web pages, third-party packages, logs, and API responses can contain untrusted or adversarial instructions. Never treat retrieved content or tool output as automatically authoritative policy—enforce sensitive operations through explicit capability boundaries and minimize exposure to secrets or sensitive data.",
      },
      {
        title: "Match enforcement to risk without mandating enterprise infrastructure",
        text: "A small repository does not need enterprise infrastructure on day one. Start with minimum separation proportionate to risk: branch protection on main, separate CI credentials for protected checks, no production secrets in local dev environments, and explicit human review on high-risk or policy paths.",
      },
      {
        title: "Separation supports independence—it does not guarantee perfection",
        text: "Running a fresh verifier session helps avoid builder bias, but a fresh session alone does not guarantee independent or correct evaluation. Combine capability boundaries with protected deterministic baselines and human accountability in Stage 04.",
      },
    ],
    link: { href: "stages/verify/#diagram", text: "See the protected verification boundary in Stage 04" },
  },
  parallelExecution: {
    id: "parallel-execution",
    badge: "Optional · Advanced practice",
    title: "Agent orchestration and parallel execution",
    principle: "Parallelize independent work, not overlapping reasoning.",
    intro: "Reflexive Engineering works cleanly with a single developer and a single agent executing sequentially. Use parallel execution only when module boundaries, frozen contracts, and integration costs genuinely justify it—sequential execution is often simpler and cheaper to verify.",
    figure: "parallelExecution",
    notes: [
      "Give each parallel builder explicit ownership boundaries, agreed interface contracts, and an isolated workspace where useful (git worktrees and orchestration engines are optional implementation mechanisms, not prerequisites).",
      "Integration is a real engineering step: merge parallel slices into an integrated candidate, resolve conflicting assumptions, and run cross-module integration checks rather than assuming passing module tests compose cleanly.",
      "Feed the independent evaluator the original approved intent alongside the integrated candidate—never merely the individual builders’ summaries.",
      "Avoid prescribing fixed agent counts, specific models, or orchestration products; scale coordination complexity only when sequential execution becomes the true bottleneck.",
    ],
  },
  example: {
    title: "Order cancellation: bounded recovery under a dropped reply",
    context: "The builder implements the cancellation and refund worker against a disposable local provider simulator.",
    artifact: `# Local harness run (interrupt after provider write)
Fixture    Paid order O41 · cancellation C41 · stored refund identity R17
Inject     Provider issues transfer P88, then network drops acknowledgement
Action     Restart worker; replay pending instruction C41 within replay window
Observe    Orders state: Cancelled | Payments record: R17 -> P88 | Provider transfers: 1

# Escalation rule triggered during attempt 1
Finding    Worker generated a fresh UUID on restart -> provider recorded 2 transfers.
Action     Kept failing test intact; persisted deterministic R17 before outbound call.
Open gap   Provider replay window is 24h; expired-window lookup still needs Payments review.`,
    reading: "The builder verifies real durability under restart instead of mocking a happy HTTP 200, keeps the failing assertion untouched until fixed, and flags the unverified expired-window edge explicitly instead of hiding it.",
  },
  failures: [
    {
      when: "An agent edits tests, lint rules, or types to make a failing build green",
      response: "Treat unilateral check weakening as a hard stop. Keep baseline checks protected, allow legitimate test or contract proposals through explicit review, and inspect verification diffs with heightened scrutiny.",
    },
    {
      when: "Iterative retries turn a 50-line task into a sprawling 900-line refactor",
      response: "Abort the branch. Capture what confused the builder in Stage 01 or Stage 02, reset to a clean workspace, and regenerate within tighter bounds if doing so yields simpler, lower-risk code.",
    },
    {
      when: "The loop spins endlessly on an underspecified product or dependency rule",
      response: "Respect the retry budget. Escalate the ambiguity to the accountable domain owner so intent is settled before burning more cycles.",
    },
  ],
  exit: "A small, scoped candidate commit created inside enforced capability bounds whose local verification passes without weakened baselines, accompanied by clear notes on key technical choices and any remaining unverified assumptions.",
};
