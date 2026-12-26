---
id: keep-a-real-data-anchor-when-adding-synthetic-examples
title: Keep a Real Data Anchor When Adding Synthetic Examples
category: production-gotchas
tags:
  - fine-tuning
  - training
  - data
  - evaluation
difficulty: intermediate
impact: medium
time_to_implement: 4 hours
phase: fine-tuning
effort: hours
estimated_time: ~4 hours
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - synthetic-data
  - fine-tuning-datasets
gotchas:
  - Replacing real data with a larger synthetic set can narrow diversity and bake the teacher model mistakes into the student
  - A synthetic mix that wins on one slice can lose on real long-tail examples that were not represented in generation
  - Teacher model terms and data licenses still apply to synthetic outputs; check them before training
source_url: https://attempts.ai/learn/synthetic-data-for-fine-tuning
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the linked third-party source; guidance and gotchas checked against its text. No independent reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## What & Why

Synthetic data works best as a supplement, not a replacement. Attempts' November 2026 guide recommends keeping all real data as the anchor and building the evaluation set from real data only, then treating the synthetic ratio as a hyperparameter to measure. It notes there is no published ratio that transfers across tasks, and cites collapse research as a reason to keep real data in the mix.

## Before / After

**Before:** A team has 2,000 real examples and generates 20,000 synthetic ones, then trains on synthetic data alone because the set is larger. The model handles common synthetic patterns well and fails on messy real inputs.

**After:** The team freezes a real-only eval set, keeps all 2,000 real examples, and trains three variants: real only, real plus a small synthetic mix, and real plus a larger mix. It picks the mix with the best real-data evaluation and tail coverage.

## Implementation

Freeze the real eval set before generating anything. Include all real training examples in each synthetic variant. Generate synthetic examples for thin slices and rare edge cases, then filter them. Train variants with different real-to-synthetic ratios under the same schedule and evaluate on the real eval. Inspect tail cases and diversity, not only the average score.

## Gotchas

- Synthetic generation can reduce diversity if the teacher keeps producing the same patterns.
- Teacher errors become student errors; filter and review.
- A real-data-only eval can itself be too small; use cross-validation or a larger held-out share if needed.

## When NOT to Apply

- A cold-start task has no real examples yet; collect a small real seed set before scaling synthetic data.
- The task is purely synthetic by design, such as a toy format transformation with no production distribution.

## Verification

Compare real-only, small-mix, and large-mix variants on the frozen real eval. Report scores by slice and tail coverage. Review a sample of synthetic rows for repetition and teacher artifacts.
Source: https://attempts.ai/learn/synthetic-data-for-fine-tuning
