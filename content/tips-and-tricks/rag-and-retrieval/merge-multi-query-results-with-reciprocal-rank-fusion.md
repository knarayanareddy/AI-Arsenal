---
id: "merge-multi-query-results-with-reciprocal-rank-fusion"
title: "Merge Multi-Query Results With Reciprocal Rank Fusion"
category: "rag-tuning"
tags:
  - rag
  - retrieval
  - llm
difficulty: "intermediate"
impact: "medium"
time_to_implement: "1 hour"
phase: rag-and-retrieval
effort: hours
estimated_time: "~1-2 hours"
reversible: true
verification_status: "community-reported"
verified_by: "official documentation checked 2026-12-26"
applies_to:
  - multi-query-retrieval
  - rag-pipelines
gotchas:
  - "Query variants often overlap and retrieve the same chunks; merging by simple union without ranking lets one verbose variant dominate the context"
  - "Reciprocal rank fusion uses only rank positions and discards score magnitude, so a chunk that barely appears in a weak list can outrank a consistently relevant result"
metrics: []
related_tips:
  - "use-query-rewriting-for-vague-questions"
  - "add-hybrid-search-for-exact-terms"
  - "prefer-reranking-before-rechunking"
source_url: "https://docs.langchain.com/oss/python/langchain/retrieval-optimization"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
enrichment_notes: "Checked 2026-12-26: LangChain retrieval docs (RRF sums 1/(60+rank)) and Cormack et al. RRF paper (https://plg.uwaterloo.ca/~gvcormac/cormacksigir09-rrf.pdf): rank fusion combines result lists without score calibration. No local benchmark run."
---

## What & Why

A single embedding of a vague question can miss relevant chunks. Multi-query retrieval asks an LLM for several reformulations, runs each against the retriever, and combines the ranked lists. LangChain's retrieval guide shows reciprocal rank fusion (RRF) for merging result lists: each list contributes `1 / (smoothing + rank)` to a document's score. RRF needs no score calibration between lists and keeps documents that rank well across several variants near the top.

## Before / After

**Before:**

```python
chunks = retriever.invoke(question)[:6]
```

**After:**

```python
variants = [question, *llm.generate_queries(question, n=3)]
lists = [retriever.invoke(q)[:10] for q in variants]

def rrf(result_lists, smoothing=60):
    scores, docs = {}, {}
    for docs_list in result_lists:
        for rank, doc in enumerate(docs_list):
            key = doc.metadata["chunk_id"]
            docs[key] = doc
            scores[key] = scores.get(key, 0) + 1 / (smoothing + rank + 1)
    ranked = sorted(scores, key=scores.get, reverse=True)
    return [docs[k] for k in ranked]

chunks = rrf(lists)[:6]
```

## Implementation

Generate three to four query variants in different phrasings or sub-intents, and include the original query. Retrieve a deeper list per variant (for example top 10) than the final context needs. Fuse by RRF using a stable chunk ID and a smoothing constant such as 60, then rerank the fused candidates with a cross-encoder if one is available. Deduplicate by chunk ID, not by page content, so separate sections stay available.

## Gotchas

- Variants can be near-duplicates; add a diversity instruction or drop variants that share most tokens with the original.
- RRF discards score magnitudes; a weak list can lift an irrelevant chunk. Rerank the top fused candidates against the original question.
- Generated variants add an LLM call and extra retrieval calls; gate the technique to broad or ambiguous questions.
- A missing or unstable chunk ID collapses unrelated chunks into one score entry; assign IDs at indexing time.

## When NOT to Apply

- Skip multi-query when the question is specific and a single retrieval already returns the right chunk; extra calls add cost and latency.
- Do not use query generation on every turn of a latency-sensitive chat without evaluating the tail latency, especially when the generation and retrieval calls run serially.

## Verification

Community-reported: on a labeled query set, compare Recall@k and nDCG@10 for single-query, raw-union, and RRF. Log the generated variants and fused ranking for failed queries to see whether the miss came from query generation or score fusion.
