---
id: put-procedures-in-skills-and-hard-limits-in-tools
title: Put Procedures in Skills and Hard Limits in Tools
category: agent-reliability
tags:
  - agents
  - orchestration
  - tool-use
  - llm
difficulty: intermediate
impact: high
time_to_implement: 4 hours
phase: prompting
effort: hours
estimated_time: ~4 hours
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - agent-architecture
  - agent-skills
gotchas:
  - A tool denial with a vague error gives the agent no way to recover; return a structured error with the next safe step
  - Moving a rule into a tool requires the tool to be the only path to that action, or the agent can use another tool to bypass it
  - Skills still need testing and versioning; moving prose out of the prompt does not make it correct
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

Prompts often accumulate brittle branches: if the user asks for X, do A; never delete B; if the value is missing, look up C. Anthropic's October 2026 agent-building guidance suggests moving ordering and domain procedure into skills, while moving hard limits and mid-conversation lookups into tools. Skills teach the model how work is usually done; tools make a constraint enforceable.

## Before / After

**Before:** A forty-line system prompt encodes refund order, approval steps, and a warning not to refund more than $100. The model follows the warning on most runs, and the billing tool accepts any amount.

**After:** A refund skill states the refund procedure and evidence to check. The billing tool validates the amount against the user's order and policy, rejects over-limit requests with a reason, and records a policy decision. The prompt keeps the goal and output format.

## Implementation

Read the prompt and label each line as procedure, data lookup, or hard limit. Move procedures into a short skill with a clear trigger. Implement limits in the tool or policy layer where they can be checked against current data. For lookups that depend on conversation state, add a tool that fetches the record. Return clear error messages that tell the agent what failed and what it can do next.

## Gotchas

- A hard limit in one tool does not help if another tool can perform the same action without the check.
- Tool errors need structure so the model can recover without guessing.
- Procedures in skills still require evaluation and updates when policy changes.

## When NOT to Apply

- The workflow is a fixed deterministic pipeline with no branching; write it in code, not in a prompt and skill pair.
- No tool layer exists and the action is read-only; prompt guidance may be enough until a tool is built.

## Verification

Attempt a policy violation through every path and confirm the tool rejects it and logs the reason. Run the task eval after moving procedure text to a skill and compare success, tokens, and tool errors.
Source: https://claude.com/resources/articles/building-agents-when-to-fold-subagents-into-your-main-agent-loop
