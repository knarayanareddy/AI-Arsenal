---
id: filter-fine-tuning-data-for-eval-contamination
title: Filter Fine-Tuning Data for Eval Contamination Before Training
category: production-gotchas
tags:
  - fine-tuning
  - training
  - data
  - evaluation
difficulty: intermediate
impact: high
time_to_implement: 4 hours
phase: fine-tuning
effort: hours
estimated_time: ~4 hours
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - fine-tuning-datasets
  - synthetic-data
gotchas:
  - n-gram filters miss paraphrases and translations; add embedding similarity but review its false positives
  - Generating synthetic examples from the same question bank as the eval set contaminates the run at the seed stage
  - A public benchmark item can appear in training data with a different surface form; decontaminate against benchmark IDs where possible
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

An eval score is worthless if examples from the eval set, or close paraphrases, appear in training. Attempts' November 2026 guide to synthetic fine-tuning data recommends freezing the evaluation set before generating synthetic examples and never using eval items as seeds. Generation is cheap, so contamination can enter through the seed list long before anyone checks the output.

## Before / After

**Before:** A team generates 20,000 synthetic examples from a question bank and uses 500 of those questions as the eval set. Training accuracy is high, and the model's performance on newly written questions is lower than the eval suggests.

**After:** The eval set is built from real data and frozen first. Synthetic generation excludes those items and their seeds. Before training, the dataset is scanned against the eval set with exact hashing, n-gram overlap, and embedding similarity. Flagged rows are reviewed and removed.

## Implementation

Freeze the eval set and store its content hash. Remove eval items and derived seeds from the generation inputs. After generation, run exact hash matching, n-gram or MinHash overlap, and embedding similarity against the eval set. Review near-threshold pairs. Keep a contamination report with counts and examples. Re-run the check if the eval set changes or new synthetic data is added.

## Gotchas

- Exact matching misses paraphrases; n-gram matching creates false positives on common phrasing.
- Translations and format changes can hide overlap from string matching.
- Public benchmark contamination is separate from internal eval contamination; check both.

## When NOT to Apply

- The training data and eval set come from clearly disjoint sources and no synthetic generation uses eval items as seeds; document that and run a quick overlap check anyway.
- No evaluation is planned yet; freeze one before generating more data.

## Verification

Report overlap counts between train and eval before and after decontamination. Confirm zero exact matches and review near matches. Compare the eval score before and after removing contaminated rows to estimate the inflated gain.
Source: https://attempts.ai/learn/synthetic-data-for-fine-tuning
