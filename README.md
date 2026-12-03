# Reflexive Engineering

**A software development lifecycle (SDLC) framework for engineering teams working with AI agents.** It explains how to prepare a repository for bounded work, verify changes against observable intent, and turn production and review findings into improvements the next change inherits. The practices apply across languages, tools, and team sizes.

[Read the handbook](https://alpercandemir.github.io/forge-relay/) · [Follow an order cancellation](https://alpercandemir.github.io/forge-relay/walkthrough/) · [Try it on one change](https://alpercandemir.github.io/forge-relay/adoption/#pilot)

[![Lifecycle map. Intent, execution, verification, and production run over a shared foundation, with local, verification, and production feedback loops.](docs/images/lifecycle.svg)](https://alpercandemir.github.io/forge-relay/#lifecycle-map)

## What a green build can miss

In the handbook’s order-cancellation example, customers can cancel a paid order until dispatch is committed. The first candidate passes CI. An independent verifier tests what happens when cancellation and dispatch overlap and finds that **a dispatched order can still trigger a refund**. That candidate goes back for rework.

After the fix, the team approves merging with the feature flag off. A release owner authorizes a 20-order pilot. The service reports zero HTTP errors, but **two refunds miss the ten-minute target**. The owner pauses the rollout. The team adds a check for pending refunds before the deadline and verifies how late confirmations are handled. In the second pilot, all 20 refunds are confirmed within ten minutes.

![Refunds confirmed within ten minutes. The first pilot paused at 18 of 20 on time. The second pilot expanded after 20 of 20 were on time.](docs/images/refund-pilots.svg)

**That’s the reflexive part.** A race found during verification becomes a repeatable check. A delayed refund seen in production changes what the team specifies and tests. The next engineer or agent can find and run those checks in the repository.

[Inspect the verification evidence and rollout decisions](https://alpercandemir.github.io/forge-relay/walkthrough/#step-verify)

## Five stages, three feedback loops

| Stage | What the team does |
| --- | --- |
| [1. Foundation & Harness](https://alpercandemir.github.io/forge-relay/stages/foundation/) | Make repository context discoverable, expose a repeatable verification command, and enforce critical boundaries in tooling. |
| [2. Intent & Specification](https://alpercandemir.github.io/forge-relay/stages/intent/) | State the observable outcome, what must remain true, what is in scope, and who owns the decision. |
| [3. Bounded Execution](https://alpercandemir.github.io/forge-relay/stages/execute/) | Work within agreed scope, permissions, and retry limits. Use the local harness to test each candidate. |
| [4. Verification & Risk](https://alpercandemir.github.io/forge-relay/stages/verify/) | Verify the exact candidate commit against the original intent using protected checks and independent evidence. Match review to the impact and reversibility of the change. |
| [5. Production & Evolution](https://alpercandemir.github.io/forge-relay/stages/evolve/) | Control exposure, measure what users actually experience, and turn production and review findings into durable tests, contracts, or guidance. |

- **Inner loop.** Local feedback drives the next implementation attempt.
- **Verification loop.** Independent evidence sends a failing candidate back to execution and surfaces gaps in the original intent.
- **Outer loop.** Production outcomes guide rollout decisions and feed back into the specifications, checks, and repository context that shape future changes.

[Explore the interactive lifecycle map](https://alpercandemir.github.io/forge-relay/#lifecycle-map)

Humans own intent, risk acceptance, and release outcomes. Agents can implement changes and gather evidence within policy. A small documentation fix can flow through standing policy and automated checks. A change that moves money can require independent evidence for critical invariants and separate decisions to merge and expose the change in production.

## Try it on one change

Pick an upcoming change and answer these four questions in the issue or pull request.

1. **What should someone be able to do?** Name the observable outcome and what must remain true.
2. **What would show we’re wrong?** Identify a failure worth looking for and have someone or a protected check verify it independently against the candidate.
3. **What happened in real use?** Name who will look, what they’ll measure, and what would make them pause the rollout.
4. **What should the next change inherit?** Put the lesson where it will be used again, such as an executable test, a contract, a fixture, or a runbook.

[Seven-practice quick start](https://alpercandemir.github.io/forge-relay/#quick-start) · [Adoption for new and existing projects](https://alpercandemir.github.io/forge-relay/adoption/#bootstrapping)

## Build and preview the handbook

Forge Relay is the repository for the Reflexive Engineering handbook. Page content lives in [`site/content/`](site/content/). The static build uses Node.js 22+ and requires no package installation. The preview command below uses Python 3.

```bash
node site/build.mjs
python3 -m http.server 8000 --bind 127.0.0.1 --directory site/dist
```

Open [the local preview](http://127.0.0.1:8000/) and rerun the build after editing the site.

The [Pages workflow](.github/workflows/pages.yml) publishes to [GitHub Pages](https://alpercandemir.github.io/forge-relay/) on changes to `site/` or the workflow on `main`. Run it manually to republish after changes limited to this README and its images.
