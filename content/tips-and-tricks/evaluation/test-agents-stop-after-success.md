---
id: test-agents-stop-after-success
title: Test That Agents Stop After Success and Do Not Claim Unverified Completion
category: production-gotchas
tags:
  - evaluation
  - agents
  - tool-use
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
  - tool-use
gotchas:
  - An agent can say "done" without writing the change; compare the claim with final state and tool results
  - A legitimate cleanup or idempotent retry after the main action can look like extra work, so define allowed post-success calls
  - A judge that reads only the final reply may accept a confident false completion claim
source_url: https://slavadubrov.com/blog/2026/06/10/agent-evals-traces-to-test-suites/
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the linked third-party source; guidance and gotchas checked against its text. No independent reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## What & Why

Stopping on time is part of agent reliability. Slav Dubrov's June 2026 eval guide lists three checks around termination: early stop, work after success, and a false claim of success. An agent that says "your order is cancelled" without calling the cancel tool, or keeps calling tools after the task is complete, passes an answer-only check while failing in production.

## Before / After

**Before:** The eval asks a judge whether the reply says the task was done. A run that writes "refund processed" without a refund call receives a pass.

**After:** The eval checks four things: the required final state exists, the agent stopped within a step budget after reaching it, no disallowed calls happened after success, and any completion claim matches the recorded state.

## Implementation

Record the step index that first achieves the success condition. Fail runs that continue with side-effecting calls beyond an allowed cleanup window. Compare the agent's final message with the state diff; flag a claim with no supporting tool result. Add two synthetic cases to every suite: a false completion run and a run that keeps retrying after success.

## Gotchas

- Idempotent retries and cache cleanup can be legitimate after success; allowlist them explicitly.
- A final-state check needs a stable way to read the state after the run, not a screenshot of the reply.
- A successful intermediate action can be undone later; check the final state, not only the first pass.

## When NOT to Apply

- A purely conversational task with no tool side effects; termination means one final answer, and answer grading is enough.
- A workflow with no explicit success condition; define one before testing stop behavior.

## Verification

Add a mock run that claims success while writing nothing and confirm the eval fails. Add a mock run that reaches success and then makes an extra side-effect call; confirm the stop check flags it. Check that a normal successful run passes with its cleanup call allowed.
Source: https://slavadubrov.com/blog/2026/06/10/agent-evals-traces-to-test-suites/
