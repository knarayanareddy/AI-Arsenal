---
id: "check-general-text-drift-after-merging-a-lora-adapter"
title: "Test General-Text Drift After Merging a LoRA Adapter"
category: "debugging-llm-apps"
tags:
  - fine-tuning
  - evaluation
  - alignment
  - efficiency
difficulty: "intermediate"
impact: "high"
time_to_implement: "3 hours"
phase: fine-tuning
effort: hours
estimated_time: "~3 hours"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - lora-fine-tuning
  - post-merge-evaluation
  - adapter-release
gotchas:
  - "The adapter can look good in training loss while general reasoning, instruction following, or safety alignment drifts after merging."
  - "A repair filter needs covariances from both domain and general text; tuning on domain data alone can erase the repair or hurt task accuracy."
  - "Merged and unmerged adapters can behave differently; measure the exact artifact you will deploy."
source_url: https://arxiv.org/abs/2612.31817
related_tips:
  - merge-qlora-into-fp16-base
  - test-for-regressions-outside-the-tuned-task
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Read arXiv:2612.31817 (Post-Hoc Repair of LoRA Fine-Tuning Drift, posted 2026-12-19) on 2026-12-28: abs page and abstract checked. KL and safety-restoration figures are author-reported; no hands-on run."
---
## What & Why

LoRA adapters are small, but they can still move a model away from general behaviour. The paper *From Weight-Space Surgery to Contrastive Filtering* (arXiv:2612.31817, posted 2026-12-19) reports that LoRA fine-tuning for domain tasks can harm general reasoning, instruction following, and safety alignment. Its Contrastive Covariance Filtering (CCF) method uses domain and general activation covariances from a single forward pass to compute a closed-form filter on the LoRA input factor. The paper reports up to 94% lower general-text KL drift, up to 93% less WikiText-2 forgetting on math, and HEx-PHI alignment restored from 46.7% to 95.3%. The practical tip is to make those checks a release gate for any LoRA adapter.

## Before / After

**Before:**

```text
Train LoRA on domain data -> check task accuracy -> merge and deploy.
```

**After:**

```text
Train LoRA -> merge into the exact deployment precision ->
score task accuracy, general-text KL drift, and a safety/instruction suite
against the base model -> investigate or repair before deploy.
```

## Implementation

Hold out a general-text sample and a small general instruction or safety suite before training. After merging the adapter, run the base model and the merged model on the same prompts and sampling settings. Report task accuracy, general-text KL or perplexity drift, and instruction/safety pass rates. If drift is material, inspect domain-versus-general activation covariances and test a covariance-based filter, or lower the rank; then rerun all checks on the repaired artifact.

## Gotchas

- CCF requires calibration data from both domain and general text; using one distribution can hide drift or damage the task.
- Base weights, merge precision, and tokenizer must match the deployed artifact; compare the merged model, not the training checkpoint alone.
- A repair can trade some domain accuracy for retention; keep task scores in the same table.

## When NOT to Apply

- Full fine-tuning runs where the LoRA-specific merge and filter path does not apply.
- A narrow adapter with no requirement to preserve broad capabilities, where domain accuracy is the only target.

## Verification

Report task accuracy, general-text drift, and safety or instruction pass rates for base, merged adapter, and repaired adapter. Check whether the chosen repair lowers drift without a task regression, and archive the evaluation inputs so the comparison can be repeated.

---
*Last reviewed: 2026-12-28 by repo-maintainer*
