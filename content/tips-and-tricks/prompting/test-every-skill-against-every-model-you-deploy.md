---
id: test-every-skill-against-every-model-you-deploy
title: Test Every Skill Against Every Model You Deploy
category: agent-reliability
tags:
  - agents
  - evaluation
  - llm
difficulty: intermediate
impact: medium
time_to_implement: 3 hours
phase: prompting
effort: hours
estimated_time: ~3 hours
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - agent-skills
  - model-selection
gotchas:
  - A skill tuned for a small model can over-explain to a stronger one and add noise or cost
  - Model version upgrades can change how a skill is followed, so rerun the matrix after upgrades
  - Testing every model on every skill grows expensive; sample in-scope tasks and track the failure rate
source_url: https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the linked third-party source; guidance and gotchas checked against its text. No independent reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## What & Why

Skills act as additions to the model, so their effect depends on the model running them. Anthropic's skill authoring guide recommends testing a skill with every model you plan to use. The guidance calls out different needs by tier: a fast, economical model may need more guidance, a balanced model needs clear and efficient instructions, and a strong reasoning model may perform worse when a skill over-explains.

## Before / After

**Before:** A team writes a detailed skill, tests it on the largest model, and enables it for all tiers. The fast model still skips a required validation, while the large model spends extra tokens following redundant hints.

**After:** The same skill runs through a small model matrix with paired no-skill trials. The team tightens the missing step for the fast model and removes redundant explanation from the large-model path, or splits one shared skill into two variants.

## Implementation

List the model tiers and versions your product routes to. For each tier, run the skill on in-scope tasks and compare with a no-skill arm. Record pass rate, steps, and tokens. Check failure logs for missed steps on small models and unnecessary verbosity or ignored shortcuts on large models. Store the matrix with the skill version and rerun after model upgrades.

## Gotchas

- A skill that works on one model can be too verbose or too thin on another.
- Model snapshots change without a version bump in your app; pin versions and retest.
- A full matrix multiplies cost; use a representative task sample for routine checks.

## When NOT to Apply

- The deployment pins one model version and a single harness; one test arm is enough, plus a rerun on upgrade.
- The skill defines a hard policy that must apply regardless of model; enforce it in a tool instead.

## Verification

Report a table of model tier, skill version, pass rate, token use, and latency for paired runs. Confirm no tier regresses after a skill edit. Spot-check failure categories on the weakest tier.
Source: https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices
