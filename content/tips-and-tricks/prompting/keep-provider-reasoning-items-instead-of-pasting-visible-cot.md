---
id: "keep-provider-reasoning-items-instead-of-pasting-visible-cot"
title: "Keep Provider Reasoning Items Instead of Pasting Visible CoT"
category: "prompting"
tags:
  - llm
  - reasoning
  - stateful
difficulty: "advanced"
impact: "medium"
time_to_implement: "1 hour"
phase: prompting
effort: hours
estimated_time: "~1-2 hours"
reversible: true
verification_status: "community-reported"
verified_by: "official documentation checked 2026-12-26"
applies_to:
  - multi-turn-reasoning-apps
  - tool-calling-agents
gotchas:
  - "Pasted chain-of-thought from another model is text the current model may treat as a trusted plan, propagating errors and leaking details from the first model"
  - "Persisted reasoning items are model-family specific; switching models or editing earlier messages can cause the provider to drop them, so keep the conversation prefix unchanged"
metrics: []
related_tips:
  - "do-not-request-step-by-step-reasoning-from-reasoning-models"
  - "keep-real-role-messages-instead-of-flattening-the-transcript"
source_url: "https://developers.openai.com/api/docs/guides/reasoning"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
enrichment_notes: "Checked 2026-12-26: OpenAI Reasoning/Preserved reasoning guides and Microsoft Responses docs (https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/responses): reasoning items stay opaque, are model-family scoped, and must be preserved in order. No API test."
---

## What & Why

Reasoning models can carry their internal reasoning across turns, but the provider returns that reasoning as opaque items tied to the model family and the conversation prefix. Copying a visible chain of thought from one model and pasting it into another model's prompt is a different operation: the text becomes ordinary input, no longer a reasoning state, and it can carry a wrong assumption into the next step.

## Before / After

**Before:**

```python
# Take the readable "thinking" text from model A and paste it here.
messages.append({"role": "user",
                 "content": "Previous reasoning:\n" + visible_cot})
```

**After:**

```python
# Keep the provider's reasoning items exactly as returned and append.
response = client.responses.create(
    model=model,
    previous_response_id=last_response_id,
    input=[{"role": "user", "content": tool_result}],
)
# Or pass the earlier output items back unchanged, then append new input.
```

## Implementation

Use the provider's stateful conversation mechanism (for example `previous_response_id`) or store the returned reasoning items and resend them unchanged. Append new user or tool-result turns at the end; avoid editing, reordering, or trimming earlier messages inside the prefix. Set the provider's reasoning-context option explicitly when available. When you switch model families or providers, start a fresh context and pass only the task state, verified facts, and tool results, not the other model's reasoning text.

## Gotchas

- Visible chain-of-thought from another model becomes trusted text in the new prompt; errors and sensitive details can propagate.
- Reasoning state is family-specific; a model switch drops or invalidates it, so do not present it as portable memory.
- Editing earlier messages changes the prefix and can cause reasoning items to be dropped, forcing the model to redo work.
- Some providers return encrypted or opaque items; do not parse or modify them, resend them as returned.

## When NOT to Apply

- Skip stateful reasoning handoff for one-shot requests with no follow-up; there is no reasoning state to preserve.
- Do not store hidden reasoning as user-visible memory or logs when policy or privacy rules require summaries; store only the final answer and verified evidence instead.

## Verification

Community-reported: compare a multi-turn tool task using provider reasoning continuity with one using only the visible answer as history. Check task success, latency, and token use, and confirm no reasoning text appears in user-visible logs or prompts sent to another model family.
