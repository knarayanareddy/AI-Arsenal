---
id: "cap-parallel-subagent-fan-out-with-a-semaphore-and-shared-budget"
title: "Cap Parallel Subagent Fan-Out With a Semaphore and Shared Budget"
category: "cost-reduction"
tags:
  - agents
  - orchestration
  - efficiency
difficulty: "intermediate"
impact: "high"
time_to_implement: "1 hour"
phase: agents-and-orchestration
effort: hours
estimated_time: "~1 hour"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - multi-agent-systems
  - research-agents
  - parallel-orchestration
gotchas:
  - "A semaphore limits concurrent children but not total work; queued tasks still spend tokens after early results arrive, so check the shared budget before starting each child"
  - "Multi-agent systems use far more tokens than chat: Anthropic reports about 15× chat token use, so cap total tokens and fan-out per query rather than only per-child limits"
  - "One slow child holds a concurrency slot and delays the batch; give each child a timeout and a defined partial-result path"
source_url: https://www.anthropic.com/engineering/multi-agent-research-system
related_tips:
  - use-subagents-only-when-context-bloat-or-parallelism-demands
  - set-a-token-and-cost-budget-per-agent-run
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: Anthropic multi-agent article (https://www.anthropic.com/engineering/multi-agent-research-system) reports early 50-subagent fan-out, recommends 3-5 parallel subagents and ~15x chat tokens. Independent: Bigcircle guide (https://bigcircle.ai/guides/multi-agent-systems) confirms shared caps on workers, turns, calls and retries. No run."
---

## What & Why

When a lead agent turns a query into tasks and calls `asyncio.gather` over every task, fan-out grows with task count. Anthropic's multi-agent research system reports early agents spawning 50 subagents for simple queries and notes that multi-agent systems use about 15× more tokens than chat. A concurrency cap protects provider rate limits and memory, while a shared token and cost budget stops queued work from starting after the value of more research is gone.

## Before / After

**Before:**

```python
results = await asyncio.gather(*[run_subagent(task) for task in tasks])
```

Fifty tasks run at once, each spending tokens until completion, even if the first three already answer the question.

**After:**

```python
SEM = asyncio.Semaphore(4)  # Anthropic's early research runs used 3–5 subagents

async def run_one(task, budget):
    if budget.exhausted():
        return {"status": "skipped_budget", "task": task.id}
    if len(task.evidence) == 0 and task.parent_says_enough():
        return {"status": "skipped_sufficient"}
    async with SEM:
        if budget.exhausted():
            return {"status": "skipped_budget", "task": task.id}
        async with budget.reserve(estimated_tokens=task.estimate) as ticket:
            result = await run_subagent(task, max_tokens=ticket.limit)
            ticket.settle(result.usage)
            return result
```

## Implementation

Set concurrency from the provider's rate limit and the orchestrator's memory, not from the number of tasks. Add a shared budget object that every child reserves against before model calls and settles with actual usage. Define scaling rules in the orchestrator prompt: simple queries get one child or none, comparisons get two to four, complex research gets more only when subtasks are independent. Give each child a timeout and return a skipped or partial status instead of blocking the batch. Deduplicate tasks by objective before dispatch and stop spawning when the remaining budget cannot pay for a useful child.

## Gotchas

- Checking the budget only before entering the semaphore lets queued children start after the budget has been spent; check again inside the lock.
- A child that times out still consumed tokens; settle usage on timeout.
- Subagents duplicate each other's work when tasks overlap; use disjoint scopes and deduplicate returned sources.
- A single hung child occupies a slot indefinitely without a per-child timeout.

## When NOT to Apply

- A single subagent or tool call has no fan-out to cap.
- Tasks with strict real-time latency and an already provisioned high quota may choose a larger bound, but still need a stop condition.
- If children share mutable state and depend on each other, run them sequentially rather than raising concurrency.

## Verification

Record the maximum concurrent child count in a load test and assert it never exceeds the semaphore value. Sum token usage across children and confirm it stops at the shared cap; assert no child starts after exhaustion. Add a task that sleeps past its timeout and confirm the queue continues. Compare source overlap and total tokens between unbounded and capped runs on the same benchmark.
