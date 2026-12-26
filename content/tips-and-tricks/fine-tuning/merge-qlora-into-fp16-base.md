---
id: "merge-qlora-into-fp16-base"
title: "Merge QLoRA Adapters into a 16-Bit Base Model"
category: "production-gotchas"
tags:
  - "fine-tuning"
  - "quantization"
  - "training"
difficulty: "advanced"
impact: "high"
time_to_implement: "1 hour"
phase: "fine-tuning"
effort: "hours"
estimated_time: "~1 hour"
reversible: true
verification_status: community-reported
verified_by: "community-reported (official documentation checked 2026-12-26)"
applies_to:
  - "qlora-fine-tuning"
  - "adapter-merging"
gotchas:
  - "Merging the adapter into the quantized 4-bit base and requantizing introduces another rounding step; a PEFT issue reporter observed clear degradation, and the maintainer advised confirming quality after the merge."
  - "A merged 16-bit checkpoint can still behave differently from the adapter served on its 4-bit training base, so compare both paths on the same prompts before choosing one."
metrics: []
related_tips:
  - "use-qlora-to-fit-larger-models-on-one-gpu"
  - "version-datasets-and-adapters-together"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
source_url: "https://huggingface.co/docs/peft/main/en/conceptual_guides/lora"
enrichment_notes: "Checked PEFT LoRA merge docs on 2026-12-26. PEFT issue #3134 reports QLoRA merge degradation (2026-04-11: https://github.com/huggingface/peft/issues/3134). Independent Unsloth QLoRA guide (https://unsloth.ai/docs/get-started/fine-tuning-llms-guide/reduce-vram-usage/4-bit-qlora) merges into original 16-bit weights for best accuracy. No merge run."
---

## What & Why

QLoRA trains a LoRA adapter on top of a base model loaded in 4-bit precision. At merge time, `merge_and_unload()` adds the adapter delta to the base weights and returns a standalone model. If the base is still quantized, PEFT must dequantize each weight, add the delta, and re-quantize the result; that last rounding step can change generations. A PEFT issue reporter reported significant degradation after merging and re-quantizing to 4-bit in April 2026. The safer merge path loads the base in bf16 or fp16, attaches the adapter, merges there, and saves a 16-bit checkpoint. Quantize separately only if deployment needs it.

## Before / After

**Before:** the training script loads the base with `load_in_4bit=True`, trains the adapter, then calls `merge_and_unload()` on that same quantized model and saves the result. Evaluation on a small task set shows regressions compared with the adapter before merging.

**After:** discard the quantized training model, reload the original base in bf16, load the adapter, merge, save, and evaluate the merged checkpoint against the adapter-served baseline.

```python
from peft import PeftModel
from transformers import AutoModelForCausalLM, AutoTokenizer

base = AutoModelForCausalLM.from_pretrained(
    base_id, dtype=torch.bfloat16, device_map="auto"
)
model = PeftModel.from_pretrained(base, adapter_dir)
merged = model.merge_and_unload()  # returns a new model; not in place
merged.save_pretrained("merged-16bit")
AutoTokenizer.from_pretrained(adapter_dir).save_pretrained("merged-16bit")
```

## Implementation

Keep the adapter and the exact base revision. Load the base in bf16 or fp16, attach the adapter, call `merge_and_unload()`, save the returned model and tokenizer, and run a held-out evaluation that compares three serving paths: base plus adapter, merged on quantized base, and merged on 16-bit base. If you need 4-bit deployment, quantize the merged checkpoint separately and evaluate again.

## Gotchas

- `merge_and_unload()` is not in-place; assign its return value or you save an unmerged model.
- Merging into a 16-bit base that differs from the precision the adapter trained against can itself shift behaviour. A TRL discussion reported drift after serving a QLoRA adapter on an unquantized base; measure the target path.

## When NOT to Apply

- Serving adapters directly through vLLM multi-LoRA or PEFT without merging.
- Continuing training; keep the adapter separate until training is finished.

## Verification

Evaluate 100 or more held-out prompts across the serving paths and compare task score, format validity, and output length. Confirm logits or generation match between adapter-on-base and the intended merged path within tolerance. Check that the saved tokenizer, chat template, and generation config are present and that a vLLM or Transformers load of the merged directory succeeds.
