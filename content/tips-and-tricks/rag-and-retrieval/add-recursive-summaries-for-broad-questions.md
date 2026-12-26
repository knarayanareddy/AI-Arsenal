---
id: "add-recursive-summaries-for-broad-questions"
title: "Add Recursive Summaries for Broad Questions"
category: "rag-tuning"
tags:
  - rag
  - retrieval
  - chunking
  - llm
difficulty: "advanced"
impact: "medium"
time_to_implement: "1 day"
phase: rag-and-retrieval
effort: day
estimated_time: "~6-8 hours"
reversible: true
verification_status: "community-reported"
verified_by: "official documentation checked 2026-12-26"
applies_to:
  - long-document-qa
  - multi-document-summarization
gotchas:
  - "A summary can omit a detail or introduce a claim absent from the source; store the source chunk IDs on every summary node and resolve answers back to leaf chunks"
  - "Building and updating the tree adds LLM and clustering cost; a frequently edited corpus may need a partial rebuild path or the tree will drift from the source"
metrics: []
related_tips:
  - "use-parent-child-chunking-for-long-documents"
  - "measure-retrieval-recall-before-answer-quality"
  - "prefer-reranking-before-rechunking"
source_url: "https://arxiv.org/abs/2401.18059"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
enrichment_notes: "Checked 2026-12-26: RAPTOR paper (recursive embed/cluster/summarize tree; retrieves across levels; reports 20% absolute gain on QuALITY) and DeepLearning.AI The Batch overview (https://www.deeplearning.ai/the-batch/raptor-a-recursive-summarizer-captures-more-relevant-context-for-llm-inputs) confirms tree and QASPER result. Paper not independently reproduced."
---

## What & Why

Chunk-level retrieval works for questions whose answer sits in one passage. A question such as "what are the main risks across these filings?" needs a view of the whole document that no leaf chunk contains. RAPTOR builds a tree: embed and cluster leaf chunks, summarize each cluster, embed those summaries, and repeat up the tree. Retrieval can then select summary nodes for broad questions and leaf chunks for details.

## Before / After

**Before:**

```python
chunks = retriever.search(question, k=8)
# broad question retrieves eight narrow passages about unrelated details
```

**After:**

```python
# Build once per document/version:
# leaves = chunks; embed -> cluster -> summarize clusters -> repeat
for level in summary_tree.levels:
    index.add(level.nodes)  # summaries carry source_chunk_ids

results = summary_tree.collapsed_search(question, token_budget=2000)
answer = generate(question, results)  # resolve citations to leaf chunks
```

## Implementation

Chunk the source as usual and embed the leaves. Cluster nearby leaves (for example with a clustering algorithm over embeddings), summarize each cluster with an LLM while preserving source chunk IDs, embed the summary nodes, and repeat until a small root set remains. Index all levels in the same vector store with a `level` and `source_chunk_ids` field. Collapsed-tree retrieval searches all nodes together and selects the best set within a token budget; keep the leaf text available for citations and verification. Rebuild affected branches when source chunks change.

## Gotchas

- Summaries can omit or alter details; carry source IDs and require final answers to cite leaf chunks.
- Building the tree costs LLM calls and clustering time; budget an incremental rebuild path for changing documents.
- Mixing levels in one index can let a broad summary crowd out the exact leaf; tune the token budget and use a reranker that sees node level.
- The paper's gains are task-dependent; measure broad and factual questions separately before adopting.

## When NOT to Apply

- Skip the tree when questions are mostly factual lookups answered by one chunk; leaves already suffice.
- Do not build a summary tree for a corpus with strict quote-only or audit requirements where any generated summary text is unacceptable as evidence.

## Verification

Community-reported: evaluate broad and detail questions separately, comparing retrieval recall and answer correctness with leaves only versus leaf plus summary levels. Inspect every summary-backed answer to confirm its cited leaf chunks support the summary.
