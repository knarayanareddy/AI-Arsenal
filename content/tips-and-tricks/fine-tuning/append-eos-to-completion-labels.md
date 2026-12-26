---
id: "append-eos-to-completion-labels"
title: "Add EOS to Completion Labels and Verify Stop Behavior"
category: "debugging-llm-apps"
tags:
  - "fine-tuning"
  - "training"
difficulty: "intermediate"
impact: "high"
time_to_implement: "20 minutes"
phase: "fine-tuning"
effort: "minutes"
estimated_time: "~20 minutes"
reversible: true
verification_status: community-reported
verified_by: "community-reported (official documentation checked 2026-12-26)"
applies_to:
  - "sft-fine-tuning"
  - "trl-sfttrainer"
gotchas:
  - "A completion without an end-of-turn token teaches the model to continue after the answer; generation then runs into an invented user turn or extra prose."
  - "Adding an EOS token that does not match the chat template can create two different end markers, or set the tokenizer and model generation config out of sync."
metrics: []
related_tips:
  - "match-training-and-inference-prompt-formats"
  - "mask-prompt-tokens-in-the-training-loss"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
source_url: "https://huggingface.co/docs/trl/sft_trainer"
enrichment_notes: "Checked TRL SFT Trainer docs and source on 2026-12-26: eos_token defaults to tokenizer EOS; trainer adds EOS to non-conversational completions and mirrors it to generation config. Independent write-up (https://datasetfinder.co/blog/unsloth-fine-tuning-dataset) confirms missing EOS causes nonstop generation. No training run."
---

## What & Why

A completion must end with a token the model can learn to emit as a stop signal. For prompt-completion datasets, TRL adds the EOS token when a completion does not already end with it; for chat templates, it adds the template's end-of-turn token to the model's stop tokens. If you build labels yourself, swap templates, or bypass those helpers, the labels can end at the last word. The trained model then has no training signal to stop at the turn boundary. In chat, it may keep generating another speaker turn; in extraction, it may append commentary after the JSON.

## Before / After

**Before:** a JSONL completion ends with `"status": "ok"` and no end-of-turn token. After fine-tuning, greedy generation on a simple ticket continues with `"status": "ok"
User: Thanks...` because the model never learned to emit EOS there.

**After:** the rendered training example ends with the same end-of-turn token used at inference, and the token is included in the loss labels. Generation stops at the boundary and the response matches the chat format.

```python
from trl import SFTConfig

args = SFTConfig(
    eos_token="<|im_end|>",  # use the model's real end-of-turn token
    completion_only_loss=True,
)
```

## Implementation

Render one training example with `tokenizer.apply_chat_template(..., tokenize=False)` and inspect the exact string. Confirm the assistant turn ends with the template's stop token. For conversational data, keep the `messages` structure so TRL applies the template. For prompt-completion data, verify the final label token ID equals the EOS or end-of-turn token ID. At inference, pass the same stop-token list and template to the client or server.

## Gotchas

- Chat templates with special end tokens such as `<|im_end|>` or `<end_of_turn>` need that token included in both training labels and inference stop IDs.
- If your data already ends with EOS, do not append a second one. Check the last token before modifying the completion.

## When NOT to Apply

- Continued pretraining on raw documents where EOS marks document boundaries already present in the data.
- Tasks whose desired output is intentionally open-ended continuation with no turn boundary.

## Verification

Decode the last 20 label sequences from a tokenized batch and confirm each completion ends with the expected EOS ID. Generate 50 outputs from held-out prompts with the production stop-token list. Count outputs containing a new speaker turn or trailing commentary after the expected structure; the count should be zero or reviewed. Compare stop rates before and after the label fix.
