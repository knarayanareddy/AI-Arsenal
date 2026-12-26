---
id: trace-query-rewrites-filters-and-reranker-scores
title: "Trace Query Rewrites, Metadata Filters, and Reranker Scores"
category: "debugging-llm-apps"
tags:
  - rag
  - retrieval
  - tracing
  - observability
difficulty: "intermediate"
impact: "high"
time_to_implement: "1 hour"
phase: "debugging-and-observability"
effort: hours
estimated_time: "~1 hour"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - rag-pipelines
gotchas:
  - "A rewrite span that stores the full raw query can duplicate sensitive user text across systems; log a redacted query or a hash plus rewrite strategy unless your trace policy permits raw text."
  - "Per-stage document lists grow quickly in long pipelines; cap each list at a fixed top-N and store document IDs and scores instead of full chunk text."
metrics: []
source_url: null
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against MLflow RAG tracing guide (https://mlflow.org/articles/rag-tracing) and independent guide (https://sarangk90.github.io/awesome-agent-evals-and-guardrails/03-online-evals-and-observability/02-observability-and-tracing/): trace rewritten queries, filters, reranker scores and final context as child spans; keep chunk bodies out of logs. No run."
---

## What & Why

A missing or wrong document usually fails at one of three places: the query rewrite drops a required term, a metadata filter excludes the right source, or the reranker moves the relevant chunk below the cutoff. A span that records only the final retrieved IDs cannot separate those causes. Recording the rewritten query variants, the filter expression, the candidate IDs before reranking, and the scored IDs after reranking makes each stage visible.

## Before / After

**Before:** The trace shows `retrieved_doc_ids=[a, b, c]`. The correct document is absent, and an engineer starts changing the embedding model without knowing whether retrieval, filtering, or reranking removed it.

**After:** Child spans show `candidates=48` with the correct ID at rank 31, `rerank_scores` placing it 23rd, and `cutoff=8`. The engineer changes the cutoff or reranker window instead of re-embedding the corpus.

## Implementation

Emit child spans around each stage. Log IDs and scores, not chunk bodies. Redact or hash query text according to your trace policy.

```python
with tracer.start_as_current_span("rag.retrieve") as span:
    rewritten = rewrite(question)
    candidates = vector_search(rewritten, filter_expr)
    span.set_attribute("retrieval.filter", str(filter_expr))
    span.set_attribute("retrieval.candidate_ids", candidates.ids[:50])
    reranked = reranker.score(question, candidates)[:8]
    span.set_attribute("retrieval.reranked_ids", [d.id for d in reranked])
    span.set_attribute("retrieval.rerank_scores", [round(d.score, 4) for d in reranked])
```

## Gotchas

- Candidate IDs are only comparable within one index version. Record the index or collection version beside them.
- Reranker scores are not calibrated across models; compare ranks and thresholds within the same reranker version.
- Some retrievers apply filtering after vector search; mirror the real order in your spans or the diagnosis will point at the wrong stage.

## When NOT to Apply

- Pipelines with one plain vector query and no rewrite, filter, or reranker gain little from extra spans beyond the final retrieved IDs.
- Skip score logging where the reranker service cannot return scores without a second paid call.

## Verification

Replay a known failing query and confirm the correct document appears in at least one pre-cutoff list with its rank and score. Check that a deliberately impossible filter produces an empty candidate list, proving the spans reflect the applied filter. Community-reported instrumentation pattern; no benchmark was run.
