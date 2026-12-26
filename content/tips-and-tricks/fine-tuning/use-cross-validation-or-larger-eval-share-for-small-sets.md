---
id: use-cross-validation-or-larger-eval-share-for-small-sets
title: Use Cross-Validation or a Larger Eval Share for Small Fine-Tuning Sets
category: debugging-llm-apps
tags:
  - fine-tuning
  - training
  - data
  - evaluation
difficulty: intermediate
impact: medium
time_to_implement: 3 hours
phase: fine-tuning
effort: hours
estimated_time: ~3 hours
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - fine-tuning-datasets
  - small-data
gotchas:
  - Cross-validation multiplies training cost, so use grouped folds and a small model or short schedule for early comparisons
  - Folds must preserve the group split; random folds reintroduce leakage
  - The final test set must remain untouched during model selection even when it is small
source_url: https://ctxwire.com/articles/prepare-llm-fine-tuning-dataset/
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the linked third-party source; guidance and gotchas checked against its text. No independent reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## What & Why

A small validation slice gives a noisy score. Context Wire's July 2026 dataset preparation guide notes that an 80/10/10 or 90/10 split is a starting policy, not a universal rule; small datasets may need cross-validation or a larger evaluation share. What matters is enough independent coverage in every decision-critical slice.

## Before / After

**Before:** A 500-example dataset is split 450/50. Validation accuracy swings by several points between runs, and the team cannot tell whether a prompt or hyperparameter change helped.

**After:** The team uses five grouped folds for model selection and holds out a separate 100-example test set. Validation metrics report a mean and spread across folds, and the test set is opened only for the final comparison.

## Implementation

Group examples by source document, customer, or conversation before creating folds. Use stratified grouped folds so each critical label appears in every fold. Keep a final test split that is never used for tuning; for very small sets, use cross-validation on the train/validation portion and keep test separate. Report mean and variance per fold and per slice, not a single number. Account for the extra compute in the experiment plan.

## Gotchas

- Random folds break the grouping and leak paraphrases into validation.
- Cross-validation on a large model is expensive; use it for data and schedule decisions, not every run.
- A tiny test set can still be noisy; report per-slice counts and confidence ranges.

## When NOT to Apply

- The dataset is large enough that a grouped validation split already has stable estimates for every decision-critical slice.
- The training budget cannot support multiple folds; a larger single validation share is a reasonable alternative.

## Verification

Compare per-fold metrics and their spread. Confirm each fold has zero group-key overlap with its validation set. Check that the final test set was not used during hyperparameter selection.
Source: https://ctxwire.com/articles/prepare-llm-fine-tuning-dataset/
