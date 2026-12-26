---
id: "filter-overlong-sft-examples"
title: "Filter Overlong SFT Examples Before Truncation"
category: "debugging-llm-apps"
tags:
  - "fine-tuning"
  - "training"
  - "data"
difficulty: "intermediate"
impact: "high"
time_to_implement: "30 minutes"
phase: "fine-tuning"
effort: "minutes"
estimated_time: "~30 minutes"
reversible: true
verification_status: community-reported
verified_by: "community-reported (official documentation checked 2026-12-26)"
applies_to:
  - "sft-fine-tuning"
  - "trl-sfttrainer"
gotchas:
  - "SFTConfig max_length defaults to 1024 and truncation keeps the start, so a long example can lose the end of its completion while still contributing a partial target to the loss."
  - "With packing enabled, the default bfd strategy discards overflow tokens when a sequence exceeds max_length; switch to a length policy or filter before enabling packing."
metrics: []
related_tips:
  - "mask-prompt-tokens-in-the-training-loss"
  - "skip-sample-packing-when-too-few-steps"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
source_url: "https://huggingface.co/docs/trl/reducing_memory_usage"
enrichment_notes: "Checked TRL Reducing Memory Usage and SFTConfig docs on 2026-12-26: max_length default 1024, keep_start truncation, BFD packing, multimodal max_length None. Independent Unsloth packing guide (https://unsloth.ai/docs/get-started/fine-tuning-llms-guide/faster-fine-tuning) covers sequence packing and max length. No training run."
---

## What & Why

SFT trainers cap sequence length for memory and speed. In TRL, `SFTConfig.max_length` defaults to 1024, truncation uses `keep_start`, and `packing` uses the same limit. If a prompt-completion example is longer than the limit, the end of the completion is cut. The model then trains on a truncated answer, or the example contributes fewer target tokens than you expect. Measure the token-length distribution before choosing `max_length`, filter examples that would lose their answer, or choose a packing strategy that preserves them.

## Before / After

**Before:** a support-answer dataset contains 8% examples with 2,500-3,500 tokens. Training uses default `max_length=1024` and `packing=True` with `bfd`, so the tail of long answers is dropped. At evaluation, outputs stop mid-sentence on long-document questions.

**After:** compute token lengths with the same chat template used in training. Drop or split examples that exceed the limit, raise `max_length` only when memory allows, and use `bfd_split` when long examples must be preserved.

```python
from trl import SFTConfig

args = SFTConfig(
    max_length=4096,
    packing=True,
    packing_strategy="bfd_split",  # split overflow instead of discarding it
)
```

## Implementation

Tokenize the dataset with the training chat template and record prompt and completion lengths. Print the 50th, 90th, 99th percentile, and max. Choose `max_length` above the 99th percentile if memory allows; otherwise filter examples whose completion would be truncated. Remember that TRL's `bfd` drops overflow, `bfd_split` splits it into chunks, and `wrapped` concatenates all tokens and can mix unrelated examples. For vision-language datasets, `max_length` can remove image tokens; the TRL docs recommend `max_length=None` when that happens.

## Gotchas

- Raising `max_length` raises attention and activation memory, and a small number of long examples can force padding on every batch. Packing or padding-free batching helps.
- `bfd_split` preserves tokens but cuts a long answer into pieces; the model may see a completion fragment without its prompt, depending on the split point.
- Filtering changes the task distribution. Report how many examples were dropped.

## When NOT to Apply

- All examples fit below the chosen limit with margin; filtering adds work without changing training.
- Continued pretraining or language modelling where learning from partial documents is intentional.

## Verification

Log the percentage of examples that exceed `max_length` before and after filtering. Inspect decoded samples of the longest training rows to confirm completions are intact and end with the EOS token. Compare eval metrics on long-context questions before and after the change, and check GPU memory and training step time at the new length.
