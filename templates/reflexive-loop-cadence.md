# Reflexive Loop Cadence (Repo Memory for Stateless Agents)

Human teammates remember PR review feedback next month. Stateless coding agents start every session blank. Run this lightweight cadence so recurring mistakes become permanent repo upgrades—without turning `AGENTS.md` into an unreadable wall of prose.

---

## The "Twice Rule" Trigger

- **1st time** a mistake happens (a review nit, an agent retry loop, or a minor bug): fix the PR and move on. Do not add a global rule for a one-off glitch.
- **2nd time** the same mistake or review comment appears: treat it as a missing piece of repo memory and promote it using the Escalation Ladder below.

---

## Weekly 15-Minute Triage

Run once a week (solo or with the team—no slides, no formal ceremony):

1. **Scan (5 min):** Skim the last 5–10 merged PR review threads, stuck agent sessions, and production surprises.
2. **Cluster (3 min):** Spot any issue that appeared **at least twice** (e.g. forgotten tenant filter, wrong HTTP client wrapper, missing migration check, flaky fixture).
3. **Pick 1–2 upgrades (2 min):** Choose only the highest-frequency friction—never try to fix everything at once.
4. **Encode via the Escalation Ladder (5 min):** Open a tiny follow-up task or PR placing the fix at the **highest rung possible**:

| Priority | Where to encode the lesson | Example |
| --- | --- | --- |
| **1 (Best)** | Types, compiler rules, schema, or DB permissions | Make `tenantId` a required parameter in the query helper; deny cross-schema DB writes |
| **2** | Linter, architecture test, unit or contract test | Ban importing raw `fetch` where the retry wrapper is required; add a regression test for the race |
| **3** | Local fixture, simulator, or `verify` command | Add a dropped-reply fixture to the local harness; verify links/anchors in `scripts/verify.mjs` |
| **4 (Last resort)** | Module-local doc or 1-line pointer in `AGENTS.md` | Point `AGENTS.md` to `payments/README.md` only when the rule cannot be checked mechanically |

---

## Monthly 10-Minute Pruning (Preventing Policy Bloat)

Once a month, open `AGENTS.md` and top-level rule files and delete ruthlessly:

- [ ] **Promoted rules:** Did a prose warning move into a type, linter, or test? Delete the prose line.
- [ ] **Dormant rules:** Has a rule not prevented a real mistake in 30+ days, or does it describe an obsolete pattern? Delete it.
- [ ] **Contradictions:** Do two instructions conflict or duplicate another doc? Keep one authoritative source and link to it.
- [ ] **Size check:** Can a fresh contributor read `AGENTS.md` in under 2 minutes? If not, move details next to the relevant module.
