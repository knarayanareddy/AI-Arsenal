---
id: "do-not-request-step-by-step-reasoning-from-reasoning-models"
title: "Do Not Request Step-by-Step Reasoning From Reasoning Models"
category: "prompting"
tags:
  - llm
  - reasoning
difficulty: "beginner"
impact: "medium"
time_to_implement: "20 minutes"
phase: prompting
effort: minutes
estimated_time: "~20 minutes"
reversible: true
verification_status: "community-reported"
verified_by: "official documentation checked 2026-12-26"
applies_to:
  - reasoning-model-prompts
  - agent-prompts
gotchas:
  - "Scaffolding written for non-reasoning models, such as 'think step by step and show every step', adds output tokens and can conflict with the model's internal reasoning policy"
  - "Removing explicit reasoning steps from a prompt used with a non-reasoning model can lower accuracy on multi-step tasks; check which model class the prompt targets"
metrics: []
related_tips:
  - "keep-provider-reasoning-items-instead-of-pasting-visible-cot"
  - "use-json-schema-for-outputs"
source_url: "https://developers.openai.com/api/docs/guides/reasoning-best-practices"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
enrichment_notes: "Checked 2026-12-26: OpenAI reasoning best practices and Microsoft Foundry reasoning docs (https://learn.microsoft.com/en-us/azure/foundry/foundry-models/how-to/use-chat-reasoning): avoid demanding chain-of-thought; give goals, constraints, output contract. Applies to built-in reasoning models."
---

## What & Why

Reasoning models perform reasoning internally before they answer. OpenAI's reasoning guidance says techniques such as asking the model to "think step by step" may not help reasoning models and can sometimes hinder performance. The model needs a clear goal, constraints, and an output contract; a hand-written reasoning skeleton can narrow its search or waste output tokens restating the plan.

## Before / After

**Before:**

```text
Think step by step. Show your full chain of thought, then give the answer.
```

**After:**

```text
Find the failing tests and return a patch that fixes them.
Constraints: change only files under src/; keep public APIs stable.
Before the final answer, verify by running `pytest -q` and include the
command and pass/fail result. Do not include hidden reasoning.
```

## Implementation

Audit prompts that contain "step by step", "show your work", "first think", or a handwritten analysis outline. Replace them with the task, the constraints, the tools allowed, the verification step, and the desired output shape. Use `reasoning_effort` or the provider's equivalent per task instead of adding a prompt-level reasoning scaffold. Keep explicit step lists only where order is part of the business process, such as a required approval sequence, and label them as workflow steps rather than thinking instructions.

## Gotchas

- Reasoning instructions borrowed from older models can add output tokens and conflict with the model's built-in reasoning behaviour.
- Removing reasoning steps can lower accuracy when the same prompt is routed to a non-reasoning model; route prompts by model capability or maintain per-model templates.
- "Show your work" can expose internal reasoning the provider does not return or that you should not display; ask for a short verification summary instead.
- Do not assume one vendor's reasoning parameter names or defaults apply to another; check the model-specific API.

## When NOT to Apply

- Keep explicit chain-of-thought instructions for non-reasoning models where your evaluation shows a measurable gain on multi-step tasks.
- Do not strip a required workflow checklist when compliance or a tool integration requires each step to be visible in the output; separate the audit trail from internal reasoning.

## Verification

Community-reported: run the old and new prompts against the same eval set with the target reasoning model and compare accuracy, average output tokens, and latency. Route the same prompts to a non-reasoning model before deciding to remove chain-of-thought guidance globally.
