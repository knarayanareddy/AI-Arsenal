---
id: "run-memory-free-attempts-before-injecting-a-prior-record"
title: "Run Memory-Free Attempts Before Injecting One Prior Record"
category: "agent-reliability"
tags:
  - agents
  - memory
difficulty: "intermediate"
impact: "medium"
time_to_implement: "30 minutes"
phase: agents-and-orchestration
effort: minutes
estimated_time: "~30 minutes"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - coding-agents
  - agent-memory
gotchas:
  - "A retrieved issue record can make an agent fail a task it solves without memory; inject one only after memory-free attempts fail the tests."
  - "Last attempts must share a loss account that covers cost and worst-case harm until a person or hidden tests review them; an uncapped account stops bounding risk."
  - "Run the last attempt in a clean context; reusing the failed transcript lets the record reinforce the earlier wrong patch."
source_url: https://arxiv.org/abs/2612.41406
related_tips: []
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: arXiv:2612.41406 (submitted 2026-12-24), API and abs page. Offline MBPP+/HumanEvalFix study; no independent reproduction or hands-on run."
---

## What & Why

Coding agents commonly receive top-ranked records from earlier issues on every attempt. A bad record can make an agent fail a task it solves without memory. A last-place rule delays that risk: run memory-free attempts first, and only after the tests reject every attempt place one record in a clean context for a final try. Keep the final patch only if the tests pass.

## Before / After

**Before:**

```python
for attempt in range(3):
    records = retrieve_issue_records(task, k=3)
    patch = agent(task, history, records)
    if run_tests(patch):
        return patch
```

Every attempt sees memory, including attempts that would pass alone.

**After:**

```python
for attempt in range(2):
    patch = agent(task, clean_history)   # no memory
    if run_tests(patch):
        return patch
if last_attempt_budget > 0:
    record = retrieve_issue_records(task, k=1)[0]
    patch = agent(task, clean_history, [record])
    last_attempt_budget -= max_attempt_cost
    if run_tests(patch):
        return patch
return None
```

## Implementation

Keep the memory-free attempts unchanged. On total test failure, retrieve one record, start a fresh context, and make one last attempt. Track a shared account for last attempts; stop when it is exhausted. Store the record ID and outcome with the patch so a human or hidden test can assess it.

## Gotchas

- An unsuitable record can turn a solvable task into a failure; log the record ID and compare against a memory-free run.
- Passing public tests does not prove the record is safe; hidden tests can still reject it, so charge the account before accepting the patch.
- If two issues interact, the bounded-loss argument no longer holds; keep the account conservative.

## When NOT to Apply

- The task has no test oracle or other acceptance check.
- A failed attempt is cheap and a human reviews every answer.
- The record is required for basic task context rather than optional advice.

## Verification

Compare always-memory against memory-free-first plus last-place memory on held-out faulty functions. Track solved tasks, net loss against an extra retry, and last-attempt spend. The paper reports a net 0.461 solved functions per failed task over another retry on MBPP+ for its larger model, and a 4.0-function maximum net loss with budget 5 versus 30.8 without the account. These are paper results; this catalog entry did not run the code.
