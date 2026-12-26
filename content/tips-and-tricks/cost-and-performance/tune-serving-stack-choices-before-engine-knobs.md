---
id: tune-serving-stack-choices-before-engine-knobs
title: Tune Serving Stack Choices Before Engine Knobs
category: cost-reduction
tags:
  - inference
  - efficiency
  - llm
difficulty: advanced
impact: high
time_to_implement: 1 day
phase: cost-and-performance
effort: day
estimated_time: ~1 day
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - llm-serving
  - capacity-planning
gotchas:
  - All results are hardware-specific and model-specific; rerun the comparison on the instance family and precision you actually serve
  - Published engine tuners tie the best stack search on a fixed stack, so the gain here comes from changing the stack choices
  - A roofline estimate can rank a configuration highly while a real deployment fails on memory or a framework limitation
source_url: https://arxiv.org/abs/2612.40066
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the linked third-party source; guidance and gotchas checked against its text. No independent reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## What & Why

Serving cost is set by several choices at once: cloud instance, numerical precision, serving framework, tensor parallelism, and engine settings. The 2026 MARS paper measured that the first four choices changed cost by up to 4x, while tuning engine settings on a fixed stack usually changed it by a few percent. Teams often spend their tuning effort on the small lever.

## Before / After

**Before:** One GPU type, one framework, one precision, and a week spent tuning batch size and scheduler flags. The team compares only engine settings.

**After:** The team compares four or five stack candidates with different instance, precision, framework, and parallelism combinations using a roofline estimate and a short benchmark on target hardware. Engine tuning starts only after the best stack is selected.

## Implementation

Build the candidate list from constraints: model support, memory fit, latency SLO, and operations skills. Filter infeasible configurations first. Use published hardware specs to rank the rest, then benchmark the top candidates for a short run on the target hardware and correct the model from measured results. Check that each candidate passes a workload accuracy check before comparing cost.

## Gotchas

- The search space in the paper was 12,480 to 66,200 configurations per model and setting after filtering; an exhaustive benchmark of every candidate is not practical.
- MARS measured fewer than 0.3% of candidates and landed within about 3% of the cheapest measured configuration; treat that as an approximation, not an optimum.
- A cheap configuration that violates the latency SLO is not a cost win.

## When NOT to Apply

- A managed API hides instance, precision, framework, and parallelism choices.
- The deployment is a fixed on-premise cluster where only engine flags can change.

## Verification

Benchmark the candidate stacks on the target hardware and compute cost per million tokens and cost per solved task. Record throughput at the latency SLO, not peak batch throughput. Recheck after any model or hardware change.
Source: https://arxiv.org/abs/2612.40066
