#!/usr/bin/env python3
"""Run PAY-142 with a temporary Git repository, a Spring process and signed fixture webhooks."""
import argparse
import hashlib
import hmac
import json
import os
from pathlib import Path
import secrets
import socket
import subprocess
import sys
import tempfile
import time
import uuid
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen

from worker import perform

ROOT = Path(__file__).resolve().parents[1]
EXAMPLE = ROOT / "examples/payment"
REPOSITORY = "example/payment-service"
TASK = "PAY-142"
TITLE = "Implement payment idempotency"
REQUIREMENTS = "Repeated and overlapping calls with the same key must issue a single charge and return the same receipt."


class Demo:
    def __init__(self, directory, port, provider):
        self.directory = directory
        self.repo = directory / "payment-service"
        self.repo.mkdir()
        self.url = f"http://127.0.0.1:{port}"
        self.provider = provider
        self.key = str(uuid.uuid4()) if provider == "linear" else TASK
        self.branch = f"agent/{provider}/{self.key}"
        self.tokens = {k: secrets.token_hex(24) for k in ("reader", "implementer", "ci", "evaluator")}
        self.secrets = {k: secrets.token_hex(24) for k in ("github", provider)}

    def request(self, path, body=None, headers=None):
        request = Request(self.url + path, data=body, headers=headers or {}, method="GET" if body is None else "POST")
        if body is not None:
            request.add_header("Content-Type", "application/json")
        try:
            with urlopen(request, timeout=5) as response:
                data = response.read()
                return json.loads(data) if data else None
        except HTTPError as error:
            raise RuntimeError(f"{path} returned {error.code}: {error.read().decode()}") from error

    def hook(self, source, payload, signature, delivery, event=None):
        raw = json.dumps(payload, ensure_ascii=False).encode()
        mac = hmac.new(self.secrets[source].encode(), raw, hashlib.sha256).hexdigest()
        headers = {signature: mac if source == "linear" else "sha256=" + mac, delivery: str(uuid.uuid4())}
        if event:
            headers["X-GitHub-Event"] = event
        self.request("/hooks/" + source, raw, headers)

    def ready(self):
        if self.provider == "jira":
            issue = {"key": self.key, "fields": {"summary": TITLE, "description": REQUIREMENTS, "status": {"name": "Ready"}}}
            self.hook("jira", {"webhookEvent": "jira:issue_updated", "issue": issue},
                      "X-Hub-Signature", "X-Atlassian-Webhook-Identifier")
        elif self.provider == "linear":
            data = {"id": self.key, "title": TITLE, "description": REQUIREMENTS, "stateId": "ready-state"}
            self.hook("linear", {"type": "Issue", "action": "update", "data": data, "webhookTimestamp": int(time.time() * 1000)},
                      "Linear-Signature", "Linear-Delivery")
        else:
            self.hook("custom", {"event": "task.ready", "key": self.key, "title": TITLE, "requirements": REQUIREMENTS},
                      "X-Workflow-Signature", "X-Delivery-Id")

    def github(self, action, sha, *, before=None, review=False, merged=False):
        pr = {"number": 482, "draft": not review and not merged, "merged": merged, "user": {"login": "implementer"},
              "base": {"ref": "main"}, "head": {"ref": self.branch, "sha": sha, "repo": {"full_name": REPOSITORY}}}
        payload = {"action": action, "pull_request": pr, "repository": {"full_name": REPOSITORY}}
        if before:
            payload.update(before=before, after=sha)
        if review:
            payload["review"] = {"id": 123, "state": "approved", "commit_id": sha,
                                 "user": {"login": "maintainer", "type": "User"}}
        self.hook("github", payload, "X-Hub-Signature-256", "X-GitHub-Delivery",
                  "pull_request_review" if review else "pull_request")

    def work(self, role):
        env = {"PATH": os.environ["PATH"], "DEMO_REPOSITORY": str(self.repo)}
        job = perform(role, EXAMPLE / "adapter.py", self.url, self.tokens[role], env)
        assert job is not None, f"Expected a queued {role} job"
        return job

    def snapshot(self, expected):
        state = self.request(f"/runs/{self.provider}/{self.key}", headers={"Authorization": "Bearer " + self.tokens["reader"]})
        run = state["run"]
        assert run["state"] == expected, state
        print(f'{run["state"]:24} attempt={run["attempt"]}  rev={run["revision"]}  ci={run["ci"]}  evaluator={run["evaluation"]}', flush=True)
        return run

    def git(self, *args):
        return subprocess.check_output(["git", "-c", "user.name=Workflow Demo", "-c", "user.email=demo@example.invalid",
                                        "-c", "commit.gpgsign=false", "-c", "core.hooksPath=/dev/null", *args],
                                       cwd=self.repo, text=True).strip()

    def run(self):
        self.git("init", "-q", "-b", "main")
        self.git("commit", "--allow-empty", "-qm", "Start payment example")
        self.git("checkout", "-qb", self.branch)
        self.ready()
        self.snapshot("IMPLEMENTING")
        self.work("implementer")
        first = self.git("rev-parse", "HEAD")
        self.github("opened", first)
        self.work("ci")
        old_review = self.work("evaluator")
        self.snapshot("CHANGES_REQUESTED")
        self.work("implementer")
        second = self.git("rev-parse", "HEAD")
        self.github("synchronize", second, before=first)
        self.request("/workers/evaluator/" + old_review["id"] + "/result", json.dumps({"sha": first, "passed": True}).encode(),
                     {"Authorization": "Bearer " + self.tokens["evaluator"]})
        run = self.snapshot("VALIDATING")
        assert run["evaluation"] == run["ci"] == "PENDING"
        self.work("evaluator")
        self.work("ci")
        self.snapshot("READY_FOR_HUMAN_REVIEW")
        self.github("submitted", second, review=True)
        self.github("closed", second, merged=True)
        self.snapshot("DONE")

    def start_service(self, jar, port, log):
        env = os.environ.copy()
        env.update({k.upper() + "_TOKEN": value for k, value in self.tokens.items()})
        env.update({k.upper() + "_WEBHOOK_SECRET": value for k, value in self.secrets.items()})
        env.update(DB_URL=f"jdbc:h2:file:{self.directory}/db;MODE=PostgreSQL;DATABASE_TO_LOWER=TRUE", DB_USER="sa",
                   DB_PASSWORD="", TARGET_REPOSITORY=REPOSITORY, HUMAN_REVIEWERS="maintainer",
                   LINEAR_READY_STATE="ready-state", JIRA_READY_STATE="Ready", BASE_BRANCH="main",
                   MAX_ATTEMPTS="3", JOB_TIMEOUT_SECONDS="120", PORT=str(port), BIND_ADDRESS="127.0.0.1")
        return subprocess.Popen(["java", "-jar", jar], cwd=self.directory, stdout=log, stderr=log, env=env)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--provider", choices=["jira", "linear", "custom"], default="jira")
    args = parser.parse_args()
    jar = ROOT / "target/agentic-development-workflow-0.1.0.jar"
    if not jar.is_file():
        subprocess.run(["mvn", "-q", "-DskipTests", "package"], cwd=ROOT, check=True)
    with tempfile.TemporaryDirectory(prefix="workflow-demo-") as tmp:
        directory = Path(tmp)
        with socket.socket() as sock:
            sock.bind(("127.0.0.1", 0))
            port = sock.getsockname()[1]
        demo = Demo(directory, port, args.provider)
        with (directory / "service.log").open("w+") as log:
            process = demo.start_service(jar, port, log)
            try:
                for _ in range(200):
                    try:
                        with urlopen(demo.url, timeout=0.5):
                            break
                    except HTTPError:  # The server is ready. There is no root endpoint.
                        break
                    except (URLError, TimeoutError):
                        if process.poll() is not None:
                            break
                        time.sleep(0.2)
                demo.run()
            except Exception:
                log.seek(0)
                print(log.read(), file=sys.stderr)
                raise
            finally:
                process.terminate()
                process.wait(timeout=20)


if __name__ == "__main__":
    main()
