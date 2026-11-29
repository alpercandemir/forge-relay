#!/usr/bin/env python3
"""Claim one job and invoke a trusted executable adapter with JSON on stdin."""
import argparse
import json
import os
from pathlib import Path
import subprocess
import sys
import time
from urllib.request import Request, urlopen


def post(url, token, path, payload):
    req = Request(url + path, data=json.dumps(payload).encode(),
                  headers={"Authorization": "Bearer " + token, "Content-Type": "application/json"})
    with urlopen(req, timeout=15) as response:
        raw = response.read()
        return json.loads(raw) if raw else None


def invoke(adapter, operation, job, env, *, expect_json=True):
    remaining = job["deadline"] / 1000 - time.time()
    if remaining <= 0:
        raise TimeoutError("Job deadline elapsed")
    response = subprocess.run([adapter, operation], input=json.dumps(job), text=True, env=env,
                              stdout=subprocess.PIPE if expect_json else None, timeout=remaining, check=True)
    return json.loads(response.stdout) if expect_json else None


def perform(role, adapter, url, token, env):
    route = "/workers/" + role
    job = post(url, token, route + "/claim", {})
    if job is None:
        return
    if role == "implementer":
        result = invoke(adapter, "prepare", job, env)
        post(url, token, route + "/" + job["id"] + "/result", {"sessionId": result["sessionId"]})
        invoke(adapter, "publish", job, env, expect_json=False)
    else:
        result = invoke(adapter, "check", job, env)
        if result["sha"] != job["payload"]["sha"] or type(result["passed"]) is not bool:
            raise ValueError("Adapter must report a boolean verdict for the claimed SHA")
        post(url, token, route + "/" + job["id"] + "/result", result)
    return job


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("role", choices=["implementer", "evaluator", "ci"])
    parser.add_argument("adapter", type=Path, help="Executable installed on the runner by its operator")
    args = parser.parse_args()
    adapter = args.adapter.resolve(strict=True)
    if not os.access(adapter, os.X_OK):
        parser.error("Adapter must be executable")
    env = os.environ.copy()
    token = env.pop("WORKER_TOKEN")
    url = env.pop("WORKFLOW_URL", "http://127.0.0.1:8080").rstrip("/")
    for name in ("IMPLEMENTER_TOKEN", "EVALUATOR_TOKEN", "CI_TOKEN", "READER_TOKEN", "DB_PASSWORD",
                 "GITHUB_WEBHOOK_SECRET", "JIRA_WEBHOOK_SECRET", "LINEAR_WEBHOOK_SECRET", "CUSTOM_WEBHOOK_SECRET"):
        env.pop(name, None)
    job = perform(args.role, adapter, url, token, env)
    if job:
        print(f'{args.role} job {job["id"]} reported', file=sys.stderr)


if __name__ == "__main__":
    main()
