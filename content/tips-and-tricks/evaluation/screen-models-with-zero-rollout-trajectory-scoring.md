---
id: screen-models-with-zero-rollout-trajectory-scoring
title: Rank Agent Models With Zero-Rollout Trajectory Scoring Before Live Evals
category: cost-reduction
tags:
  - evaluation
  - agents
  - efficiency
  - llm
difficulty: advanced
impact: medium
time_to_implement: 1 day
phase: evaluation
effort: day
estimated_time: ~1 day
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - model-selection
  - agent-evals
gotchas:
  - The method needs verified teacher trajectories for each capability you want to score; it does not replace live rollouts on brand-new task types
  - Offline ranking predicts relative capability, not absolute production success or cost
  - Base models need unadapted scoring; applying instruction-tuned assumptions can misrank checkpoints
metrics:
  - Recovered the exact rollout ranking of seven instruction-tuned models with macro Spearman rho 0.975 at over 30x lower evaluation compute in the 2026 CATS study
source_url: https://arxiv.org/abs/2612.11019
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the linked third-party source; guidance and gotchas checked against its text. No independent reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## What & Why

Comparing agent models with live rollouts is expensive: every candidate needs many tool-using runs. The 2026 CATS paper proposes a zero-rollout screen. It localizes capability spans in verified teacher trajectories, projects them onto each candidate model's tokens, and scores next-token rank signals on roughly one-tenth of the turns. On multi-turn agent tasks it recovered the exact rollout ranking of seven cross-family instruction-tuned models, with macro Spearman rho 0.975, while cutting total evaluation compute by over 30 times.

## Before / After

**Before:** Every candidate checkpoint runs the full agent benchmark, paying for tool calls and environment resets before the team knows which models are worth testing.

**After:** A static trajectory scoring pass ranks a short list of candidates. The team spends live rollout budget only on the top few and uses live runs to confirm the ranking and measure cost.

## Implementation

Collect verified teacher trajectories that cover the capabilities you care about, with turn-level annotations. Build the scorer to evaluate the earliest evidence turns for each capability rather than the full trace. Rank candidate checkpoints offline, then run live rollouts for the top candidates and verify the order. Record the compute cost of both stages.

## Gotchas

- The method relies on existing verified trajectories and annotated capability spans.
- A model that ranks well on static traces can still fail on real tool latency and environment errors.
- Use live rollouts for final decisions and for capabilities absent from the teacher set.

## When NOT to Apply

- No verified teacher trajectories exist for the task domain.
- The candidate set is small and live rollout cost is already low.

## Verification

Compare the offline ranking with live rollout ranking on a held-out subset. Check that the top-ranked candidates remain top under live runs. Measure wall-clock and compute cost against the previous full rollout process.
Source: https://arxiv.org/abs/2612.11019
