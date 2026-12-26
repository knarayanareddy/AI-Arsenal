---
id: "rank-chunks-with-maximal-marginal-relevance-for-diversity"
title: "Rank Chunks With Maximal Marginal Relevance for Diversity"
category: "rag-tuning"
tags:
  - rag
  - retrieval
  - embeddings
difficulty: "intermediate"
impact: "medium"
time_to_implement: "45 minutes"
phase: rag-and-retrieval
effort: hours
estimated_time: "~45-60 minutes"
reversible: true
verification_status: "community-reported"
verified_by: "official documentation checked 2026-12-26"
applies_to:
  - rag-context-packing
  - multi-document-qa
gotchas:
  - "Overweighting diversity can drop the exact second passage needed to answer a multi-part question; tune lambda_mult against labeled answers rather than assuming more variety is better"
  - "Not every vector store supports MMR; a store without native MMR needs you to fetch a larger candidate pool and rerank for diversity yourself"
metrics: []
related_tips:
  - "deduplicate-near-duplicate-chunks-before-indexing"
  - "prefer-reranking-before-rechunking"
  - "measure-retrieval-recall-before-answer-quality"
source_url: "https://docs.langchain.com/oss/python/langchain/retrieval-optimization"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
enrichment_notes: "Checked 2026-12-26: LangChain retrieval docs (MMR fetch_k/lambda_mult balances relevance and diversity; some stores lack it) and Carbonell-Goldstein MMR paper (https://www.cs.cmu.edu/~jgc/publication/The_Use_MMR_Diversity_Based_LTMIR_1998.pdf). No local eval."
---

## What & Why

Similarity search can fill the top-k with near-duplicate chunks from one long section or repeated template text, leaving the context with one idea repeated and no room for a second supporting passage. Maximal marginal relevance (MMR) selects results that are relevant to the query and dissimilar to results already chosen. LangChain exposes it as `max_marginal_relevance_search` with a larger candidate pool and a relevance-versus-diversity weight.

## Before / After

**Before:**

```python
docs = vector_store.similarity_search(query, k=4)
# returns four near-identical chunks from the same section
```

**After:**

```python
docs = vector_store.max_marginal_relevance_search(
    query,
    k=4,              # final chunks in context
    fetch_k=20,       # candidate pool scored for relevance first
    lambda_mult=0.6,  # 1.0 = relevance only, 0.0 = diversity only
)
```

## Implementation

Fetch a candidate pool larger than the final context (for example 20 candidates for four slots). Choose a starting `lambda_mult` near 0.5 to 0.7 and tune on labeled questions. Keep a reranker between retrieval and generation when precision matters; MMR changes which chunks reach the reranker. If your store lacks native MMR, fetch a larger top-k and run MMR or semantic deduplication in application code. Store chunk vectors so the diversity step does not re-embed candidates.

## Gotchas

- High diversity can push out a second passage that is necessary for a multi-part answer; tune against labeled answers.
- A small `fetch_k` limits the diversity choice and can lower relevance; keep the pool several times larger than `k`.
- Some vector stores do not implement MMR, and filter support can differ; verify both in your store.
- MMR does not replace near-duplicate removal at indexing time; both can be useful, but index deduplication prevents wasted storage and candidate slots.

## When NOT to Apply

- Skip MMR for single-fact lookups where one chunk answers the question and additional chunks add distraction regardless of diversity.
- Do not use MMR when the task requires many passages from one contiguous section, such as summarizing a single long policy; diversity then fights the task.

## Verification

Community-reported: compare answer accuracy and citation coverage for plain similarity search and MMR at the same k on a labeled set. Inspect failures where MMR dropped a needed second chunk and adjust `lambda_mult` or `fetch_k`.
