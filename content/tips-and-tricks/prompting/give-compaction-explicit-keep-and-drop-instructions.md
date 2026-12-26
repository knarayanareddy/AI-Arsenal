---
id: give-compaction-explicit-keep-and-drop-instructions
title: Give Compaction Explicit Keep and Drop Instructions
category: context-window-management
tags:
  - agents
  - memory
  - llm
difficulty: beginner
impact: high
time_to_implement: 20 minutes
phase: prompting
effort: minutes
estimated_time: ~20 minutes
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - coding-agents
  - long-running-sessions
gotchas:
  - Compaction is lossy; a summary can drop a subtle constraint whose importance appears only later
  - A keep list written for an old task can preserve irrelevant detail and crowd out new decisions
  - Compaction can change the prompt prefix and lower prompt-cache hit rate
source_url: https://claude.com/resources/articles/using-claude-code-session-management-and-1m-context
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the linked third-party source; guidance and gotchas checked against its text. No independent reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## What & Why

Default compaction asks the model to summarize the session so far, then continues on the summary. Anthropic's April 2026 session-management guide notes that bad compacts happen in long sessions, and that users can steer compaction with instructions. A focused keep list preserves architectural decisions, unresolved questions, and key facts while dropping debugging noise.

## Before / After

**Before:** The session hits the compaction threshold and the agent receives a generic summary. The next turn forgets that a migration must stay backward compatible and suggests a breaking change.

**After:** Before compacting, the user gives a focused instruction: keep the auth refactor plan, the compatibility constraint, and the open question about session storage; drop the test-debugging detour. The summary preserves those items, and the next turn respects them.

## Implementation

Write a short keep and drop list when the task has run long enough to need compaction. Keep goals, decisions, constraints, interfaces, file paths, unresolved questions, and the next step. Drop repeated logs, abandoned approaches, and resolved debugging. If the platform supports custom compaction instructions, save a task-specific version. After compaction, ask the agent to restate the constraints and check them against your list.

## Gotchas

- A lossy summary can omit a detail you did not anticipate needing.
- The keep list must change when the task changes.
- Changing the compacted prefix can invalidate prompt caching for later turns.

## When NOT to Apply

- The session is well below the context limit and has not accumulated much history.
- The task state is small enough to pass explicitly in a short handoff instead of using automatic compaction.

## Verification

After compaction, ask the agent to list the active constraints, files, and next step. Fail if any required item is missing. Compare task success on a long task with default compaction and with a steered compaction.
Source: https://claude.com/resources/articles/using-claude-code-session-management-and-1m-context
