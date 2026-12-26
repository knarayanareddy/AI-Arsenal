---
id: "use-all-linear-lora-targets"
title: "Use All-Linear LoRA Targets with Dropout"
category: "debugging-llm-apps"
tags:
  - "fine-tuning"
  - "training"
  - "efficiency"
difficulty: "intermediate"
impact: "medium"
time_to_implement: "15 minutes"
phase: "fine-tuning"
effort: "minutes"
estimated_time: "~15 minutes"
reversible: true
verification_status: community-reported
verified_by: "community-reported (official documentation checked 2026-12-26)"
applies_to:
  - "lora-fine-tuning"
  - "peft"
gotchas:
  - "target_modules='all-linear' selects every linear or Conv1D module (output layer excluded for PreTrainedModel), which increases adapter size and trainable parameters compared with attention-only defaults."
  - "LoraConfig lora_dropout applies to the LoRA path only; it does not regularise the frozen base weights, so it is not a substitute for held-out evaluation."
metrics: []
related_tips:
  - "start-with-lora-before-full-fine-tuning"
  - "use-qlora-to-fit-larger-models-on-one-gpu"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
source_url: "https://huggingface.co/docs/peft/main/en/package_reference/lora"
enrichment_notes: "Checked PEFT LoRA reference and conceptual guide on 2026-12-26: target_modules='all-linear' covers linear/Conv1D except output layer; lora_dropout; merge_and_unload. Independent LoRA paper (https://arxiv.org/abs/2106.09685) introduces low-rank adaptation across attention and linear layers. No training run."
---

## What & Why

PEFT's default LoRA target modules follow the model architecture and often cover only attention query and value projections. The QLoRA paper and PEFT docs describe `target_modules="all-linear"` as the way to add adapters to all linear layers like the QLoRA recipe, excluding the output layer for standard `PreTrainedModel` classes. Adding the MLP projections gives the adapter more places to represent task changes, at the cost of more trainable parameters. `lora_dropout` adds dropout to the adapter path; typical values in the TRL PEFT guide are 0.05 to 0.1.

## Before / After

**Before:** `LoraConfig(r=16, lora_alpha=32)` relies on the default target modules for the architecture, which may be only `q_proj` and `v_proj`. The adapter has fewer trainable parameters and cannot adjust the MLP blocks where much of the task-specific transformation may live.

**After:** set `target_modules="all-linear"` and an explicit dropout value. The adapter covers attention and MLP projections; inspect the printed parameter count and module names before training.

```python
from peft import LoraConfig

peft_config = LoraConfig(
    r=16,
    lora_alpha=32,
    lora_dropout=0.05,
    target_modules="all-linear",
    task_type="CAUSAL_LM",
)
```

## Implementation

Use the PEFT/TRL integration for your trainer, print trainable parameters, and list the module names that received adapters. Compare one run with the default target set at the same rank and training steps. If the model needs new tokens or a changed output head, add those modules with `modules_to_save`; `all-linear` does not train newly initialised heads by itself. Save the adapter with its base revision.

## Gotchas

- `all-linear` can adapt projection layers in multimodal connectors or other modules you did not intend. Inspect names and exclude modules when needed.
- Setting `lora_alpha` without checking the scaling (`alpha/r`) changes effective update magnitude; changing rank and alpha together alters training beyond adding capacity.
- A higher rank is not automatically better. Compare validation results and adapter size; task data volume can limit what extra parameters learn.

## When NOT to Apply

- Tight VRAM or adapter-size limits where attention-only adapters already meet the quality bar.
- Architectures where module names are unusual or `all-linear` errors; specify the target list manually instead.

## Verification

Print trainable parameters for default and all-linear configurations at the same rank, and confirm the expected projection modules appear in the adapter. Evaluate both adapters on the same held-out set with matched training steps and learning rate. Keep the configuration that wins on task metrics and record trainable-parameter count and training memory.
