# Forge Relay

An engineering handbook for the agentic software development lifecycle. Start with engineering principles and a repository layout that makes ownership and local checks discoverable. Seven illustrated stages follow an order cancellation from its project contract to a late refund confirmation. The guide includes a revision-specific pull request record and a separate, reproducible payment example.

[Read the handbook](https://alpercandemir.github.io/forge-relay/)

## Read the handbook locally

From the repository root, build the static pages with Node.js 22 and serve them with Python 3.

```bash
node site/build.mjs
python3 -m http.server 8000 --bind 127.0.0.1 --directory site/dist
```

Open the [local handbook](http://127.0.0.1:8000/). Edit the source in [site/](site/) and rerun the build to see changes.

## Publish to GitHub Pages

This repository uses **GitHub Actions** as its Pages publishing source. Changes to the handbook on `main` publish automatically. To redeploy the current guide, open **Actions → Publish engineering handbook → Run workflow** and select `main`. The workflow publishes the contents of `site/dist/`.

## Reference service

Forge Relay takes a task from Jira, Linear, or a custom issue tracker through a draft pull request (PR), independent checks, and human review. A Java 21 and Spring Boot service tracks each task and queues work for the implementer, evaluator, and CI workers.

## Run the PAY-142 demo

You need Java 21+, Maven 3.9+, Git, and Python 3.9+. Run the following command from the repository root. It builds the service, creates a temporary Git repository and H2 database, and runs a two-commit payment scenario. The demo runs locally without a GitHub, issue tracker, or model account.

```bash
python3 scripts/demo.py --provider jira
```

Use `--provider linear` for Linear or `--provider custom` for a custom event. Each demo sends signed webhooks to the service and uses the worker script to claim jobs and report results.

```text
IMPLEMENTING             attempt=1  rev=0  ci=PENDING  evaluator=PENDING
  Evaluator observed two charges for one idempotency key.
CHANGES_REQUESTED        attempt=2  rev=1  ci=PASSED  evaluator=FAILED
VALIDATING               attempt=2  rev=2  ci=PENDING  evaluator=PENDING
READY_FOR_HUMAN_REVIEW   attempt=2  rev=2  ci=PASSED  evaluator=PASSED
DONE                     attempt=2  rev=2  ci=PASSED  evaluator=PASSED
```

The first commit caches the payment receipt after the charge completes. CI sends two requests in sequence and sees one charge. The evaluator sends two requests with the same key while the first charge is still in progress. Both requests find an empty cache, so the customer is charged twice.

On the second attempt, the implementer makes requests with the same key share the in-flight payment and adds a regression test. When the new commit arrives, both checks return to `PENDING`. The demo resubmits an evaluator result from the first commit to verify that only results for the current commit can advance the PR to human review.

The demo creates Git commits, runs protected tests, sends HTTP requests, and persists each state transition. For reproducibility, the implementer applies two prepared code samples and the evaluator runs a concurrency test in a separate process. Signed fixtures simulate the draft PR, human review, and merge events. The payment example covers successful charges within a single process.

## Workflow

```mermaid
flowchart TD
    T[Jira / Linear / Custom] -->|Task ready| I[Implementer]
    I -->|Draft PR or new commit| V[Commit SHA]
    V --> C[Independent CI]
    V --> E[Fresh evaluator session]
    C --> G{Did both checks pass for this SHA?}
    E --> G
    G -->|Yes| H[Human review]
    G -->|No| B{Any attempts left?}
    H -->|Changes requested| B
    B -->|Yes| I
    B -->|No| X[Human intervention]
    H -->|Approved commit merged| D[Done]
```

- **Workflow state.** PostgreSQL stores the task state, implementer session ID, findings, webhook delivery IDs, queued jobs, and transition history. Each state change and the jobs it creates share a transaction.
- **Commit checks.** Each new PR head supersedes outstanding jobs and clears human approval. CI and evaluator results carry a job ID and a 40-character commit SHA. Either result can arrive first.
- **Retry budget.** The initial implementation counts as the first attempt. A failed validation round or a human request for changes starts another attempt if the budget allows it. An exhausted budget or a job timeout moves the run to `HUMAN_INTERVENTION`.
- **Session context.** On a retry, the implementer receives its previous session ID and the findings. Each evaluator starts with the requirements, PR and commit references, and previous findings. The runner preserves the implementer's session files and checks out the revision under review.

## Choose a task source

| Source | Webhook | When a run starts | Task key |
| --- | --- | --- | --- |
| Jira Cloud | `POST /hooks/jira` | An issue is created or updated with a status name matching `JIRA_READY_STATE` | `issue.key` |
| Linear | `POST /hooks/linear` | An issue is created or updated and its `data.stateId` or `data.state.name` matches `LINEAR_READY_STATE` | `data.id` |
| Custom tracker | `POST /hooks/custom` | The `event` field is `task.ready` | `key` |

Jira and Linear can run side by side. Forge Relay identifies a task by its source and key. The first eligible event starts the run and captures the title and description, including any acceptance criteria. Further Ready events for the same task are ignored. For Linear, you can configure your team's Ready state UUID.

To connect another tracker, send a signed JSON payload to the custom webhook.

```json
{
  "event": "task.ready",
  "key": "PAY-142",
  "title": "Implement payment idempotency",
  "requirements": "Two concurrent requests with the same idempotency key must produce a single charge."
}
```

For signature and delivery headers, PostgreSQL setup, and Codex runner examples, see the [integration guide](docs/integrations.md).

## Verify the project

```bash
mvn verify
python3 scripts/demo.py --provider linear
python3 scripts/demo.py --provider custom
```

Local tests use H2. GitHub Actions runs the same integration tests against PostgreSQL 17 and exercises all three demos using temporary H2 databases. A separate runner handles independent CI for the target repository. [GitHub Actions workflow](.github/workflows/verify.yml)
