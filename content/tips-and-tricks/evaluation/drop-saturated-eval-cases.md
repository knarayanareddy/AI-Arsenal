---
id: drop-saturated-eval-cases
title: Drop Saturated Eval Cases So the Suite Stays Discriminative
category: debugging-llm-apps
tags:
  - evaluation
  - agents
  - llm
difficulty: intermediate
impact: medium
time_to_implement: 3 hours
phase: evaluation
effort: hours
estimated_time: ~3 hours
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - agent-evals
  - eval-maintenance
gotchas:
  - A saturated case can still be valuable regression coverage for a stable behavior; keep it in the regression suite rather than deleting it
  - Pruning cases without keeping a frozen holdout can hide a real regression
  - Behavior tags drift when the product changes, so review category assignments when you prune
source_url: https://www.langchain.com/blog/better-harness-a-recipe-for-harness-hill-climbing-with-evals
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the linked third-party source; guidance and gotchas checked against its text. No independent reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## What & Why

An eval suite loses signal when every case passes. LangChain's April 2026 harness guide describes tagging evals by behavior category, tracking per-category results, and regularly removing cases that are saturated or no longer useful. A suite of 500 cases at 100% pass rate costs model calls and human reading time while telling you nothing about the next improvement.

## Before / After

**Before:** The suite has 300 cases across five behavior tags. The overall pass rate is 99%, and a prompt change that breaks a rare tool path leaves the score unchanged.

**After:** Each behavior category reports its own pass rate. Cases that pass on every run across several model versions are moved to regression coverage or retired, and new hard cases replace them. The suite stays sensitive to the behaviors that still fail.

## Implementation

Tag every case with a behavior category. Run the suite several times per model and prompt version and record pass rates by category. Flag cases that pass in all runs as saturated. Move stable, important behavior to a smaller regression suite, and retire cases that no longer reflect a requirement. Keep a frozen holdout per category so pruning does not overfit the remaining set.

## Gotchas

- Deleting a saturated case can remove protection for a behavior that later breaks; keep regression coverage.
- Optimization and holdout sets need matching distributions.
- Removing hard cases to raise the score is the opposite of this tip; track suite composition.

## When NOT to Apply

- A pure regression suite exists to protect stable behavior at a near-100% pass rate; saturation is the goal there.
- The eval set is new and has not been run enough times to estimate per-case stability.

## Verification

Report per-category pass rates and a list of always-passing cases. Compare a known regression's detection rate before and after pruning. Confirm every retired case is either in regression coverage or documented as removed.
Source: https://www.langchain.com/blog/better-harness-a-recipe-for-harness-hill-climbing-with-evals
