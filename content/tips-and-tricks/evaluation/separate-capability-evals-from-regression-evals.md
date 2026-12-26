---
id: separate-capability-evals-from-regression-evals
title: Separate Capability Evals From Regression Evals
category: debugging-llm-apps
tags:
  - evaluation
  - agents
  - llm
difficulty: intermediate
impact: high
time_to_implement: 3 hours
phase: evaluation
effort: hours
estimated_time: ~3 hours
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - agent-evals
  - ci
gotchas:
  - A capability task becomes a regression task once it passes reliably, so move it between suites instead of duplicating it
  - A mixed suite average can rise while a previously working behavior breaks
  - Capability tasks that never pass may need a better scaffold or a smaller step; do not keep them only to pad the suite
source_url: https://www.anthropic.com/research/demystifying-evals-for-ai-agents
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the linked third-party source; guidance and gotchas checked against its text. No independent reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## What & Why

Anthropic's January 2026 guide to agent evals separates capability evals from regression evals. Capability evals ask what the agent can do well and should start with a low pass rate on hard tasks, giving the team a hill to climb. Regression evals ask whether the agent still handles what it used to and should stay near 100%. The two suites answer different questions and need different targets.

## Before / After

**Before:** One 200-case suite mixes easy guardrail cases and hard research tasks. An average rises from 68% to 70% after a prompt change, while three previously passing checkout cases broke.

**After:** A regression suite tracks 80 solved cases against a near-100% target, and a capability suite tracks 40 hard tasks against a rising target. The prompt change drops the regression suite and fails CI before merge.

## Implementation

Tag each eval case as capability or regression. Regression cases come from solved production failures and must pass on the current version before entry. Capability cases target real tasks the agent still fails. When a capability case passes on several consecutive runs, move it to regression. Run both suites on every model, prompt, or tool change, and report them separately.

## Gotchas

- A single average hides a regression inside a pile of easy passes.
- Moving a case between suites changes suite denominators; record the move in version control.
- Capability evals need enough attempts to distinguish a real gain from noise.

## When NOT to Apply

- An early prototype has no stable behavior worth protecting; start with capability cases and add regression cases as behavior settles.
- The task has one fixed output where a single golden test is sufficient.

## Verification

Run both suites before and after a known regression and confirm the regression suite fails while the capability suite reports separately. Check that the regression pass rate stays near 100% on unchanged behavior.
Source: https://www.anthropic.com/research/demystifying-evals-for-ai-agents
