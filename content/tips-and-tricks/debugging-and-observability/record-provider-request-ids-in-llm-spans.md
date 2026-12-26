---
id: record-provider-request-ids-in-llm-spans
title: "Record Provider Request IDs Alongside Your Own Trace IDs"
category: "debugging-llm-apps"
tags:
  - observability
  - tracing
  - llm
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
  - production-llm-systems
gotchas:
  - "The provider ID often appears only on errors or in response headers, so a success-path wrapper that reads only the JSON body misses it; check both the header and the SDK exception, whose field names differ by provider."
  - "Do not label the provider ID as your own request ID: a provider can change or reuse its format, while your trace ID must remain stable across retries and internal services."
metrics: []
source_url: "https://platform.claude.com/docs/en/api/errors"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: Claude API errors docs (request IDs). Independent: Langfuse gateway tracing docs https://langfuse.com/docs/gateway/features/tracing confirm recording upstream provider and gateway request IDs in trace metadata. No hands-on test."
---

## What & Why

When a provider returns a 429, a malformed-output error, or an outage, its support team asks for the provider request ID. Saving that ID next to your own trace ID turns a ticket based on timestamps into a direct lookup. The two IDs serve different jobs: your trace ID joins spans across services and retries, while the provider ID identifies one upstream HTTP request.

## Before / After

**Before:** A failed call is recorded only as `status=error`, `model=...`, `trace_id=abc123`. The provider support form asks for its request ID, and nobody stored it.

**After:** The span carries `app.trace_id=abc123`, `llm.provider_request_id=req_...`, and `llm.status_code=429`, so the failed attempt can be matched to provider logs and retried traces remain distinguishable.

## Implementation

Capture the provider header in a shared client wrapper, and capture the SDK exception attribute when a call raises. Send both to the active span.

```python
def call_model(client, **kwargs):
    with tracer.start_as_current_span("llm.request") as span:
        try:
            response = client.messages.create(**kwargs)
            provider_id = response.headers.get("request-id")  # or x-request-id
            span.set_attribute("llm.provider_request_id", provider_id or "missing")
            return response
        except Exception as exc:
            span.set_attribute("llm.provider_request_id", getattr(exc, "request_id", "missing") or "missing")
            span.set_attribute("llm.status_code", getattr(exc, "status_code", 0))
            raise
```

## Gotchas

- Header names differ: Anthropic documents `request-id` and exposes `request_id` on SDK exceptions; OpenAI error guidance refers to a request ID. Verify the header for each client.
- Some gateways strip or replace provider headers. Record the gateway's ID too if one exists.
- Long retries produce several provider IDs under one trace ID. Keep each as an attempt span attribute.

## When NOT to Apply

- Self-hosted inference with no upstream provider has no provider request ID.
- Do not add a second ID field when a gateway already records the upstream ID under a documented name.

## Verification

Trigger a safe 401 or 429 with an invalid key, inspect the trace, and confirm the stored value matches the provider response header or exception field. For success responses, check that the field is either populated from the header or explicitly marked `missing`. Community-reported instrumentation pattern; no controlled provider test was run for this entry.
