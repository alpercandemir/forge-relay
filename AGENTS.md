# Reflexive Engineering — Agent Context Router

Use English for all project content, including code identifiers, comments, messages, tests, examples, documentation, and commit messages.

## Repository map

- `README.md` — Project overview, core failure modes, quick start, and local commands.
- `templates/` — Drop-in starter kit files (`intent-templates.md`, PR template, `protected-verify.yml` GitHub Action, `CODEOWNERS`, `ruleset-and-selftest.md`, independent verifier prompt, weekly reflexive cadence). Rendered directly into the Starter Kit page at build time.
- `site/content/` — Source data for all handbook pages (`overview.mjs`, `walkthrough.mjs`, `adoption.mjs`, `starter-kit.mjs`, and `stages/*.mjs`).
- `site/diagrams/` — Inline SVG lifecycle map (`system-map.mjs`) and stage diagrams (`stage-figures.mjs`).
- `site/build.mjs` — Zero-dependency static site generator (Node.js 22+) writing into `site/dist/`.
- `site/style.css` — Light/dark design tokens and responsive layout rules.
- `scripts/verify.mjs` — Local and CI verification harness (build, internal links, anchors, search index, and content guardrails).
- `.github/workflows/pages.yml` — Verification gate and GitHub Pages deployment.

## Editorial rules

- Position Reflexive Engineering as a practical engineering playbook, not an enterprise operating model or heavy framework.
- Write in direct engineering prose; avoid consulting jargon and unverified organization-scale claims.
- Keep the site zero-dependency (standard Node.js 22+ only; do not add npm packages without explicit approval).
- Preserve all five stages, three feedback loops, accessibility attributes, and light/dark theme support.

## Standard commands

- `make build` (or `node site/build.mjs`) — Build static HTML/CSS into `site/dist/`.
- `make verify` (or `node scripts/verify.mjs`) — Run the full local verification suite before presenting changes.
- `make dev` — Build and serve `site/dist/` at `http://127.0.0.1:8000/`.

## Protected boundaries

- Do not weaken or bypass checks in `scripts/verify.mjs` or `.github/workflows/pages.yml` to make a failing build pass.
- Do not change remote URLs or GitHub Pages paths without explicit approval.
