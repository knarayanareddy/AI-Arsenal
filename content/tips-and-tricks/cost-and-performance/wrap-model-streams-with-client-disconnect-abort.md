---
id: wrap-model-streams-with-client-disconnect-abort
title: "Wrap Model Streams With a Client-Disconnect Abort"
category: "cost-reduction"
tags:
  - streaming
  - inference
  - llm
difficulty: "intermediate"
impact: "high"
time_to_implement: "1 hour"
phase: "cost-and-performance"
effort: hours
estimated_time: "~1 hour"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - streaming-responses
gotchas:
  - "Cancellation stops future generation, not charges already incurred; tokens generated before the abort may still appear on the bill, so do not expect a zero-cost request."
  - "A proxy that buffers the full stream before forwarding can hide the disconnect until generation finishes; verify cancellation at the actual edge that receives the user connection."
metrics: []
source_url: "https://developer.mozilla.org/en-US/docs/Web/API/AbortController"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: MDN AbortController docs. Independent: Samuel Faj guide https://www.samuelfaj.com/en/blog/cancel-llm-request-client-disconnect confirms forwarding client disconnect to the upstream LLM request via AbortController. No hands-on provider test."
---

## What & Why

When a user closes a tab or navigates away during a streamed answer, an application that keeps reading from the provider pays for output nobody will read. Passing a cancellation signal from the user connection to the model stream stops further generation and frees server work. MDN's `AbortController` documents the standard signal used to cancel an asynchronous operation such as a fetch or SDK stream.

## Before / After

**Before:** `res.on("close")` only logs the event. The async loop keeps pulling model chunks until the answer finishes, and the provider bill includes the full output.

**After:** A close event before the response finishes aborts the upstream request through an `AbortSignal`. The loop exits with `AbortError`, the span records `stream.error=client_disconnect`, and the provider stops generating further chunks.

## Implementation

Create one `AbortController` per request, tie it to the client response close event, and pass its signal to the provider SDK. Abort only when the client did not finish the response.

```javascript
import { AbortController } from "node:abort-controller";

async function streamHandler(req, res, client) {
  const ac = new AbortController();
  res.on("close", () => {
    if (!res.writableEnded) ac.abort("client_disconnect");
  });
  try {
    const stream = await client.responses.stream(req.body, { signal: ac.signal });
    for await (const event of stream) {
      if (event.type === "response.output_text.delta") res.write(event.delta);
    }
    res.end();
  } catch (err) {
    if (err.name !== "AbortError") throw err;
  }
}
```

## Gotchas

- Abort after verifying the client disconnected. A normal `res.end()` also emits `close`; checking `writableEnded` prevents cancelling completed requests.
- The provider SDK must accept an `AbortSignal`. Some streaming clients require closing an iterator or calling a cancel method; confirm the method for your SDK version.
- Server-side retries can restart generation after a disconnect. Carry the cancellation signal into retry logic or disable retries for already-aborted requests.

## When NOT to Apply

- Batch jobs, where no interactive client is waiting, should run to completion rather than listen for browser disconnects.
- If the model call produces an audit record or side effect that must always finish, complete it server-side and decouple delivery from generation.

## Verification

Start a long streamed response, disconnect the client after the first token, and inspect the trace and provider response. Confirm the server exited through the abort path and that output tokens on the request are materially below the uncancelled run for the same prompt. Community-reported pattern based on documented abort signals; no provider-billing measurement was run.
