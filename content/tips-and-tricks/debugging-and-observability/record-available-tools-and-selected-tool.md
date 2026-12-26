---
id: record-available-tools-and-selected-tool
title: "Record the Tool List Exposed to the Model and the Tool It Chose"
category: "debugging-llm-apps"
tags:
  - agents
  - tool-use
  - tracing
  - observability
difficulty: "beginner"
impact: "high"
time_to_implement: "45 minutes"
phase: "debugging-and-observability"
effort: minutes
estimated_time: "~45 minutes"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - tool-using-agents
gotchas:
  - "Hashing tool definitions without canonical ordering causes noise whenever a dictionary serializes keys differently; sort keys before hashing so only real schema changes move the hash."
  - "The tool list can vary per turn through allowlists or retrieval-based tool selection; recording it once at session start hides the turn where the needed tool disappeared."
metrics: []
source_url: "https://platform.openai.com/docs/guides/function-calling"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: OpenAI function-calling guide. Independent: OpenTelemetry execute_tool convention https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/registry/spans/gen_ai.execute_tool.md confirms gen_ai.tool.name and call IDs on tool spans. No hands-on tool-choice test."
---

## What & Why

When an agent calls the wrong tool, the usual question is whether the right tool was even offered. Tool lists are often filtered by permissions, feature flags, or retrieval, and their descriptions change between releases. Recording tool names, a schema hash, and the selected tool per model turn shows whether the failure is missing availability, ambiguous naming, or a bad choice among offered tools.

## Before / After

**Before:** The trace records `tool_call.get_order` and an error. Nobody can tell whether `refund_order` was offered, renamed, or omitted by a feature flag.

**After:** Each model span records `tools_exposed=[search_orders, get_order]`, `tool_schema_hash=9c1e...`, and `tool_selected=get_order`. Comparing with yesterday's trace shows `refund_order` vanished after a flag change.

## Implementation

Wrap the model call. Build the tool list first, attach names and a sorted-key hash before the call, then attach the selected tool after the response.

```python
import hashlib, json

def model_turn(tools, call_model, messages):
    with tracer.start_as_current_span("agent.turn") as span:
        names = sorted(t["name"] for t in tools if t.get("type") == "function")
        schema = json.dumps(tools, sort_keys=True, separators=(",", ":"))
        span.set_attribute("agent.tools_exposed", names)
        span.set_attribute("agent.tool_schema_hash", hashlib.sha256(schema.encode()).hexdigest()[:16])
        result = call_model(messages, tools=tools)
        selected = result.tool_name or "none"
        span.set_attribute("agent.tool_selected", selected)
        return result
```

## Gotchas

- Log names and a hash rather than full tool schemas: definitions can be large and may contain internal URLs or parameter descriptions you do not want in trace storage.
- Tool descriptions are part of the prompt sent to the model. Editing a description changes the hash even when the parameters stay identical. Store the schema version separately if you need stable diffing.
- A model can emit a tool name that was not offered or malformed arguments. Record the raw selected name and a validation status rather than only the post-validation call.

## When NOT to Apply

- A single-turn chat with no tools has nothing to record.
- Do not add per-turn tool-list spans inside a batch job where tool availability is fixed for the entire run; one run-level attribute is enough.

## Verification

Remove one tool through your allowlist, send a prompt that needs it, and confirm the trace lists the reduced tool set and the model did not select the removed tool. Then diff two schema versions and check that the hash changes only when the definitions change. Community-reported pattern; no controlled model comparison was run.
