---
id: "enforce-tool-prerequisites-in-the-runtime-not-the-prompt"
title: "Enforce Tool Prerequisites in the Runtime, Not the Prompt"
category: "agent-reliability"
tags:
  - agents
  - tool-use
  - orchestration
difficulty: "intermediate"
impact: "high"
time_to_implement: "2 hours"
phase: agents-and-orchestration
effort: hours
estimated_time: "~2 hours"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - tool-using-agents
  - workflow-agents
  - mcp-servers
gotchas:
  - "Trace state by tool name alone without recording success; a failed prerequisite must not unlock the guarded tool, and a prerequisite completed in another session must not count"
  - "Prompting the model to call get before update reduces but does not remove out-of-order calls, especially after retries, compaction, or prompt injection"
  - "A strict always-required order can reject legitimate alternative workflows; encode only the predecessors the domain truly requires"
source_url: https://learn.microsoft.com/en-us/agent-framework/agents/tools/controlling-tool-availability
related_tips:
  - validate-tool-arguments-before-execution
  - enforce-agent-tool-policy-in-the-runtime
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: Microsoft Learn tool availability (https://learn.microsoft.com/en-us/agent-framework/agents/tools/controlling-tool-availability) covers ordering constraints inside a run. Independent: MCP Trail tool sequence docs (https://docs.mcptrail.com/docs/concepts/tool-sequence) enforce prerequisites per session. No run."
---

## What & Why

A system prompt can say "always call `get_record` before `update_record`", but the model may still call the update first after a context compaction, a retry, or an injected instruction. Microsoft's Agent Framework docs note that pairwise ordering constraints such as "always call `get_record` before `update_record`" can be enforced inside a single run rather than with a separate workflow. Put the rule in the dispatch path, keyed by run or session, and return a structured error the agent can recover from.

## Before / After

**Before:**

```text
System prompt: "Always call get_record before update_record."
```

A retry or injected tool call sends `update_record` directly and mutates stale state.

**After:**

```python
PREREQS = {"update_record": {"get_record"}, "deploy": {"run_tests", "run_migration"}}
SUCCESS = defaultdict(set)  # keyed by run_id

def dispatch(run_id: str, name: str, args: dict, tools: dict):
    missing = PREREQS.get(name, set()) - SUCCESS[run_id]
    if missing:
        return {"error": "precondition_failed", "missing": sorted(missing),
                "message": f"Call {sorted(missing)[0]} successfully first."}
    result = tools[name](**args)
    if result_ok(result):
        SUCCESS[run_id].add(name)
    return result
```

## Implementation

Build a prerequisite map for guarded write and deployment tools. Track completed tool calls per run ID or MCP session, and add a tool to the completed set only after a successful response. Check prerequisites inside the tool server or dispatcher immediately before executing; never trust a model-supplied "completed" flag. On violation, return an error that names the missing prerequisite so the agent can run it and retry. For approval-gated tools, check prerequisites before requesting approval so reviewers do not approve an action that cannot run. Reset state when a run ends and expire idle sessions.

## Gotchas

- A failed or timed-out prerequisite must not mark the step complete.
- If the prerequisite succeeded for one resource ID, it should not unlock an update for a different ID; key state by resource where needed.
- Parallel calls can race: two concurrent guarded calls may both pass the check before either completes.
- Long-lived sessions accumulate stale state; cap session lifetime and clear on restart.

## When NOT to Apply

- Tools that are independent and read-only need no ordering constraints.
- Tasks where any order of operations is valid, such as collecting independent data, should not be forced into a DAG.
- If the external system already enforces the state transition transactionally, adding a second state machine can create conflicting rules.

## Verification

Call the guarded tool before its prerequisite and assert it returns `precondition_failed` with no side effect. Call the prerequisite, force it to fail, and confirm the guarded tool still fails. Call it again after a successful prerequisite and confirm it passes. Run two sessions in parallel and verify completed steps do not leak between them. Inspect logs for blocked calls and the missing prerequisite named in each error.
