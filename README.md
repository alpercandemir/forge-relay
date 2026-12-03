# Closed Loop

An engineering handbook for the agentic software development lifecycle.

When an agent opens a pull request and every test passes, teams still need to know what those tests verified, which boundaries held, and who owns the outcome in production. **Closed Loop** organizes agent-assisted delivery into **five stages connected by three feedback loops** over a durable engineering substrate.

## Structure

- **Overview** — Four foundational shifts and an interactive three-loop lifecycle map.
- **01 · Foundation & Harness** — Durable contracts vs. disposable code, guidance vs. enforcement, repo-native context, and fast local harnesses.
- **02 · Intent & Specification** — Lightweight intent contracts, invariants, and decomposing work across contract boundaries.
- **03 · Bounded Execution** *(Inner loop)* — Local self-verification loops, stopping rules, anti-tampering boundaries, and regenerate-over-patch discipline.
- **04 · Verification & Risk** *(Verification loop)* — Untrusted producer vs. trusted verifier, SHA-bound evidence matrices, interactive risk tiers, and separated merge/release authority.
- **05 · Production & Evolution** *(Outer loop)* — Progressive rollout, technical vs. behavioral signals, state reconciliation, upstream feedback routing, and rule pruning.
- **End-to-End Walkthrough** — Contrasts a low-risk fast lane against a full closed-loop trace of self-service order cancellation.
- **Adoption & Anti-Patterns** — Pragmatic sizing from a small team to a high-stakes org, plus six common agentic failure modes.

## Build and preview locally

Zero external dependencies—only Node.js 22+ to generate the static site and any static file server to preview it.

```bash
node site/build.mjs
python3 -m http.server 8000 --bind 127.0.0.1 --directory site/dist
```

Open `http://127.0.0.1:8000/`. Edit files under `site/` and re-run `node site/build.mjs` to rebuild.

## Publish to GitHub Pages

Changes to `site/` on `main` build and deploy automatically to GitHub Pages via [.github/workflows/pages.yml](.github/workflows/pages.yml).
