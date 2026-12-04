# Intent Templates (Right-Sized by Risk)

Pick the smallest block that removes ambiguity for the change. Paste it directly into your GitHub issue, Linear ticket, or PR description—do not create separate spec files for routine work.

---

## 1. Low Risk (external/user-facing docs, copy, isolated non-critical UI)

```markdown
- **Goal:** <one sentence describing the visible fix>
- **Check:** <local lint / link / build command>
- **Proposed risk:** Low (strictly inside allowlisted external paths such as `docs/public/`; no code, contracts, `AGENTS.md`, or agent-routed docs touched)
```

---

## 2. Standard / Medium Risk (everyday feature or bugfix — ~3 minutes)

```markdown
### Intent
- **Outcome:** <what a user or caller can observe once this ships>
- **Edge cases to handle:**
  1. <failure, empty, permission, or retry case>
  2. <second realistic edge case>
- **Invariant (must stay true):** <rule that cannot break, e.g. tenant isolation or idempotency>
- **Out of scope:** <what this change deliberately does NOT touch>
- **Owner & risk:** @handle · Standard
- **Independent check:** <protected baseline test (`tests/protected/`), fresh-context verifier pass, or peer review against an explicit failure edge>
```

---

## 3. High Risk (auth, billing, migrations, external side effects)

```markdown
### Intent & Contract
- **Problem:** <what fails today>
- **Observable outcome:** <exact user/caller states after the change>
- **Risk & owners:** High (<irreversible side effect or blast radius>)
  - Feature / merge owner: @handle
  - Rollout owner: @handle (may be separate from merge)

### Acceptance & Failure Cases
1. <primary happy path>
2. <competing transition / race / retry ordering>
3. <permission denial or duplicate request>

### Invariants (hard blockers)
- <invariant 1 — e.g. at most one refund per cancelled order>
- <invariant 2 — e.g. caller can act only on own tenant/account>

### Rollout & Pause Criteria
- **Merge strategy:** Inactive behind feature flag (`FLAG_NAME=off` by default)
- **Pilot cohort:** <e.g. internal accounts or first 20 requests>
- **Customer signal to watch:** <behavioral metric + time window>
- **Pause & reconcile if:** <exact condition that halts expansion + who reconciles in-flight state>

### Out of Scope
- <explicit boundary>
```
