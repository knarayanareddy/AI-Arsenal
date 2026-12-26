---
id: log-stream-abort-reason-and-partial-output
title: "Log Stream Abort Reason and Partial Output on Early Termination"
category: "debugging-llm-apps"
tags:
  - streaming
  - observability
  - inference
difficulty: "intermediate"
impact: "high"
time_to_implement: "45 minutes"
phase: "debugging-and-observability"
effort: minutes
estimated_time: "~45 minutes"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - streaming-responses
gotchas:
  - "The final stop reason arrives only near the end of the stream; an exception or client disconnect can occur before it, so record completion status separately from the stop reason."
  - "If the span is ended only in the success branch, a disconnect leaves it open or loses the error attributes; finalize telemetry in a finally block."
metrics: []
source_url: "https://platform.claude.com/docs/en/build-with-claude/streaming"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: Claude streaming docs (stop_reason, message_stop). Independent: OpenAI streaming guide https://developers.openai.com/api/docs/guides/streaming-responses confirms keeping text provisional and handling incomplete/failed/error separately. No hands-on test."
---

## What & Why

An interrupted stream can look like a short but successful answer to downstream logging: the handler returned partial text, so no exception is recorded. Without terminal metadata, an on-call engineer cannot separate a `max_tokens` cutoff, a content filter, a provider error, and a user who closed the tab. Record whether the stream completed, the provider's final stop reason when it arrives, the chunk count, and the failure or disconnect cause.

## Before / After

**Before:** A trace shows a 200 response and 40 chunks of text. A parser later reports invalid JSON, and the team debates whether the model ignored the schema or the answer was cut off.

**After:** The span records `stream.complete=false`, `stream.chunks=40`, `stream.stop_reason=max_tokens`, and `stream.error=provider_timeout` or `client_disconnect`, so the parser alert is routed to the right cause.

## Implementation

Iterate the provider stream inside one wrapper. Count chunks and keep the last stop reason; record errors and client disconnects in an exception handler, and finalize in `finally`.

```python
async def stream_answer(response_iter, request, span):
    chunks, stop_reason, complete = 0, None, False
    try:
        async for event in response_iter:
            chunks += 1
            stop_reason = getattr(event, "stop_reason", stop_reason)
            yield event.text or ""
        complete = True
    except BaseException as exc:
        span.set_attribute("stream.error", type(exc).__name__)
        if await request.is_disconnected():
            span.set_attribute("stream.error", "client_disconnect")
        raise
    finally:
        span.set_attribute("stream.chunks", chunks)
        span.set_attribute("stream.complete", complete)
        span.set_attribute("stream.stop_reason", stop_reason or "unknown")
```

## Gotchas

- Anthropic sends `stop_reason` on the terminal message delta and a `message_stop` event; OpenAI streams use `finish_reason` in chunks. Capture the provider's actual terminal field, not an assumed event name.
- A proxy timeout may terminate the HTTP stream without the provider's terminal event. Mark `stop_reason` as unknown and preserve the transport error.
- Keep first-token latency and completion time as separate attributes so an early abort does not distort normal latency charts.

## When NOT to Apply

- Non-streaming batch calls have no partial stream; record `finish_reason` and status on the normal request span instead.
- If your gateway already emits a documented terminal event with stop reason and error class, forward that event rather than rebuilding the wrapper.

## Verification

Force `max_tokens` to a small value and confirm the trace records `stop_reason=max_tokens` and `complete=false`. Then abort a client request mid-stream and confirm the span records `client_disconnect` and still closes. Community-reported instrumentation pattern; no controlled reliability benchmark was run.
