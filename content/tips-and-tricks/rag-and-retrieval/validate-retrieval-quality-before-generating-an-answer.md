---
id: "validate-retrieval-quality-before-generating-an-answer"
title: "Validate Retrieval Quality Before Generating an Answer"
category: "rag-tuning"
tags:
  - rag
  - retrieval
  - evaluation
difficulty: "intermediate"
impact: "high"
time_to_implement: "half a day"
phase: rag-and-retrieval
effort: day
estimated_time: "~4-6 hours"
reversible: true
verification_status: "community-reported"
verified_by: "official documentation checked 2026-12-26"
applies_to:
  - production-rag
  - low-confidence-retrieval
gotchas:
  - "A fixed similarity threshold is model- and domain-specific; using a threshold tuned on another embedding model can reject good retrievals or pass irrelevant ones"
  - "A web-search fallback can add latency, cost, and data-egress exposure, so keep it behind a policy and log when it is used"
metrics: []
related_tips:
  - "drop-low-similarity-chunks-with-a-score-threshold"
  - "measure-retrieval-recall-before-answer-quality"
  - "test-rag-filters-and-unanswerable-queries-as-part-of-eval"
source_url: "https://arxiv.org/abs/2401.15884"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
enrichment_notes: "Checked 2026-12-26: CRAG paper (retrieval evaluator routes Correct/Incorrect/Ambiguous with web fallback) and independent LlamaIndex CRAG workflow (https://developers.llamaindex.ai/python/examples/workflow/corrective_rag_pack) implements evaluator plus web fallback. Uses simplified gates, not the paper fine-tuned evaluator; no local run."
---

## What & Why

A RAG pipeline often retrieves whatever the top-k returns and asks the generator to answer anyway. When retrieval misses, a capable model can still write a confident answer from memory or from weak context. Corrective RAG (CRAG) adds a lightweight retrieval evaluator that grades the retrieved documents and picks an action: use, refine, or discard and search elsewhere. You can implement a simpler version of that gate with scores, a small judge, or both.

## Before / After

**Before:**

```python
chunks = retriever.search(question, k=6)
answer = generate(question, chunks)  # always answers
```

**After:**

```python
chunks = retriever.search(question, k=6)
grade = grade_retrieval(question, chunks)  # high | medium | low

if grade == "low":
    sources = web_search(question) if web_allowed(question) else []
    if not sources:
        return clarify_or_abstain(question)
    chunks = retrieve_and_rerank(sources, question)
elif grade == "medium":
    chunks = refine_chunks(question, chunks)
answer = generate(question, chunks)
```

## Implementation

Start with a score threshold on your current retriever and add a small model or cross-encoder that judges whether the candidate chunks contain the information needed. Calibrate thresholds on a labeled set of answerable and unanswerable questions. Define three actions: answer from high-confidence context, refine or expand the context when quality is mixed, and fall back or abstain when it is low. Keep the evaluator's score and action in logs so failures can be traced.

## Gotchas

- Thresholds tuned on one embedding model or corpus do not transfer; recalibrate after changing either.
- A web fallback adds latency, cost, and possible data exposure; gate it by question type, tenant policy, and user permission.
- An evaluator that reads the whole context adds tokens and latency; a small cross-encoder or classifier may be enough for the gate.
- Low retrieval quality can occur because the corpus lacks the answer; a web search may still be irrelevant, so require a relevance check on fallback results too.

## When NOT to Apply

- Skip corrective retrieval when the corpus is closed, complete, and stable, and every question is guaranteed to be answerable; an abstention path is still useful, but a web fallback is not.
- Do not put a model-based judge in a latency-critical path without measuring its added latency; a score threshold can be the first cheap gate.

## Verification

Community-reported: evaluate the gate on a labeled set that includes unanswerable questions. Track the share of low-confidence retrievals that trigger fallback, the accuracy of fallback answers, and false-fallback rate on answerable questions.
