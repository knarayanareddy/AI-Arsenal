---
id: esser-2025-silq
title: 'SiLQ: Simple Large Language Model Quantization-Aware Training'
phase: inference-and-efficiency
venue: arxiv-preprint
year: 2025
authors:
  - Esser, S. K.
  - McKinstry, J. L.
  - Bablani, D.
  - Appuswamy, R.
  - Modha, D. S.
arxiv_id: '2507.16933'
arxiv_url: https://arxiv.org/abs/2507.16933
pdf_url: https://arxiv.org/pdf/2507.16933
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: 'A simple end-to-end QAT method that adds less than 0.1% to the total training budget and reports large gains over leading quantization methods on base and instruct models.'
key_contribution: 'Shows that straightforward quantization-aware training applied to activations, cache, and weights, with no extra operations beyond quantization, can outperform complex published quantization methods at negligible extra training cost.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - quantization
  - training
  - efficiency
  - llm
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: arXiv:2507.16933 abs/HTML. Independent: OpenAlex https://openalex.org/W4414877307 (3 citations) confirms indexing. Abstract-level review; no hands-on run."
---

## Overview

SiLQ is a quantization-aware training (QAT) approach for large language models. Its claim is simplicity: the method uses standard quantization operations and adds less than 0.1% to the total model training budget. The paper reports that this recipe outperforms leading published quantization methods on several modern benchmarks for both base and instruct model variants. It applies to activations, cache, and weights without introducing operations beyond quantization itself.

## Why it's in the Arsenal

- It is a strong baseline for the argument that continued QAT is often simpler and better than adding elaborate post-training compensation.
- The method is hardware-friendly by construction: no operations beyond quantization means fewer custom kernels and graph rewrites for inference accelerators.
- It fits between post-training methods such as `frantar-2022-gptq` and `lin-2023-awq`, and the scaling analysis in `chen-2025-qat-scaling-law`, which explains why QAT error behaves differently with model size and training tokens.

## Core Contribution

The paper contributes a simple end-to-end QAT procedure that quantizes activations, the KV cache, and weights during training. Its stated properties are: an added training cost below 0.1% of the total budget, generalization across model architectures, applicability to base and instruct models, and no additional operations in the model beyond quantization. Against leading published quantization methods, the authors report large margins on several modern benchmarks. The central engineering idea is to make QAT the default baseline and avoid special structures that complicate accelerator deployment.

## Key Results

- SiLQ adds less than 0.1% to the total model training budget while applying end-to-end quantization-aware training.
- The authors report it outperforms leading published quantization methods by large margins on several modern benchmarks, for both base and instruct model variants.
- It applies to activations, cache, and weights, and generalizes across different model architectures.
- It introduces no operations beyond quantization itself, which matters for compatibility with specialized inference accelerators.
- The abstract does not name the benchmarks, model sizes, precision formats, or baseline methods, and gives no numeric accuracy deltas.

## Methodology

SiLQ performs quantization-aware training over the full model rather than post-hoc rounding. During training, quantized activations, cached keys and values, and weights are used so the model adapts to the numerical format. The training schedule is designed so the quantization work adds less than 0.1% to the total training budget, making it practical as a continuation of pretraining rather than a separate long run. No auxiliary modules or extra operators are added, so the inference graph remains a standard quantized model. The paper evaluates both base and instruction-tuned variants on multiple benchmarks and compares against published quantization methods.

## Practical Applicability

If you control pretraining or continued pretraining and intend to deploy a quantized model, SiLQ argues for including QAT early instead of relying only on post-training quantization. It is especially relevant when the target accelerator supports the quantized operations directly and extra compensation layers would be costly. Because the method requires training resources, teams that only have a released checkpoint should start with PTQ methods and use SiLQ's result as a reason to budget QAT for the next training run. Ask for per-benchmark numbers and precision settings before committing to a deployment target.

## Limitations & Critiques

The abstract reports "large margins" and "several modern benchmarks" but gives no benchmark names, model sizes, bit-widths, or numeric results; without those, the claim cannot be compared with other quantization entries. No code repository is linked in the metadata, and no independent reproduction was identified as of 2026-12-26. QAT requires access to training infrastructure and a representative data mix; the abstract does not discuss data requirements, catastrophic forgetting, or how it handles instruction-tuned models when training data is limited. The statement that no operations beyond quantization are added is a deployment advantage, but it also means the method cannot recover accuracy through extra learned correction layers. Hardware support for quantized activations and cache remains a constraint, and results on one accelerator family may not transfer to another.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-26, and the arXiv record lists no code repository. Related catalog work includes `chen-2025-qat-scaling-law` for how QAT error scales with model size and tokens, `wang-2025-fp4-training` for FP4 training, and post-training methods `frantar-2022-gptq`, `lin-2023-awq`, and `xiao-2025-ptqtp`. Follow-up work could compare SiLQ under controlled training budgets against PTQ plus distillation, and across modern accelerator formats such as microscaling FP.

## Relation to the Arsenal

SiLQ sits in inference-and-efficiency with the quantization line: post-training entries `frantar-2022-gptq`, `lin-2023-awq`, `xiao-2022-smoothquant`, and `xiao-2025-ptqtp`, plus training-time entries `chen-2025-qat-scaling-law` and `wang-2025-fp4-training`. Its role is to represent the simple QAT baseline: minimal extra training budget and no inference-time structural additions. For format-specific deployment guidance, pair it with `zhang-2026-mxfp-ptq-benchmark`.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2507.16933)
- [arXiv](https://arxiv.org/abs/2507.16933) — abstract and metadata checked 2026-12-26.
