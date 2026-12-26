---
id: use-resettable-fixtures-for-every-agent-eval-task
title: Use Resettable Fixtures for Every Agent Eval Task
category: production-gotchas
tags:
  - evaluation
  - agents
  - data
  - tool-use
difficulty: intermediate
impact: high
time_to_implement: 1 day
phase: evaluation
effort: day
estimated_time: ~1 day
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - agent-evals
  - sandbox-testing
gotchas:
  - External services that cannot be reset make a task non-deterministic; mock them or mark those cases as live-only
  - A reset that fails silently leaves state from the previous run and changes the result
  - Fixtures that drift from production data slowly stop predicting real behavior, so refresh them on a schedule
source_url: https://blog.suryarao.in/2026/12/11/agentic-development-4-agents-in-production/
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the linked third-party source; guidance and gotchas checked against its text. No independent reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## What & Why

Agent evals change system state. If each run starts from whatever earlier runs left behind, the second trial is easier or harder than the first and the score reflects ordering rather than capability. Surya Rao's production guide recommends 20 to 50 real tasks, each in a resettable environment such as a fixture repository or sandbox account.

## Before / After

**Before:** Eval tasks run against a shared staging database. After 500 runs, old test records collide with new ones and the same task passes on the first attempt but fails on the fifth.

**After:** Each task declares its starting fixture: a repository commit, database snapshot, and mocked tool responses. The harness restores the fixture before every attempt and checks that no side effects leak between runs.

## Implementation

Create a fixture per task or task family. Snapshot the starting state and restore it before each run. Mock external side effects such as email, payments, and ticket creation with a fake service that records calls. Use a unique run ID in records so leftovers are visible. After the run, compare the final state with the fixture plus the expected changes. Tear down sandboxes on failure as well as success.

## Gotchas

- A restore that fails partway leaves dirty state; fail the run loudly rather than continuing.
- Tasks that depend on real external APIs cannot be fully reset, so treat them as separate live checks.
- Fixtures that look nothing like production hide realistic edge cases.

## When NOT to Apply

- Read-only evaluation over a static document corpus where no run mutates state.
- A one-off exploratory check with a single run and no comparison across versions.

## Verification

Run the same task five times with resets and confirm the starting state hash is identical each time. Inject a leftover record and confirm it does not appear in the reset run. Check that a reset failure marks the run as error rather than pass.
Source: https://blog.suryarao.in/2026/12/11/agentic-development-4-agents-in-production/
