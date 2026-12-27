---
id: "avoid-assistant-prefill-on-newer-claude-models"
title: "Avoid Assistant Prefill on Newer Claude Models"
category: "prompting"
tags:
  - llm
  - structured-output
difficulty: "beginner"
impact: "medium"
time_to_implement: "30 minutes"
phase: prompting
effort: minutes
estimated_time: "~30-60 minutes"
reversible: true
verification_status: "community-reported"
verified_by: "official documentation checked 2026-12-26"
applies_to:
  - claude-api-migrations
  - structured-output-prompts
gotchas:
  - "Claude 4.6 and later models reject a trailing assistant prefill with HTTP 400, while Claude 4.5 and earlier models still accept it"
  - "Structured outputs and message prefilling cannot be combined in the same request, so choose one mechanism and follow the model's supported path"
metrics: []
related_tips:
  - "use-json-schema-for-outputs"
  - "use-json-only-for-machine-parsed-outputs"
source_url: "https://platform.claude.com/docs/en/build-with-claude/working-with-messages"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
enrichment_notes: "Checked 2026-12-26: Claude Messages API docs (https://platform.claude.com/docs/en/build-with-claude/working-with-messages) say Claude 4.5 and earlier accept prefill and all other models return 400; structured outputs replace it. Third-party: OpenCode issue #56250 (https://github.com/anomalyco/opencode/issues/56250) reproduces the 400 on Claude 5.5. Not live-tested."
---

## What & Why

Assistant prefill means appending an `assistant` message as the final item in `messages` so the model continues from that text. Teams use it to force JSON or skip a preamble. Current Claude API docs say Claude 4.6 and later models reject prefilled assistant turns with a 400 error, so a prompt that worked on an older model can fail after a model upgrade. Structured outputs and explicit format instructions replace that mechanism on newer models.

## Before / After

**Before:**

```python
messages = [
    {"role": "user", "content": "Return the ticket as JSON."},
    {"role": "assistant", "content": '{"priority": "'},
]
```

**After:**

```python
messages = [{"role": "user", "content": "Classify the ticket."}]
response = client.messages.create(
    model="claude-sonnet-5-5",
    max_tokens=256,
    messages=messages,
    output_config={"format": {"type": "json_schema", "schema": ticket_schema}},
)
```

## Implementation

Check the model you call before keeping a trailing assistant message in the prompt. For Claude 4.6 and later, remove the prefill and move format control into a JSON schema or an explicit instruction plus examples. For older Claude 4.5 and earlier models, prefill still works, but plan the migration before upgrading. When building a multi-model prompt library, keep model-specific response handling separate from the shared instructions.

## Gotchas

- Claude 4.6 and later models return HTTP 400 for a trailing assistant message; catch "prefill not supported" errors during rollout.
- JSON output configuration and message prefilling cannot be combined in the same request.
- A trailing assistant message in an earlier part of the history is normal conversation history; only the last assistant turn is treated as a prefill.
- Do not keep a JSON prefill prefix in a shared template and append it to every provider; other providers have different role rules.

## When NOT to Apply

- Do not remove a working prefill on an older Claude 4.5 model unless you have tested the replacement. If the model is pinned and supported, prefill remains valid.
- Do not use structured output schemas when the task needs free-form prose with citations and no machine-parsed fields; explicit instructions and examples fit better.

## Verification

Community-reported: call the target model with a minimal prompt before and after removing prefill. Confirm the old request returns 400 on Claude 4.6 or later, the new request returns 200, and the parsed response validates against the same schema on a sample of real inputs.
