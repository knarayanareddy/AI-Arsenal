---
id: skip-sample-packing-when-too-few-steps
title: Skip Sample Packing When It Leaves Too Few Optimizer Steps
category: debugging-llm-apps
tags:
  - fine-tuning
  - training
  - data
difficulty: beginner
impact: medium
time_to_implement: 20 minutes
phase: fine-tuning
effort: minutes
estimated_time: ~20 minutes
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - fine-tuning-runs
  - sft
gotchas:
  - Packing increases the effective batch size beyond the batch_size setting, so learning-rate and schedule comparisons change too
  - Disabling packing increases padding waste and memory on large datasets; it is a small-dataset fix
  - Sequence boundary handling varies by trainer; verify that packed examples do not bleed attention or loss across boundaries
source_url: https://www.together.ai/blog/how-to-fine-tune-llms
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the linked third-party source; guidance and gotchas checked against its text. No independent reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## What & Why

Sample packing concatenates short training examples into full-length sequences so compute does not go to padding. Together AI's 2026 fine-tuning guide notes that packing is on by default for JSONL and cuts step count sharply, sometimes too sharply on a small dataset. If the optimizer takes only a handful of steps per epoch, the model may not learn enough before the schedule ends.

## Before / After

**Before:** A dataset of 2,000 examples with 500 tokens each has 1 million tokens. Packed into 8,192-token sequences it becomes about 122 sequences, roughly 15 optimizer steps per epoch at a batch size of 8. The run finishes quickly and underfits.

**After:** The team calculates expected optimizer steps before training. For the small run, it turns packing off or lowers batch size, or adds epochs, then compares validation results and picks the setting that learns.

## Implementation

Estimate total tokens and divide by sequence length and effective batch size to get steps per epoch. If steps are low, try more epochs, a smaller batch size, or disable packing. Keep data order and the evaluation set fixed across variants. Record packed sequence count, effective batch size, and actual optimizer steps in the run report.

## Gotchas

- Packing changes effective batch size; adjust the learning rate accordingly.
- A padded or packed sequence can mask boundary errors; inspect the trainer mask.
- A run with many optimizer steps can overfit a small dataset; watch validation loss and task metrics.

## When NOT to Apply

- The dataset is large enough that packing still leaves plenty of optimizer steps and the run is compute-bound.
- The trainer's packing is required to fit the sequence length in memory.

## Verification

Compute optimizer steps per epoch from token counts and compare with the trainer log. Run packed and unpacked variants on the same small dataset and compare task metrics on a clean validation set. Check example boundaries in a packed batch.
Source: https://www.together.ai/blog/how-to-fine-tune-llms
