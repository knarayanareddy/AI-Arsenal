---
id: measure-steps-cost-and-latency-alongside-task-success
title: Measure Steps, Cost, and Latency Alongside Task Success
category: debugging-llm-apps
tags:
  - evaluation
  - agents
  - efficiency
  - llm
difficulty: intermediate
impact: high
time_to_implement: 4 hours
phase: evaluation
effort: hours
estimated_time: ~4 hours
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - agent-evals
  - cost-optimization
gotchas:
  - A single flat average hides a quality gain that came with much higher cost or latency
  - Step count alone misses expensive tool calls; track tokens and cost per tool type too
  - Task success can improve because the agent retried more times, so report retry count alongside pass rate
source_url: https://slavadubrov.com/blog/2026/06/10/agent-evals-traces-to-test-suites/
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the linked third-party source; guidance and gotchas checked against its text. No independent reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## What & Why

Two agents with the same final answer can have very different operating cost. Slav Dubrov's June 2026 guide to agent evals breaks scoring into outcome, trajectory, and component checks, and includes step efficiency, retry count, loop detection, cost, and latency as separate signals. A high success rate can hide expensive wandering.

## Before / After

**Before:** The eval reports one number: task pass rate. A new agent version raises pass rate by two points and also doubles tool calls and p95 latency; nobody notices until the invoice arrives.

**After:** The report shows task success, tool-call count, retries, input and output tokens, p95 latency, and cost per task as named columns. The new version's cost per solved task is 40% higher, so the team rejects it or investigates the slow tool path.

## Implementation

Capture a structured trace per run with start and end time, model calls, tool calls, token usage, retries, and final outcome. Compute per-task metrics and aggregate by task type. Display pass rate next to median and p95 steps, latency, tokens, and cost. Use a loop detector to count runs that repeat the same call with the same arguments.

## Gotchas

- A single composite score can invert two important signals; keep metrics separate and compare tradeoffs explicitly.
- Average latency hides the tail that users feel.
- Retry limits can cap cost while lowering pass rate; show both before and after the cap.

## When NOT to Apply

- Very cheap single-turn tasks where step and tool metrics are always near zero; pass rate and latency may be enough.
- An exploratory prototype before a baseline exists; add these fields once you compare versions.

## Verification

Create a variant that reaches the same answers with extra loop iterations and confirm the metrics flag its cost and steps. Replay one production trace and check that all metrics reconcile with the raw token and timestamp fields.
Source: https://slavadubrov.com/blog/2026/06/10/agent-evals-traces-to-test-suites/
