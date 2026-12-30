---
id: "store-graph-triplets-in-a-separate-search-index"
title: "Store Graph Triplets in a Separate Search Index"
category: "rag-tuning"
tags:
  - rag
  - retrieval
  - graphs
difficulty: "intermediate"
impact: "medium"
time_to_implement: "1-2 hours"
phase: rag-and-retrieval
effort: hours
estimated_time: "~1-2 hours"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - rag-pipelines
  - multi-hop-qa
gotchas:
  - "Inlining verbalized triplets into document bodies lowered retrieval below the text-only baseline in the paper's study; keep them out of the source text."
  - "Gains were corpus-dependent: the separate index lost 0.69pp on ESCI and showed no end-to-end gain on HotpotQA. Evaluate on your own queries before adopting it."
  - "Extraction errors and duplicate triplets add noise; validate triples and deduplicate them before indexing, and do not assume the gains come from graph traversal."
source_url: https://arxiv.org/abs/2612.40121
related_tips: []
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: arXiv:2612.40121 (submitted 2026-12-24), API and abs page. Offline study on a 26K-document support corpus; no independent reproduction or hands-on run."
---

## What & Why

GraphRAG often implies a graph database. An offline study tested a cheaper option: extract (subject, relation, object) triplets with an LLM and store them as a second index in the existing text-search engine. Retrieval uses the same hybrid BM25, dense and reranker pipeline as the document index. This separates coarse retrieval from graph traversal and avoids adding a graph store.

## Before / After

**Before:**

```text
Each document body = original text + verbalized (S, R, O) triplets
One index serves both text and triplets
```

**After:**

```text
Text index:       original documents
Triplet index:    verbalized (S, R, O) records, stored separately
Query both with BM25 + dense retrieval + reranker; merge and deduplicate candidates
```

## Implementation

Run triplet extraction over chunks, validate subject and object names against source text, and drop duplicates. Load the triplets as their own index or collection in the search engine you already run. Query both indexes, merge candidates with a rank fusion step, rerank, then pass the selected passages and triplets to the answer model. Compare against a text-only and an inlined-triplet baseline.

## Gotchas

- Inlining triplets can bury the original passage and hurt retrieval.
- A gain on a support corpus may not repeat on single-hop or saturated tasks.
- Triplet indexing adds latency and storage; measure both, not only answer accuracy.

## When NOT to Apply

- Retrieval is already near saturation on your task.
- The corpus is small and single-hop questions dominate.
- You cannot validate LLM-extracted triplets against source text.

## Verification

Measure recall@10 and end-to-end answer accuracy against a text-only baseline at equal token budgets. Use a held-out multi-hop query set and report retrieval latency. The paper reports +9.1pp recall@10 on a 762-query gold set and +4.6pp average answer accuracy across four GPT-5.1 runs, with +0.3-0.9% retrieval latency; it also reports losses on ESCI and no end-to-end gain on HotpotQA. Those are paper results, not a hands-on run.
