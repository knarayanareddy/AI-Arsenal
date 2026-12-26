---
id: record-agent-loop-exit-reason-and-iteration-count
title: "Record Agent Loop Exit Reason and Iteration Count on Every Run"
category: "agent-reliability"
tags:
  - agents
  - observability
  - tracing
difficulty: "beginner"
impact: "high"
time_to_implement: "30 minutes"
phase: "debugging-and-observability"
effort: minutes
estimated_time: "~30 minutes"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - agent-workflows
gotchas:
  - "Classify the exit from loop control flow, not from the final text; an agent that hits max turns can still emit a confident-looking partial answer."
  - "Record the effective limit used for that run, not the global default; per-request overrides otherwise make max_turns exits look mysterious."
metrics: []
source_url: "https://openai.github.io/openai-agents-python/running_agents/"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: OpenAI Agents SDK running-agents docs (max_turns, MaxTurnsExceeded). Independent: LangChain LangGraph docs https://docs.langchain.com/oss/python/langgraph/errors/GRAPH_RECURSION_LIMIT confirm explicit step limits and terminal loop errors for tracing. No hands-on test."
---

## What & Why

Agent runs end for different reasons: the model answers, a tool fails, the iteration limit is reached, a token budget is exhausted, a guardrail blocks the run, or the caller cancels. When every ending looks like `run.complete`, support cannot separate quality failures from budget exhaustion. Record a small, stable exit-reason enum and the number of iterations for every run.

## Before / After

**Before:** A run produces a short answer after 12 iterations and ends with no error. Logs contain no indication that the configured `max_turns` limit stopped it.

**After:** The root span carries `agent.exit_reason=max_turns`, `agent.iterations=12`, `agent.max_turns=12`, and `agent.tool_calls=17`. A weekly chart shows the share of runs ending at the limit.

## Implementation

Set one exit reason on every control-flow path, and record it in a `finally` block. The example uses an explicit loop and mirrors the SDK concept of raising when `max_turns` is exceeded.

```python
exit_reason = "unknown"
iterations = 0
try:
    for iterations in range(1, max_turns + 1):
        result = run_one_turn(messages)
        if not result.tool_calls:
            exit_reason = "final_answer"
            break
    else:
        exit_reason = "max_turns"
except MaxTurnsExceeded:
    exit_reason = "max_turns"
except ToolExecutionError:
    exit_reason = "tool_error"
except TokenBudgetExceeded:
    exit_reason = "token_budget"
finally:
    run_span.set_attribute("agent.exit_reason", exit_reason)
    run_span.set_attribute("agent.iterations", iterations)
    run_span.set_attribute("agent.max_turns", max_turns)
```

## Gotchas

- A guardrail refusal, cancellation, and provider timeout are distinct causes. Give them separate enum values so alerts do not mix policy blocks with infrastructure failures.
- If the model returns a final answer and tool calls in the same turn, your loop policy decides which wins. Record that policy version if it changes.
- Iteration count alone hides expensive turns. Pair it with tool-call count and input/output token totals.

## When NOT to Apply

- Single-call prompt chains with no loop have no iteration or exit-reason axis beyond normal request status.
- Deterministic workflow graphs with a fixed number of nodes do not need an agent-style loop enum, though per-node failure status still helps.

## Verification

Run a task that needs more than one tool call with `max_turns=1`; confirm the span shows `exit_reason=max_turns`, `iterations=1`, and the effective limit. Run a simple task and confirm `exit_reason=final_answer`. Community-reported pattern grounded in documented `max_turns` behavior; no controlled model test was run.
