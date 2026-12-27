---
id: "set-fresh-lr-schedule-when-resuming"
title: "Set a Fresh LR Schedule When Resuming with New Data"
category: "debugging-llm-apps"
tags:
  - "fine-tuning"
  - "training"
difficulty: "intermediate"
impact: "medium"
time_to_implement: "20 minutes"
phase: "fine-tuning"
effort: "minutes"
estimated_time: "~20 minutes"
reversible: true
verification_status: community-reported
verified_by: "community-reported (official documentation checked 2026-12-26)"
applies_to:
  - "sft-fine-tuning"
  - "multi-stage-training"
gotchas:
  - "resume_from_checkpoint=True restores optimizer and scheduler state along with model weights; using it for a new dataset or changed effective batch resumes a schedule and momentum computed for the old run."
  - "Loading only adapter weights starts with fresh trainer state, which resets optimization but can destabilise early steps; check LR and loss after the warmup."
metrics: []
related_tips:
  - "start-with-a-low-learning-rate-and-few-epochs"
  - "version-datasets-and-adapters-together"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
source_url: "https://huggingface.co/docs/trl/sft_trainer"
enrichment_notes: "Checked 2026-12-26. TRL SFT Trainer docs: resume_from_checkpoint restores model, optimizer and scheduler states; a PeftModel loads into a new trainer (https://huggingface.co/docs/trl/sft_trainer). Fireworks checkpoint guide (https://docs.fireworks.ai/fine-tuning/training-api/cookbook/checkpoints) distinguishes DCP resume from weights-only adapter warm start. No training run."
---

## What & Why

TRL's `resume_from_checkpoint=True` is designed for an interrupted run: it restores the model, optimizer, and scheduler states from the saved checkpoint. That is correct when the data, batch size, and training plan are unchanged. It is the wrong control when you start a second stage on new data, change the effective batch, or load an adapter for a new task. The old scheduler continues from its previous progress, so a cosine schedule may already be at a tiny learning rate and a warmup may be skipped. Start a fresh run for a new stage and keep true resumption for crash recovery.

## Before / After

**Before:** stage 1 trains for two epochs to `out-stage1`. Stage 2 calls `trainer.train(resume_from_checkpoint="out-stage1/checkpoint-400")` on a new dataset. The scheduler resumes near the end of its decay and the learning rate barely moves; the new stage underfits.

**After:** stage 2 starts a new trainer pointing at the stage-1 adapter or model, with a fresh optimizer and scheduler, and sets its own steps and warmup. Crash recovery inside stage 2 still uses `resume_from_checkpoint=True`.

```python
# New stage: fresh scheduler/optimizer, initialized from the prior adapter
args = SFTConfig(
    output_dir="out-stage2",
    learning_rate=1e-4,
    warmup_steps=20,
    num_train_epochs=1,
)
# Load the stage-1 adapter as the starting model (peft_config or model path),
# and do not pass resume_from_checkpoint for this new stage.
```

## Implementation

Label checkpoints as full trainer checkpoints versus saved adapters or models. Full checkpoints contain optimizer and scheduler state; adapter directories usually do not. For a new stage, load the prior adapter or merged model into a new trainer with a new `output_dir` and schedule. For a preemption, use the full checkpoint with matching data and batch settings. Log `global_step` and the initial learning rate at start.

## Gotchas

- Resuming from a full checkpoint with a different data length or batch size misaligns the scheduler's planned steps. Treat it as a new run.
- Starting a new run from an adapter with a fresh warmup can cause an initial loss jump; compare against continuing with a lower LR.

## When NOT to Apply

- Recovering an interrupted run where data, batch size, and schedule are unchanged; use true checkpoint resumption there.
- Warm-starting a new task where literature or prior experiments show that carrying optimizer state is required.

## Verification

At stage 2 step zero, log the learning rate and confirm it matches the new warmup schedule, not the end of stage 1. Compare stage-2 loss and held-out task metrics with a resumed run. For crash recovery, confirm global step, optimizer state, and LR match the saved checkpoint.
