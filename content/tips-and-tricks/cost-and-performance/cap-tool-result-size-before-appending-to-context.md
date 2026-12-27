---
id: cap-tool-result-size-before-appending-to-context
title: "Cap Tool Result Size Before Appending It to Context"
category: "cost-reduction"
tags:
  - agents
  - tool-use
  - llm
difficulty: "beginner"
impact: "high"
time_to_implement: "20 minutes"
phase: "cost-and-performance"
effort: minutes
estimated_time: "~20 minutes"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - tool-using-agents
gotchas:
  - "Blind truncation at a fixed character count can cut the error code or closing JSON bracket; keep the head, the tail, and error fields, or project the structure before serializing."
  - "A truncated tool result may omit the one field the model needs for its next decision; store the full artifact behind an ID and expose a range-fetch tool so the agent can request more."
metrics: []
source_url: "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Anthropic context-engineering post names tool-result clearing. Independent: 'Where the Tokens Go' (https://aclanthology.org/2026.realm-1.24.pdf) found a 600-char cap collapsed success; keep a retrievable full artifact. Pydantic AI Harness docs (https://pydantic.dev/docs/ai/harness/tool-output-limits) implement Truncate/Spill/Summarize. No hands-on test."
---

## What & Why

One tool call that returns a large JSON payload or log dump enters the conversation context and is resent on every later turn. The cost compounds with each step, and the model often attends to noise instead of the relevant fields. Cap the result before appending it, keep the full artifact addressable by ID, and let the model request more when needed. Anthropic's context-engineering guidance names tool-result clearing as a light-touch compaction technique.

## Before / After

**Before:** `search_logs` returns a 48 KB JSON array of 300 events. All 300 events are appended to the message history, and every subsequent model turn pays for them again while the answer needs three events.

**After:** The tool wrapper returns an envelope with the matching count, the top five events, error fields, and `artifact_id=log-8f2c`; the full result is stored server-side. The agent can call `fetch_artifact_range` if it needs rows 6–50.

## Implementation

Put the cap in one tool-result wrapper used by every tool. Preserve structured shape when possible, include a pointer to the full artifact, and record original versus included size.

```python
def pack_tool_result(tool_name, result, store, max_chars=4000):
    raw = json.dumps(result, ensure_ascii=False)
    if len(raw) <= max_chars:
        return {"content": raw, "truncated": False}
    artifact_id = store.put(tool_name, raw)
    head = raw[: max_chars // 2]
    tail = raw[-(max_chars // 2):]
    return {
        "truncated": True,
        "original_chars": len(raw),
        "artifact_id": artifact_id,
        "content": head + "\n... [middle omitted; fetch artifact range for more] ...\n" + tail,
    }
```

## Gotchas

- Truncated JSON is not parseable. Either return a JSON envelope containing strings, or project selected fields before serializing.
- Keep error messages and exit codes; a cap that hides the actual failure turns a tool bug into a model reasoning failure.
- Artifacts need access control and expiry. Do not let an artifact ID become a way to read another tenant's tool output.

## When NOT to Apply

- Results that already fit a small budget, such as a single status object, do not need an artifact store.
- Tasks where the full text is the work product, such as exact code edits or contract review, need complete content with chunked reading instead of head-and-tail truncation.

## Verification

Run the same task with a large fixture before and after the wrapper, and compare tool-result tokens appended to context. Check that the answer still uses the needed record and that an agent can fetch the omitted middle through the artifact tool. Community-reported pattern based on published context-engineering guidance; no production measurement was taken.
