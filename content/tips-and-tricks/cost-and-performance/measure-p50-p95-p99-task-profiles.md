---
id: measure-p50-p95-p99-task-profiles
title: Measure p50, p95, and p99 Task Profiles Before Sizing Agent Capacity
category: cost-reduction
tags:
  - agents
  - inference
  - efficiency
  - llm
difficulty: intermediate
impact: high
time_to_implement: 4 hours
phase: cost-and-performance
effort: hours
estimated_time: ~4 hours
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - capacity-planning
  - agent-workloads
  - cost-optimization
gotchas:
  - An average hides the long tail of tasks that cause throttling and breaches of the latency SLO
  - Headroom does not remove upstream tool rate limits or quota delays that take weeks to raise
  - A task mix change, such as adding a new tool loop, invalidates an old per-task profile
source_url: https://builder.aws.com/content/3LvHoy2Pq18v5rFrr42tDmsKsa8/planning-capacity-and-cost-for-agentic-ai-before-you-go-to-production
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the linked third-party source; guidance and gotchas checked against its text. No independent reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## What & Why

Agent tasks vary more than single model calls because each task can take a different number of model turns and tool calls. AWS Builder's November 2026 capacity guide recommends profiling completed tasks end to end: model calls, tool calls, input and output tokens, duration, and cost. Report p50, p95, and p99 instead of an average, because the tail drives throttling and cost surprises.

## Before / After

**Before:** Capacity is estimated as average tokens per request times expected users. At launch, p99 tasks hit provider token-per-minute limits and queue behind retries.

**After:** The team measures the completions distribution, uses peak tasks per minute times model calls per task times tokens per call to estimate token demand, and adds 30% to 50% headroom for retries and bursts. Quotas are checked weeks before launch and a load test pushes past peak.

## Implementation

Instrument one representative task end to end and record its profile. Repeat across task types and report percentiles per type. Convert business demand into requests per minute and tokens per minute. Check quotas for the model, gateway, runtime, and downstream tool APIs. Replay or synthesize peak load and push past the expected peak to see what fails first.

## Gotchas

- Averages hide the tail that triggers throttling and timeouts.
- A large model quota does not help if a downstream tool API limits calls per second.
- Quota increase requests can take time, so checking early matters more than a precise late estimate.

## When NOT to Apply

- A single-user local agent has no shared capacity to plan; still track p95 cost per task.
- The provider offers no controllable quotas or capacity options.

## Verification

Compare predicted tokens and requests per minute with observed peak values from a load test. Record which limit fires first and whether latency stays inside the SLO after headroom is applied.
Source: https://builder.aws.com/content/3LvHoy2Pq18v5rFrr42tDmsKsa8/planning-capacity-and-cost-for-agentic-ai-before-you-go-to-production
