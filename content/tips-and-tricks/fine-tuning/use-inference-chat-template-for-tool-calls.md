---
id: "use-inference-chat-template-for-tool-calls"
title: "Use the Inference Chat Template When Training Tool Calls"
category: "production-gotchas"
tags:
  - "tool-use"
  - "fine-tuning"
  - "training"
difficulty: "intermediate"
impact: "high"
time_to_implement: "45 minutes"
phase: "fine-tuning"
effort: "hours"
estimated_time: "~45 minutes"
reversible: true
verification_status: community-reported
verified_by: "community-reported (official documentation checked 2026-12-26)"
applies_to:
  - "tool-calling-fine-tuning"
  - "trl-sfttrainer"
gotchas:
  - "If the model's chat template has no tool support, passing tools has no effect; the model trains on prompts that look nothing like inference with tool schemas."
  - "assistant_only_loss=True needs the template to contain generation markers around assistant output; for models outside the bundled training templates, check the template before trusting the loss mask."
metrics: []
related_tips:
  - "match-training-and-inference-prompt-formats"
  - "match-tool-call-parser-to-model"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
source_url: "https://huggingface.co/docs/trl/sft_trainer"
enrichment_notes: "Checked TRL SFT Trainer tool-calling format and Chat Templates docs on 2026-12-26: tool_calls plus tool role messages, tools schema column, assistant-only loss markers. Corroboration: vLLM Tool Calling docs (https://docs.vllm.ai/en/latest/features/tool_calling.html) require matching chat template and parser at inference. No training run."
---

## What & Why

Tool-calling fine-tunes often fail because the training text does not match what the model sees at inference. TRL's SFTTrainer supports datasets where each example has conversation messages that include assistant `tool_calls` and `tool` role results, plus a `tools` column with the JSON schemas. The trainer applies the tokenizer's chat template, including tool definitions when supported. A hand-written training format forces the model to learn the inference format from scratch.

## Before / After

**Before:** the dataset is plain `{"prompt": "Call the weather tool for Paris", "completion": "{\"city\":\"Paris\"}"}`. At serving time, the client sends a tools schema through the model's chat template, and the model replies in prose instead of producing a structured tool call.

**After:** each row carries `messages` with user, assistant `tool_calls`, and `tool` result turns, plus `tools` at the top level. The same tokenizer and template are used for training and serving; the assistant-only loss mask covers the tool-call tokens.

```python
row = {
    "messages": [
        {"role": "user", "content": "What is the weather in Paris?"},
        {"role": "assistant", "tool_calls": [
            {"type": "function", "function": {"name": "get_weather", "arguments": {"city": "Paris"}}}
        ]},
        {"role": "tool", "content": "18C, clear"},
        {"role": "assistant", "content": "It is 18C and clear in Paris."},
    ],
    "tools": [get_weather_schema],
}
```

## Implementation

Build one dataset row, render it with `tokenizer.apply_chat_template(messages, tools=tools, tokenize=False)`, and inspect the output. Confirm that tool schemas and tool-call delimiters appear exactly as they will at inference. Freeze the tokenizer revision and chat template. With `assistant_only_loss=True`, check that generation markers wrap assistant output; TRL patches some known model families. At serving, send the same tools schemas and use the matching tool parser.

## Gotchas

- Templates for models that do not support tools silently ignore a `tools` argument. Test the rendered prompt on one sample.
- A template that is not prefix-preserving can change earlier tool calls when a tool result is appended, which breaks multi-turn consistency.
- Tool-call argument JSON must use the same key names and types as inference. Renaming a schema field in training but not serving creates parse failures.

## When NOT to Apply

- Fine-tuning a model only for plain chat or extraction with no tools exposed at inference.
- Training a tool caller with a fixed, very small prompt-only dataset where no production tool schema exists yet; define the schema first.

## Verification

Render the same conversation at training and serving and diff the template text or token IDs. Evaluate on held-out tool tasks and compute tool-name accuracy and argument-schema validity. Run the resulting model behind the production parser and confirm `tool_calls` are emitted and tool results are incorporated in multi-turn tests.
