---
id: alarm-on-agent-sessions-without-terminal-state
title: Alarm on Agent Sessions That Never Reach a Terminal State
category: cost-reduction
tags:
  - agents
  - monitoring
  - llm
difficulty: intermediate
impact: high
time_to_implement: 3 hours
phase: cost-and-performance
effort: hours
estimated_time: ~3 hours
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - agent-monitoring
  - cost-control
  - on-call
gotchas:
  - A legitimate long-running task can exceed the grace window, so set it from the task-duration distribution
  - A crashed worker may never write a terminal event; add a heartbeat and count missing heartbeats as an outcome
  - A per-run budget that counts only completed runs misses the loop that never finishes
source_url: https://rajmurugan.com/blog/battle-tested-ai-mistakes-and-lessons/
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the linked third-party source; guidance and gotchas checked against its text. No independent reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## What & Why

A runaway agent loop may never raise an exception. In a November 2026 production post, Raj Murugan describes an agent that ran in a loop with HTTP 200 responses, normal p99 latency, and zero error rate; the team found it through the finance bill days later. The monitoring stack watched failures and latency, but not whether a run ended.

## Before / After

**Before:** Dashboards show request errors, latency, and token counts. No alert fires when a session runs forever at normal latency.

**After:** Every run writes a terminal event with an outcome such as completed, max_steps, timeout, denied, or error. An alert fires when a run has no terminal event after its expected duration, or when per-run cost or turn count crosses the p95 envelope.

## Implementation

Define a run identifier and a bounded outcome enum. Write a heartbeat while the run is active and a terminal event on exit, including error paths. Add limits for turns, wall-clock time, tokens, and dollars, and record which limit fired. Alert on runs with no terminal event after the grace window, on p95 cost per run, and on a rising count of max_steps endings. Kill loops that cross the hard limit.

## Gotchas

- Long legitimate jobs need a grace window derived from real task duration.
- A process crash can skip the terminal write; infer an abandoned run from missing heartbeats.
- Watching only error rates hides loops that return 200 forever.

## When NOT to Apply

- A single manual short-lived agent with no background execution; basic cost tracking still helps.
- A one-shot batch job whose runtime is bounded and already supervised by an external scheduler.

## Verification

Inject a mock tool that keeps returning success and confirm the alarm fires inside the grace window and the kill switch stops the run. Check that a crashed worker appears as abandoned. Compare per-run cost percentiles before and after adding the cap.
Source: https://rajmurugan.com/blog/battle-tested-ai-mistakes-and-lessons/
