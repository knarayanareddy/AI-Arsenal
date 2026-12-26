---
id: cache-deterministic-tool-results-by-arguments
title: "Cache Deterministic Tool Results by Arguments and Tool Version"
category: "cost-reduction"
tags:
  - tool-use
  - caching
  - agents
difficulty: "intermediate"
impact: "medium"
time_to_implement: "30 minutes"
phase: "cost-and-performance"
effort: minutes
estimated_time: "~30 minutes"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - tool-using-agents
gotchas:
  - "Never cache side-effecting tools such as payments, writes, emails, or ticket creation; a cache hit would turn a requested action into a no-op and return a misleading success."
  - "Cache keys must include tenant or user scope when results are permission-filtered; sharing a cached result across tenants can leak another customer's data."
metrics: []
source_url: null
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against Tutti AI tool-call caching guide (https://tutti-ai.com/blog/cache-llm-tool-results) and independent Dreaming Press guide (https://dreaming.press/posts/how-to-cache-tool-results-agent-loop.html): cache read-only deterministic tools keyed on normalized arguments and identity; writes/side effects stay uncached. No run."
---

## What & Why

Agents call the same read-only tools repeatedly: geocoding an office address, fetching a documentation page, converting a currency for a date, or looking up a static product record. Those calls cost API quota or latency and often return the same value across sessions. Cache deterministic read-only results by canonical arguments and tool version, with a short TTL for slowly changing data. Exclude anything that mutates state.

## Before / After

**Before:** Every research run calls the docs lookup tool for the same 30 URLs. The tool has a rate limit and adds seconds to each run, while the content changes only weekly.

**After:** A tool wrapper hashes `tool_name + version + tenant + canonical arguments` and stores successful results for a per-tool TTL. Repeated calls return the cached value with `cache_hit=true`; writes and user-specific reads bypass the cache.

## Implementation

Wrap only explicit read-only tools, canonicalize arguments, namespace by tenant, and store successful responses with a TTL and version.

```python
import hashlib, json, time

def tool_cache_key(tool_name, version, tenant_id, arguments):
    payload = json.dumps(arguments, sort_keys=True, separators=(",", ":"), default=str)
    raw = f"{tool_name}:{version}:{tenant_id}:{payload}"
    return hashlib.sha256(raw.encode()).hexdigest()

def cached_read(tool, tenant_id, arguments, store, ttl_s):
    if tool.side_effecting or tool_name_is_personal(tool.name, arguments):
        return tool.run(arguments)
    key = tool_cache_key(tool.name, tool.version, tenant_id, arguments)
    hit = store.get(key)
    if hit and hit["expires_at"] > time.time():
        return {**hit["value"], "cache_hit": True}
    value = tool.run(arguments)
    store.set(key, {"value": value, "expires_at": time.time() + ttl_s})
    return {**value, "cache_hit": False}
```

## Gotchas

- Canonicalize optional defaults, case, and argument order before hashing; otherwise equivalent calls miss the cache.
- Do not store error responses by default. If you add negative caching for repeated 404s, use a short TTL and keep the error flag so the model does not treat it as a valid result.
- A version bump should invalidate cached entries when the tool's schema or data source changes. TTL handles freshness, not contract changes.

## When NOT to Apply

- Live values such as account balance, inventory, or current price must be fetched fresh unless the product explicitly tolerates staleness.
- Low-repeat tool usage or tools that are cheap and fast may not justify a cache and its invalidation complexity.

## Verification

Call the same read-only tool twice with identical arguments and confirm the second call returns `cache_hit=true` with one upstream call in the tool metrics. Change one argument and confirm a miss. Test that a side-effecting tool always runs and that two tenants with the same arguments do not share an entry. Community-reported pattern; no production measurement was taken.
