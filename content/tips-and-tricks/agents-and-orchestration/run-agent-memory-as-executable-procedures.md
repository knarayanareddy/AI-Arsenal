---
id: "run-agent-memory-as-executable-procedures"
title: "Run Agent Memory as Executable Procedures Instead of Rereading Prose"
category: "agent-reliability"
tags:
  - agents
  - memory
  - orchestration
difficulty: "advanced"
impact: "high"
time_to_implement: "1 day"
phase: agents-and-orchestration
effort: day
estimated_time: "~1 day"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - agent-memory
  - web-agents
gotchas:
  - "Prose memory influences action only through interpretation; the same remembered success can be ignored on one run and copied blindly on another, so measure admissibility separately from answer quality."
  - "Program definitions are fixed while applicability state changes; if you also rewrite the procedure on every feedback event, replay comparisons lose their baseline."
  - "A program trained on one site or task family can reject valid actions after a layout or policy change; log blocked actions and re-check coverage after environment changes."
source_url: https://arxiv.org/abs/2612.38570
related_tips: []
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: arXiv:2612.38570 (submitted 2026-12-23), API and abs page. WebArena study; no independent reproduction or hands-on run."
---

## What & Why

Most agent memory returns retrieved text and leaves the model to interpret it. Memory as Program (MemAP) instead exposes memory traces through a symbolic interface that executable programs can query. The programs compare decision contexts, retrieve transferable experience, compute action values from past returns, and enforce admissibility constraints. Feedback updates program state, not the program definitions.

## Before / After

**Before:**

```python
memories = retrieve_top_k(context, memory_store, k=5)
action = llm(system_prompt, context, memories)
```

**After:**

```python
decision = program.advise(context, memory_state)
# decision: admissible actions, values, and whether support is missing
action = choose(decision) if decision.supported else explore(context)
```

## Implementation

Start with decisions that repeat across episodes, such as picking a site action or a tool path. Write procedures that compare the current context with stored episodes, score actions from recorded returns, and filter actions that violate hard constraints. Mark low-support states for exploration. Update only the applicability state from new feedback; version the program definitions so you can replay an old policy.

## Gotchas

- Stored experience can be stale; log context matches and review low-support decisions.
- Sparse returns make a high action value unreliable; require a minimum support count before trusting it.
- Hard admissibility rules can prune valid novel actions; keep an exploration path and review blocked actions.

## When NOT to Apply

- Each task is one-off and no decision repeats across episodes.
- You have no recorded outcomes to score actions from.
- Early exploration where hard constraints would remove useful actions.

## Verification

Replay logged tasks with prose-memory, memory-as-program, and a no-memory baseline. Measure success, constraint violations, and retrieval hit rate as memory grows. The paper reports 61.9% WebArena success with GPT-4o and 68.7% with GPT-5, higher than evaluated memory baselines, plus higher transferable-precedent Hit@5 at its largest scale. This is a paper result, not a hands-on test.
