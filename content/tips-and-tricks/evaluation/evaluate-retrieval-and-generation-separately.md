---
id: "evaluate-retrieval-and-generation-separately"
title: "Evaluate Retrieval and Generation Separately"
category: "debugging-llm-apps"
tags:
  - evaluation
  - rag
  - retrieval
difficulty: "intermediate"
impact: "high"
time_to_implement: "2 hours"
phase: evaluation
effort: hours
estimated_time: "~2 hours"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - rag-evals
  - question-answering
  - retrieval-pipelines
gotchas:
  - "A single answer-quality score hides whether the retriever missed evidence or the generator ignored it; a bad answer with good retrieval and a good answer with bad retrieval need different fixes"
  - "Answer relevancy is not factual accuracy; an answer can directly address the question and still contain claims unsupported by the retrieved context"
  - "LLM-based retrieval and faithfulness metrics still make judgment errors; validate them against a small human-labeled set before using them as release gates"
source_url: https://docs.ragas.io/en/latest/concepts/metrics/available_metrics/
related_tips:
  - slice-eval-metrics-by-input-segment
  - use-rubric-anchored-llm-judges
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Checked Ragas metrics docs on 2026-12-26: Context Precision/Recall for retrieval; Faithfulness and Response Relevancy for generation. Independent RAG evaluation survey (https://arxiv.org/abs/2504.14891) also separates retrieval and generation metrics. No run."
---

## What & Why

A RAG answer can fail at retrieval or at generation. If a single end-to-end score drops, you do not know whether to fix chunking, embeddings, and reranking, or the prompt and generator. Ragas separates the two: Context Precision and Context Recall evaluate the retrieved contexts, while Faithfulness measures whether response claims are supported by those contexts and Response Relevancy measures whether the answer addresses the user input. Scoring both layers per query localizes the regression.

## Before / After

**Before:**

```text
One metric: answer_correctness = 0.71
```

The team changes the prompt, the score moves to 0.73, and nobody knows whether retrieval changed or the generator improved.

**After:**

```python
from ragas.metrics import Faithfulness, ResponseRelevancy, ContextPrecision, ContextRecall

retrieval = evaluate(dataset, metrics=[ContextPrecision(), ContextRecall()])
generation = evaluate(dataset, metrics=[Faithfulness(), ResponseRelevancy()])

# report side by side per query:
# qid  ctx_precision  ctx_recall  faithfulness  answer_relevancy
# 01   0.82           0.50        0.95          0.88
# 02   0.40           1.00        0.55          0.91   <- generator ignored a relevant chunk
```

## Implementation

Build an evaluation set with questions, reference answers or claims, retrieved contexts, and generated responses. Compute retrieval metrics on the contexts and generation metrics on the response separately. Use context precision and recall to decide whether retrieval changes help; use faithfulness and answer relevancy to isolate generation behavior. Hold one layer fixed when testing the other: reuse the same retrieved contexts while iterating on the prompt, and reuse the same response while changing the retriever. Validate LLM-based metrics on 20–50 human-labeled examples first. Report both layers per query segment and inspect low-faithfulness rows with high recall before changing the retriever.

## Gotchas

- Context precision depends on the ranking and cutoff K; changing top-k changes the metric definition.
- Context recall needs reference claims or contexts; a weak reference can mislead.
- Claim decomposition by an LLM can split or merge facts differently across runs; review disagreements.
- Answer relevancy penalizes extra detail but does not check truth.

## When NOT to Apply

- The system has no retrieval step; a generation-only rubric is sufficient.
- A tiny internal FAQ with manual review can use direct human grading without an LLM metric pipeline.
- Retrieval is trivially always the full document, as in long-context QA with a single source; separate retrieval scores add little.

## Verification

Fix the retrieved contexts, change only the generator, and confirm retrieval scores stay constant while generation scores move. Fix the response text and swap retrieved contexts to see faithfulness change. Compare metric outputs with human labels on a sample and report agreement for each metric. Inspect one query where recall is high and faithfulness is low to confirm the generator, not the retriever, caused the failure.
