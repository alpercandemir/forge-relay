# Integration guide

## Run the service with PostgreSQL

You need Java 21+, Maven 3.9+, and Docker Compose. Each service instance handles one target GitHub repository, one Jira tenant, and one Linear workspace. The commands below generate credentials for a fresh local installation. When restarting an existing installation, load its saved database password, tokens, and webhook secrets.

```bash
export DB_PASSWORD="$(openssl rand -hex 32)"
export JIRA_WEBHOOK_SECRET="$(openssl rand -hex 32)"
export LINEAR_WEBHOOK_SECRET="$(openssl rand -hex 32)"
export CUSTOM_WEBHOOK_SECRET="$(openssl rand -hex 32)"
export GITHUB_WEBHOOK_SECRET="$(openssl rand -hex 32)"
export IMPLEMENTER_TOKEN="$(openssl rand -hex 32)"
export EVALUATOR_TOKEN="$(openssl rand -hex 32)"
export CI_TOKEN="$(openssl rand -hex 32)"
export READER_TOKEN="$(openssl rand -hex 32)"
export TARGET_REPOSITORY="your-org/payment-service"
export HUMAN_REVIEWERS="github-login-1,github-login-2"
docker compose up -d --wait db
mvn spring-boot:run
```

For a live Linear integration, set `LINEAR_WEBHOOK_SECRET` to the signing secret from Linear before starting the service. For Jira Cloud and GitHub, use the same secrets you configured when registering the webhooks. Leaving a secret empty disables its endpoint. The service listens on `127.0.0.1:8080` by default. For external webhooks, provide an HTTPS endpoint and set `BIND_ADDRESS` if the service needs to listen on another interface.

| Setting | Default | Purpose |
| --- | --- | --- |
| `DB_URL`, `DB_USER`, `DB_PASSWORD` | `jdbc:postgresql://localhost:5432/workflows`, `workflows`, empty | PostgreSQL connection |
| `TARGET_REPOSITORY`, `BASE_BRANCH` | `example/payment-service`, `main` | Repository and target branch for incoming PRs |
| `JIRA_READY_STATE`, `LINEAR_READY_STATE` | `Ready` | Issue state that starts a run |
| `MAX_ATTEMPTS` | `3` | Attempt limit, including the initial implementation |
| `JOB_TIMEOUT_SECONDS` | `1800` | Time limit for each stage of a job, including waiting in the queue, running, and waiting for the PR webhook |
| `HUMAN_REVIEWERS` | Empty | Comma-separated GitHub usernames allowed to review |
| `PORT`, `BIND_ADDRESS` | `8080`, `127.0.0.1` | Listening port and address |

## Webhook contract

Send JSON and compute the HMAC-SHA256 signature over the raw HTTP request body. Task keys must be 1 to 96 characters long. They must start with an ASCII letter or digit and may also contain underscores and hyphens.

| Source | Signature header | Delivery ID header | Events |
| --- | --- | --- | --- |
| Jira Cloud | `X-Hub-Signature: sha256=<hex>` | `X-Atlassian-Webhook-Identifier` | Issue created and issue updated. You can filter by project. |
| Linear | `Linear-Signature: <hex>` | `Linear-Delivery` | Issue events. The signed `webhookTimestamp` is in milliseconds and must be within 60 seconds of the server time. |
| Custom | `X-Workflow-Signature: sha256=<hex>` | `X-Delivery-Id` | `task.ready` |
| GitHub | `X-Hub-Signature-256: sha256=<hex>` | `X-GitHub-Delivery` | Send `pull_request` and `pull_request_review` events to `/hooks/github`. |

