---
id: correlate-multi-run-agent-traces-with-conversation-id
title: Correlate Multi-Run Agent Traces With a Conversation ID
category: debugging-llm-apps
tags:
  - tracing
  - observability
  - agents
  - stateful
difficulty: beginner
impact: medium
time_to_implement: 2 hours
phase: debugging-and-observability
effort: hours
estimated_time: ~2 hours
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - agent-observability
  - multi-turn-agents
gotchas:
  - Each user turn may be a separate agent run and a separate trace; without a conversation ID the turns look unrelated
  - Conversation IDs can be long-lived and link personal data across sessions, so apply retention and access controls
  - A resumed session on another device needs the same conversation ID or the history splits again
source_url: https://rafaelmarcos.tech/articles/ai-agent-observability/
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the linked third-party source; guidance and gotchas checked against its text. No independent reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## What & Why

A support conversation can span many agent runs. Each run has its own trace, so looking at one trace shows only the latest turn and hides how context built up over earlier turns. Rafael Marcos's August 2026 observability guide recommends a stable run_id and trace_id plus identifiers that connect the run to the wider business operation. A conversation or session ID ties those traces into one view.

## Before / After

**Before:** A user reports that the assistant forgot an earlier instruction. The trace list shows five separate root traces with no shared identifier, so the engineer cannot see the earlier context that was dropped.

**After:** Every run carries conversation_id from the first message onward. A trace query by conversation ID returns all five traces in time order with token counts, compactions, and tool calls, showing where the earlier instruction disappeared.

## Implementation

Create a conversation ID when the session starts and store it with the session record. Pass it to every agent run, background job, and subagent started for that conversation. Attach it to trace attributes and log fields, and optionally use a span attribute for conversation ID. Keep the per-run trace ID for the individual execution and the conversation ID for the session view. When a session resumes, reuse the conversation ID and record a resume event.

## Gotchas

- A long conversation can have many traces; build a session view that orders them by time.
- Linking sessions increases the privacy scope; set retention and access rules for conversation-level data.
- Retries inside one run belong to the same trace; new user turns start new traces.

## When NOT to Apply

- One-shot agent tasks with no multi-turn history; a single trace ID is enough.
- A system that already has no stored conversation and treats every request independently.

## Verification

Run a three-turn conversation and query all traces by conversation ID. Confirm the traces appear in order and that a compaction or context change is visible between turns. Resume the session and confirm a new trace joins the same conversation.
Source: https://rafaelmarcos.tech/articles/ai-agent-observability/
