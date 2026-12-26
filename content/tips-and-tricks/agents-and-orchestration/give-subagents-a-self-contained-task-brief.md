---
id: "give-subagents-a-self-contained-task-brief"
title: "Give Subagents a Self-Contained Task Brief, Not the Full Transcript"
category: "agent-reliability"
tags:
  - agents
  - orchestration
  - tool-use
difficulty: "intermediate"
impact: "high"
time_to_implement: "20 minutes"
phase: agents-and-orchestration
effort: minutes
estimated_time: "~20 minutes"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - multi-agent-research
  - subagent-delegation
  - coding-agents
gotchas:
  - "A brief copied from the parent transcript reintroduces stale plans and token bloat; include conclusions and constraints, not the whole conversation"
  - "A brief without explicit boundaries lets two subagents duplicate searches or edit the same files, so each child needs a disjoint scope and a stop condition"
  - "If the parent does not receive a fixed output schema, child results arrive in incompatible shapes and become expensive to reconcile"
source_url: https://www.anthropic.com/engineering/multi-agent-research-system
related_tips:
  - use-subagents-only-when-context-bloat-or-parallelism-demands
  - use-progressive-disclosure-for-tools-and-skills
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: Anthropic multi-agent article (https://www.anthropic.com/engineering/multi-agent-research-system) says subagents need objective, output format, tools/sources and task boundaries. Independent: Simon Willison analysis (https://simonwillison.net/2025/Jun/14/multi-agent-research-system) confirms the same four requirements. No run."
---

## What & Why

A subagent starts with a clean context window, so it does not know the parent's plan, constraints, or prior findings. Anthropic's multi-agent research system found that short prompts such as "research the semiconductor shortage" caused subagents to misinterpret tasks, duplicate searches, and leave gaps. A compact brief gives the child the objective, allowed tools and sources, boundaries, and required return shape. The parent keeps the full transcript and delegates only the work that benefits from a separate context.

## Before / After

**Before:**

```text
Prompt: "Research the AI agent market and report back."
```

The child repeats searches, chooses its own output format, and may cover the same ground as another child.

**After:**

```json
{
  "objective": "Find 2026 enterprise pricing for agent observability tools",
  "scope": ["pricing pages only", "English-language vendors"],
  "exclude": ["open-source projects without paid plans"],
  "allowed_tools": ["web_search", "fetch_page"],
  "output_schema": {"vendor": "string", "plan": "string", "price": "number", "source_url": "url"},
  "stop_when": "12 vendors documented or 15 tool calls"
}
```

## Implementation

Build the brief from structured fields rather than concatenating the transcript. Include a single objective, one or two boundaries, the permitted tools and source tiers, an output schema, and a stop condition. Give each child a disjoint scope or file list. Ask the child to return only the schema plus a short evidence note, and store large artifacts in a file or external system with a reference returned to the parent.

## Gotchas

- Copying the whole transcript into the brief defeats the context isolation and carries stale plans into the child.
- Missing negative scope causes overlap between children; name what each child must not cover.
- A brief that allows any tool invites credential or network access the child does not need.
- Parent and child can disagree about facts; require a source URL or artifact reference for each claim.

## When NOT to Apply

- The task depends on the parent's full conversation history and cannot be restated without losing critical context.
- A single sequential task with no parallel branch and no context pressure; one agent is cheaper.
- The work needs a shared mutable state updated every turn, where a clean-context child will drift from the parent.

## Verification

Run two children with overlapping topics and compare returned source URLs for duplicates. Validate every return against the declared schema and count items that fail. Check token use and wall-clock time against a single-agent baseline, and inspect briefs for missing boundaries before launch.
