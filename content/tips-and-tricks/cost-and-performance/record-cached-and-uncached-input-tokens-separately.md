---
id: record-cached-and-uncached-input-tokens-separately
title: "Record Cached and Uncached Input Tokens as Separate Fields"
category: "cost-reduction"
tags:
  - caching
  - observability
  - llm
difficulty: "beginner"
impact: "high"
time_to_implement: "30 minutes"
phase: "cost-and-performance"
effort: minutes
estimated_time: "~30 minutes"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - production-llm-systems
gotchas:
  - "Input-token totals usually include cached tokens, so subtracting to get uncached tokens and also charging the full total double-counts cost; use the provider's documented accounting and assert cached plus cache-write is not greater than total."
  - "Cache writes can carry a premium over normal input tokens; a low reuse rate can cost more than no caching. Track reads, writes, and misses separately."
metrics: []
source_url: "https://platform.openai.com/docs/guides/prompt-caching"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. OpenAI prompt-caching docs expose cached_tokens and cache_write_tokens with separate write pricing. Independent: OpenTelemetry GenAI token metrics (https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/gen-ai-token-metrics.md) split cache-read and cache-write input tokens from total input. No reconciliation run."
---

## What & Why

Prompt caching changes the price of input tokens, but many applications record only one input-token count. That makes cache savings invisible, hides low reuse, and produces cost numbers that do not match the provider invoice. Record cached reads, cache writes, and uncached input as separate fields, then price each category at its own rate. OpenAI's prompt-caching guide exposes these counts in input-token usage details; other providers use different field names for the same idea.

## Before / After

**Before:** Each request logs `input_tokens=8200` and multiplies by the standard input rate. A cached prompt looks exactly as expensive as an uncached one, so nobody knows whether caching helps.

**After:** Each request logs `input_total=8200`, `input_cached=7200`, `input_cache_written=0`, `input_uncached=1000`, and `cache_read_ratio=0.88`. Cost uses three separate rates from one pricing config.

## Implementation

Read the provider's usage details into a normalized record. Only compute the residual when you know the provider's total includes cached tokens; clamp and alert on impossible values.

```python
def input_usage(response, pricing):
    usage = response.usage
    total = int(usage.input_tokens)
    details = getattr(usage, "input_tokens_details", None)
    cached = int(getattr(details, "cached_tokens", 0) or 0)
    written = int(getattr(details, "cache_write_tokens", 0) or 0)
    uncached = max(total - cached - written, 0)
    cost = (uncached * pricing["input"] + cached * pricing["cache_read"]
            + written * pricing["cache_write"])
    return {
        "input_total": total, "input_cached": cached,
        "input_cache_written": written, "input_uncached": uncached,
        "input_cost_usd": cost,
    }
```

## Gotchas

- Chat Completions and Responses usage objects expose cache details under different paths. Verify the shape for the API and provider version you call.
- A zero cached-token count can mean the prefix is too short or below the provider's minimum cacheable length, not a bug.
- Cache-read counts are per request. Summing them across retries can count the same prefix several times; that is fine for cost, but label retry attempts if measuring reuse.

## When NOT to Apply

- Models or self-hosted servers without provider-managed prompt caching have no cached-read split; total input and output tokens are enough.
- When billing is flat-rate or subscription-based, separately priced token fields add accounting work without changing spend decisions.

## Verification

Send the same long prefix twice and confirm the second request records cached tokens greater than zero. Reconcile one day of requests against the provider invoice or usage export, and check that the summed cached, written, and uncached fields equal total input tokens. Community-reported accounting pattern; no invoice reconciliation was run.
