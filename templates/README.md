# Reflexive Engineering — Drop-In Starter Kit

Copy only the files that solve real friction in your repository. None of these templates require a specific AI coding tool, language, or orchestration platform.

| File | Drop into your repo | Stage | What it gives you |
| --- | --- | --- | --- |
| [`intent-templates.md`](intent-templates.md) | Issue templates or team snippet | 02 · Intent | Three right-sized intent notes (`Low`, `Standard`, `High`) so small work stays light |
| [`github/pull_request_template.md`](github/pull_request_template.md) | `.github/pull_request_template.md` | 04 · Verify | Concise commit-checked PR proof with explicit untested gaps and test-edit check |
| [`github/workflows/protected-verify.yml`](github/workflows/protected-verify.yml) | `.github/workflows/protected-verify.yml` | 04 · Verify | Runs `main`’s untouched protected tests against the PR diff and flags policy/test edits |
| [`independent-verifier-prompt.md`](independent-verifier-prompt.md) | Local verifier script / prompt | 04 · Verify | Protocol for a fresh reviewer session without builder-summary bias |
| [`reflexive-loop-cadence.md`](reflexive-loop-cadence.md) | Team docs / retro checklist | 05 · Evolve | Weekly 15-minute triage, 4-rung escalation ladder, and monthly `AGENTS.md` pruning |

## Recommended adoption order

1. Start with a single repeatable local verify command (`Makefile`, `Taskfile.yml`, or `package.json` script) and a short `AGENTS.md`.
2. Drop in `.github/pull_request_template.md` and use the **Standard** intent block on your next non-trivial issue.
3. Add `.github/workflows/protected-verify.yml` as soon as you have baseline tests or contracts that agents must not silently weaken.
4. Run the 15-minute weekly triage once repeated PR comments or agent retries start showing up.
