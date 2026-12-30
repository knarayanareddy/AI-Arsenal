---
id: "classify-known-vs-unknown-questions-before-stating-the-closed-book-answer"
title: "Classify Known and Unknown Questions Before Stating the Closed-Book Answer"
category: "prompting"
tags:
  - llm
  - rag
difficulty: "intermediate"
impact: "high"
time_to_implement: "1 hour"
phase: prompting
effort: hours
estimated_time: "~1 hour"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - rag-pipelines
  - prompt-design
gotchas:
  - "Stating the model's closed-book answer helps known questions on poisoned passages but can lower accuracy on unknown questions even when every passage is correct; an overall average hides that loss."
  - "The break-even poisoning rate was model-specific and did not transfer from another model; measure it on the model you deploy."
  - "Three closed-book samples give a noisy known/unknown label; validate that classifier and keep its errors visible in the evaluation split."
source_url: https://arxiv.org/abs/2612.39682
related_tips: []
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: arXiv:2612.39682 (submitted 2026-12-23), API and abs page. Ten open-weight models, 1B-70B; no independent reproduction or hands-on run."
---

## What & Why

One defence against poisoned retrieved passages is to put the model's closed-book answer in the prompt. A paper tested this across ten open-weight models and found a split: it helps questions the model already knows, but can pull the model away from correct passages on questions it does not know. The average over all questions hides much of the loss, so evaluate the two groups separately before using the prompt.

## Before / After

**Before:**

```text
Prompt: "Answer the question using these passages and your own knowledge.
Question: {q}
Passages: {docs}"
```

**After:**

```python
if classified_known(q, closed_book_samples=3):
    prompt = known_prompt(q, closed_book_answer(q), docs)  # defence enabled
else:
    prompt = grounded_prompt(q, docs)  # no stated answer; cite or abstain
```

## Implementation

Collect three closed-book samples before retrieval, label each question known or unknown, and measure classifier reliability on a sample. Add the closed-book answer only to the known-question prompt. Keep a separate passage-grounded prompt for unknown questions. Score clean and poisoned passages separately for both groups, and track the corruption rate at which the defence breaks even.

## Gotchas

- On unknown questions, a wrong closed-book answer can override correct passages; report that subset.
- A model's knowledge label can drift after model updates; rerun the split evaluation.
- The paper's rescue on poisoned known questions differs by model size; do not reuse another model's threshold.

## When NOT to Apply

- The corpus is trusted and clean; the defence adds a failure path without a poison risk.
- The domain is mostly unknown to the base model, so the hint is more likely to be wrong.
- You cannot sample closed-book answers or maintain a separate evaluation split.

## Verification

Evaluate four cells: known/unknown questions crossed with clean/poisoned passages. Report accuracy for each, not only the overall average. In the paper, stating the closed-book answer raised known-question accuracy by up to 0.43 on nine models under all-poisoned passages and lowered unknown-question accuracy by up to 0.16 on seven models under all-correct passages. Those are paper results; this catalog did not reproduce them.
