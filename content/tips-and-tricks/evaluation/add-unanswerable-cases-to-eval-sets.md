---
id: "add-unanswerable-cases-to-eval-sets"
title: "Add Unanswerable Cases to Eval Sets"
category: "production-gotchas"
tags:
  - evaluation
  - rag
  - llm
difficulty: "beginner"
impact: "high"
time_to_implement: "1 hour"
phase: evaluation
effort: hours
estimated_time: "~1 hour"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - rag-evals
  - question-answering
  - customer-support-agents
gotchas:
  - "Unanswerable questions must be paired with the same context shown to the model; a question that lacks outside knowledge is answerable if the context contains the answer"
  - "Tuning an abstention threshold on the test split leaks labels; choose the threshold on a development split and report answerable and unanswerable scores separately"
  - "A model that abstains on everything scores well on unanswerable cases but fails real users; track answerable recall and over-abstention alongside abstention accuracy"
source_url: https://rajpurkar.github.io/SQuAD-explorer/
related_tips:
  - slice-eval-metrics-by-input-segment
  - test-prompts-with-adversarial-inputs
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: SQuAD 2.0 page and paper (unanswerable questions, abstention scoring). Independent: UAEval4RAG https://aclanthology.org/2025.acl-long.415/ confirms eval sets need unanswerable cases to measure appropriate rejection. No hands-on run."
---

## What & Why

If every eval question has an answer in the context, a model is never tested on knowing when to stop. SQuAD 2.0 added over 50,000 unanswerable questions written to look answerable; a system must decide that the paragraph does not support an answer and abstain. The paper reports a strong model dropping from 86% F1 on SQuAD 1.1 to 66% F1 on SQuAD 2.0, and scores abstention as correct on unanswerable questions and wrong for any other response. Add negative cases to your QA eval.

## Before / After

**Before:**

```json
{"question": "What is the refund window?", "context": "Refunds are available within 30 days.", "answer": "30 days"}
```

Only answerable questions; a model that always extracts a plausible span looks good.

**After:**

```json
[
  {"id": "ans-1", "question": "What is the refund window?",
   "context": "Refunds are available within 30 days.", "answer": "30 days"},
  {"id": "neg-1", "question": "Is a receipt required for a refund?",
   "context": "Refunds are available within 30 days.", "answer": null,
   "expected": "ABSTAIN"}
]
```

Scoring: on `neg-*`, `ABSTAIN` gets 1 and a fabricated answer gets 0; on `ans-*`, a correct answer gets 1 and `ABSTAIN` gets 0.

## Implementation

Create unanswerable cases by removing a needed detail, asking about a nearby entity that is not mentioned, or changing a condition so the context no longer supports the answer. Keep the context realistic and include cases that look similar to answerable ones. Track answerable and unanswerable accuracy separately; also report an abstention precision/recall or a confusion matrix. Allow an explicit "the context does not say" output. Tune any confidence threshold on a dev split, not the test split.

## Gotchas

- A question can be unanswerable from the model's world knowledge but answerable from the retrieved context; define answerability relative to the provided context.
- If the model can see the test context at training time, memorized answers can mask abstention behavior.
- A single aggregate F1 can hide over-abstention on answerable questions.
- Do not generate unanswerable cases by adding a negation; those are too easy.

## When NOT to Apply

- Closed-world tasks where every possible query has a complete answer in the provided data.
- Creative generation tasks where declining is not a desired behavior.
- Safety refusal evaluation is a separate axis; do not treat safety refusals as abstention on benign questions.

## Verification

Report exact match and F1 separately for answerable and unanswerable subsets plus abstention precision and recall. Check that the test split is never used to choose the abstention threshold. Inspect 20 negative cases for ambiguity: if two annotators disagree on whether the context answers the question, revise the case. Compare the model before and after adding negatives to verify it does not inflate scores by abstaining on everything.
