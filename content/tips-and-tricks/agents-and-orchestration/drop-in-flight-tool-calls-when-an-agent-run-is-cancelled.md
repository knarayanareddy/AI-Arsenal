---
id: "drop-in-flight-tool-calls-when-an-agent-run-is-cancelled"
title: "Drop In-Flight Tool Calls When an Agent Run Is Cancelled"
category: "agent-reliability"
tags:
  - agents
  - tool-use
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
  - streaming-agents
  - long-running-tools
  - agent-runtime
gotchas:
  - "Calling cancel() is a request, not proof of cleanup; the OpenAI Agents SDK notes that async finalizers inside tools may still be running after the stream closes"
  - "A tool that ignores the abort signal will continue to completion even after the agent loop stops; pass the signal to HTTP clients, subprocesses, and MCP transports explicitly"
  - "Cancellation cannot undo side effects that already happened, so tools that write externally still need idempotency keys and compensation"
source_url: https://openai.github.io/openai-agents-python/streaming
related_tips:
  - set-wall-clock-timeouts-for-agent-runs
  - checkpoint-agent-state-after-each-tool-call
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: OpenAI Agents SDK streaming docs (https://openai.github.io/openai-agents-python/streaming) warn early exit can leave model/tool calls running; cancel, drain, await cleanup. Independent: MCP cancellation spec (https://modelcontextprotocol.io/specification/2026-07-28/basic/patterns/cancellation) confirms in-flight cancellation semantics. No run."
---

## What & Why

When a user closes the tab, presses Stop, or a request times out, the visible stream stops but the background run may keep calling tools and spending tokens. The OpenAI Agents SDK streaming docs warn that breaking out of the event loop, raising in a handler, or cancelling the consumer can leave the run alive. A cancellation path must instead call `result.cancel()`, drain the cleanup stream, and propagate an abort signal to every tool transport.

## Before / After

**Before:**

```python
async for event in result.stream_events():
    if user_disconnected():
        break          # background run keeps making model and tool calls
```

**After:**

```python
events = result.stream_events()
done = False
try:
    async for event in events:
        if user_disconnected():
            raise ClientGone
    done = True
finally:
    if not done:
        result.cancel()
        await events.aclose()
        async for _ in result.stream_events():
            pass
```

Pass the same abort signal into each tool handler:

```python
async def fetch_report(url: str, signal: AbortSignal) -> str:
    async with httpx.AsyncClient(timeout=30) as client:
        response = await client.get(url)
        signal.raise_if_aborted()
        return response.text
```

## Implementation

Track the run and its tool tasks in a supervised scope. On cancellation, stop scheduling new model calls, signal all running tools, wait for cleanup with a bound, then release the HTTP or session lock. For tools that spawn subprocesses, kill the process group rather than reaping only the parent. For MCP tools, verify the transport forwards a cancellation notification; if it does not, enforce a short timeout and kill the client connection. Persist the cancellation reason and the IDs of tools that may have produced side effects.

## Gotchas

- Tools that run blocking I/O on the event loop cannot observe cancellation until they return.
- Some SDK versions do not pass the run signal to MCP tools, so the server keeps computing; add a timeout and an audit of incomplete calls.
- Resuming a cancelled session can send the same request again, so check side effects before retrying.
- Closing an async iterator with `aclose()` alone waits; it does not request cancellation.

## When NOT to Apply

- A background batch job should continue even when the browser disconnects; separate its lifecycle from the UI connection deliberately.
- The tool is a short, read-only call where cancellation adds more complexity than the saved cost.
- The downstream action is a non-cancellable transaction; let it commit and reconcile state later instead of killing it mid-flight.

## Verification

Start a slow tool, cancel the run, and assert no new model calls or tool starts appear in traces after the cancellation timestamp. Check that subprocesses are gone and sockets are closed within the cleanup bound. Compare token and tool-call counts for an early client disconnect before and after the fix. For side-effecting tools, confirm idempotency keys prevent duplicate effects on resume.
