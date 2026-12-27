---
id: use-genai-semantic-conventions-for-model-spans
title: "Use OpenTelemetry GenAI Attribute Names for Model Spans"
category: "debugging-llm-apps"
tags:
  - observability
  - tracing
  - llm
difficulty: "intermediate"
impact: "medium"
time_to_implement: "2-3 hours"
phase: "debugging-and-observability"
effort: hours
estimated_time: "~2-3 hours"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - production-llm-systems
gotchas:
  - "The conventions are still marked Development and moved to a dedicated repository in 2026; v0.1.0 introduced breaking changes. Pin the conventions version with your spans and re-check mappings on upgrade."
  - "Do not send raw prompts or responses as span attributes by default; the conventions separate large content capture into events, and trace storage may have different retention and access rules."
metrics: []
source_url: "https://github.com/open-telemetry/semantic-conventions-genai"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: OpenTelemetry GenAI semantic-conventions-genai repo (client inference spans, token metrics, Development status). Third-party guide: Grafana Cloud (https://grafana.com/docs/grafana-cloud/observe-and-act/agent-observability/get-started/opentelemetry) documents gen_ai.* attribute instrumentation. No export test."
---

## What & Why

When every service invents its own keys such as `model`, `in_tok`, and `llm_latency`, every dashboard needs a custom translator. OpenTelemetry's GenAI semantic conventions define shared names for inference spans, token metrics, exceptions, and tool execution. In June 2026 the conventions moved out of the core repository into `open-telemetry/semantic-conventions-genai`, which published v0.1.0 on 2026-11-21. Using the shared names lets existing OTel tooling query LLM traffic without bespoke mapping.

## Before / After

**Before:** Inventory has no standard token metrics: service A emits `prompt_tokens`, service B emits `input_count`, and neither separates cached input, reasoning output, or time to first chunk.

**After:** Model calls emit a span named `gen_ai.client.inference` and token metrics such as `gen_ai.client.inference.usage.input_tokens`, including cache-read and reasoning token fields from the conventions. One dashboard queries both services.

## Implementation

Check whether your instrumentation library already emits the conventions for your provider. Otherwise, wrap the model client and emit the conventional span and usage fields from the provider response. Keep application-specific attributes in your own namespace.

```python
from opentelemetry import metrics, trace

tracer = trace.get_tracer("assistant.llm")
in_tokens = metrics.get_meter("assistant.llm").create_counter(
    "gen_ai.client.inference.usage.input_tokens", unit="{token}"
)

def record_call(span, response, conventions_version="otel-genai-0.1.0"):
    with tracer.start_as_current_span("gen_ai.client.inference") as span:
        span.set_attribute("semconv.gen_ai.version", conventions_version)
        usage = response.usage
        span.set_attribute("app.llm.cache_read_tokens", getattr(usage, "cache_read_input_tokens", 0) or 0)
        in_tokens.add(usage.input_tokens, {"gen_ai.provider.name": "anthropic"})
```

## Gotchas

- Pre-June guides quote old core-repository names. Check the version you target, and record the conventions version so a dashboard drift is traceable.
- Provider-specific fields still differ. Map them into the shared fields first, then keep only genuinely provider-specific extras in your own namespace.
- High-cardinality content such as full prompts does not belong in attributes. Use the conventions' event guidance only if your storage policy allows content capture.

## When NOT to Apply

- A single-service prototype with no OTel collector or shared dashboard does not need the migration work yet.
- Do not rename fields when an organisation-wide schema is already required by downstream billing or compliance systems; map at export instead.

## Verification

Inspect exported spans and confirm the model call uses the `gen_ai.client.inference` span name and that token totals match provider usage for a sample request. Compare the working tree against the conventions repository version you pinned and list any fields you cannot populate. Community-reported mapping pattern; no hands-on collector test was run.
