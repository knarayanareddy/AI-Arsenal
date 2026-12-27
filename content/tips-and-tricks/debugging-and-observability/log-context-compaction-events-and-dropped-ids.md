---
id: log-context-compaction-events-and-dropped-ids
title: "Log Context Compaction Events With Token Counts and Dropped IDs"
category: "context-window-management"
tags:
  - llm
  - agents
  - observability
difficulty: "intermediate"
impact: "high"
time_to_implement: "1 hour"
phase: "debugging-and-observability"
effort: hours
estimated_time: "~1 hour"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - agent-workflows
gotchas:
  - "Dropped message IDs are useless if IDs are regenerated on every context rebuild; assign stable IDs when messages enter the session and keep them through summarization."
  - "Storing the full summary or cleared tool result in the span can duplicate secrets and user data; log summary hashes, counts, and IDs unless your trace policy permits content."
metrics: []
source_url: "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: Anthropic context-engineering post on compaction and tool-result clearing. Third-party developer discussion: Langfuse #17967 (https://github.com/orgs/langfuse/discussions/17967) proposes compaction spans with tokens before/after and dropped items. No hands-on test."
---

## What & Why

Long agent sessions eventually compact or truncate history. When a fact disappears after compaction, a trace that shows only token counts before and after cannot reveal which messages or tool results were removed. Log one event per compaction with token counts, counts of dropped messages and cleared tool results, stable dropped IDs, and the summary version. The Anthropic context-engineering guidance warns that compaction choices determine what survives, so those choices need to be observable.

## Before / After

**Before:** Context length drops from 96k to 22k tokens between two turns. The trace has no compaction event, so nobody knows whether the order ID came from a dropped tool result or was never retrieved.

**After:** A `context.compaction` event records `tokens_before=96000`, `tokens_after=22000`, `messages_dropped=14`, `tool_results_cleared=6`, `dropped_message_ids=[...]`, and `summary_version=compact-v2`.

## Implementation

Wrap the compaction function. Capture counts and IDs there, then attach a span event or child span to the active agent span. Keep ID arrays capped and store content only under your data policy.

```python
def compact_context(messages, keep_last=6, max_ids=50):
    to_drop = messages[:-keep_last]
    remaining = messages[-keep_last:]
    summary = summarize(to_drop, version="compact-v2")
    event = {
        "tokens_before": count_tokens(messages),
        "messages_dropped": len(to_drop),
        "tool_results_cleared": sum(1 for m in to_drop if m.role == "tool"),
        "dropped_message_ids": [m.id for m in to_drop[:max_ids]],
        "summary_version": summary.version,
    }
    compacted = [summary.as_message()] + remaining
    event["tokens_after"] = count_tokens(compacted)
    span = trace.get_current_span()
    span.add_event("context.compaction", event)
    return compacted
```

## Gotchas

- Token counts from different tokenizers are not comparable. Use the model's tokenizer or label an estimate.
- Clearing tool results can remove evidence the model still needs. Keep the original tool result retrievable by ID outside the prompt.
- Summing compaction events as generation latency will overstate model time; keep them as child spans or events beside generation spans.

## When NOT to Apply

- Stateless single-turn calls that never trim context have no compaction to observe.
- If you only truncate the oldest messages with a fixed window, a single count and dropped-ID list is enough; do not build a summarizer event schema for it.

## Verification

Force a small context threshold in a test session and confirm the event records before/after token counts and dropped IDs. Ask a question whose answer was in a dropped message and check whether the trace explains the miss. Community-reported pattern based on published context-engineering guidance; no production deployment was measured.
