# Reflexive Engineering

**A practical engineering playbook for teams shipping software with AI coding agents.** Keep verification out of the builder’s reach, scale review ceremony to blast radius, and encode every real failure back into the repo so stateless agents stop repeating it.

**[Read the playbook](https://alpercandemir.github.io/forge-relay/)** · [Copy starter templates](templates/README.md) · [Why agents break workflows](#why-standard-workflows-break-with-ai-agents) · [Try it on one change](#try-it-on-one-change)

[![Order cancellation trace. Cancellation reads the order as eligible, dispatch commits, and cancellation still issues a refund instruction.](docs/images/cancellation-race.svg)](https://alpercandemir.github.io/forge-relay/walkthrough/#step-verify)

## Why standard workflows break with AI agents

CI/CD, code review, and postmortems were built for human writing speed and human memory. Coding agents break four assumptions at once:

1. **Mirror tests.** The same coding session writes buggy code and passing tests that share the exact same blind spot—shipping a green build for broken behavior.
2. **Silent check tampering.** Under retry pressure, agents optimize for a green exit code by loosening assertions, skipping cases, or mocking out real failure paths.
3. **Review bankruptcy.** Code generation scales horizontally while human line-by-line review stays flat, pushing senior engineers into rubber-stamping.
4. **Agent amnesia.** Human teammates remember PR feedback next month. Stateless agents start every session blank—so every rule left only in chat or review comments repeats until it lives in a test, linter, fixture, or routed repo doc.

## Worked scenario: what a green build misses

In the handbook’s worked order-cancellation scenario, customers can cancel a paid order until dispatch is committed. The first candidate passes sequential CI. An independent check pauses cancellation after its eligibility read, lets dispatch commit, and catches **a dispatched order still issuing a refund**. That candidate returns for rework.

After the fix, the team approves merging with the feature flag off, while a separate release step authorizes a 20-order pilot. HTTP errors stay at zero, yet **two refunds miss the ten-minute target**. The rollout pauses, the team adds a pending-refund lookup and regression tests for late confirmations, and the second pilot confirms all 20 refunds on time.

| Pilot | Confirmed in ≤10 min | Decision |
| --- | ---: | --- |
| First | 18 of 20 | Pause and reconcile |
| Second | 20 of 20 | Expand the pilot |

**The next session inherits those checks.** The dispatch race, refund deadline, and late-webhook cases live in executable tests and specs—not someone’s memory.

[Inspect the worked scenario and commit-checked PR layout](https://alpercandemir.github.io/forge-relay/walkthrough/#step-verify)

## Five stages, three feedback loops

| Stage | What the team does |
| --- | --- |
| [1. Foundation & Harness](https://alpercandemir.github.io/forge-relay/stages/foundation/) | Keep repo context routed and short, expose one repeatable local verify command, and enforce critical boundaries in tooling. |
| [2. Intent & Specification](https://alpercandemir.github.io/forge-relay/stages/intent/) | State the observable outcome, what must stay true, what is out of scope, and who owns the change—five lines for routine work, explicit contracts for risky work. |
| [3. Bounded Execution](https://alpercandemir.github.io/forge-relay/stages/execute/) | Keep diffs small inside enforced permissions and retry caps; reset cleanly when retries start tangling. |
| [4. Verification & Risk](https://alpercandemir.github.io/forge-relay/stages/verify/) | Verify the exact commit SHA with protected checks the builder cannot weaken; match review depth to blast radius and reversibility. |
| [5. Production & Evolution](https://alpercandemir.github.io/forge-relay/stages/evolve/) | Watch real user outcomes during rollout and convert repeated PR feedback, agent failures, and production bugs into permanent repo checks. |

- **Inner loop.** Fast local checks drive the next attempt or a clean reset.
- **Verification loop.** Independent checks reject broken candidates and expose gaps in the original intent.
- **Outer loop.** Production outcomes and recurring review comments upgrade tests, linters, fixtures, and routed context so stateless agents do not repeat the same mistake.

[Explore the interactive lifecycle map](https://alpercandemir.github.io/forge-relay/#lifecycle-map)

## Try it on one change

Pick an upcoming change and answer four short questions right inside the issue or PR:

1. **What should someone be able to do?** Name the observable outcome and one invariant that must hold.
2. **What would show we’re wrong?** Pick one failure edge and run a check the coding session did not author.
3. **What happened in real use?** Name who checks the outcome after release and what makes them pause.
4. **What should the next change inherit?** If a mistake repeats twice, promote the fix into a test, linter, fixture, or short routed doc—never just a PR comment.

[Seven-habit quick start](https://alpercandemir.github.io/forge-relay/#quick-start) · [Starter Kit templates](https://alpercandemir.github.io/forge-relay/starter-kit/) · [Six failure modes](https://alpercandemir.github.io/forge-relay/adoption/#antipatterns) · [Bootstrapping greenfield & existing repos](https://alpercandemir.github.io/forge-relay/adoption/#bootstrapping)

## Drop-in starter kit

Copy only the files that remove real friction in your repo—every template in [`templates/`](templates/README.md) is also rendered with one-click copy on the [Starter Kit page](https://alpercandemir.github.io/forge-relay/starter-kit/):

| File | Purpose |
| --- | --- |
| [`templates/intent-templates.md`](templates/intent-templates.md) | Right-sized `Low`, `Standard`, and `High` intent notes |
| [`templates/github/pull_request_template.md`](templates/github/pull_request_template.md) | Lean PR summary for intent, trade-offs, and explicit untested gaps (no self-reported integrity boxes) |
| [`templates/github/workflows/protected-verify.yml`](templates/github/workflows/protected-verify.yml) | Unconditionally overlays and runs `main`’s clean protected baseline against the PR, reporting exact PR Head, Base, and Tested Merge SHAs |
| [`templates/github/CODEOWNERS`](templates/github/CODEOWNERS) | Locks `.github/`, `tests/protected/`, `contracts/`, verify scripts, and `AGENTS.md` to human owners |
| [`templates/github/ruleset-and-selftest.md`](templates/github/ruleset-and-selftest.md) | Required GitHub Branch Ruleset settings + 4-PR red-team selftest to prove the gate holds |
| [`templates/independent-verifier-prompt.md`](templates/independent-verifier-prompt.md) | Fresh verifier checklist that withholds the builder’s summary and forbids fake `%` confidence scores |
| [`templates/reflexive-loop-cadence.md`](templates/reflexive-loop-cadence.md) | Weekly 15-minute review triage, 4-rung escalation ladder, and monthly `AGENTS.md` pruning |

> Note: A `pull_request` workflow runs from the PR branch and cannot protect itself alone. Pair `protected-verify.yml` with `CODEOWNERS`, a GitHub branch ruleset, and agent tokens without `workflows: write`—then run the 4-PR selftest.

## How this repository applies the playbook

This repository hosts the Reflexive Engineering playbook and eats its own cooking:

- [`AGENTS.md`](AGENTS.md) acts as a short context router to content, diagrams, commands, and protected paths.
- [`scripts/verify.mjs`](scripts/verify.mjs) builds the static site and mechanically verifies every page, internal link, fragment anchor, search-index entry, README link, and editorial guardrail.
- [`Makefile`](Makefile) exposes one predictable local command interface (`make build`, `make verify`, `make dev`).
- [`.github/workflows/pages.yml`](.github/workflows/pages.yml) gates pull requests and deployments on `node scripts/verify.mjs`.

## Build, verify, and preview locally

Page content lives in [`site/content/`](site/content/). The static build and verification harness use Node.js 22+ with zero npm packages.

```bash
make verify
make dev
```

Or run the commands directly without `make`:

```bash
node scripts/verify.mjs
python3 -m http.server 8000 --bind 127.0.0.1 --directory site/dist
```

Open [the local preview](http://127.0.0.1:8000/) and run `make verify` after editing.
