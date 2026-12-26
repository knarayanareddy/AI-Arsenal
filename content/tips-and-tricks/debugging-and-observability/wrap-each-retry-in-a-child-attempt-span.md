---
id: wrap-each-retry-in-a-child-attempt-span
title: "Wrap Each Retry in a Child Span With Attempt Number and Backoff"
category: "debugging-llm-apps"
tags:
  - observability
  - tracing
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
  - production-llm-systems
gotchas:
  - "SDK-level automatic retries hide attempts inside one client call; if the SDK retries and your wrapper retries, you can multiply attempts and spend. Disable or configure one layer deliberately."
  - "Failed attempts can still consume tokens on providers that bill partial generations; do not compute cost only from the final successful attempt."
metrics: []
source_url: "https://opentelemetry.io/docs/concepts/signals/traces/"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: OpenTelemetry traces docs (parent/child spans). Independent: CNCF blog https://www.cncf.io/blog/2026/12/11/how-to-trace-multi-stage-ai-agent-workflows-with-opentelemetry confirms each retry attempt gets its own span with attempt number. No hands-on test."
---

## What & Why

A model call that took 38 seconds may be one slow request or three failed attempts plus backoff. If retries happen inside an opaque SDK call, the trace records one span and hides whether the delay came from generation, rate limiting, or your retry schedule. Child spans per attempt show attempt count, status code, retry wait, and which attempt produced the answer. The OpenTelemetry model has a parent trace with child spans for exactly this kind of decomposition.

## Before / After

**Before:** One span `llm.request duration=38s status=ok`. When latency rises, the team cannot tell whether retries increased, model time rose, or backoff grew.

**After:** A parent span has child spans `llm.attempt.1` (429, 1.1s), `llm.attempt.2` (429, wait 1.6s), and `llm.attempt.3` (200, 2.4s). Attempt count and total backoff are queryable.

## Implementation

Disable retries in the SDK or the wrapper so only one layer retries. Start a child span per attempt and attach the wait before sleeping.

```python
def call_with_retries(client, payload, max_attempts=4):
    with tracer.start_as_current_span("llm.request") as parent:
        for attempt in range(1, max_attempts + 1):
            with tracer.start_as_current_span(f"llm.attempt.{attempt}") as span:
                span.set_attribute("llm.attempt.index", attempt)
                try:
                    response = client.messages.create(**payload)
                    span.set_attribute("http.response.status_code", 200)
                    parent.set_attribute("llm.attempts", attempt)
                    return response
                except RateLimitError as exc:
                    wait = float(exc.response.headers.get("retry-after", 2 ** attempt))
                    span.set_attribute("http.response.status_code", 429)
                    span.set_attribute("retry.wait_ms", int(wait * 1000))
                    if attempt == max_attempts:
                        raise
                    time.sleep(wait)
```

## Gotchas

- Parent duration includes backoff sleep. Track generation latency from the successful child span and retry overhead from the parent-child difference.
- Retrying side-effecting tools or workflows needs an idempotency key; attempt spans do not prevent duplicate charges by themselves.
- Some providers return `retry-after-ms` or `x-should-retry`; honor the provider's response before your fallback backoff.

## When NOT to Apply

- Provider batch APIs that manage retries asynchronously do not expose per-attempt spans; record batch job status instead.
- Avoid manual retry spans when your gateway already emits each upstream attempt and exports those spans into the same trace.

## Verification

In a test environment, return a 429 for the first two calls and confirm the trace shows three child attempts with waits matching your backoff. Compare the provider usage export with the number of attempts for one request. Community-reported instrumentation pattern; no controlled provider test was run.
