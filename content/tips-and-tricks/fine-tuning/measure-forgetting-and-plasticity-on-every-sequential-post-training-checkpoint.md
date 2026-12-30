---
id: "measure-forgetting-and-plasticity-on-every-sequential-post-training-checkpoint"
title: "Measure Forgetting and Plasticity on Every Sequential Post-Training Checkpoint"
category: "production-gotchas"
tags:
  - fine-tuning
  - evaluation
  - training
  - alignment
difficulty: "intermediate"
impact: "high"
time_to_implement: "4 hours"
phase: fine-tuning
effort: hours
estimated_time: "~4 hours"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - continual-learning
  - sequential-fine-tuning
  - checkpoint-selection
gotchas:
  - "Changed output formatting can look like lost capability. CoLES calls this format hijacking; normalize formats before judging old-task retention."
  - "Shared LoRA learned less and forgot more than full fine-tuning in the CoLES experiments, so do not assume a smaller adapter is automatically safer."
  - "The paper's length-normalized gradient plasticity metric correlated negatively with task performance overall; do not use it as a substitute for task evaluation."
source_url: https://arxiv.org/abs/2612.40958
related_tips:
  - test-for-regressions-outside-the-tuned-task
  - evaluate-checkpoints-on-task-metrics-not-loss
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Read arXiv:2612.40958 (CoLES, posted 2026-12-24) on 2026-12-28: abs page and abstract checked. Six-task suite and findings are author-reported; no hands-on training run."
---
## What & Why

A post-training run that improves a new task can still degrade earlier capabilities. CoLES (arXiv:2612.40958, posted 2026-12-24) introduces a continual-learning suite with six heterogeneous tasks and 520K curated training examples. Its experiments report three findings that change how checkpoints should be selected: shared LoRA learns less and forgets more than full fine-tuning; sequential full fine-tuning can produce positive backward transfer and beat joint training by 1.31 points on Qwen3-4B; and "format hijacking" can make retained capabilities look lost when only the output format changed.

## Before / After

**Before:**

```text
Report: new-task accuracy = 0.71
Ship the checkpoint with the highest new-task accuracy.
```

**After:**

```text
Report per checkpoint: new-task gain, old-task retention,
and old-task retention after normalizing output format.
Inspect a few examples where old-task accuracy drops.
```

## Implementation

Keep fixed evaluation sets for each earlier task and the new task. After every sequential run, score all sets with the same harness. Add a format-normalization probe: parse or canonicalize the model's answer format before comparing old-task outputs, so a formatting shift is not counted as missing knowledge. Inspect mismatches by hand. Compare shared LoRA, full fine-tuning, and joint training on the same matrix when choosing a recipe.

## Gotchas

- A new output format can pass the new task and fail an old parser; check both normalized and unnormalized scores.
- Old-task drops can reflect benchmark contamination or shifts in refusal style rather than lost knowledge.
- Do not use a training-internal plasticity score as the release gate; the paper found it negatively correlated with task performance overall.

## When NOT to Apply

- A one-off adapter with no previously deployed capabilities that must be retained.
- Research experiments where only the new target task matters and old capabilities are out of scope.

## Verification

Report both unnormalized and format-normalized old-task retention alongside new-task gain for every checkpoint. Check whether a checkpoint that looks better jointly has worse retention or relies on format hijacking. Keep raw examples for any large drop.

---
*Last reviewed: 2026-12-28 by repo-maintainer*
