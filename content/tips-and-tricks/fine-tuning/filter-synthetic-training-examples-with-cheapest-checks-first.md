---
id: filter-synthetic-training-examples-with-cheapest-checks-first
title: Filter Synthetic Training Examples With the Cheapest Checks First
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
  - synthetic-data
  - fine-tuning-datasets
gotchas:
  - An LLM judge can be biased or miscalibrated; validate it against human labels before trusting its filter
  - Deduplication thresholds that are too loose leave near-repeats, while too-tight thresholds remove valid variants
  - PII in the seed examples can survive into synthetic rows even when the prompt asks the teacher to anonymize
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

Synthetic generation is cheap; quality comes from filtering. Attempts' November 2026 guide orders filters from cheapest to most expensive: programmatic checks, heuristics, an LLM judge, deduplication, decontamination, and PII screening. Running an expensive judge on rows that fail a JSON parser or contain a refusal wastes budget and delays the pipeline.

## Before / After

**Before:** Every generated row goes straight into the training file. Some rows are malformed JSON, some are refusals, some repeat the same answer, and a few echo personal data from the seed examples.

**After:** Each row passes through a filter pipeline. Deterministic checks remove invalid schema, wrong labels, and failing code; heuristics remove truncation, refusals, boilerplate, and length outliers; a calibrated judge removes plausible but off-policy answers; deduplication removes near-repeats; a PII detector redacts or drops sensitive rows.

## Implementation

Define an ordered filter list with a clear failure reason for each row. Start with parsers, schema validators, unit tests, and answer checkers. Add length, language, and refusal checks. Validate the LLM judge against a human-labeled sample and report its precision and recall. Deduplicate with exact hashing and n-gram or embedding similarity. Run decontamination against the frozen eval set and a PII detector on seeds and outputs. Keep the filter report.

## Gotchas

- Each filter can reject valid examples; track false-positive examples and tune thresholds.
- The judge is an expensive filter, so run it after cheap checks.
- Synthetic rows can repeat the teacher's mistakes; manual review of a sample still matters.

## When NOT to Apply

- A small, hand-curated dataset where every example was reviewed; still run schema and PII checks.
- The pipeline is exploratory and no training run will use the output.

## Verification

Report acceptance and rejection counts per filter. Manually review a sample of accepted and rejected rows. Compare a model trained on unfiltered data with one trained on filtered data on the frozen eval set, and inspect failures for synthetic artifacts.
Source: https://attempts.ai/learn/synthetic-data-for-fine-tuning
