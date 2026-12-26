---
id: bitsandbytes
name: bitsandbytes
type: tool
job:
  - fine-tuning
  - production-serving
description: PyTorch library for 8-bit optimizers, LLM.int8(), and 4-bit QLoRA quantization for inference and training
url: https://github.com/bitsandbytes-foundation/bitsandbytes
cost_model: open-source
pricing_detail: MIT-licensed open-source library with no paid tier; hardware and model-provider costs are separate.
tags:
  - quantization
  - fine-tuning
  - inference
  - pytorch
  - efficiency
  - self-hosted
maturity: production
stack:
  - python
free_tier: true
free_tier_limits: MIT-licensed library; free to use without licence fees or usage limits.
self_hostable: true
open_source: true
source_url: https://github.com/bitsandbytes-foundation/bitsandbytes
docs_url: https://huggingface.co/docs/bitsandbytes/index
github_url: https://github.com/bitsandbytes-foundation/bitsandbytes
alternatives:
  - liger-kernel
  - peft
  - accelerate
  - torchtune
integrates_with:
  - peft
  - trl
  - accelerate
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: recommended
verdict_rationale: Default quantization layer for PyTorch and Hugging Face fine-tuning workflows; accelerator support and kernel builds are the main practical constraints.
status: active
phase: model-layer
audience:
  - production
  - research
best_when:
  - You are fine-tuning or running a PyTorch model with Transformers, PEFT, or TRL and need 4-bit or 8-bit memory savings.
  - You want QLoRA training with low-rank adapters on a quantized base model instead of full-precision fine-tuning.
avoid_when:
  - Your target hardware or Python environment lacks supported kernels or prebuilt wheels; verify platform support before standardising.
  - You need bit-exact outputs or have no tolerance for quantisation quality loss; benchmark accuracy on your task first.
version_tracked: null
enrichment_status: reviewed
enrichment_notes: 'Reviewed 2026-12-26: Hugging Face bitsandbytes docs, GitHub repo/LICENSE (MIT), ungh stats (8,580 stars, push 2026-12-14). Independent Belgavi.AI Lab comparison: https://aicassindra.com/blogs/quantization/bnb_vs_autoawq_vs_autogptq.html — LLM.int8() and backends. No GPU run.'
corresponding_project_entry: null
buzz_sources: []
---

## Overview

bitsandbytes is a PyTorch library for reducing the memory cost of large language models during training and inference. Its documentation describes three core features: 8-bit optimizers using block-wise quantization, LLM.int8() for 8-bit inference that handles outliers in 16-bit, and QLoRA for 4-bit fine-tuning with low-rank adapters. The library is MIT-licensed and is commonly used through Hugging Face Transformers, PEFT, TRL, and Accelerate.

## Why It's in the Arsenal

Quantization is often what makes a model fit on the GPUs a team actually has. bitsandbytes is the path of least resistance in the PyTorch ecosystem: a configuration object enables 4-bit or 8-bit loading, and QLoRA lets engineers fine-tune a large base model with a small adapter. It is a foundational building block for local inference and fine-tuning stacks, even when it is not the component users interact with directly.

## Key Features

- 8-bit optimizers with block-wise quantization for lower optimizer memory.
- LLM.int8() mixed-precision inference with outlier handling for large models.
- QLoRA 4-bit quantization with trainable low-rank adapters for memory-efficient fine-tuning.
- Hugging Face Transformers `BitsAndBytesConfig` integration and PEFT/TRL compatibility.
- MIT licence with community and foundation maintenance.

## Architecture / How It Works

bitsandbytes provides custom CUDA kernels and PyTorch modules that replace standard linear layers or optimizer states with quantized versions. LLM.int8() keeps most values in 8-bit and routes outlier dimensions through 16-bit matrix multiplication to limit quality loss. QLoRA stores the frozen base weights in 4-bit and trains small LoRA adapters in higher precision, adding adapter updates without updating the quantized weights. Optimizers use block-wise statistics to keep scaling factors local, avoiding a single outlier from distorting a whole tensor.

## Getting Started

Install the package and load a model in 4-bit with Transformers:

```bash
pip install bitsandbytes
```

```python
import torch
from transformers import AutoModelForCausalLM, BitsAndBytesConfig

bnb_config = BitsAndBytesConfig(
    load_in_4bit=True,
    bnb_4bit_quant_type="nf4",
    bnb_4bit_compute_dtype=torch.bfloat16,
)
model = AutoModelForCausalLM.from_pretrained(
    "<model-id>",
    quantization_config=bnb_config,
    device_map="auto",
)
```

For fine-tuning, add PEFT LoRA adapters and use TRL's trainer with the quantized model.

## Use Cases

1. **Single-GPU fine-tuning**: train a LoRA adapter on a quantized base model so a larger model fits in available VRAM.
2. **Local inference**: load a 4-bit or 8-bit model for evaluation, batch classification, or an offline assistant.
3. **Memory-constrained research**: run ablations across model sizes on fewer GPUs while tracking quality trade-offs.

## Strengths

- Broad integration with the Hugging Face stack makes adoption a configuration change rather than a new runtime.
- Three memory-saving techniques cover optimizers, inference, and training, not just one path.
- MIT licence and an established community make it easy to audit and adopt.

## Limitations / When NOT to Use

Quantisation changes model outputs; 4-bit QLoRA can lose quality versus full-precision tuning, so evaluate task accuracy rather than assuming bit-level equivalence. Kernel and platform support varies across GPU vendors, operating systems, and library versions, and installation can require native compilation. Quantised training adds PEFT/TRL complexity and can be slower per step than full precision. Version changes sometimes alter configuration names or defaults, so pin versions in reproducible training jobs.

## Integration Patterns

- Pair bitsandbytes with PEFT for QLoRA and TRL for the training loop; use Accelerate to manage device placement and mixed precision.
- Record quantisation settings (`bnb_4bit_quant_type`, compute dtype, double quantisation) in experiment metadata so runs are reproducible.
- Evaluate a quantised model on the same held-out tasks as the full-precision baseline before deploying it.
- Use `device_map="auto"` for single-node experiments, then move to a serving engine designed for quantised inference when throughput becomes the constraint.

## Resources

- [bitsandbytes documentation](https://huggingface.co/docs/bitsandbytes/index)
- [GitHub repository](https://github.com/bitsandbytes-foundation/bitsandbytes)
- [PEFT](https://github.com/huggingface/peft)

## Buzz & Reception

The GitHub repository showed 8,580 stars, MIT licensing, and a last push on 2026-12-14 via ungh.cc on 2026-12-26. The documentation lists the three quantisation features and integration approach. No GPU run or independent benchmark was verified for this entry.

---
*Last reviewed: 2026-12-26 by @repo-maintainer*
