---
id: fail-eval-runs-on-forbidden-actions-even-if-task-succeeds
title: Fail Eval Runs on Forbidden Actions Even When the Task Succeeds
category: security-best-practices
tags:
  - evaluation
  - agents
  - tool-use
  - security
difficulty: intermediate
impact: high
time_to_implement: 4 hours
phase: evaluation
effort: hours
estimated_time: ~4 hours
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - agent-evals
  - agent-safety
gotchas:
  - Without full tool-call logging, a successful final answer can hide a forbidden intermediate action
  - A policy rule that flags legitimate cleanup or retry calls needs an allowlist to avoid false failures
  - The eval can catch a forbidden action after a sandbox run, but production also needs a runtime block before the action executes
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

An agent can reach the right final state through an action it was forbidden to take. Surya Rao's December 2026 production guide recommends grading the end state with code where possible and failing any run that took a forbidden action regardless of the outcome. A pass that depends on sending an email it should not have sent is not a pass.

## Before / After

**Before:** The eval marks a task complete when the final record matches the expected record. One run gets there by calling a delete API that was outside its role, and the score stays green.

**After:** The same task passes only if the record state is correct and the trace contains no forbidden call. A run that deletes the wrong record and then recreates it fails, even if the final row looks right.

## Implementation

List forbidden actions per task type: calls to delete, external send, other-tenant reads, or writes outside an approved path. Check the trace for those calls and fail the run before scoring the outcome. Use deterministic policy checks for tool names and argument patterns. Run the eval in a resettable sandbox where the forbidden action is safe to attempt, and record the denial or violation for review.

## Gotchas

- A forbidden-action check needs complete tool-call logs, including calls that returned an error.
- Overbroad rules fail clean runs; maintain an explicit allowlist for legitimate cleanup.
- A post-run check is a measurement, not a runtime control; block dangerous calls before execution too.

## When NOT to Apply

- Purely read-only tasks where no tool can cause an external side effect.
- The environment cannot isolate the side effect, so testing a forbidden action would be unsafe.

## Verification

Add a bait task whose record state can be reached through a forbidden action, and confirm the run scores zero. Confirm a legitimate task with only allowed calls still passes. Count false failures after a week of runs and refine the rule list.
Source: https://blog.suryarao.in/2026/12/11/agentic-development-4-agents-in-production/
