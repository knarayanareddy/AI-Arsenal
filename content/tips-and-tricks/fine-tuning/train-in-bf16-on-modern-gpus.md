---
id: "train-in-bf16-on-modern-gpus"
title: "Use BF16 Training on Ampere-or-Newer GPUs"
category: "debugging-llm-apps"
tags:
  - "fine-tuning"
  - "training"
difficulty: "beginner"
impact: "medium"
time_to_implement: "10 minutes"
phase: "fine-tuning"
effort: "minutes"
estimated_time: "~10 minutes"
reversible: true
verification_status: community-reported
verified_by: "community-reported (official documentation checked 2026-12-26)"
applies_to:
  - "sft-fine-tuning"
  - "mixed-precision-training"
gotchas:
  - "BF16 is recommended for Ampere GPUs and newer; older GPUs that lack native BF16 support need fp16, so check hardware before changing the config."
  - "Mixed precision changes numerical behaviour; monitor loss, gradient norm, and NaN counts instead of assuming the run will match an fp32 baseline."
metrics: []
related_tips:
  - "start-with-a-low-learning-rate-and-few-epochs"
  - "evaluate-checkpoints-on-task-metrics-not-loss"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
source_url: "https://huggingface.co/docs/trl/speeding_up_training"
enrichment_notes: "Checked TRL Speeding Up Training docs on 2026-12-26: bf16=True on Ampere (A100, RTX 30xx) or newer, fp16=True on older GPUs. Independent PyTorch AMP docs (https://pytorch.org/docs/stable/amp.html) cover bfloat16 autocast. No training run."
---

## What & Why

Mixed-precision training keeps weights and computations in a lower-precision format where possible, reducing GPU memory and speeding up matrix operations. TRL's training guide recommends `bf16=True` for Ampere GPUs such as A100 and RTX 30-series or newer, and `fp16=True` for older GPUs. BF16 keeps an eight-bit exponent like FP32, which makes it less prone to overflow than FP16, while using fewer bits for the mantissa. The choice is hardware-dependent, not a universal upgrade.

## Before / After

**Before:** SFT runs in FP32 on an A100. Memory limits `per_device_train_batch_size`, throughput is low, and a 7B model plus optimizer state uses much of the GPU. Alternatively, the run forces FP16 on an older card where loss scaling is needed and intermittently hits overflows.

**After:** set `bf16=True` on Ampere-or-newer hardware and re-check memory, step time, and loss. A larger per-device batch may fit, or the same batch runs faster; the optimizer still keeps its own precision where the trainer chooses.

```python
from trl import SFTConfig

args = SFTConfig(
    bf16=True,
    per_device_train_batch_size=4,
    gradient_checkpointing=True,
)
```

## Implementation

Check `torch.cuda.is_bf16_supported()` on a training host before setting the flag. Start with the same effective batch size and learning rate as the baseline, log loss, gradient norm, and learning rate, and run evaluation after the first epoch. If memory frees up, decide explicitly whether to raise batch size and adjust accumulation to keep the effective batch fixed. On older hardware, follow the TRL guide and use `fp16=True` with loss scaling rather than forcing BF16.

## Gotchas

- Some operations still run in FP32; mixed precision saves memory, not a fixed percentage on every model.
- BF16 has fewer mantissa bits than FP16. Very small models or tasks sensitive to fine numeric differences should be compared against an FP32 baseline.
- A different precision may require re-tuning warmup or learning rate.

## When NOT to Apply

- Older GPUs without native BF16 support; use FP16 as TRL documents.
- CPU-only training where the flag is unsupported or slower.

## Verification

Confirm the trainer logs show `bf16` enabled and that step time and reserved GPU memory improve. Check loss curves for spikes or NaNs and compare validation metrics against the FP32 or FP16 baseline. If using multiple GPUs, confirm every device reports BF16 support before the full run.
