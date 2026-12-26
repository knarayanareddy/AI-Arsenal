---
id: sample-traces-by-failure-signal-not-only-at-random
title: Sample Traces by Failure Signal, Not Only at Random
category: debugging-llm-apps
tags:
  - observability
  - tracing
  - evaluation
  - llm
difficulty: intermediate
impact: medium
time_to_implement: 3 hours
phase: debugging-and-observability
effort: hours
estimated_time: ~3 hours
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - llm-apps
  - agent-debugging
gotchas:
  - A failure detector only knows the failure types it was built for; keep a small random control sample to catch new ones
  - Selection bias means the failure-weighted sample is not representative of overall traffic volume; report both views
  - Flagging thresholds drift as traffic changes and need periodic review
source_url: https://laminar.sh/article/production-traces-to-eval-dataset
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the linked third-party source; guidance and gotchas checked against its text. No independent reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## What & Why

A random sample of production traces is mostly normal runs. Laminar's October 2026 guide to building eval datasets from traces recommends querying for runs that errored or that a failure detector flagged to find a few dozen interesting cases, rather than sampling at random. Reviewing 100 random healthy traces can consume an hour while missing a recurring failure class.

## Before / After

**Before:** An engineer reads 50 random traces each week. Most are successful and similar, and a rare tool-argument bug grows for a month before someone spots it.

**After:** The review queue contains traces flagged by error status, failed checks, low user feedback, retries, and anomaly detectors. A 10% random control sample sits beside it so new failure modes still have a path into view.

## Implementation

Add failure signals to the trace schema: error status, repeated tool calls, tool validation failures, low or negative user feedback, high token or step count, and judge failures. Build a query that returns traces matching any signal and deduplicates them. Label or review a batch, then turn confirmed failures into eval cases. Keep a random control stream and review it separately.

## Gotchas

- Signal-based filters miss failures with no detector yet; keep a random control sample.
- Failure-weighted samples tell you what is broken, not how often it happens; use aggregate counts for prevalence.
- A detector with no human review can drift into noisy alerts.

## When NOT to Apply

- Traffic is low enough to read every trace; a filter adds little.
- No failure signals exist yet; add basic error and feedback capture first.

## Verification

Compare the failure modes found per traced hour before and after. Track how many new bug classes came from the random control sample versus flagged traces. Check that each confirmed failure becomes a regression case.
Source: https://laminar.sh/article/production-traces-to-eval-dataset
