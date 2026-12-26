---
id: keep-agent-skills-small-and-focused
title: Keep Agent Skills Small and Focused, Not Exhaustive
category: agent-reliability
tags:
  - agents
  - evaluation
  - llm
difficulty: intermediate
impact: high
time_to_implement: 2 hours
phase: agents-and-orchestration
effort: hours
estimated_time: ~2 hours
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - agent-skills
  - coding-agents
gotchas:
  - Skill gains vary by model and harness configuration, so copy the measured pass-rate gain from your own paired run instead of the paper average
  - A short skill that omits exception handling can make an agent skip a required validation step that a longer checklist caught
  - Adding many small skills still grows context through their descriptions and can create ambiguous skill-selection conflicts
metrics:
  - +16.6 percentage points average pass rate (33.9% to 50.5%) on 87 SkillsBench tasks in 2026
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

Agent skills package procedural knowledge that an agent loads at inference time. SkillsBench evaluates 87 tasks across 8 domains with 18 model-harness configurations. Curated skills raised the average pass rate from 33.9% to 50.5%, and focused skills with at most three modules beat larger, exhaustive bundles. A skill that tries to cover every policy, edge case, and tool in one file adds context and makes the selection decision harder.

## Before / After

**Before:** One 12-module "do everything" skill with policy, formatting, tool quirks, and edge cases pasted into every session.

**After:** A three-module skill that lists the trigger condition, the core procedure, and a verification step. Detailed reference material moves to a separate file the agent opens only when the task needs it.

## Implementation

Split skill content by decision boundary instead of by API method. Keep the trigger, the ordered steps, and the success check in the main skill file. Move examples, schemas, and obscure exceptions into linked reference files. If a step is a hard constraint, enforce it in a tool or permission rule rather than adding another instruction block.

## Gotchas

- Skill gains ranged from +4.1 to +25.7 percentage points across configurations, so one local result does not predict another model's result.
- Smaller models with skills can match larger models without them in the paper, but a skill tuned for a small model may over-explain for a larger one.
- Extra skill text and tool definitions consume context tokens on every turn.

## When NOT to Apply

- The task is a one-off call with no stable procedure to reuse.
- The procedure changes with every API release; put the unstable detail behind a tool instead of freezing it in a skill.

## Verification

Run paired trials with and without the skill on 20-50 real tasks, using the same model and harness for both arms. Report pass rate, context tokens, and latency. Repeat on a second model tier you deploy before promoting the skill.
Source: https://arxiv.org/abs/2602.12670
