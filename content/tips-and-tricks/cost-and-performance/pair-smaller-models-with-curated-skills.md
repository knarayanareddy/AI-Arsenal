---
id: pair-smaller-models-with-curated-skills
title: Pair Smaller Models With Curated Skills Before Paying for Larger Models
category: cost-reduction
tags:
  - agents
  - llm
  - efficiency
  - evaluation
difficulty: intermediate
impact: high
time_to_implement: 3 hours
phase: cost-and-performance
effort: hours
estimated_time: ~3 hours
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - model-selection
  - agent-skills
gotchas:
  - Skill gains vary by model and harness configuration, so the gain measured on one tier may shrink on another
  - A small model that fails multi-step planning will not be rescued by a skill that only describes domain procedure
  - Skill text and extra reference files add input tokens on every call, so compare cost per solved task rather than token price alone
metrics:
  - Average pass rate rose from 33.9% to 50.5% across 87 tasks in the 2026 SkillsBench study
source_url: https://arxiv.org/abs/2602.12670
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the linked third-party source; guidance and gotchas checked against its text. No independent reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## What & Why

A larger model is not the only way to raise task quality. SkillsBench pairs curated procedural skills with 18 model-harness configurations over 87 tasks in 8 domains. The average pass rate rose from 33.9% to 50.5%, and the paper reports that smaller models with skills can match larger models without them. A skill can encode the order of checks, the output shape, and the edge cases that a cheaper model tends to miss.

## Before / After

**Before:** The default route sends every ticket triage request to the largest model because the small model misses required fields and skips the validation step.

**After:** A three-module triage skill defines the required fields, the lookup order, and the output check. The small model with the skill reaches the target pass rate at a lower cost per solved task, and the large model remains the fallback for escalated cases.

## Implementation

Pick the task slice with high volume and a clear success check. Write a short skill that names its trigger, the ordered steps, and the verification rule. Run paired trials on the same tasks with the small model plus skill and the current large model without one. Measure pass rate, input tokens, latency, and cost per solved task. Keep the large model on paths where the paired run still fails.

## Gotchas

- Skill gains ranged from +4.1 to +25.7 percentage points across configurations in the paper.
- A skill adds input tokens; verify the cost advantage after including those tokens.
- Skills tuned for one model can over-explain to a stronger model or under-specify for a weaker one.

## When NOT to Apply

- The task needs broad world knowledge or reasoning depth that a small model lacks regardless of procedure.
- No paired evaluation exists to show the smaller model clears the quality bar on real tasks.

## Verification

Run at least 20 real tasks through both arms with the same harness and scoring code. Compare pass rate, cost per solved task, and p95 latency. Repeat on every model tier you plan to route to.
Source: https://arxiv.org/abs/2602.12670
