---
id: start-new-session-for-each-new-task
title: Start a New Session for Each New Task
category: context-window-management
tags:
  - agents
  - memory
  - llm
difficulty: beginner
impact: high
time_to_implement: 15 minutes
phase: prompting
effort: minutes
estimated_time: ~15 minutes
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - coding-agents
  - chat-assistants
  - long-running-sessions
gotchas:
  - A new session drops context, so write down the decisions, constraints, and file paths that must carry over
  - Task boundaries are not always obvious; a follow-up question about the same work can stay in the session
  - Starting fresh adds setup time and may require re-reading files or rerunning tests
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

Large context windows do not remove context rot. Anthropic's April 2026 session-management guidance says that even with a 1M-token window, long sessions can degrade, and gives a rule of thumb: when you start a new task, start a new session. A clean context prevents stale instructions and abandoned approaches from steering the next task.

## Before / After

**Before:** One session handles a database migration, then a billing bug, then a docs rewrite. By the third task, the model keeps citing the migration plan, and earlier tool output crowds the window.

**After:** Each task starts fresh. Before clearing, the user records the decisions and constraints that matter, such as "refactoring auth; keep public API stable; files A and B; ruled out approach Y." The new session receives only that handoff.

## Implementation

Define a task boundary for yourself or your team. At the boundary, write a short handoff with the goal, constraints, relevant files, decisions made, and ruled-out options. Start a new session and paste the handoff. Alternatively, ask the agent to summarize the session into those fields before clearing it.

## Gotchas

- Clearing without a handoff loses constraints that were never written down.
- A fixed-format question or small follow-up may not justify a new session.
- Some tools cache permissions or state outside the context; check them after a reset.

## When NOT to Apply

- You are iterating on the same file or bug and the history is still relevant.
- The session is short and the context usage is low.

## Verification

Compare task success and token use on a mixed three-task workflow run in one session versus separate sessions with handoffs. Check that constraints from earlier tasks do not leak into later answers. Review the handoff notes for missing decisions.
Source: https://claude.com/resources/articles/using-claude-code-session-management-and-1m-context
