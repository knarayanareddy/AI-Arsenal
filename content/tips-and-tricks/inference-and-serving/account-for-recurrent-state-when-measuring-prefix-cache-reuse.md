---
id: "account-for-recurrent-state-when-measuring-prefix-cache-reuse"
title: "Measure Recurrent State When Measuring Prefix Cache Reuse"
category: "inference-optimization"
tags:
  - inference
  - caching
  - attention
  - efficiency
difficulty: "intermediate"
impact: "medium"
time_to_implement: "2 hours"
phase: inference-and-serving
effort: hours
estimated_time: "~2 hours"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - hybrid-attention-models
  - prefix-caching
  - agent-serving
gotchas:
  - "A high KV-block hit rate can hide a low full-prefix reuse rate when the engine keeps the key-value cache and recurrent state separately."
  - "Counting reusable tokens from a hash lookup without checking all layer caches overstates savings and hides eviction of the state object."
  - "Grouping unrelated tenants under one prefix destroys cache isolation; scope hashes and reuse metrics per tenant."
source_url: https://arxiv.org/abs/2612.17776
related_tips:
  - measure-kv-cache-hit-rate
  - enable-prefix-caching-for-shared-system-prompts
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Read arXiv:2612.17776 (Premix, posted 2026-12-10) on 2026-12-28: abs page and abstract checked. Throughput and TTFT figures are author-reported; no hands-on serving test."
---
## What & Why

Hybrid LLMs combine standard attention with linear or sliding-window attention. Reusing a prefix requires the caches of every layer, not only the key-value blocks. Premix (arXiv:2612.17776, posted 2026-12-10) reports that serving systems often manage the key-value cache and recurrent state separately, so much of their cache memory holds objects that no request can reuse. The paper reports 2.8–7.1× higher throughput and lower TTFT on three hybrid LLMs and agentic workloads with its co-scheduler. Even if you do not deploy that scheduler, the accounting lesson applies: measure full-prefix reuse, not the key-value block hit rate alone.

## Before / After

**Before:**

```text
kv_cache_hit_rate = 0.72
conclusion: prefix caching is working
```

**After:**

```text
prefix_reuse = reusable_tokens_all_layers / prompt_tokens
report: kv_block_hit_rate, recurrent_state_hit_rate, full_prefix_reuse
evictions: count state-only and mixed-prefix evictions separately
```

## Implementation

Hash exact token prefixes per tenant. For each request, record how many prompt tokens can reuse every required cache object: key-value blocks, sliding-window or linear-attention state, and any hybrid-layer state. Emit separate hit rates for each cache type and a combined reusable-token ratio. Group short-prefix traffic when engine scheduling allows it, and inspect eviction logs for requests that hit the key-value cache but miss recurrent state.

## Gotchas

- A request can reuse most key-value blocks yet run recomputation because the recurrent state was evicted.
- Prefix hashes must include model revision, tokenizer, and tenant scope; a hit on the wrong context is worse than a miss.
- More cache retention consumes memory and can reduce batching headroom.

## When NOT to Apply

- Pure transformer models that have only one key-value cache type and no hybrid recurrent state.
- Workloads with almost no shared prefixes; there is little reuse to measure.

## Verification

Compare full-prefix reusable tokens with input tokens billed over a production-shaped trace. Check TTFT and throughput before and after prefix-aware grouping or scheduling. Confirm that reported savings track actual prefill work removed, not only cache lookup hits.

---
*Last reviewed: 2026-12-28 by repo-maintainer*
