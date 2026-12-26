---
id: measure-effective-task-completion-under-load
title: Measure Effective Task Completion Under Load, Not Only Output Quality
category: inference-optimization
tags:
  - inference
  - evaluation
  - agents
  - efficiency
difficulty: advanced
impact: high
time_to_implement: 1 day
phase: inference-and-serving
effort: day
estimated_time: ~1 day
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - agent-serving
  - multi-agent-systems
  - benchmarking
gotchas:
  - The workflow that wins at low load can lose under KV-cache pressure while its surviving outputs still look fine
  - A quality score that ignores timeouts and abandoned runs hides the work that never produced a delivered result
  - Results depend on the workload families and serving substrate you test; rerun on the one you deploy
source_url: https://arxiv.org/abs/2611.28671
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the linked third-party source; guidance and gotchas checked against its text. No independent reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## What & Why

Agent workflows share a serving substrate with other work. The 2026 MASSys paper shows that the same candidate-task pairs can rank differently when the substrate or load regime changes. In one controlled test, a Star workflow fell from first to fourth in mean-latency rank under KV-cache pressure while a Chain workflow rose from fourth to first. The paper also separates quality among outputs that finished from effective quality over all submitted jobs: completed outputs can stay strong while fewer usable results are delivered.

## Before / After

**Before:** A team compares two agent workflows on a single request path and picks the one with the best answer score. Under peak load, the winner times out more jobs and delivers fewer usable results.

**After:** The team sweeps at least two load regimes and reports task quality, delivery rate, p95 latency, timeouts, cost, and evidence of failure. It chooses the workflow that delivers the most usable results within the SLO.

## Implementation

Build a test set that spans your workload types. Run each workflow under a low-load baseline and a near-peak load, with the same models, prompts, and serving stack. Record whether each submitted job produced a usable result, its task score, latency, resource pressure, and timeouts. Report effective completion as usable results divided by submitted jobs alongside quality.

## Gotchas

- A workflow that ranks best on latency at low load can lose under KV-cache pressure.
- Dropping failed jobs from the quality average inflates the score.
- The load generator must preserve realistic concurrency and request lengths.

## When NOT to Apply

- An offline batch job has no shared serving substrate or latency SLO; still track timeout and completion rate.
- Single-request unit tests for one prompt are not a suitable basis for this measurement.

## Verification

Run each workflow at two load levels and confirm the ranking with repeated trials. Compare effective completion with the quality-only score and inspect timeouts. Check that the chosen stack meets the SLO at peak.
Source: https://arxiv.org/abs/2611.28671
