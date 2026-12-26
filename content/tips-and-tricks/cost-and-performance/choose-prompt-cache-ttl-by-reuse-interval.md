---
id: choose-prompt-cache-ttl-by-reuse-interval
title: Choose Prompt-Cache TTL by Your Prefix Reuse Interval
category: cost-reduction
tags:
  - caching
  - inference
  - efficiency
  - llm
difficulty: intermediate
impact: medium
time_to_implement: 2 hours
phase: cost-and-performance
effort: hours
estimated_time: ~2 hours
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - prompt-caching
  - batch-workloads
  - cost-optimization
gotchas:
  - A longer TTL is not automatically cheaper because writes cost more than the base input rate
  - TTL options and prices differ by model and provider; check the current support matrix before choosing
  - Prompt caching only helps when the beginning of the request matches exactly, including tool definitions
source_url: https://aws.amazon.com/blogs/machine-learning/four-amazon-bedrock-inference-choices-that-affect-cost/
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the linked third-party source; guidance and gotchas checked against its text. No independent reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## What & Why

Prompt-cache pricing makes the time between requests for the same prefix a cost variable. In the AWS Bedrock example, for Claude Sonnet 5 and Opus 5, a 5-minute cache write costs 1.25 times the input rate, a 1-hour write costs 2 times, and a cache read costs 0.1 times. A 5-minute cache pays back on the first reuse within five minutes. If requests arrive more than five minutes apart, that prefix is rewritten at the higher rate every time; the 1-hour cache becomes cheaper from the second request inside the hour.

## Before / After

**Before:** A nightly batch job and an agent share a long system prompt and tool list, and the job keeps the default 5-minute TTL. Requests per prefix are 15 minutes apart, so each request pays a cache write.

**After:** The team logs prefix reuse intervals and selects a TTL that covers the typical gap. Bursty interactive traffic keeps the short cache; a job with 20-minute gaps uses the 1-hour cache, or drops caching if reuse is too sparse.

## Implementation

Instrument cache write tokens, cache read tokens, and request timestamps for each prefix. Compute the interval distribution for each workload. Model the break-even against the provider's write and read multipliers, then choose a TTL per workload rather than one global default. Confirm that the stable prefix stays at the start of the request and that tool definitions do not change between calls.

## Gotchas

- Longer TTL has a higher write cost; choose it only when reuse frequency justifies it.
- Cache reads may refresh the TTL, which changes the effective break-even.
- Dynamic content placed before the cache breakpoint destroys reuse.

## When NOT to Apply

- Requests rarely share an exact prefix, such as one-off prompts with unique documents at the front.
- Traffic is so low that the same prefix is reused once a day or less.

## Verification

Log cache reads and writes per prefix and compare actual cost with the no-cache or alternative-TTL baseline over a week. Confirm the TTL matches the measured inter-request interval. Check that a prompt change does not silently invalidate the prefix.
Source: https://aws.amazon.com/blogs/machine-learning/four-amazon-bedrock-inference-choices-that-affect-cost/
