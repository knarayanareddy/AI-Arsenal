---
id: "use-hyde-for-short-queries-without-relevance-labels"
title: "Use HyDE for Short Queries Without Relevance Labels"
category: "rag-tuning"
tags:
  - rag
  - retrieval
  - embeddings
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
  - short-query-retrieval
  - low-label-corpora
gotchas:
  - "The generated passage can be topically wrong and pull retrieval toward a wrong entity, so keeping or checking the original query embedding matters on factual lookups"
  - "Adding a generation call before retrieval adds latency and token cost to every query, including queries that would have retrieved correctly from the original wording"
metrics: []
related_tips:
  - "use-query-rewriting-for-vague-questions"
  - "detect-multi-hop-questions-explicitly"
source_url: "https://arxiv.org/abs/2212.10496"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
enrichment_notes: "Checked 2026-12-26: HyDE paper (LLM writes hypothetical passage; contrastive encoder embeds it; gains over Contriever) and independent Elastic Search Labs implementation (https://www.elastic.co/search-labs/blog/hyde-semantic-search-elasticsearch) reports ~50% precision/recall gain on short queries. No local rerun."
---

## What & Why

Short queries and long answer passages do not look alike in embedding space. HyDE (Hypothetical Document Embeddings) asks an instruction-following model to write a passage that would answer the query, embeds that draft, and retrieves real documents near it. The paper's authors state that the generated passage may contain false details, and that the encoder's bottleneck filters some of that noise while keeping the topical shape of a relevant passage.

## Before / After

**Before:**

```python
q = "How long does a hardware return take?"
vector = embed_query(q)
chunks = index.search(vector, k=8)
```

**After:**

```python
draft = llm(
    "Write a short help-center passage answering this question. "
    "Do not invent policy details.\nQuestion: " + q,
    max_tokens=180,
)
vectors = [embed_query(draft), embed_passage(draft)]
vec = normalize(mean(vectors))  # or use draft_embedding alone
chunks = index.search(vec, k=8)
chunks = rerank(q, chunks)[:4]
```

## Implementation

Use HyDE only on the retrieval side, never as the answer to the user. Prompt the generator for a passage in the corpus's style and keep it short. Many implementations average the draft embedding with the original query embedding, as in the paper's setup; test both variants on your labeled queries. Retrieve with the draft vector, then pass the original question to the generator along with the real chunks. Cache the generated draft per query and index version if repeat traffic is common.

## Gotchas

- A hallucinated name, date, or policy in the draft can pull retrieval toward the wrong region of the corpus; keep the original query embedding in the search or rerank against the original question.
- An extra generation call adds latency and cost to every query; gate it to short, ambiguous, or low-confidence queries.
- A draft written in the wrong register or language may retrieve stylistically similar but irrelevant chunks; prompt for the target corpus style and language.
- HyDE is not a substitute for reranking; a local cross-encoder reranker against the original query can reject draft-induced near misses.

## When NOT to Apply

- Skip HyDE when queries are already long and specific, or when a dense retriever with labeled data retrieves well; the extra generation call then adds cost without a recall gain.
- Do not use HyDE for exact-identifier lookup, code search, or transactional questions where a wrong entity in the draft is worse than a literal keyword miss.

## Verification

Community-reported: compare Recall@k and nDCG@10 with and without HyDE on a labeled query set, and inspect the generated drafts for entity errors. Measure added latency and tokens per request before enabling it broadly.
