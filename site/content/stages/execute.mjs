export default {
  id: "execute",
  num: "03",
  title: "Bounded Execution",
  loopTag: "Inner loop · Seconds to minutes",
  description: "Build small, scoped changes inside a local verify loop with enforced permissions, retry limits, and clean reset rules.",
  lede: "Payments sends a refund request. The provider issues the transfer, then the reply drops. When the worker restarts, it finds a pending refund with no provider reference. Bounded execution pairs local failure fixtures with enforced permissions, finite retries, and clean resets instead of letting an agent patch blindly.",
  shift: {
    oldWay: "Manual coding kept diffs modest by default and naturally paused engineers when an edge case or permission boundary appeared.",
    newFundamental: "An agent can touch dozens of files in seconds without flagging uncertainty. Bound every run with enforced permissions, small diffs, local checks, a retry cap, and a clean reset when patches start tangling.",
  },
  figure: "execute",
  mechanics: [
    {
      id: "bounded-inner-loop",
      title: "Run a disciplined local loop",
      text: "Follow one repeatable rhythm: read the routed context and intent, state a small plan, make a scoped edit, run the standard local verify command, and inspect real outputs. Do not open a PR until local checks pass and unverified assumptions are listed explicitly.",
    },
    {
      id: "stopping-conditions",
      title: "Cap retries and forbid silent check tampering",
      text: "Give every autonomous loop hard stopping conditions—attempt caps, time/cost caps, or repeated identical failures. Turning a red check green by deleting assertions, loosening validation, widening permissions, or mocking away the failure mode is a hard stop, not progress. New features can propose new or updated tests, but existing baselines stay protected.",
    },
    {
      id: "regenerate-when-cleaner",
      title: "Reset and regenerate when retries start tangling",
      text: "Battle-tested code has real value, and small surgical fixes are often safer than rewrites. But when retry #3 or #4 starts layering workarounds, duplicating state, or fighting existing patterns, stop patching: discard the tangled diff, clarify the missing constraint, and regenerate cleanly.",
    },
    {
      id: "scope-discipline",
      title: "Never let generation speed outrun understanding",
      text: "A small task must not silently add a new library, rewrite unrelated modules, or invent a second pattern for the same job. Keep diffs tight along cohesive seams so failures stay easy to isolate and the owning engineer can genuinely debug the change in production.",
      link: { href: "stages/foundation/#local-reasoning", text: "See architecture for local reasoning in Stage 01" },
    },
  ],
  autonomySecurity: {
    id: "autonomy-security",
    title: "Agent autonomy, permissions, and security",
    principle: "Grant autonomy through real permissions, never by trusting prompt instructions.",
    intro: "Prompt rules steer behavior—they are never a security boundary. Staying tool-agnostic does not mean leaving enforcement abstract: enforce least-privilege access with OS/container sandboxes, scoped VCS tokens, server-side rulesets, and least-privilege runtime credentials, while treating local agent hooks as fast-fail guardrails rather than security walls.",
    table: {
      caption: "Default capability policy paired with concrete, vendor-agnostic enforcement layers",
      headers: ["Capability", "Recommended default", "Concrete enforcement mechanisms"],
      rows: [
        [
          "Read scoped source and project context",
          { label: "Allowed within authorized scope", tone: "allow" },
          "OS/container/VM sandbox mounting only the target repo workspace; exclude ~/.ssh, ~/.aws, prod kubeconfigs, and unrelated repos",
        ],
        [
          "Modify bounded implementation",
          { label: "Allowed in isolated workspace", tone: "allow" },
          "Dedicated git branch or worktree inside the sandbox; optional local PreToolUse or pre-commit hook to fail fast on out-of-scope edits",
        ],
        [
          "Run local tests",
          { label: "Allowed within environment policy", tone: "allow" },
          "Disposable local fixtures or containers with dummy credentials only; restrict or disable outbound network egress where feasible",
        ],
        [
          "Create branch / propose PR",
          { label: "Allowed within policy", tone: "allow" },
          "Scoped GitHub App or fine-grained PAT restricted to one repo (contents: write, pull_requests: write; no force-push or ruleset bypass)",
        ],
        [
          "Add external dependencies",
          { label: "Policy-controlled", tone: "policy" },
          "Lockfile and license CI checks, dependency allowlists, and CODEOWNERS on package manifests (package.json, go.mod, pyproject.toml)",
        ],
        [
          "Propose changes to protected tests & agent-routed docs",
          { label: "Proposal allowed; independent review required", tone: "review" },
          "CODEOWNERS on tests/protected/, contracts/, AGENTS.md, and agent-routed docs + main branch ruleset + unconditional main-baseline CI job",
        ],
        [
          "Change shared CI/CD or verification policy",
          { label: "Protected owner approval", tone: "protected" },
          "Agent tokens WITHOUT workflows: write; CODEOWNERS on .github/; branch ruleset requiring named checks and dismissing stale approvals",
        ],
        [
          "Access production secrets",
          { label: "Denied by default", tone: "deny" },
          "Never export prod secrets or .env.production into developer or agent shells; use short-lived CI OIDC tokens scoped to protected deploy jobs",
        ],
        [
          "Perform production mutations",
          { label: "Explicit authorization / protected deploy", tone: "deny" },
          "Separate deploy credentials locked behind protected CI environments, least-privilege DB roles, and explicit human rollout approval",
        ],
      ],
    },
    guardrails: [
      {
        title: "Separate hard boundaries from soft local hooks",
        text: "OS/container sandboxes, fine-grained tokens without workflows: write, server-side branch rulesets, and DB role grants are hard security boundaries. Coding-agent PreToolUse hooks, command denylists, and prompt rules are soft local guardrails: use them to fail fast before wasting retries, never as your sole security layer.",
      },
      {
        title: "Treat external text and routed docs as an attack surface",
        text: "Issues, PR comments, web pages, packages, logs, and API responses can carry prompt injections—never let untrusted text trigger privileged actions. Likewise, markdown routed from AGENTS.md acts as policy for stateless agents, so protect agent-routed docs with CODEOWNERS as Meta-changes.",
      },
      {
        title: "Start with three concrete controls on day one",
        text: "You do not need an enterprise agent platform to enforce permissions: (1) run coding agents in a container or restricted OS user with zero prod secrets, (2) issue agent automation a single-repo token without workflows: write or ruleset bypass, and (3) enable a main ruleset enforcing CODEOWNERS and required check names.",
      },
    ],
    link: { href: "starter-kit/#ruleset-selftest", text: "Copy the CODEOWNERS, ruleset, and 4-PR red-team selftest" },
  },
  parallelExecution: {
    id: "parallel-execution",
    badge: "Optional · Advanced practice",
    title: "Agent orchestration and parallel execution",
    principle: "Parallelize independent work, not overlapping reasoning.",
    intro: "This playbook works cleanly with one developer and one agent running sequentially. Add parallel streams only when module seams and frozen contracts clearly outweigh integration cost—sequential work is usually faster to verify.",
    figure: "parallelExecution",
    notes: [
      "Give each parallel builder clear file ownership, agreed interface contracts, and an isolated workspace (git worktrees or containers are optional helpers, not prerequisites).",
      "Treat integration as a real step: merge slices into one candidate, resolve conflicting assumptions, and run cross-module integration checks.",
      "Give the independent verifier the original intent plus the integrated diff—never just the builders’ own summaries.",
      "Do not lock into fixed agent counts or orchestration frameworks; add concurrency only when sequential execution is genuinely the bottleneck.",
    ],
  },
  example: {
    title: "Order cancellation: bounded recovery under a dropped reply",
    context: "Illustrative scenario (fictional walkthrough): the builder implements the refund worker against a disposable local provider simulator.",
    artifact: `# Local harness run (interrupt after provider write)
Fixture    Paid order O41 · cancellation C41 · stored refund identity R17
Inject     Provider issues transfer P88, then network drops acknowledgement
Action     Restart worker; replay pending instruction C41 within replay window
Observe    Orders state: Cancelled | Payments record: R17 -> P88 | Provider transfers: 1

# Escalation rule triggered during attempt 1
Finding    Worker generated a fresh UUID on restart -> provider recorded 2 transfers.
Action     Kept failing test intact; persisted deterministic R17 before outbound call.
Open gap   Provider replay window is 24h; expired-window lookup still needs Payments review.`,
    reading: "The builder exercises real crash recovery instead of mocking HTTP 200, keeps the failing assertion untouched until fixed, and flags the unverified 24-hour window explicitly.",
  },
  failures: [
    {
      when: "An agent edits tests, lint rules, or types to make a failing build pass",
      response: "Treat silent check weakening as a hard stop. Keep baseline checks protected, allow legitimate test proposals only through explicit review, and inspect test diffs first.",
    },
    {
      when: "Iterative retries turn a 50-line task into a sprawling 900-line refactor",
      response: "Abort the branch. Capture what confused the agent in Stage 01 or Stage 02, reset cleanly, and regenerate within tighter bounds.",
    },
    {
      when: "The loop spins on an underspecified product or dependency rule",
      response: "Respect the retry cap. Escalate the ambiguity to the owning engineer so intent is settled before burning more cycles.",
    },
  ],
  exit: "A small, scoped candidate commit built within enforced permissions whose local verify command passes with intact baselines, plus concise notes on key choices and any remaining unverified gaps.",
};
