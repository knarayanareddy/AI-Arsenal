---
id: "constrain-json-with-guided-decoding"
title: "Constrain JSON Outputs with Guided Decoding"
category: "inference-optimization"
tags:
  - "structured-output"
  - "inference"
difficulty: "intermediate"
impact: "high"
time_to_implement: "30 minutes"
phase: "inference-and-serving"
effort: "minutes"
estimated_time: "~30 minutes"
reversible: true
verification_status: community-reported
verified_by: "community-reported (official documentation checked 2026-12-26)"
applies_to:
  - "vllm-serving"
  - "json-output-pipelines"
gotchas:
  - "Guided decoding guarantees that output parses against the grammar, not that the field values are correct; validate business rules and enum semantics after parsing."
  - "Token limits or stop conditions can still cut a constrained response short, and grammar backends differ in supported schema features, so test the actual request path."
metrics: []
related_tips:
  - "set-explicit-stop-sequences-to-prevent-overrun"
  - "set-max-tokens-to-bound-tail-latency-and-cost"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
source_url: "https://docs.vllm.ai/en/latest/features/structured_outputs"
enrichment_notes: "Checked vLLM Structured Outputs docs on 2026-12-26: xgrammar/guidance backends, response_format json_schema with Pydantic model. Independent SqueezeBits guided-decoding benchmark (https://blog.squeezebits.com/guided-decoding-performance-vllm-sglang) compares XGrammar and LLGuidance backends. No hands-on output test."
---

## What & Why

Prompting for JSON and then retrying on parse errors spends tokens and adds variable latency. vLLM's structured outputs constrain generation with xgrammar or guidance, so the sampler can only emit tokens that keep the output valid for a schema, regex, choice, or JSON grammar. The OpenAI-compatible server accepts `response_format` with a `json_schema`, which is generated from a Pydantic model in the docs example. The result is a parseable object without a retry loop for the common malformed-JSON case.

## Before / After

**Before:** the prompt ends with "Return valid JSON with keys brand, model, car_type" and a parser retries when the model adds prose or a trailing comma. Each retry costs another generation.

**After:** the request carries a JSON schema derived from a Pydantic model. The decoder is constrained at token selection time, so the returned content follows the schema and the caller validates only field semantics.

```python
from enum import Enum
from pydantic import BaseModel

class CarType(str, Enum):
    sedan = "sedan"
    suv = "SUV"
    truck = "Truck"

class CarDescription(BaseModel):
    brand: str
    model: str
    car_type: CarType

completion = client.chat.completions.create(
    model="qwen3-8b-chat",
    messages=[{"role": "user", "content": "Describe the most iconic 90s sedan."}],
    response_format={
        "type": "json_schema",
        "json_schema": {
            "name": "car-description",
            "schema": CarDescription.model_json_schema(),
        },
    },
)
```

## Implementation

Keep the schema small and concrete. Mark required fields, use enums for closed sets, and avoid regex or format features your selected backend does not support. Add one test that runs the real request twice: once with a valid input and once with an empty or contradictory input. Inspect the chosen backend and version in your deployment; the server's `auto` backend may choose differently across releases.

## Gotchas

- Grammar constraints can force a syntactically valid object even when the model would rather ask a question or return an error. If those paths matter, add an explicit `status` or `error` field to the schema.
- A constrained response is still subject to `max_tokens`, stop sequences, and streaming cutoffs; validate the parsed object on the client.

## When NOT to Apply

- Free-form writing, code, or explanations where a fixed schema would distort the answer.
- Very large or recursive schemas that the backend rejects or handles slowly; prefer a smaller task-specific schema.

## Verification

Send the same request at least ten times and count JSON parse failures and schema validation failures; both should be zero for supported schemas. Compare TTFT and completion tokens against an unconstrained prompt with a retry loop. Confirm that an intentionally impossible input returns a schema-valid object with a status field rather than an exception.
