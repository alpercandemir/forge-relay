export default {
  id: "walkthrough",
  title: "End-to-End Walkthrough",
  href: "walkthrough/",
  group: "Practical guides",
  description: "Compare three risk tiers in practice—a low-risk docs fix, an everyday 30-minute SaaS feature on a 3-person team, and a worked high-risk cancellation scenario—plus durable vs. temporary artifacts.",
  lede: "Ceremony scales with blast radius, not team size. Compare three paths below: a 2-minute low-risk docs fix, an everyday 30-minute feature on a 3-person team, and a worked high-risk order cancellation tracing all five stages.",
  fastLane: {
    title: "Low risk · External documentation fix (~2 min)",
    summary: "An agent fixes a broken parameter description in an external API reference page under docs/public/ (outside agent instruction routing). Routine changes follow the same principles with almost zero ceremony—no spec doc, no ADR, and no manual review queue.",
    steps: [
      { label: "Repo Policy", text: "Standing CI policy allowlists only external, non-executable markdown under docs/public/. Agent-routed engineering docs (AGENTS.md, docs/architecture.md, domain.md, conventions.md) are Meta-changes and can never auto-merge." },
      { label: "Execution", text: "Agent edits the sentence and runs the local link and formatting check." },
      { label: "Verification & Merge", text: "Deterministic CI confirms every changed file sits inside the docs/public/ allowlist (no code, contracts, or agent-routed docs touched) and links resolve. Merges automatically without trusting any author risk checkbox." },
    ],
  },
  standardLane: {
    title: "Standard risk · Everyday SaaS feature on a 3-person team (~30 min)",
    summary: "Adding a date-range filter to a tenant-scoped invoice export endpoint. Most daily product work looks like this—five lines of intent, one independent check, and a permanent type upgrade instead of heavy process.",
    steps: [
      { label: "1 · Intent (3 min)", text: "Five lines in the GitHub issue: expected CSV filter behavior, two edge cases (empty range, cross-tenant ID), one invariant (tenant A never reads tenant B), and out of scope." },
      { label: "2 · Bounded execution (15 min)", text: "Agent updates the query helper and endpoint handler inside one module, runs make verify locally, and opens a small PR stating the before/after filter behavior." },
      { label: "3 · Independent check (8 min)", text: "Protected CI confirms existing baseline tests stay untouched; a peer runs one cross-tenant test case against the commit and merges directly (no rollout pilot needed)." },
      { label: "4 · Reflexive upgrade (4 min)", text: "Review notices the agent initially forgot tenant scoping on a helper query. Instead of adding a warning line to AGENTS.md, the team makes tenantId a required typed argument." },
    ],
  },
  unitOfWork: {
    id: "unit-of-work",
    title: "Unit of work: from intent to observed outcome",
    intro: "A single-change view of the five stages and three feedback loops. Not every change needs a separate release flag, and not every observation creates a new ticket.",
    figure: "taskLifecycle",
  },
  artifacts: {
    id: "artifact-lifecycle",
    title: "Durable repo memory vs. temporary scratchpad",
    intro: "Do not create a spec file, ADR, or saved plan for every ticket. Store long-lived rules where future sessions will hit them, and let temporary reasoning stay ephemeral.",
    table: {
      caption: "Where long-lived knowledge and task-scoped notes belong",
      headers: ["Artifact", "Recommended home"],
      rows: [
        ["Significant architecture decisions", "Versioned repository (docs/adr/)"],
        ["Domain invariants", "Contracts and executable tests"],
        ["API / event contracts", "Versioned repository or contract registry"],
        ["Task-specific acceptance criteria", "Issue, ticket, or PR description"],
        ["Implementation plan", "Issue comment or agent session (discard unless reusable)"],
        ["Temporary reasoning", "Agent session; keep only decisions and proof that matter"],
        ["Verification proof", "Pull request checks and CI logs tied to commit SHA"],
        ["Production & review learning", "Lowest-cost durable fix: test, linter, fixture, or routed doc"],
      ],
    },
  },
  feature: {
    title: "Illustrative scenario · High-risk order cancellation",
    summary: "Fictional end-to-end walkthrough illustrating all five stages on a money-moving change: customers can cancel a paid order until Orders commits it to dispatch. Orders controls dispatch eligibility; Payments controls refunds and provider reconciliation. For the runnable Go + PostgreSQL 17 implementation, real verifier rework counts, and live GitHub Actions red-team proofs, see the companion Empirical Case Study.",
    timeline: [
      {
        stageId: "foundation",
        num: "01",
        stage: "Foundation & Harness",
        loop: "Repo foundation",
        headline: "Verify boundaries and disposable harness before touching code",
        whatHappens: "The repo entry file routes contributors straight to orders/cancellation/, payments/refunds/, and contracts/refund-request/. Database roles mechanically block Orders from writing to the Payments refund ledger, and a local disposable provider simulator can drop network replies after issuing transfers.",
        artifact: `Boundary check   Orders -> refund_instructions (ALLOWED) | payments.ledger (DENIED)
Contract sample  contracts/refund-request/example.json (cancellation_id, charge_id, amount)
Local harness    task verify -- cancellation (disposable provider simulator)`,
      },
      {
        stageId: "intent",
        num: "02",
        stage: "Intent & Specification",
        loop: "Upstream contract",
        headline: "Agree on behavior, risk, and pilot criteria before coding",
        whatHappens: "Orders and Payments mark the change high risk because retries can move money twice. They agree on both race orderings, require ownership checks before cancellation, and cap each order at one refund. They name who controls the rollout, set pilot pause criteria, and freeze the refund-request contract.",
        artifact: `Case A     Cancel commits first   -> dispatch refused, 1 refund due
Case B     Dispatch commits first -> cancel refused, 0 refunds due
Case C     Duplicate cancel click -> existing cancellation and refund status
Checks     Verify both race orderings and recovery before and after replay expiry.
Pause      Pause intake on any overdue or duplicate refund. Payments reconciles.
Expand     All refunds confirmed within 10 minutes of cancellation, 0 duplicates,
           and at least 90% of customers who start an eligible cancellation finish without support.`,
      },
      {
        stageId: "execute",
        num: "03",
        stage: "Bounded Execution",
        loop: "Inner loop · seconds–min",
        headline: "Catch a restart bug locally without weakening assertions",
        whatHappens: "On attempt 1, the builder’s worker loses a provider reply, restarts, mints a fresh UUID, and triggers a duplicate transfer in the simulator. Instead of loosening the test or mocking a happy response, the builder persists a deterministic refund identity before the outbound call, re-runs the check cleanly, and flags expired-window lookups as an open gap.",
        artifact: `Attempt 1  FAIL  Provider recorded 2 transfers after worker restart (new UUID minted)
Attempt 2  PASS  Persisted deterministic identity R17 -> replay returned original transfer P88
Open gap   Provider replay window expires after 24h; expired-window lookup unverified locally`,
      },
      {
        stageId: "verify",
        num: "04",
        stage: "Verification & Risk",
        loop: "Verification loop · min–hours",
        headline: "Reject a green-CI candidate on a race, then split merge from release",
        whatHappens: "Candidate a61e0d2 passes sequential CI tests. An independent check pauses cancellation after its eligibility read, lets dispatch commit, then catches a refund instruction fired on a dispatched order. The candidate returns to Stage 03. On b84c317 (PR #142), both race orderings pass and Payments checks recovery before and after replay expiry. Owners approve an inactive merge with the flag OFF, while the release owner separately authorizes a 20-order pilot.",
        link: { href: "stages/verify/#pr-evidence", text: "Inspect the commit-checked PR #142 layout in Stage 04" },
        artifact: `SHA a61e0d2  CI: Passed | Independent race check: FAILED -> Blocked, returned to Stage 03
SHA b84c317  CI: Passed | Both race orderings: Passed | Production pilot: PENDING
Payments     Before expiry: replay returns the original transfer.
             After 24h: look up the transfer. If unclear, hold for Payments without resending.
Authority    Orders + Payments approve inactive merge (flag OFF). Release owner approves 20 orders.`,
      },
      {
        stageId: "evolve",
        num: "05",
        stage: "Production & Evolution",
        loop: "Outer loop · hours–days",
        headline: "Pause on overdue refunds, then verify the fix in a second pilot",
        whatHappens: "Two of 20 refunds miss the ten-minute target even though HTTP errors stay at zero. The release owner pauses intake and expansion. Payments reconciles both refunds, and a delayed provider webhook for R84 opens a redundant review task. The team updates the spec, adds a lookup for pending refunds before the deadline, and adds regression checks for both late-event cases before running a second 20-order pilot.",
        artifact: `First pilot    0% HTTP errors, 18 refunds confirmed within 10 minutes, 2 overdue -> HOLD
Rework         Acknowledge matching late webhooks. Alert Payments on conflicting amounts.
Second pilot   20/20 refunds confirmed within 10 minutes, 0 duplicates.
               2 matching late confirmations acknowledged, 0 redundant review tasks.
Customer goal  19/20 who started an eligible cancellation finished without support (95%).
Decision       Release owner approves the next larger cohort. The repo inherits both new checks.`,
      },
    ],
  },
};
