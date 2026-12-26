---
id: use-subagents-only-when-context-bloat-or-parallelism-demands
title: Use Subagents Only When Context Bloat or Parallel Work Demands Them
category: agent-reliability
tags:
  - agents
  - orchestration
  - llm
difficulty: intermediate
impact: medium
time_to_implement: 3 hours
phase: agents-and-orchestration
effort: hours
estimated_time: ~3 hours
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - agent-architecture
  - agent-harnesses
gotchas:
  - Every subagent description stays in the main prompt, so a large roster can consume more context than the task it was meant to isolate
  - A summary returned by a subagent drops details the main agent may need to make a later decision
  - Subagents often inherit overlapping permissions unless each role gets its own tool allowlist
source_url: https://claude.com/resources/articles/building-agents-when-to-fold-subagents-into-your-main-agent-loop
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the linked third-party source; guidance and gotchas checked against its text. No independent reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## What & Why

Subagents are a context-isolation tool, not a default architecture. Anthropic's 2026 guidance on agent design notes that many teams found a clear system prompt, four or five thin data tools, and firm output guardrails covered most use cases without a specialist roster. Keep subagents for cases where a single loop measurably degrades or parallel fresh contexts help.

## Before / After

**Before:** Six specialist subagents review, plan, format, and summarize a three-step task. Each gets its own prompt, and the main agent collects five summaries before acting.

**After:** One loop with four data tools handles the routine task. A subagent runs only for a long log investigation that would otherwise flood the main context, and it returns a short summary plus file references.

## Implementation

Start with a single agent loop and add tools that map to real actions. Add a subagent when one of these is true: a single loop hits measurable performance loss from context bloat, independent tasks can run in parallel in fresh contexts, or a role needs a different tool permission set. When you keep a subagent, call it like a tool: give it a narrow task, its own tool allowlist, and a required summary format.

## Gotchas

- Subagent descriptions consume context in every session and can trigger platform warnings when the combined text grows large.
- A summary is lossy; include IDs or file paths the main agent can use to fetch detail.
- A reviewer subagent that shares the same tools as the builder cannot enforce separation.

## When NOT to Apply

- The workflow is linear, the context stays small, and one agent can use a small tool set.
- The team cannot evaluate whether the subagent role improves outcomes over a single loop.

## Verification

Run the same 20 tasks through the single-loop and subagent versions. Compare pass rate, tokens, latency, and total model calls. Read the traces to confirm the main agent is not receiving large raw outputs from the subagent.
Source: https://claude.com/resources/articles/building-agents-when-to-fold-subagents-into-your-main-agent-loop
