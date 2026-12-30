---
id: "increase-candidate-pool-when-memory-retrieval-underfills-the-budget"
title: "Increase the Candidate Pool When Memory Retrieval Underfills the Budget"
category: "rag-tuning"
tags:
  - rag
  - retrieval
  - memory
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
  - conversational-memory
  - rag-pipelines
gotchas:
  - "A fixed candidate pool can underfill the token budget; in the paper's 2048-token LoCoMo condition a top-50 pool used only 76.7% of the allowance before expansion."
  - "Candidate availability and delivered evidence are different metrics; log both token usage and answer accuracy, or a larger pool may look better while adding noise."
  - "The study used small evaluation sets and specific budgets; do not copy the 50 or 100 cutoffs without checking your own reranker and history length."
source_url: https://arxiv.org/abs/2612.40094
related_tips: []
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: arXiv:2612.40094 (submitted 2026-12-24), API and abs page. LongMemEval and LoCoMo study; no independent reproduction or hands-on run."
---

## What & Why

Conversational memory retrieval must choose evidence from a growing history under a token limit. A study compared candidate-pool sizes and reranking on LongMemEval and LoCoMo. A cross-encoder reranking a hybrid top-50 pool improved answer accuracy over choosing from the full hybrid ranking. When that pool underfilled the budget, expanding it to top-100 raised accuracy and budget use. Zero-shot reranking showed no observed disadvantage against fine-tuned reranking.

## Before / After

**Before:**

```python
ranked = hybrid_rank(query, history)
budget = 2048
chosen = fill_until_token_limit(ranked, budget)  # top-50 may stop at 76.7%
```

**After:**

```python
pool = hybrid_rank(query, history, k=50)
ranked = cross_encoder(query, pool)
chosen = fill_until_token_limit(ranked, budget)
if token_count(chosen) < 0.9 * budget:
    pool = hybrid_rank(query, history, k=100)
    ranked = cross_encoder(query, pool)
    chosen = fill_until_token_limit(ranked, budget)
```

## Implementation

Retrieve a wider candidate pool with your current hybrid search, rerank it with a cross-encoder, and measure the tokens actually delivered. When delivered tokens fall well below the budget, fetch a larger pool and rerank again. Log candidate count, delivered tokens, and accuracy separately.

## Gotchas

- A larger pool can add irrelevant turns; rely on the reranker rather than widening the prompt filter.
- Token counts vary by tokenizer; use the same tokenizer as the answer model.
- The study had small samples; validate on your own conversation lengths.

## When NOT to Apply

- You already fill the budget with a smaller pool at high accuracy.
- Query-time reranking violates the latency budget.
- No reranker is available and the hybrid rank is already weak.

## Verification

Report budget utilization, recall of annotated evidence, and answer accuracy at each pool size. The paper reports +22.6pp on LongMemEval (n=84) and +11.0pp on LoCoMo (n=200) at 512 tokens from cross-encoder reranking, and accuracy rising from 60.0% to 66.0% with top-100 expansion on LoCoMo at 2048 tokens. These are paper results, not a hands-on run.
