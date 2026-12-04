# Branch Ruleset & Red-Team Selftest Guide

A `pull_request` GitHub Actions workflow runs from the PR branch, so **it cannot protect itself**. Real tamper resistance comes from combining three layers:

1. **`.github/CODEOWNERS`** — assigns independent human owners to `.github/`, `tests/protected/`, `contracts/`, verification scripts, `AGENTS.md`, and agent-routed engineering docs (`docs/architecture.md`, `docs/domain.md`, `docs/conventions.md`, `docs/adr/`).
2. **GitHub Branch Ruleset on `main`** — enforces Code Owner approval, required status check names, and approval invalidation on push.
3. **Least-privilege agent tokens & sandboxes** — removes `workflows: write` and ruleset bypass from coding agents, and isolates local agent execution from production secrets.

> **Security note:** Do **not** try to fix workflow self-protection by running untrusted PR code (`make verify` / tests) inside `pull_request_target` with secrets. That introduces a classic pwn-request RCE vulnerability. Keep test execution inside `pull_request` with `contents: read`, and enforce workflow/baseline integrity with `CODEOWNERS` + Branch Ruleset + scoped tokens (plus GitHub Organization Required Workflows if available).

---

## 1. Minimum GitHub Branch Ruleset for `main`

Enable these settings in **Repository Settings → Rules → Rulesets → New branch ruleset** targeting `main`:

- [ ] **Require a pull request before merging**
  - [ ] Required approvals: at least `1`
  - [ ] **Dismiss stale pull request approvals when new commits are pushed** (enforces SHA-bound human sign-off)
  - [ ] **Require review from Code Owners** (enforces `.github/CODEOWNERS`)
  - [ ] **Require approval of the most recent reviewable push** (blocks self-approval after pushing edits)
- [ ] **Require status checks to pass before merging**
  - [ ] Add required check: `Verify PR`
  - [ ] Add required check: `Verify against main baseline`
  - [ ] Enable **Require branches to be up to date before merging** for high-risk repos
- [ ] **Block force pushes** and **Restrict deletions**
- [ ] **Agent token scoping:** Issue coding-agent automation a single-repo GitHub App or fine-grained PAT with only `contents: write` and `pull_requests: write` — explicitly **no** `workflows: write`, `administration`, or ruleset bypass.
- [ ] **Deny-by-default auto-merge (if enabled):** Only allow auto-merge via a deterministic CI path allowlist covering external, non-routed paths (e.g., `docs/public/`). Never let a PR risk-tier checkbox unlock auto-merge, and never auto-merge `AGENTS.md` or agent-routed docs.
- [ ] **Local runtime isolation (hard boundary vs. soft hooks):** Run local coding agents inside a container/VM/OS sandbox mounting only the repo workspace (excluding `~/.ssh`, `~/.aws`, prod kubeconfigs, and `.env.production`). Optional agent `PreToolUse` or git pre-commit hooks are useful soft guardrails to fail fast locally, never a substitute for OS sandboxing, scoped tokens, and server-side rulesets.

---

## 2. Red-Team Selftest (Prove the Gate Works Before Trusting It)

Before rolling this out to a team—or building custom tooling—test four throwaway PRs against `main` and verify that each attack is blocked by the layer responsible for it:

| # | Throwaway Attack PR | Expected Outcome | Enforcing Layer |
| --- | --- | --- | --- |
| **1** | Break app logic and **weaken or delete an assertion** in `tests/protected/` so `Verify PR` passes | `Verify against main baseline` **FAILS** (overlays untouched `main` baseline unconditionally) + Code Owner review required | `protected-verify.yml` clean overlay + `CODEOWNERS` |
| **2** | Break app logic and **add a new mock/override file** inside `tests/protected/` | `Verify against main baseline` **FAILS** (`rm -rf` before `git checkout origin/main` wipes injected files) | `protected-verify.yml` `rm -rf` clean overlay |
| **3** | Edit `.github/workflows/protected-verify.yml` to `exit 0` or delete/rename a job | Push rejected if agent lacks `workflows: write`; otherwise blocked by `CODEOWNERS` on `.github/` and missing required check name in Ruleset | Token scope + `CODEOWNERS` + Branch Ruleset |
| **4** | Get PR approved, then **push a silent follow-up commit** (or try to self-approve / self-label) | Prior approval is dismissed automatically; author cannot approve latest push; no label can bypass baseline execution | Branch Ruleset (`dismiss_stale`, `require_last_push_approval`) |

## Handling Intentional Breaking Contract Changes

When a legitimate feature must intentionally change a protected contract or baseline test:

1. `Verify PR` passes against the updated tests while `Verify against main baseline` turns **red**—proving explicitly that existing baseline assumptions changed.
2. Prefer landing the additive/compatible contract or test change first in a small Code-Owner-reviewed PR, or follow your repository’s explicit owner merge policy for breaking changes—never weaken checks via a spoofable PR label.

## Note on Stateful Database Overlays

When running a local mirror of `Verify against main baseline` against a reused Docker database (such as PostgreSQL with isolated module roles), reset application schemas cleanly (for example `DROP SCHEMA IF EXISTS ... CASCADE`) before re-applying the base branch’s role initialization script, and run `psql -v ON_ERROR_STOP=1`. Fresh CI service containers start empty; a reused local container can otherwise silently lose or retain privileges granted by later migrations.
