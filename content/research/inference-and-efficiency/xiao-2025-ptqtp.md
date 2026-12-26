---
id: xiao-2025-ptqtp
title: 'PTQTP: Post-Training Quantization to Trit-Planes for Large Language Models'
phase: inference-and-efficiency
venue: arxiv-preprint
year: 2025
authors:
  - Xiao, H.
  - Yang, R.
  - Yang, Q.
  - Xu, W.
  - Li, Z.
  - et al.
arxiv_id: '2509.16989'
arxiv_url: https://arxiv.org/abs/2509.16989
pdf_url: https://arxiv.org/pdf/2509.16989
code_url: https://github.com/HeXiao-55/PTQTP
venue_url: null
practical_applicability: medium
reproduction_status: code-available
result_status: current
has_code: true
tldr: 'Decomposes LLM weights into two ternary trit-planes for multiplication-free inference; PTQTP reports sub-4-bit PTQ quality rivaling 1.58-bit QAT while quantizing in about an hour.'
key_contribution: 'Structurally decomposes weight matrices into dual ternary trit-planes plus continuous scales via progressive approximation, giving model-agnostic sub-4-bit post-training quantization without mixed-precision overhead.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - quantization
  - inference
  - efficiency
  - llm
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: arXiv:2509.16989 abs/HTML, code https://github.com/HeXiao-55/PTQTP. Independent: OpenAlex https://openalex.org/W4415253956 (20 citations) confirms indexing. Abstract-level review; no hands-on run."
---

## Overview

PTQTP is a post-training quantization method for large language models that decomposes weight matrices into two ternary trit-planes with entries in {-1, 0, 1}, plus continuous scale factors. The decomposition aims for multiplication-free additive inference: weights are split into a discrete topology (the trit-planes) and continuous magnitude (scales). The paper reports comparisons with sub-4-bit post-training quantization methods and with 1.58-bit quantization-aware training, and provides code.

## Why it's in the Arsenal

- It sits between very-low-bit PTQ and quantization-aware training: the goal is QAT-class accuracy with single-hour post-training quantization instead of multi-GPU-day training.
- The trit-plane decomposition uses uniform ternary operations and avoids mixed-precision overhead, which matters for actual deployment kernels.
- It is a useful contrast to rotation-based 2-bit methods such as `xu-2025-butterflyquant` and to scaling-law work in `chen-2025-qat-scaling-law`, since PTQTP trades training for a structured discrete weight representation.

## Core Contribution

PTQTP decomposes each weight matrix into dual ternary trit-planes, `{-1, 0, 1}` values that support additive multiplication-free inference, and continuous magnitude scales. The paper contributes a progressive approximation algorithm intended to preserve global weight consistency, a model-agnostic quantization pipeline that requires no architecture modification, and uniform ternary operations that eliminate mixed-precision overhead. Together these aim to deliver high-fidelity sparse approximation at extremely low bit-width without quantization-aware training.

## Key Results

- On LLaMA3.x and Qwen3 models from 0.6B to 70B parameters, PTQTP is reported to outperform sub-4-bit PTQ methods on language, mathematical, and coding reasoning tasks.
- The authors report that PTQTP rivals the 1.58-bit QAT performance while requiring about a single hour of quantization, compared with 10–14 GPU days for training-based methods.
- End-to-end inference is reported as 4.63x faster than an FP16 baseline model.
- The abstract does not list per-model benchmark scores, calibration set size, or GPU hardware used for the 4.63x speedup; the 1.58-bit QAT comparison also lacks an explicit baseline name.

## Methodology

Each weight matrix is factored into two ternary planes and a continuous scale. A progressive approximation algorithm chooses the discrete planes so the composite approximates the original weights while preserving global consistency; scale factors carry magnitude. Because the trit values are uniform, inference can use additive operations instead of floating-point multiplications, and there is no mixed-precision path to schedule. The pipeline is post-training: it runs after the model is trained, with no architecture modification. The authors evaluate LLaMA3.x and Qwen3 models from 0.6B to 70B on reasoning and coding tasks and report quantization time and end-to-end inference speed. The repository is public.

## Practical Applicability

If you want very low-bit LLM weights but cannot afford QAT's GPU-day budget, PTQTP is a candidate to test on your model family, especially if a multiplication-free additive kernel fits your target hardware. Run the repository's calibration and evaluation on your own model, measure accuracy on your task mix, and inspect whether the kernel supports your GPU; the reported 4.63x FP16 speedup is a best-case claim. Compare against an AWQ or GPTQ baseline at a realistic bit-width and batch size, and check that the trit-plane decoding path is actually used end-to-end rather than only in a microbenchmark.

## Limitations & Critiques

The abstract claims superiority over sub-4-bit PTQ and parity with 1.58-bit QAT but provides no numeric benchmark table, model-level deltas, calibration budget, or hardware name; those details are required to judge whether the tradeoff fits a specific deployment. No independent reproduction was identified as of 2026-12-26, although the code repository returned HTTP 200; repository contents and kernel correctness were not audited for this entry. Performance on 70B models and on long-context or multimodal workloads is not broken out in the abstract. "Multiplication-free" ternary inference still needs optimized kernels to beat well-tuned FP16 and 4-bit baselines; without such kernels, the additive representation can lose on wall-clock time. The 10–14 GPU-day QAT comparison also depends on the baseline training recipe.

## Reproductions & Follow-up Work

The code repository is at https://github.com/HeXiao-55/PTQTP and returned HTTP 200 on 2026-12-26; the arXiv comment says the paper is under review. No independent reproduction was identified in the metadata checked. Related catalog work includes `frantar-2022-gptq` and `lin-2023-awq` for post-training quantization baselines, `xu-2025-butterflyquant` for rotation-based ultra-low-bit quantization, and `chen-2025-qat-scaling-law` for the QAT scaling perspective. Replicating PTQTP requires reproducing the dual trit-plane approximation and testing end-to-end kernel speed.

## Relation to the Arsenal

PTQTP sits in inference-and-efficiency with `frantar-2022-gptq`, `lin-2023-awq`, `xu-2025-butterflyquant`, and `chen-2025-qat-scaling-law`. Its distinguishing position is post-training quantization to a ternary representation intended to rival QAT. For training-time quantization, compare `esser-2025-silq` and `wang-2025-fp4-training`; for evaluation under microscaling formats, see `zhang-2026-mxfp-ptq-benchmark`. The contribution is a weight-format and quantization recipe, not a new attention or serving architecture.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2509.16989)
- [arXiv](https://arxiv.org/abs/2509.16989) — abstract and metadata checked 2026-12-26.
- [Official Code](https://github.com/HeXiao-55/PTQTP) — repository checked 2026-12-26.
