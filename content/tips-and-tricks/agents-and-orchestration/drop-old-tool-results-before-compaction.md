---
id: drop-old-tool-results-before-compaction
title: Drop Old Tool Results Before Compacting the Full Transcript
category: context-window-management
tags:
  - agents
  - memory
  - efficiency
  - llm
difficulty: intermediate
impact: high
time_to_implement: 4 hours
phase: agents-and-orchestration
effort: hours
estimated_time: ~4 hours
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - agent-harnesses
  - anthropic-api
  - context-management
gotchas:
  - Cleared tool results are no longer available for replay or audit unless you copy them to a separate store first
  - Clearing tool inputs removes the call parameters as well, which can make a trace hard to interpret
  - A summary or deletion can change the prompt prefix and lower prompt-cache hit rate
source_url: https://platform.claude.com/cookbook/tool-use-context-engineering-context-engineering-tools
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the linked third-party source; guidance and gotchas checked against its text. No independent reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## What & Why

Tool results stay in the conversation and count against the context budget on every later turn. Whole-transcript compaction summarizes user messages, assistant reasoning, tool calls, tool results, and previous summaries. Tool-result clearing is narrower: it replaces old tool_result blocks with a placeholder while keeping user messages, reasoning, and the tool_use record. Anthropic's March 2026 context-engineering cookbook describes this as a sub-transcript operation that preserves the decisions and call history.

## Before / After

**Before:** A long coding session carries every file read and search result until the transcript hits the compaction threshold. The summary then drops an architectural decision the agent needs later.

**After:** At 100,000 input tokens, old tool results are replaced with a placeholder while the three most recent tool use/result pairs stay. Tool calls, reasoning, and user messages remain intact, and a critical test output is excluded from clearing.

## Implementation

Set a trigger threshold and a keep count for recent tool use/result pairs. Exclude tools whose outputs are decisions, such as a policy check or a schema dump. If tool call parameters are also cleared, make sure a durable log keeps them. Move raw outputs to an external trace store before clearing so replay is still possible.

## Gotchas

- Default settings keep only a few recent pairs; an older result that the agent still needs can disappear.
- Clearing tool inputs can remove context needed to explain why a call happened.
- Check prompt-cache impact before and after changing the prefix.

## When NOT to Apply

- The session is short or the task depends on inspecting every tool output, such as a long audit.
- The model or API does not support selective tool-result clearing and full compaction is the only option.

## Verification

Compare input tokens per turn, task pass rate, and prompt-cache hit rate before and after. Ask the agent to repeat key constraints and decisions after clearing to confirm they survived. Check that excluded tool results remain in the transcript.
Source: https://platform.claude.com/cookbook/tool-use-context-engineering-context-engineering-tools
