---
id: write-system-prompts-at-the-right-altitude
title: Write System Prompts at the Right Altitude
category: prompting
tags:
  - llm
  - agents
  - reasoning
  - structured-output
difficulty: intermediate
impact: medium
time_to_implement: 1 hour
phase: prompting
effort: hours
estimated_time: ~1 hour
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - system-prompts
  - agent-prompts
gotchas:
  - The right level of detail depends on the model and task; a prompt tuned for one model can be too rigid or too vague for another
  - A prompt that encodes every branch becomes fragile when the product adds a case the branch does not cover
  - Vague goals without output format or priorities leave the model to invent conventions
source_url: https://www.anthropic.com/research/effective-context-engineering-for-ai-agents
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the linked third-party source; guidance and gotchas checked against its text. No independent reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## What & Why

Anthropic's context-engineering guidance describes prompt altitude as a Goldilocks zone. At one extreme, engineers hardcode complex, brittle logic into the system prompt to force exact behavior; the prompt becomes fragile and expensive to maintain. At the other, vague high-level guidance gives the model no concrete signals and assumes shared context it does not have. Good system prompts use clear, simple, direct language and state the priorities and boundaries that matter.

## Before / After

**Before:** A system prompt has 60 lines of if/else branches for every request type, or it says "You are a helpful assistant. Be accurate and follow policy."

**After:** A short prompt states the role, the task boundary, two or three priorities, hard constraints, the output format, and where to ask for missing information. Detailed procedures live in a skill, and hard limits live in tools.

## Implementation

Write the role and goal first. Add the decision priorities that resolve tradeoffs, such as safety before speed or citations before brevity. State hard constraints as testable rules. Describe the output shape with an example. Remove branches that repeat a procedure better placed in a skill or a tool. Read the prompt for words that assume context the model cannot see and replace them with explicit references.

## Gotchas

- Altitude is model-dependent; a weak model may need more scaffolding and a strong model may need less.
- A prompt that lists every edge case grows stale as the product changes.
- Prompt wording shifts behavior in ways that evals catch and intuition misses.

## When NOT to Apply

- The behavior is a fixed deterministic rule; implement it in code or a tool.
- The system prompt is already generated from a tested configuration and performs well on the task suite.

## Verification

Run the eval suite on edge cases and failed production traces before and after rewriting the prompt. Compare task success, token use, and failures caused by missing rules versus over-constrained branches. Keep the version that performs better on real tasks.
Source: https://www.anthropic.com/research/effective-context-engineering-for-ai-agents
