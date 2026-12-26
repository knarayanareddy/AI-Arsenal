---
id: capture-starting-state-and-tool-fixtures-for-replay
title: Capture the Starting State and Tool Fixtures Needed to Replay Agent Runs
category: debugging-llm-apps
tags:
  - observability
  - tracing
  - evaluation
  - agents
difficulty: intermediate
impact: high
time_to_implement: 1 day
phase: debugging-and-observability
effort: day
estimated_time: ~1 day
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - agent-debugging
  - eval-datasets
gotchas:
  - Recording raw tool inputs and outputs can capture personal data; redact before storing and restrict access
  - Live tool responses change between runs; a replay without recorded fixtures will not reproduce the failure
  - A run bundle can be large; store file references and diffs instead of full binary payloads
source_url: https://laminar.sh/article/production-traces-to-eval-dataset
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the linked third-party source; guidance and gotchas checked against its text. No independent reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## What & Why

Replaying a failed agent run needs more than the user prompt and final answer. Laminar's October 2026 guide to turning production traces into an eval dataset says to pull the task, the ordered tool calls, and the final answer into one record because the trajectory is the evidence. For a true replay, also capture the starting state and the tool responses that shaped the run.

## Before / After

**Before:** A failed trace stores the prompt, model replies, and tool names. An engineer reruns it, but the CRM lookup now returns different records and the failure does not reproduce.

**After:** A run bundle stores the prompt, available tools with versions, ordered calls and arguments, recorded tool responses, a snapshot or fixture of starting state, and the expected state. A replay harness runs the agent against the fixtures and reproduces the same failure.

## Implementation

Add a capture step at run start for relevant fixture IDs or snapshots. Wrap tool calls so responses are recorded once and reused in replay. Store the model version, prompt version, tool schema hashes, and environment ID with the bundle. Provide a replay command that swaps live tools for recorded fixtures, runs the current agent, and diffs the trajectory and final state against the original. Redact content at capture time.

## Gotchas

- A replayed run with live tools tests today's world, not the failing moment.
- Storing full payloads can duplicate sensitive data; keep only fields the task needs.
- A state snapshot can go stale if side effects happen outside the recorded trace.

## When NOT to Apply

- A single-turn conversational task with no tools or mutable state; prompt and context capture is enough.
- Storage or privacy rules prevent keeping the required state; capture only the fields needed for the specific bug.

## Verification

Take one failed production trace, build its bundle, and replay it. Confirm the replayed run reaches the same failing step and state mismatch. Run the replay after a fix and confirm the failing check passes.
Source: https://laminar.sh/article/production-traces-to-eval-dataset
