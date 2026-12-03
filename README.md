# Reflexive Engineering

A practical, technology-agnostic engineering operating model for humans and AI agents.

> Build engineering environments where humans and agents can deliver verified outcomes, and where every meaningful change makes the next change easier, safer, and better.

Reflexive Engineering organizes delivery into **five stages connected by three feedback loops** and answers three complementary questions:

1. **Engineering Environment** — How do we create software environments in which humans and agents can work effectively?
2. **Engineering Execution** — How do we turn intent into verified, production-ready changes?
3. **Engineering Evolution** — How does each meaningful change improve the environment for future work?

## Structure

- **Overview** — The three engineering questions, an interactive lifecycle map, a seven-practice Quick Start, the four-question working agreement, and a human-agent responsibility matrix.
- **01 · Foundation & Harness** — Minimum viable evolving substrate, annotated agent-ready repository design, context architecture and progressive disclosure, local reasoning, standard engineering command interface, and guidance vs. enforcement.
- **02 · Intent & Specification** — Lightweight observable intent, invariants, initial risk and ownership, and contract-based decomposition.
- **03 · Bounded Execution** *(Inner loop)* — Scoped local verification loops, retry budgets, disciplined regeneration when patching adds risk, capability-based permissions and security, and optional parallel execution.
- **04 · Verification & Risk** *(Verification loop)* — Untrusted generation vs. protected verification, realistic SHA-bound pull request evidence packet, interactive risk tiers, and separated merge and release exposure authority.
- **05 · Production & Evolution** *(Outer loop)* — Progressive rollout, technical vs. behavioral signals, state reconciliation, organizational learning from production, reviews, and agent friction, and rule pruning.
- **End-to-End Walkthrough** — Low-risk fast-lane contrast, unit-of-work lifecycle, durable vs. temporary artifacts, and a complete five-stage order cancellation trace.
- **Adoption & Anti-Patterns** — Greenfield and existing-project bootstrapping paths, right-sizing across team sizes, six common failure modes, optional engineering effectiveness diagnostics, and a one-change pilot.

## Build and preview locally

Zero external dependencies—only Node.js 22+ to generate the static site and any static file server to preview it.

```bash
node site/build.mjs
python3 -m http.server 8000 --bind 127.0.0.1 --directory site/dist
```

Open `http://127.0.0.1:8000/`. Edit files under `site/` and re-run `node site/build.mjs` to rebuild.

## Publish to GitHub Pages

Changes to `site/` on `main` build and deploy automatically to GitHub Pages via [.github/workflows/pages.yml](.github/workflows/pages.yml).
