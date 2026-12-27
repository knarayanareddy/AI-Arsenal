---
id: "filter-chunks-by-validity-date-at-query-time"
title: "Filter Chunks by Validity Date at Query Time"
category: "rag-tuning"
tags:
  - rag
  - retrieval
  - data
difficulty: "intermediate"
impact: "high"
time_to_implement: "2 hours"
phase: rag-and-retrieval
effort: hours
estimated_time: "~2-3 hours"
reversible: true
verification_status: "community-reported"
verified_by: "community practice; no independent benchmark"
applies_to:
  - policy-search
  - pricing-and-terms
  - temporal-qa
gotchas:
  - "A chunk with no valid_to date can be assumed current when it is actually superseded; mark undated records explicitly and exclude them from time-sensitive answers"
  - "Timezone and boundary handling change results at midnight; store timestamps in UTC and decide whether valid_to is inclusive before writing the filter"
metrics: []
related_tips:
  - "drop-stale-chunks-and-re-embed-changed-sources"
  - "use-metadata-filters-before-similarity-search"
  - "store-parser-version-with-every-chunk"
source_url: null
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: Reading Between the Timelines (https://arxiv.org/abs/2507.22917) adds temporal logic to RAG retrieval; Tacnode temporal RAG glossary (https://tacnode.io/glossary/temporal-rag) describes valid_from/valid_to metadata filtered before similarity ranking. No local benchmark run."
---

## What & Why

Embedding a new policy version does not remove the old one from the index. A query for "the refund window" can retrieve the 2024 rules and the 2026 rules together, and the generator may quote whichever chunk ranks higher. Storing `valid_from` and `valid_to` on every chunk and filtering by the question's effective date or the current date keeps superseded text out of the context.

## Before / After

**Before:**

```python
chunks = vector_store.search(query_vector, k=6,
                             filter={"tenant_id": tenant})
# returns 2024 and 2026 policy chunks together
```

**After:**

```python
as_of = question_date or utc_today()
flt = {
    "tenant_id": tenant,
    "valid_from": {"$lte": as_of},
    "$or": [
        {"valid_to": {"$gte": as_of}},
        {"valid_to": None, "is_current": True},
    ],
}
chunks = vector_store.search(query_vector, k=6, filter=flt)
```

## Implementation

Add `valid_from`, `valid_to`, and an `is_current` flag to chunk metadata when you ingest policy, pricing, or terms content. Parse document effective dates from the source and store them in UTC. At query time, derive `as_of` from the user's question when it names a past date, otherwise use today's UTC date. Apply the validity filter before similarity search if the store supports pre-filtering, or filter candidates immediately after retrieval. Mark undated historical records as unknown and route questions about them to an abstention or a human.

## Gotchas

- Missing `valid_to` can mean open-ended or unknown; add an explicit `is_current` flag rather than treating null as current.
- Midnight boundaries and time zones change whether a record is valid; store UTC and define inclusive or exclusive limits in one helper.
- Some vector stores apply filters after retrieving top-k, which can shrink the result set unexpectedly; check your store's pre-filter behavior.
- Updating only the chunk file does not update the vector store; re-index changed documents and keep old versions with their validity window.

## When NOT to Apply

- Skip temporal filters for a corpus with one timeless version per topic, such as static API references that never change.
- Do not use validity filters when the user asks for a history of changes across versions; then retrieve all versions and present them with their dates.

## Verification

Community-reported: build a small set of queries with effective dates before, during, and after a known policy update. Confirm only chunks valid on that date reach the generator, and inspect one query where the old and new chunks have nearly identical text.