The providers document their delivery and signature formats. [Jira webhooks](https://developer.atlassian.com/cloud/jira/platform/webhooks/), [Linear webhooks](https://linear.app/developers/webhooks), [GitHub signature validation](https://docs.github.com/en/webhooks/using-webhooks/validating-webhook-deliveries), [GitHub webhook events](https://docs.github.com/en/webhooks/webhook-events-and-payloads)

The implementer opens a draft PR from `agent/<source>/<task>` to the configured base branch in the same repository. It pushes subsequent commits to the same PR. GitHub's `opened` and `synchronize` events queue validation for each new head. If a predecessor event is missing, the service returns HTTP 409. Redeliver the missing event first, then the rejected event.

Once both checks pass, a reviewer listed in `HUMAN_REVIEWERS` can approve the current SHA. The reviewer must be someone other than the PR author. A `closed` event with `merged=true` completes the run if the merged head has that approval. Closing the PR without merging, or merging without approval for the validated head, sends the run to human intervention.

To read the current state and its chronological transition history, request the run by source and task key.

```bash
curl -fsS -H "Authorization: Bearer $READER_TOKEN" \
  http://127.0.0.1:8080/runs/jira/PAY-142
```

## Connect a worker

Each invocation of `scripts/worker.py` claims one job for its role, calls an executable adapter installed by the operator, and reports the result. It exits successfully if the queue is empty. A scheduler or long-running worker service can invoke it repeatedly. The local demo uses the same adapter contract. [Payment demo adapter](../examples/payment/adapter.py)

```bash
# Set WORKER_TOKEN to the evaluator token in the evaluator runner's environment.
export WORKFLOW_URL=https://workflow.example.org
python3 scripts/worker.py evaluator /opt/trusted/evaluator-adapter
```

| Role | Adapter command | Expected behavior |
| --- | --- | --- |
| Implementer | `adapter prepare` | Implement, test, and commit the change in the task's persistent working directory. Write `{"sessionId":"<session ID>"}` to stdout. |
| Implementer | `adapter publish` | After the service records the session ID, push the branch and open or update its draft PR. Repeated calls should reuse the branch and PR. |
| Evaluator | `adapter check` | Review the requested SHA in a fresh, read-only checkout using the requirements, diff, and previous findings. |
| CI | `adapter check` | Run protected tests against the same SHA in an independent environment. |

The adapter reads a JSON job from stdin with `id`, `runId`, `role`, `deadline`, and `payload`. The payload includes the target repository, base and working branches, PR number, commit SHA, attempt, revision, and requirements. A `check` command writes its verdict to stdout and diagnostics to stderr. For example, a check that detects duplicate charges returns the following result.

```json
{"sha":"<checkout HEAD>","passed":false,"feedback":"Two requests with the same key produced two charges."}
```

A failed test is a valid verdict. If the adapter process fails before it reports a result, the job times out and the run moves to human intervention.

A custom runner can also call the HTTP endpoints directly. `POST /workers/{role}/claim` returns HTTP 200 with a job or HTTP 204 when the queue is empty. `POST /workers/{role}/{id}/result` accepts the JSON result for that role. Both requests require `Authorization: Bearer <role token>`. PostgreSQL row locking prevents two runners from claiming the same job concurrently.

### Use the Codex CLI for implementation and evaluation

The commands below illustrate how to run Codex inside a live adapter. Configure runner authentication, the checkout of the target repository, and PR publishing permissions in the runner environment. Write task text, file paths, and review findings to the prompt as data. Avoid evaluating any of them as shell commands.

```bash
# Run prepare in the persistent checkout for the task branch. Store logs outside the checkout.
codex exec --json --sandbox workspace-write - < "$TASK_PROMPT" > "$RUN_LOG"
# Read thread_id from the thread.started JSONL event and report it as sessionId.
# For a correction, resume in the same working directory with the saved session files.
codex exec --sandbox workspace-write resume "$SESSION_ID" - < "$FIX_PROMPT"

# Run check in an isolated evaluator environment with a fresh checkout of the requested SHA.
codex exec --ephemeral --sandbox read-only --output-schema "$REVIEW_SCHEMA" \
  --output-last-message "$VERDICT_FILE" - < "$REVIEW_PROMPT"
```

Give the implementer the task, acceptance criteria, test commands, and any previous findings. Give the evaluator the same criteria, the diff between the base and head, and any open findings. Validate the evaluator's `passed` and `feedback` fields with the schema below. The adapter reads the SHA from the checkout and includes it in the result.

```json
{
  "type": "object",
  "properties": {"passed": {"type": "boolean"}, "feedback": {"type": "string"}},
  "required": ["passed", "feedback"],
  "additionalProperties": false
}
```

## Live deployment considerations

- `READY_FOR_HUMAN_REVIEW` records a state in the orchestrator. Marking a GitHub draft PR ready for review, publishing a GitHub Check, and updating a Jira or Linear issue each require an additional integration. Configure required checks and branch protection in the target repository.
- The database stores the implementer session ID. Keep the session files and working directory on a persistent volume for each task. Give CI and the evaluator separate environments. Load protected tests and adapters from a source outside the target PR's write permissions. Keep orchestrator credentials out of the code under review.
- A job timeout records that the workflow needs intervention. The runner must enforce process lifetime and compute or token budgets. An operator reviews runs that reach human intervention. A production deployment also needs policies for reopening runs, reconciling missed events, retaining data, and managing identities across tenants.
