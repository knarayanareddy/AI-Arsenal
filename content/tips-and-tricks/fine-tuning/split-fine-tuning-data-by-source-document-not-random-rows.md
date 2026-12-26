---
id: split-fine-tuning-data-by-source-document-not-random-rows
title: Split Fine-Tuning Data by Source Document, Not Random Rows
category: production-gotchas
tags:
  - fine-tuning
  - training
  - data
  - evaluation
difficulty: intermediate
impact: high
time_to_implement: 3 hours
phase: fine-tuning
effort: hours
estimated_time: ~3 hours
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - fine-tuning-datasets
  - instruction-tuning
gotchas:
  - A grouped split can leave the validation slice too small for some classes; check slice coverage before training
  - Stratifying by label while preserving groups is useful for imbalanced tasks, but random row splitting still leaks
  - Time-dependent tasks need a chronological split, not a random split, to reflect future traffic
source_url: https://diogoribeiro7.github.io/machine-learning/how_to_fine_tune_an_llm/
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the linked third-party source; guidance and gotchas checked against its text. No independent reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## What & Why

Random row splitting leaks information when several examples come from one source. Diogo Ribeiro's March 2026 fine-tuning guide gives the example of ten paraphrased prompts generated from the same document: if some enter training and others enter validation, the model sees almost the same content on both sides and validation measures recognition rather than generalization. Split by the unit that can leak: source document, customer, conversation, repository, product, problem template, or time period.

## Before / After

**Before:** A 5,000-row instruction dataset is shuffled and split 90/10 by row. Many rows are paraphrases of the same source pages. Validation accuracy looks strong, then production accuracy on new documents falls well below it.

**After:** Rows are grouped by source document ID before splitting. Every paraphrase, translation, and follow-up from one document lands in one partition. Validation accuracy drops to a realistic level and better predicts new documents.

## Implementation

Add a group key to every example at collection time: source URL or document ID, customer ID, conversation ID, repository, or generation seed. Split on the group key, not on the row index. Keep training, validation, and test roles separate; if the test set is inspected repeatedly during development, it has become a validation set. Check that every decision-critical label appears in validation and test. For temporal tasks, hold out the most recent period.

## Gotchas

- Grouped splits can shrink validation sets; verify per-slice counts before accepting the split.
- Near-duplicates without a shared key still leak; pair grouping with deduplication.
- A shared group key that is too coarse can put almost every example in one partition.

## When NOT to Apply

- Examples are genuinely independent, such as separately authored synthetic templates with no shared source; still check for near-duplicates and contamination.
- The dataset is used only for exploratory analysis and no model is trained.

## Verification

Compute shared group key overlap between train and validation sets; it must be zero. Measure n-gram overlap between splits and review the highest pairs. Compare eval scores before and after switching to a group split to see how much the random split inflated results.
Source: https://diogoribeiro7.github.io/machine-learning/how_to_fine_tune_an_llm/
