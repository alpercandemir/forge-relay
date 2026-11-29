#!/usr/bin/env python3
"""Deterministic runner for the local payment exercise. The demo supplies a disposable clone."""
import json
import os
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile

HERE = Path(__file__).resolve().parent
REPO = Path(os.environ["DEMO_REPOSITORY"])
FINDING = "Concurrent requests with the same key produced two charges. Share the in-flight payment and add a regression test."


def git(*args):
    return subprocess.check_output(["git", "-c", "user.name=Workflow Demo", "-c", "user.email=demo@example.invalid",
                                    "-c", "commit.gpgsign=false", "-c", "core.hooksPath=/dev/null", *args],
                                   cwd=REPO, text=True).strip()


def prepare(payload):
    correction = payload["attempt"] > 1
    session = "fixture-session-A"
    assert payload["sessionId"] == (session if correction else "")
    if correction:
        assert FINDING in payload["findings"][-1]
        shutil.copy(HERE / "check.py", REPO / "regression.py")
    shutil.copy(HERE / ("correction.py" if correction else "first_attempt.py"), REPO / "payment.py")
    if correction:
        subprocess.run([sys.executable, "-B", "regression.py", "--concurrent"], cwd=REPO, check=True)
    git("add", ".")
    git("commit", "-qm", "Share in-flight payments" if correction else "Cache payment receipts by key")
    return {"sessionId": session}


def check(role, payload):
    sha = payload["sha"]
    assert "sessionId" not in payload
    # Each job gets a new checkout of the exact revision and operator-owned checks.
    with tempfile.TemporaryDirectory() as directory:
        Path(directory, "payment.py").write_text(git("show", sha + ":payment.py"))
        shutil.copy(HERE / "check.py", directory)
        command = [sys.executable, "-B", "check.py"]
        if role == "evaluator":
            command.append("--concurrent")
        result = subprocess.run(command, cwd=directory, capture_output=True, text=True)
    passed = result.returncode == 0
    if not passed:
        assert role == "evaluator" and "Same key created 2 charges" in result.stderr, result.stderr
        print("  Evaluator observed two charges for one idempotency key.", file=sys.stderr)
    return {"sha": sha, "passed": passed, "feedback": "" if passed else FINDING}


if __name__ == "__main__":
    job = json.load(sys.stdin)
    action = sys.argv[1]
    if action == "prepare":
        print(json.dumps(prepare(job["payload"])))
    elif action == "check":
        print(json.dumps(check(job["role"], job["payload"])))
    elif action == "publish":
        # The demo driver delivers this local branch as a signed PR fixture.
        assert git("branch", "--show-current") == job["payload"]["branch"]
    else:
        raise ValueError("Unknown adapter operation")
