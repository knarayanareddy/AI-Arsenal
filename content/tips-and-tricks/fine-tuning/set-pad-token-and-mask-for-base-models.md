---
id: "set-pad-token-and-mask-for-base-models"
title: "Set a Pad Token and Mask for Base-Model SFT"
category: "debugging-llm-apps"
tags:
  - "fine-tuning"
  - "training"
difficulty: "beginner"
impact: "medium"
time_to_implement: "15 minutes"
phase: "fine-tuning"
effort: "minutes"
estimated_time: "~15 minutes"
reversible: true
verification_status: community-reported
verified_by: "community-reported (official documentation checked 2026-12-26)"
applies_to:
  - "sft-fine-tuning"
  - "base-model-fine-tuning"
gotchas:
  - "Many base models have no pad token; TRL falls back to eos_token as the pad token, so padding positions must be excluded from loss and attention, or the model learns from pad tokens."
  - "Padding side matters differently for batched generation and training: decoder-only generation usually needs left padding, while training commonly right-pads; setting it per phase avoids position and alignment mistakes."
metrics: []
related_tips:
  - "mask-prompt-tokens-in-the-training-loss"
  - "append-eos-to-completion-labels"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
source_url: "https://huggingface.co/docs/trl/sft_trainer"
enrichment_notes: "Checked TRL SFT Trainer docs on 2026-12-26: pad token required, defaults to EOS when unset; padding labels ignored with -100; pad_token arg deprecated. Independent Axolotl dataset docs (https://docs.axolotl.ai/docs/dataset-formats/index.html) cover -100 padding masks and BOS/EOS. No training run."
---

## What & Why

Base models often ship without a padding token because pretraining uses packed sequences. Supervised fine-tuning batches examples of different lengths, so the tokenizer needs a pad token and the model needs a matching pad-token ID. TRL's SFTTrainer requires `tokenizer.pad_token`; if it is unset, the trainer uses `tokenizer.eos_token`. Padding positions are ignored by the attention mask and by the loss (labels set to the ignore index, default -100). Without an attention mask or masked labels, the model trains on padding.

## Before / After

**Before:** a base model tokenizer has `pad_token=None`. The first batch either errors or uses EOS as pad; the training loop passes `input_ids` without an attention mask. Loss falls, but generations repeat the padding token or stop early at padded positions.

**After:** set `tokenizer.pad_token` explicitly, pass the tokenizer as the processing class, and inspect a batch: pad positions have attention mask 0 and label -100, while real completion tokens carry labels.

```python
tokenizer = AutoTokenizer.from_pretrained("Qwen/Qwen3-8B-Base")
if tokenizer.pad_token is None:
    tokenizer.pad_token = tokenizer.eos_token

args = SFTConfig(completion_only_loss=True)
trainer = SFTTrainer(
    model=model,
    args=args,
    train_dataset=dataset,
    processing_class=tokenizer,
)
```

## Implementation

Check `tokenizer.pad_token`, `tokenizer.pad_token_id`, `tokenizer.padding_side`, and the model config's pad-token ID. For training, right padding with a proper attention mask is common; for batched decoder generation, switch to left padding. Keep `processing_class=tokenizer` so the model and tokenizer agree. Inspect one collated batch before training and confirm the loss ignores padding.

## Gotchas

- Using EOS as pad is common, but any pad token must never be generated. Confirm the model's generation config and stop tokens behave as expected.
- Left padding during training shifts position IDs and labels if the trainer expects right padding. Change padding side deliberately.

## When NOT to Apply

- Models whose tokenizers already define a pad token and whose trainer builds masks and labels correctly; verify once and move on.
- Padding-free or packed training where sequences are concatenated without pad tokens, though the tokenizer may still need a pad token for evaluation.

## Verification

Print one collated batch: confirm `attention_mask` is zero at pad positions and `labels` is -100 there, with real target tokens unmasked. Run a short step with and without padding and compare loss on the same examples. Generate with left padding and check that two prompts in one batch produce the same outputs as separate single-prompt generations.
