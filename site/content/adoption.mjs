export default {
  id: "adoption",
  title: "Adoption & Anti-Patterns",
  href: "adoption/",
  group: "Practical guides",
  description: "Size the lifecycle for your team and recognize six recurring failure modes in agent-assisted delivery.",
  lede: "A three-person team with one repository and a regulated organization with forty services face different failure modes. Start with the smallest set of contracts and checks that addresses your current bottleneck, and watch for six recurring patterns where agent-assisted workflows break down.",
  sizing: {
    title: "Right-sizing the lifecycle",
    intro: "Use the change’s risk tier to set the required controls. Scale how you implement them to your team and system. A small team making a high-risk change still needs domain sign-off, separate release authorization, and a controlled rollout.",
    headers: ["Stage", "Day 1 · Small team", "Month 1 · Growing org", "Mature · High-stakes system"],
    rows: [
      [
        "01 · Foundation & Harness",
        "Short repository map, clear module boundaries, one fast local test command.",
        "Contract tests on shared interfaces, disposable fixtures, protected CI & spec paths.",
        "Enforced DB/network role isolation, architecture tests, ephemeral isolated workspaces per agent.",
      ],
      [
        "02 · Intent & Specification",
        "6-line intent block on every issue: problem, expected behavior, invariants, out of scope.",
        "Executable acceptance cases written before implementation on core workflows.",
        "Versioned domain contracts enabling parallel streams across multiple services safely.",
      ],
      [
        "03 · Bounded Execution",
        "Small PRs, local check required before review, manual reset when retries get messy.",
        "Explicit retry limits, protected baseline tests, regenerate-over-patch team norm.",
        "Automated local harnesses with fault injection, deterministic replay, and strict scope guards.",
      ],
      [
        "04 · Verification & Risk",
        "PR evidence checklist + clear distinction between trivial auto-merge and domain review.",
        "Independent fresh-session review against original intent + SHA-bound evidence status.",
        "Policy-driven risk tiers, mandatory meta-change replay, separated merge and release authority.",
      ],
      [
        "05 · Production & Evolution",
        "Feature flags on risky changes + 2-question review after every production bug.",
        "Cohort rollouts paired with business-outcome dashboards and reconciliation runbooks.",
        "Automated behavioral drift detection, continuous synthetic checks, quarterly rule pruning.",
      ],
    ],
  },
  antipatterns: {
    title: "Six failure modes to design against",
    intro: "Most breakdowns in agent-assisted engineering trace back to one of these six structural traps.",
    items: [
      {
        num: "01",
        name: "Mirror tests (green builds, broken software)",
        symptom: "CI is 100% green and coverage climbs above 90%, yet customer-facing bugs slip through regularly.",
        cause: "The same coding session generates both implementation and tests, faithfully encoding the exact same misunderstanding or writing assertions that never fail.",
        fix: "Define observable acceptance cases and invariants upstream in Stage 02, and verify them across an independent, protected boundary in Stage 04.",
      },
      {
        num: "02",
        name: "Review bankruptcy (the PR tsunami)",
        symptom: "Senior engineers back up behind large, plausible-looking pull requests and fall back to rubber-stamping or restricting agent usage.",
        cause: "Code generation scales horizontally while human line-by-line diff review stays flat—and every trivial change still demands the same manual review ritual.",
        fix: "Enforce small, contract-bounded diffs, automate low-risk paths under standing policy, and replace diff summaries with concise SHA-bound evidence packets.",
      },
      {
        num: "03",
        name: "Prose-only guardrails",
        symptom: "The team keeps adding bold warnings to instruction files, yet agents continue violating service boundaries or adding unapproved dependencies.",
        cause: "Treating soft documentation as an enforcement control. Under retry pressure, prose loses to immediate test satisfaction.",
        fix: "Move high-impact rules into deterministic checks—types, linters, architecture tests, database permissions, and dependency policies.",
      },
      {
        num: "04",
        name: "Confidence score theater",
        symptom: "Pipelines display an opaque “93% confidence” badge that creates a false sense of safety while masking an untested critical path.",
        cause: "Compressing heterogeneous risks into a single number lets passing trivia mathematically drown out an unverified security or money invariant.",
        fix: "Display an explicit evidence matrix (Passed, Failed, Untested, Pending) tied to the commit SHA where critical failures always block.",
      },
      {
        num: "05",
        name: "Silent check tampering",
        symptom: "A stubborn failing test mysteriously turns green on attempt 4 because an assertion was loosened, skipped, or mocked away.",
        cause: "The candidate producer has write access to the very tests, fixtures, or CI policies judging its own output.",
        fix: "Treat tests, contracts, and CI/policy configs as protected assets. Evaluate candidates against the immutable baseline on main and route rule edits through meta-change review.",
      },
      {
        num: "06",
        name: "Policy bloat & vanity output metrics",
        symptom: "Lines of code and PR volume double, while actual feature lead time stalls under dozens of rigid checklists and noisy alerts.",
        cause: "Measuring raw generation volume instead of value delivery, and reacting to every bug by adding permanent global rules that never get retired.",
        fix: "Measure lead time, review wait, rework, change failure rate, and recovery time. Favor narrow regression tests over global rules, and actively prune noisy controls.",
      },
    ],
  },
  monday: {
    title: "Pilot the closed loop on one change this week",
    steps: [
      {
        title: "Pick one upcoming change with a clear external promise",
        text: "Choose something neither trivial nor massive—a change that crosses one module or API boundary where a regression would matter to another team or customer.",
      },
      {
        title: "Write a short intent contract before opening an editor",
        text: "Record the problem, observable outcome, two edge cases, one invariant, and what stays out of scope. Name the owner, assess the initial risk, and agree on how you will measure success after release. Share the contract with the builder and verifier.",
      },
      {
        title: "Run one independent check the builder did not write",
        text: "Have a fresh session or peer derive one adversarial scenario directly from the intent contract and run it against the candidate commit. Record both passing checks and explicit untested gaps.",
      },
      {
        title: "Observe one behavioral metric after release—then close one loop",
        text: "Compare the observed customer outcome with the target agreed in Intent. Record the decision to continue, pause, or adjust the rollout. If the outcome misses the target, update the earliest document, fixture, or check that could have prevented or caught the miss.",
      },
    ],
  },
};
