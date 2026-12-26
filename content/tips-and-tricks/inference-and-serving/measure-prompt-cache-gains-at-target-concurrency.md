---
id: measure-prompt-cache-gains-at-target-concurrency
title: Measure Prompt-Cache Gains at Your Target Concurrency
category: inference-optimization
tags:
  - caching
  - inference
  - efficiency
  - llm
difficulty: intermediate
impact: high
time_to_implement: 3 hours
phase: inference-and-serving
effort: hours
estimated_time: ~3 hours
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - prompt-caching
  - serving-capacity
gotchas:
  - At low concurrency the cache mostly lowers time-to-first-token and saves little money; the capacity gain appears under load
  - The cache consumes GPU memory, so a large cache can reduce the concurrency available for other requests
  - A cache hit requires an exact shared prefix; routing requests for the same prefix to different replicas can reduce hit rate
source_url: https://aws.amazon.com/blogs/machine-learning/how-to-use-prompt-caching-for-llms-on-amazon-sagemaker-ai/
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the linked third-party source; guidance and gotchas checked against its text. No independent reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## What & Why

Prompt caching saves prefill work when requests share a prefix. A December 2026 SageMaker benchmark shows the benefit depends on concurrency. At one client, the cache added about 10% throughput for a 7B model (0.238 versus 0.215 requests per second), so the gain was mostly lower time-to-first-token. Under load, prefill dropped from 2,048 tokens to about 45 per request, and throughput rose from 4.85 to 12.45 requests per second for the 1.5B model and from 1.56 to 6.26 for the 7B model.

## Before / After

**Before:** A team enables prompt caching and measures one request at a time. The small latency improvement does not justify the work, so caching is turned off.

**After:** The team tests the endpoint at its peak concurrency with a shared system prefix. Throughput at the time-to-first-token SLO roughly doubles, and cost per million requests falls by 61% at the measured peak for the 1.5B model.

## Implementation

Identify requests with a stable system prompt and tool definition prefix. Load-test with the cache on and off at the concurrency you expect at peak, not at one client. Measure throughput at a fixed TTFT SLO, cost per million requests, and cache hit rate. If replicas serve the same prefix, use routing that keeps the prefix warm or accepts the hit-rate loss.

## Gotchas

- Low traffic can show a latency gain with little cost gain.
- A larger cache uses GPU memory that otherwise serves concurrent requests.
- A single changing token near the start of the prompt prevents a hit.

## When NOT to Apply

- Traffic is low or requests rarely share an exact prefix.
- The latency SLO is already met at peak load and cost is dominated by output tokens, not prefill.

## Verification

Run a load test at target concurrency with cache on and off. Compare throughput at the TTFT SLO, time-to-first-token, cache hit rate, and cost per million requests. Recheck after changing prompt prefixes or routing.
Source: https://aws.amazon.com/blogs/machine-learning/how-to-use-prompt-caching-for-llms-on-amazon-sagemaker-ai/
