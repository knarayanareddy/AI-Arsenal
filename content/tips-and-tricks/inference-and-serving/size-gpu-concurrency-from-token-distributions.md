---
id: size-gpu-concurrency-from-token-distributions
title: Measure Live Prompt and Output Token Distributions Before Sizing Concurrency
category: inference-optimization
tags:
  - inference
  - efficiency
  - llm
  - quantization
difficulty: advanced
impact: high
time_to_implement: 1 day
phase: inference-and-serving
effort: day
estimated_time: ~1 day
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - gpu-capacity
  - llm-serving
  - capacity-planning
gotchas:
  - Parameter count divided by GPU memory estimates weights only; it says little about KV cache, queueing, or long-context concurrency
  - Sizing at the advertised maximum context or at the mean request length both misestimate real concurrency
  - A simulation is useful only after you validate it against observed KV usage and preemption counts
source_url: https://stanleycyang.com/writing/gpu-capacity-planner-llm-inference
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the linked third-party source; guidance and gotchas checked against its text. No independent reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## What & Why

GPU capacity planning for LLM serving has two separate jobs. First, prove that model weights, KV cache, runtime overhead, and the target live tokens fit on the chosen hardware. Second, benchmark that exact setup under the real prompt and output distribution, then use its SLO-qualified goodput to choose replica count. A July 2026 capacity-planning guide notes that parameter count divided by GPU memory is only a weight estimate and says nothing reliable about long-context concurrency.

## Before / After

**Before:** Replicas are sized from model size and the advertised context window. At launch, long prompts consume the KV cache, the engine preempts requests, and latency misses the SLO.

**After:** The team builds the joint distribution of prompt and output token counts from real traffic, runs a trace-driven simulation that allocates and frees KV pages, and benchmarks the topology under that distribution.

## Implementation

Separate four numbers: maximum addressable model length, maximum single-request length allowed by policy, total KV token capacity across concurrent requests, and maximum stable concurrency under the latency target. Simulate admission, decode growth, completion, cancellation, and the runtime's preemption policy. Then benchmark the exact topology with the real prompt/output mix and measure goodput at the SLO. Use the smaller of the simulated and measured concurrency.

## Gotchas

- Request length distributions are often skewed; means hide long-context jobs.
- A model that fits in memory can still fail under concurrent long requests.
- Simulation assumptions differ across runtimes; validate preemption and cache counters against live runs.

## When NOT to Apply

- A managed endpoint exposes no GPU or KV-cache controls; size from request quotas and live goodput instead.
- The workload has fixed-length short requests with no concurrency and no long-context variants.

## Verification

Compare simulated KV usage and preemption counts with observed values under a test load. Confirm throughput at the latency SLO and check what fails first when load passes the chosen concurrency.
Source: https://stanleycyang.com/writing/gpu-capacity-planner-llm-inference
