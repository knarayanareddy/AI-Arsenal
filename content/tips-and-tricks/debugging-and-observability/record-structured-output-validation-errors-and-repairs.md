---
id: record-structured-output-validation-errors-and-repairs
title: "Record Structured Output Validation Errors and Repair Attempts"
category: "debugging-llm-apps"
tags:
  - structured-output
  - observability
  - llm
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
  - structured-outputs
gotchas:
  - "A repair loop that succeeds on attempt two makes the final status green while hiding a real first-pass failure rate; emit one span per attempt and compute first-pass acceptance separately."
  - "OpenAI's structured-output docs still require the application to handle refusals, incomplete responses, and business rules outside the schema; a JSON parse success is not the same as a valid business result."
metrics: []
source_url: "https://platform.openai.com/docs/guides/structured-outputs"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: OpenAI structured-outputs guide (refusals/incomplete/business validation remain app work). Independent: freeCodeCamp guide https://www.freecodecamp.org/news/how-to-get-reliable-structured-data-out-of-an-llm confirms logging validation errors and repair retries with specific issues. No hands-on test."
---

## What & Why

Structured outputs still fail validation: a field is missing, a type is wrong, a refusal replaces the object, or a business rule rejects otherwise valid JSON. Logging only `ValidationError` gives no clue which field failed or whether a repair prompt fixed it. Record the schema version, the failing path and error type, the attempt number, and the eventual outcome. That separates schema-design bugs from model behavior and measures the true first-pass success rate.

## Before / After

**Before:** A parser error logs `status=failed`. A hidden retry succeeds, so dashboards show 100% success while extra tokens and latency rise with no explanation.

**After:** Attempt 1 records `structured_output.schema_version=invoice-v6`, `validation.error_path=items[0].sku`, `validation.error_type=missing`, and `repair.attempted=true`; attempt 2 records success. First-pass acceptance is visible.

## Implementation

Validate after every attempt, attach a compact error summary to that attempt span, then decide whether to send a repair prompt.

```python
from pydantic import ValidationError

def parse_with_trace(raw, schema_cls, span, attempt, schema_version):
    span.set_attribute("structured_output.schema_version", schema_version)
    span.set_attribute("structured_output.attempt", attempt)
    try:
        return schema_cls.model_validate_json(raw)
    except ValidationError as exc:
        first = exc.errors()[0]
        span.set_attribute("validation.error_path", ".".join(map(str, first["loc"])))
        span.set_attribute("validation.error_type", first["type"])
        span.set_attribute("structured_output.valid", False)
        raise
```

Send the validation error text back as a repair prompt when the error is recoverable, and tag the next attempt with `repair.previous_error_type`. Strip raw model text from logs unless your retention policy allows it.

## Gotchas

- Count refusals, truncated responses, and JSON parse failures separately from schema path errors. Each points to a different fix.
- A schema change needs its own version. Comparing error rates across `invoice-v5` and `invoice-v6` mixes two instruments.
- Repair attempts add tokens and latency. Track attempts per success so a repair loop that doubles cost is visible.

## When NOT to Apply

- Free-form prose responses have no schema validation path; trace refusal and truncation status instead.
- When validation errors are returned synchronously to a user and no repair or retry happens, a single error field may be all you need; skip per-attempt spans.

## Verification

Feed a fixture with one missing required field and confirm the span records the field path, error type, attempt, and schema version. Run a batch with retries and compute both final success rate and first-pass success rate; they should differ when repairs occur. Community-reported pattern based on documented structured-output limits; no controlled benchmark was run.
