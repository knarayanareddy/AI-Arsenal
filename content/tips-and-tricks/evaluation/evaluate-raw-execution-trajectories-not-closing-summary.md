---
id: evaluate-raw-execution-trajectories-not-closing-summary
title: Evaluate Raw Execution Trajectories, Not the Closing Summary
category: debugging-llm-apps
tags:
  - evaluation
  - agents
  - tool-use
  - llm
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
  - An LLM judge that reads only the final answer can miss a correct action the agent did not mention in its summary
  - Exact tool-path matching penalizes valid alternative paths, so check required actions and final state where the path can vary
  - Trajectory logs can contain sensitive tool arguments and outputs, so apply the same redaction rules as production traces
source_url: https://cloud.google.com/blog/topics/developers-practitioners/four-eval-engineering-lessons
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the linked third-party source; guidance and gotchas checked against its text. No independent reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## What & Why

A good closing summary is not evidence that an agent did the work. Google Cloud's October 2026 eval lessons describe a grader that penalized an agent for doing the right thing because it failed to mention the action in its summary. If a rubric line asks "did it run this check?", an LLM judge that sees only the final message is guessing unless it can inspect the actual tool-call trajectory.

## Before / After

**Before:** The evaluator asks an LLM judge to score the final answer on a five-point scale. A run that verified the account and refunded the correct order but wrote a short summary scores lower than a run that describes the step without calling the tool.

**After:** A code grader reads the trace and checks the required tool call, its arguments, and the final system state. A judge scores only the parts that need interpretation, such as the clarity of the reply.

## Implementation

Define required tool actions and acceptable argument ranges as code checks over the trace. Read the final state from the system under test rather than from the agent's message. Keep the command output, tool call IDs, and state diff on each run record. For criteria that need judgment, pass both the final answer and the relevant trace steps to the judge so it can verify claims against evidence.

## Gotchas

- Exact trajectory match rejects valid alternate paths; use required-tool and ordering invariants where path flexibility is real.
- A summary can still be useful for user experience; score it separately from task completion.
- Trace capture must include tool arguments, not only tool names.

## When NOT to Apply

- A single-turn question-answering task with no tools or state changes; answer-level grading is the right scope there.
- The trace store does not capture arguments or state, so first add that instrumentation.

## Verification

Add two test runs: one performs the correct tool call but omits it from the summary, and one only claims the action happened. Confirm the code grader passes the first and fails the second. Compare the new scores with human review on ten cases.
Source: https://cloud.google.com/blog/topics/developers-practitioners/four-eval-engineering-lessons
