## Intent & Risk
- **Issue / Intent:** #<issue-number>
- **Risk tier:** `[ ] Low` · `[ ] Standard` · `[ ] High` · `[ ] Meta-change (CI / tests / policy)`
- **Key trade-offs (1–3 bullets):**
  - 

## Commit-Checked Verification
> Bind results to the current head commit SHA. Pushing new commits resets prior verdicts.

- [ ] Local verify command passed (`<e.g. make verify / npm test>`)
- [ ] Independent check passed (`<protected CI suite / peer / fresh verifier>`)
- **Explicit untested gaps / pending checks:** <write "None" only if nothing remains unverified>

## Check Integrity
- Did this PR modify protected tests, contracts, CI workflows, or `AGENTS.md`?
  - `[ ] No`
  - `[ ] Yes` — explain why and request independent owner review: 

## Rollout (High-risk changes only — delete for Low / Standard)
- **Flag / inactive merge:** `FLAG_NAME=off` by default
- **Rollout owner & pause signal:** @handle · pause if <behavioral threshold>
