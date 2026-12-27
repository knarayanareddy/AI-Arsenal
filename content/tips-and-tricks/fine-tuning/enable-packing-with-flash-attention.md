---
id: "enable-packing-with-flash-attention"
title: "Enable Packing with FlashAttention and Document Masks"
category: "debugging-llm-apps"
tags:
  - "fine-tuning"
  - "efficiency"
  - "batching"
difficulty: "intermediate"
impact: "medium"
time_to_implement: "30 minutes"
phase: "fine-tuning"
effort: "minutes"
estimated_time: "~30 minutes"
reversible: true
verification_status: community-reported
verified_by: "community-reported (official documentation checked 2026-12-26)"
applies_to:
  - "sft-fine-tuning"
  - "long-context-training"
gotchas:
  - "Packing needs a block-diagonal attention mask to keep documents separate; TRL refuses packing with context parallelism because that path drops the mask, letting documents attend across boundaries."
  - "Packing strategies differ: bfd discards overflow, bfd_split splits it, and wrapped concatenates examples and can mix unrelated text; wrapped hurt performance in the Qwen3-Coder-Next report cited by TRL."
metrics: []
related_tips:
  - "skip-sample-packing-when-too-few-steps"
  - "filter-overlong-sft-examples"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
source_url: "https://huggingface.co/docs/trl/reducing_memory_usage"
enrichment_notes: "Checked TRL Reducing Memory Usage and SFT Trainer docs on 2026-12-26: packing requires FlashAttention, BFD strategies, mask and context-parallel limits. Independent: arXiv:2407.09105 (https://arxiv.org/abs/2407.09105) shows packing with Flash Attention needs per-example masking to prevent cross-contamination. No training run."
---

## What & Why

Padding every batch to its longest sequence wastes compute when lengths vary. Packing groups several examples into one fixed-length row up to `max_length`, which uses more of each token budget and reduces padding. For SFT, TRL documents packing as available only with FlashAttention or variants, because keeping packed documents from attending to one another depends on the attention mask. The trainer code also rejects packing with context parallelism: packing relies on a block-diagonal mask, and that mask is dropped under context parallelism, so documents would attend across boundaries.

## Before / After

**Before:** batches of mixed-length support tickets pad every example to the longest row, and GPU utilisation stays low while many tokens are pad. Turning on `packing=True` with the default `bfd` strategy on a dataset with long examples drops their overflow tokens.

**After:** use FlashAttention, packing, and a strategy chosen from the length profile. If long examples must stay intact, use `bfd_split`; confirm the attention mask and position IDs isolate documents in a batch.

```python
from trl import SFTConfig

args = SFTConfig(
    packing=True,
    packing_strategy="bfd_split",
    max_length=4096,
    model_init_kwargs={"attn_implementation": "flash_attention_2"},
)
```

## Implementation

First check the token-length distribution and how many examples exceed `max_length`. Check that your attention implementation is FlashAttention-compatible. Enable packing on SFT only, inspect a collated batch, and verify each packed row has a block-diagonal mask or equivalent document boundaries. Compare the loss on the same examples with and without packing to confirm that targets and masks are unchanged.

## Gotchas

- `wrapped` concatenates all tokens into a stream and can mix unrelated examples; the TRL docs cite Qwen3-Coder-Next reporting that breaking sequence continuity hurts performance.
- Evaluate with packing off when comparing per-example scores.
- Multimodal examples with image tokens can be damaged by packing or truncation; test one batch and check token positions.

## When NOT to Apply

- Very few training steps, where savings from reduced padding do not repay the complexity.
- Training without FlashAttention or a compatible attention kernel.

## Verification

Decode one packed batch and confirm that each document keeps its own EOS and that position IDs reset at document boundaries. Train a short run with packing on and off at the same effective batch size and compare validation loss on a fixed eval set without packing. Check tokens per second and GPU memory to confirm the expected efficiency gain.
