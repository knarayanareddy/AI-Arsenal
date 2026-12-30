---
id: "rate-agent-guidance-by-observed-effectiveness"
title: "Rate Agent Guidance by Observed Effectiveness, Not Similarity Alone"
category: "agent-reliability"
tags:
  - agents
  - memory
difficulty: "intermediate"
impact: "medium"
time_to_implement: "1 day"
phase: agents-and-orchestration
effort: day
estimated_time: "~1 day"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - agent-memory
  - agent-feedback
gotchas:
  - "Outcome attribution is ambiguous when several guidance items are active; log the selected item and the evaluation result before updating its counts."
  - "Cold-start items look weak under a Beta posterior; reserve some exploration so new guidance can gather evidence instead of being starved."
  - "Feedback labels can be noisy or biased toward easy tasks; track success by task slice, or the bandit will favor guidance that only works on the common slice."
source_url: https://arxiv.org/abs/2612.37377
related_tips: []
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: arXiv:2612.37377 (submitted 2026-12-22), API and abs page. Benchmark study across models; no independent reproduction or hands-on run."
---

## What & Why

Memory retrieval usually ranks past guidance by semantic similarity, which says nothing about whether the guidance improved a result. Attach an effectiveness estimate to each guidance item instead: keep a Beta posterior of success and failure, select guidance with Thompson sampling, and downweight items that stop helping. The paper distills guidance from past failures and updates its posterior from outcomes.

## Before / After

**Before:**

```python
guidance = top_k_by_cosine(task, guidance_store, k=3)
```

**After:**

```python
samples = []
for g in guidance_store.candidates(task):
    p = rng.beta(g.successes + 1, g.failures + 1)
    samples.append((p, g))
_, chosen = max(samples)
# after outcome y:
chosen.successes += 1 if y else 0
chosen.failures += 0 if y else 1
```

## Implementation

Give every guidance item a stable ID, a prior of one success and one failure, and a record of where it was applied. Select a small set by sampling the posterior, log the selected IDs with the task, and update counts from the task-level success label. Re-evaluate on a fixed holdout so exploration does not hide regressions.

## Gotchas

- A guidance item can be correct but unused; track whether the agent acted on it before blaming the item.
- Outcomes are delayed in multi-turn agents; use the eventual task result rather than an intermediate reply.
- When the task mix shifts, old posteriors become stale; use a sliding window or decay.

## When NOT to Apply

- No reliable success label exists for the task.
- Traffic is too low to collect feedback for each item.
- The guidance is a non-negotiable safety rule and cannot be downweighted.

## Verification

Run a shadow evaluation against similarity-only retrieval on the same logged tasks. Compare prior-error correction rate, task accuracy, and how quickly unhelpful items are downweighted. The paper reports correcting up to 69.5% of prior errors and improving Haiku 4.5 accuracy by up to 26%; these are paper-reported results, not measured by this catalog.
