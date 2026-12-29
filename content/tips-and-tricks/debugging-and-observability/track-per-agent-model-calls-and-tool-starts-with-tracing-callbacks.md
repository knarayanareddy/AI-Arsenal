---
id: "track-per-agent-model-calls-and-tool-starts-with-tracing-callbacks"
title: "Track Per-Agent Model Calls and Tool Starts With Tracing Callbacks"
category: "debugging-llm-apps"
tags:
  - observability
  - agents
  - tracing
difficulty: "advanced"
impact: "medium"
time_to_implement: "1 hour"
phase: debugging-and-observability
effort: hours
estimated_time: "~1 hour"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - openai-agents-sdk
  - agent-tracing
gotchas:
  - "The callbacks run only when tracing is enabled; a test with tracing off reports zero activity even when models and tools ran."
  - "A local tool start is not proof of execution or success: argument validation can still stop the function body, and approved tools may run on a resumed run."
  - "The callbacks pass no prompt, tool arguments, or results; use separate span instrumentation for content debugging and keep counters free of sensitive payloads."
source_url: https://github.com/openai/openai-agents-python/pull/6993
related_tips: []
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: merged PR openai/openai-agents-python#6993 (created 2026-12-23, merged 2026-12-24). Callback semantics from PR description; no hands-on run."
---

## What & Why

Counting agent activity by wrapping the runner can double-count retries and miss runs resumed after tool approval. OpenAI Agents SDK PR #6993 adds four tracing-processor callbacks so a processor can count per agent without wrapping the runner: `on_agent_run_start`, `on_model_call_start`, `on_model_call_end`, and `on_local_tool_start`. Each processor gets its own copy of the counters.

## Before / After

**Before:**

```text
Wrap runner.run(); increment counters around the call.
Retries count as extra model calls; approval resume may reset counts; tool validation is invisible.
```

**After:**

```python
class Counter(TracingProcessor):
    def on_agent_run_start(self, *args): self.reset_counts()
    def on_model_call_start(self, *args): self.model_calls += 1
    def on_model_call_end(self, *args): self.add_recorded_usage(*args)
    def on_local_tool_start(self, *args): self.tool_starts += 1
```

## Implementation

Implement a tracing processor and reset its counts when the agent span starts. Count one model call on `on_model_call_start`, even across retries. Add usage on `on_model_call_end`, but treat a failed call without recorded usage as missing, not zero. Count `on_local_tool_start` as an attempt; pair it with your own execution and success signals. Emit counters keyed by agent trace and span IDs.

## Gotchas

- On approval resume, `on_agent_run_start` runs before approved tools even when the normal agent start hook does not; initialize there.
- Disabling tracing during a run stops notifications; do not compare a traced run with an untraced one as if both counted.
- Counters are per processor copies; avoid mutating shared state across processors.

## When NOT to Apply

- You are not using the OpenAI Agents SDK or a version with these callbacks.
- Tracing is disabled in production and cannot be enabled for this run.
- You need prompt or tool-argument content; these callbacks do not carry it.

## Verification

Run a test matrix with a normal run, a retry, a failed tool validation, and an approval resume. Compare processor counts against runner logs and expected counts; repeat with tracing disabled to confirm zero callbacks. The PR reports tests for retries, handoffs, failed start hooks, and approval resume; this catalog did not run the SDK.
