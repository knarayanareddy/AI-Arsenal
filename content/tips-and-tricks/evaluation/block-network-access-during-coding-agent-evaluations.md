---
id: "block-network-access-during-coding-agent-evaluations"
title: "Block Network Access During Coding Agent Evaluations"
category: "security-best-practices"
tags:
  - evaluation
  - agents
  - code-gen
  - security
difficulty: "advanced"
impact: "high"
time_to_implement: "1–2 days"
phase: evaluation
effort: day
estimated_time: "1–2 days"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - coding-agent-evals
  - agent-sandboxes
  - software-engineering-benchmarks
gotchas:
  - "Locking the network breaks dependency installation; prebuild the environment and package caches before the agent phase, and keep setup and grading outside the lock"
  - "Allowing a model endpoint through the firewall can still expose a proxy that forwards arbitrary URLs; restrict the destination host and method, and test from inside the sandbox"
  - "A locked-network score is not comparable to an open-web coding-agent run; report the protocol alongside the score and avoid mixing the two in one leaderboard"
source_url: https://labs.scale.com/blog/swe-bench-pro-v2
related_tips:
  - drop-in-flight-tool-calls-when-an-agent-run-is-cancelled
  - sandbox-model-generated-code-execution
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: Scale Labs SWE-Bench Pro V2 post (agent phase restricted to model endpoint). Independent: The Hardening Tax (https://arxiv.org/abs/2608.02670) evaluates restricted egress among enterprise policy controls on coding agents. No hands-on run."
---

## What & Why

An open network during an agent evaluation lets the agent search GitHub for the fixing commit, fetch a reference solution, or install a package that patches the bug. SWE-Bench Pro V2 locks the agent sandbox so it can reach only the model endpoint; setup and grading phases keep their normal access. V2's authors verified the lock under the exact flags used for the runs, with connections refused at connect time.

## Before / After

**Before:**

```bash
# agent sandbox: default egress allow-all
docker run --network host agent-image ...
```

The agent calls `curl https://github.com/.../commit/...` or fetches a patched wheel from PyPI.

**After:**

```bash
# setup phase: normal network, prebuild env and package cache
docker build -t task-env .
# agent phase: loopback plus only the model endpoint
docker run --network agent-locked --read-only ... agent-image
# from inside the sandbox, verify:
curl -sS --max-time 5 https://github.com 2>&1 | grep -q 'Could not resolve\|Connection refused'
curl -sS --max-time 10 "$MODEL_ENDPOINT" -o /dev/null -w '%{http_code}\n'
```

## Implementation

Build dependencies, datasets, and package caches in a setup stage with normal network. Before the agent starts, switch to a network policy that permits only the model API endpoint (and a controlled proxy if required), and deny DNS and egress to code hosts, package indexes, and web fetch tools. Keep the verifier in a separate container or network namespace with the network it needs. Run a probe from inside the agent sandbox for every evaluation: attempt a known external host and record whether the connection is refused, plus test that the model endpoint responds. Store the probe result with run metadata.

## Gotchas

- Models may need to download tokenizers or dependency wheels at runtime; preload caches and set offline flags.
- DNS queries can leak even when TCP egress is blocked; deny DNS except to the resolver needed for the model endpoint.
- A web fetch tool offered by the harness can bypass the sandbox network policy; disable it for locked runs.

## When NOT to Apply

- The task is explicitly about web research or fetching current information; blocking the network removes the capability under test.
- An agent is expected to install arbitrary dependencies during the task, and the environment cannot prebuild them; use a package mirror with logging instead.
- A local development benchmark for learning does not need a locked protocol.

## Verification

Run the in-sandbox probe on every task image and assert it reports external code hosts as refused and the model endpoint as reachable. Search network logs and proxy logs for requests to GitHub, package indexes, or search engines during the agent phase. Compare identical model runs with and without the lock on a small set; report the difference. Confirm setup and grading logs still show normal dependency access.
