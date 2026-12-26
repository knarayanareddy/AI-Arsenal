---
id: "enable-sse-keep-alive-for-idle-streams"
title: "Enable SSE Keep-Alive Comments for Idle Streams"
category: "production-gotchas"
tags:
  - "streaming"
  - "inference"
difficulty: "beginner"
impact: "medium"
time_to_implement: "15 minutes"
phase: "inference-and-serving"
effort: "minutes"
estimated_time: "~15 minutes"
reversible: true
verification_status: community-reported
verified_by: "community-reported (official documentation checked 2026-12-26)"
applies_to:
  - "vllm-serving"
  - "realtime-proxies"
gotchas:
  - "If an intermediate proxy buffers the whole response, keep-alive comments never reach the client and the idle timeout still fires."
  - "The keep-alive interval must be shorter than every reverse proxy, ingress, or tunnel idle timeout on the path; one uncoordinated hop can still close the socket."
metrics: []
related_tips:
  - "stream-user-facing-responses"
  - "add-provider-timeout-and-retry-policies"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
source_url: "https://docs.vllm.ai/en/stable/cli/serve"
enrichment_notes: "Checked vLLM serve CLI reference on 2026-12-26: --sse-keep-alive-interval sends SSE comment lines during idle streaming responses; default 0 disables. Independent MDN Server-Sent Events guide (https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events) covers comments and heartbeats. No hands-on proxy test."
---

## What & Why

A streaming response can sit idle while the request queues, during a long prefill, or between tokens. Reverse proxies and tunnels often apply a read timeout to an idle connection and close it before the first token arrives. Server-Sent Events support comment lines that keep the socket active without producing a data event. vLLM exposes `--sse-keep-alive-interval` to send such a comment every N seconds when a chat or completion stream is idle. Its default is 0, which disables keep-alive comments.

## Before / After

**Before:** the server runs with defaults. A 70-second prefill sits behind an ingress with a 60-second idle timeout, so the client gets a gateway timeout or a truncated connection before any token appears.

**After:** start with `--sse-keep-alive-interval 15`. The server emits an SSE comment line every 15 seconds while the stream is idle, which resets the idle timer on the proxy. Clients ignore comments and receive normal `data:` events.

```bash
vllm serve Qwen/Qwen3-8B-Instruct \
  --sse-keep-alive-interval 15
```

## Implementation

Set the interval below the smallest idle timeout in the path. If the proxy timeout is 30 seconds, use 10 or 15 seconds; if there are several hops, use the smallest value and document it with the deployment. Confirm that response buffering is off at the proxy. On non-vLLM servers, send the SSE comment form directly:

```text
: keep-alive


```

Flush after each comment.

## Gotchas

- Comment lines are valid SSE but are not JSON chunks. Clients that parse every line as a data payload can throw an error; use a standard SSE parser or skip lines starting with `:`.
- TCP keep-alive at the operating system layer does not reset an HTTP proxy's response-idle timer. Test the full path, not only the backend.
- A proxy that buffers the response will hold the comments until the stream ends, so the protection is ineffective.

## When NOT to Apply

- Non-streaming JSON requests, where the server sends no response headers until generation finishes; use proxy timeouts for those routes instead.
- Direct local calls with no reverse proxy or tunnel between client and server.

## Verification

Send a request with a prompt long enough to keep the stream idle longer than the proxy timeout. Run `curl -N` and confirm that lines starting with `:` arrive before the first `data:` token, and that the proxy logs show no idle-timeout close. Repeat through the real ingress, not only against the vLLM port.
