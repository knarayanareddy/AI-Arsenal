---
id: "log-the-semantic-contract-beside-numeric-answers"
title: "Log the Semantic Contract Beside Numeric Answers"
category: "debugging-llm-apps"
tags:
  - observability
  - evaluation
  - data
difficulty: "intermediate"
impact: "medium"
time_to_implement: "1-2 hours"
phase: debugging-and-observability
effort: hours
estimated_time: "~1-2 hours"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - data-agents
  - rag-pipelines
gotchas:
  - "A valid observation can still answer the wrong question when the series, unit, transformation, or time window is wrong; logging only the number hides the mismatch."
  - "Raw data retrieval improved numeric answering in the paper but suppressed abstention and reduced clarification on underspecified questions; record both behaviour and abstention."
  - "Ontology-backed contracts work only inside their declared coverage; log when a request falls outside that coverage instead of forcing a match."
source_url: https://arxiv.org/abs/2612.38919
related_tips: []
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: arXiv:2612.38919 (submitted 2026-12-23), API and abs page. Pilot FRED-SemBench/Iris study with 200 questions; no independent reproduction or hands-on run."
---

## What & Why

A model can retrieve a real economic observation and still answer wrongly by attaching it to the wrong series, transformation, unit, or time period. FRED-SemBench separates retrieval failures from semantic data-access failures. The paper's Iris layer binds each request to a versioned concept contract with provider series, transformations, units, temporal semantics, provenance, and coverage. Raw retrieval improved numerical answers but also reduced abstention and clarification.

## Before / After

**Before:**

```json
{"tool": "fred.get_series_latest", "value": 4.2}
```

**After:**

```json
{
  "value": 4.2,
  "series_id": "<provider-series-id>",
  "transformation": "year_over_year_percent",
  "unit": "percent",
  "as_of": "2026-11-01",
  "vintage": "<release-vintage>",
  "coverage": ["<start>", "<end>"],
  "contract_version": "v1",
  "source_url": "<provider-observation-url>"
}
```

## Implementation

Wrap each numeric lookup in a typed contract: concept, provider series, transformation, unit, time window, vintage, coverage, and source URL. Log the contract alongside the value and the user question. Record whether the question was underspecified and whether the agent clarified or abstained. Test semantic mismatches separately from missing-data failures.

## Gotchas

- Series revisions and vintages change historical values; log the vintage used.
- A matching unit does not prove the right transformation; inspect the formula or contract.
- The pilot study has 200 questions; validate the contract set on more queries before trusting coverage.

## When NOT to Apply

- Your retrieval is over unstructured prose with no numeric or tabular facts.
- There is no authoritative series metadata or versioned source.
- Your data changes in place and cannot be versioned for replay.

## Verification

Evaluate numeric accuracy, abstention, and clarification on a held-out question set such as FRED-SemBench. Compare unaided, raw-retrieval, and contract-backed runs. The paper reports raw retrieval improved numerical answering while suppressing abstention and clarification, and Iris preserved the numerical benefit within its support set while restoring clarification. These are pilot results; this catalog did not run them.
