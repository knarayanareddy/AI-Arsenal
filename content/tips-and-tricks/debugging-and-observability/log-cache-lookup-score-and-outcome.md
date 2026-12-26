---
id: log-cache-lookup-score-and-outcome
title: "Log Cache Lookup Score, Threshold, and Outcome on Every Request"
category: "debugging-llm-apps"
tags:
  - caching
  - observability
  - inference
difficulty: "intermediate"
impact: "medium"
time_to_implement: "30 minutes"
phase: "debugging-and-observability"
effort: minutes
estimated_time: "~30 minutes"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - semantic-cache
  - production-llm-systems
gotchas:
  - "A near-miss from a different embedding model or preprocessing version is not comparable; record the cache configuration version beside the score."
  - "Semantic cache keys may contain personal data, so store a keyed hash or a redacted query identifier instead of the raw lookup text unless policy permits it."
metrics: []
source_url: "https://gptcache.readthedocs.io/en/latest/configure_it.html"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: GPTCache configuration docs (L1/L2 hits, misses, similarity threshold). Independent: RedisVL semantic-cache observability docs https://docs.redisvl.com/en/stable/user_guide/how_to_guides/observability.html confirm logging hit/miss and nearest-match distance per lookup. No cache test."
---

## What & Why

A semantic cache returns answers for similar, not identical, queries. A high hit rate can hide false hits that answer the wrong question. A low hit rate can come from an aggressive threshold or from a key that changes on every request. Log each lookup's similarity score, configured threshold, decision, layer, and entry age so cache behavior can be debugged and sampled for correctness. GPTCache's configuration docs expose similarity thresholds and a two-layer hit/miss flow, which is the information you need in traces.

## Before / After

**Before:** Metrics show `cache_hit_rate=0.42` and support reports wrong billing answers. There is no record of which threshold produced the hit or how old the cached answer was.

**After:** Spans record `cache.layer=semantic`, `cache.score=0.91`, `cache.threshold=0.88`, `cache.outcome=hit`, `cache.entry_age_s=412`, and `cache.config_version=v3`. A near-miss at 0.87 is visible beside the hit.

## Implementation

Wrap the cache lookup and emit the decision fields to the active span after the lookup returns. For a cache with multiple layers, record the layer that answered and stop there.

```python
def cache_lookup(cache, query, embed, span):
    vec = embed(query)
    match = cache.search(vec)
    score = match.score if match else 0.0
    hit = match is not None and score >= cache.threshold
    span.set_attribute("cache.layer", match.layer if match else "none")
    span.set_attribute("cache.score", round(float(score), 4))
    span.set_attribute("cache.threshold", cache.threshold)
    span.set_attribute("cache.outcome", "hit" if hit else "miss")
    if hit:
        span.set_attribute("cache.entry_age_s", int(match.age_seconds))
    span.set_attribute("cache.config_version", cache.config_version)
    return match.value if hit else None
```

## Gotchas

- Scores from different embedding models, preprocessors, or distance metrics are not comparable. Raw cosine scores and normalized similarity scores need separate dashboards.
- A hit on a stale entry may be worse than a miss. Track age and TTL alongside hit rate, and sample cached answers for correctness.
- Log both accepted hits and rejected near-misses; threshold tuning requires the score distribution around the cutoff, not only hits.

## When NOT to Apply

- An exact-match cache has no similarity threshold; log hit/miss, key hash, and entry age without inventing a score dimension.
- If your cache library already exports score, threshold, and decision to the same trace, forward those fields and skip a second wrapper.

## Verification

Send an identical query, a close paraphrase, and an unrelated query. Confirm the traces show a score above threshold for the paraphrase, a value below threshold for the unrelated query, and the configured threshold on all three. Sample 20 cache hits and review their answers against the query. Community-reported pattern based on documented cache configuration; no false-hit benchmark was run.
