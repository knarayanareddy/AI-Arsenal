---
id: use-progressive-disclosure-for-tools-and-skills
title: Use Progressive Disclosure for Tools and Skills
category: context-window-management
tags:
  - agents
  - mcp
  - tool-use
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
  - mcp-servers
  - coding-agents
gotchas:
  - Tool search adds a model round trip before the first real tool call, which can increase latency on simple tasks
  - An incomplete or badly indexed tool catalog hides valid capabilities, so the agent reports it cannot perform a task it could have done
  - Deferred skill bodies are invisible to the model until loaded, so the short description must contain the real trigger words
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

Loading every tool schema and every skill body into the prompt makes the model read irrelevant instructions on every turn. Progressive disclosure gives the agent short descriptions first and loads full skill instructions or tool definitions only when the task needs them. Tool search is the tool-side version: the agent searches a catalog and receives only the relevant definitions.

## Before / After

**Before:** An agent prompt carries 80 tool schemas, plus five full skill files, on every request. Most turns use two tools.

**After:** The prompt lists short skill names and descriptions plus a search tool. The agent searches, loads the two relevant tool definitions, and opens the full skill body only when its trigger matches.

## Implementation

Start by writing a one-line description for every skill and tool that names when to use it. Put the detailed procedure in a skill body that loads on demand, and keep hard limits in tools or permission rules. Where the platform supports tool search, register the catalog there instead of injecting all definitions. Test the search index with the questions users actually ask.

## Gotchas

- Search adds an extra model turn and can fail to find a tool whose description lacks the user's vocabulary.
- If a tool is deferred, an agent may choose a worse always-loaded tool instead of searching for the better one.
- Descriptions themselves consume context when the catalog is large.

## When NOT to Apply

- The agent uses a small, stable set of fewer than ten tools on every task; always-on definitions are simpler.
- The model or platform has no on-demand loading path and prompt space is not constrained.

## Verification

Compare prompt tokens per turn and task success on 20 tasks before and after. Log which tools and skills load per run. Confirm the agent still finds a capability that appears only behind search.
Source: https://claude.com/resources/articles/building-agents-when-to-fold-subagents-into-your-main-agent-loop
