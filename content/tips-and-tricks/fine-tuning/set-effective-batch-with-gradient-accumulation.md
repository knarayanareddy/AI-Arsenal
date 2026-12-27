---
id: "set-effective-batch-with-gradient-accumulation"
title: "Set Effective Batch Size with Gradient Accumulation"
category: "debugging-llm-apps"
tags:
  - "fine-tuning"
  - "training"
  - "batching"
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
  - "multi-gpu-training"
gotchas:
  - "The effective batch formula includes the number of devices, so adding GPUs while leaving per-device batch size and accumulation unchanged multiplies the effective batch size."
  - "Changing accumulation changes the number of optimizer steps for a fixed epoch count, which also changes how far the learning-rate schedule progresses."
metrics: []
related_tips:
  - "start-with-a-low-learning-rate-and-few-epochs"
  - "train-in-bf16-on-modern-gpus"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
source_url: "https://huggingface.co/docs/trl/distributing_training"
enrichment_notes: "Checked TRL Distributing Training docs on 2026-12-26: effective batch = per-device batch x devices x gradient accumulation steps. Corroborating Transformers gradient accumulation docs (https://huggingface.co/docs/transformers/grad_accumulation) give the same formula. No training run."
---

## What & Why

The optimizer step sees the average gradient from all micro-batches accumulated before it. TRL's distributing guide gives the formula: effective batch size = `per_device_train_batch_size` × `num_devices` × `gradient_accumulation_steps`. If memory limits force a smaller per-device batch, raising accumulation keeps the optimizer's batch size and gradient-noise scale close to the original plan. The reverse is also true: moving from one GPU to four GPUs without changing the other values trains on four times as many examples per optimizer step, which changes the learning-rate dynamics.

## Before / After

**Before:** a single-GPU run uses per-device batch size 32 and accumulation 1. The same config is copied to four GPUs. Effective batch jumps from 32 to 128; the loss curve and number of optimizer steps per epoch change, and the comparison to the baseline is no longer controlled.

**After:** decide the target effective batch (32 in this example) and hold it constant. On four GPUs, use per-device batch 2 and accumulation 4: 2 × 4 GPUs × 4 = 32.

```python
from trl import SFTConfig

# 4 GPUs, per-device micro-batch 2, accumulate 4 -> effective batch 32
args = SFTConfig(
    per_device_train_batch_size=2,
    gradient_accumulation_steps=4,
)
```

## Implementation

Record the target effective batch and learning rate before the run. Solve memory pressure by lowering per-device batch and raising accumulation; solve GPU scaling by keeping the product fixed. Log the computed effective batch at startup. Accumulation increases wall-clock time because micro-batches run sequentially.

## Gotchas

- A fixed epoch count over a fixed dataset gives fewer optimizer steps when the effective batch grows, so the LR schedule sees fewer steps.
- Accumulation does not give exact bitwise equivalence to a large batch. Some trainers support token-weighted losses across devices; check `average_tokens_across_devices` and loss normalisation.
- Gradient clipping happens after accumulation; changing micro-batch count can change gradient norms if loss scaling differs.

## When NOT to Apply

- The model fits a large per-device batch and you do not need accumulation; adding it only slows training.
- Tasks where larger batches are known to hurt quality, such as small preference datasets; lowering the effective batch may be the right change.

## Verification

Print the effective batch at startup and confirm it matches the target across hardware changes. Compare optimizer steps per epoch and LR at selected steps with the baseline. Run a short training job at the same effective batch with and without accumulation and compare validation metrics and wall-clock time.
