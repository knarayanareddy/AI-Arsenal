---
id: zhang-2025-spargeattention
title: 'SpargeAttention: Accurate and Training-free Sparse Attention Accelerating Any Model Inference'
phase: architectures
venue: icml
year: 2025
authors:
  - Zhang, J.
  - Xiang, C.
  - Huang, H.
  - Wei, J.
  - Xi, H.
  - et al.
arxiv_id: '2502.18137'
arxiv_url: https://arxiv.org/abs/2502.18137
pdf_url: https://arxiv.org/pdf/2502.18137
code_url: https://github.com/thu-ml/SpargeAttn
venue_url: null
practical_applicability: high
reproduction_status: code-available
result_status: current
has_code: true
tldr: 'SpargeAttn applies a two-stage online filter and softmax-aware quantization to sparse attention without retraining, and reports end-to-end speedups on language, image, and video models without losing their metrics.'
key_contribution: 'Builds a training-free sparse-plus-quantized attention operator with a fast attention-map predictor followed by an online softmax-aware filter that skips matrix multiplications across diverse model families.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - attention
  - inference
  - efficiency
  - quantization
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: checked arXiv:2502.18137 metadata/abstract via arXiv API; abs page HTTP 200; code repository HTTP 200. ICML 2025 per arXiv journal reference. Abstract and metadata checked; no hands-on test. Independent: OpenAlex record https://openalex.org/W4414800357 lists 340 citations; title matched."
---

## Overview

SpargeAttention, also written SpargeAttn, is a training-free sparse attention implementation intended to speed up inference on models that were trained with dense attention. It uses a two-stage online filter: a fast predictor estimates the attention map so some matrix multiplications can be skipped, and a softmax-aware filter removes more work without adding a separate overhead pass. The paper evaluates it on language, image, and video generation models rather than on a single architecture.

## Why it's in the Arsenal

- Most sparse-attention papers change the model architecture and therefore need pretraining or continued training; SpargeAttn targets the common engineering case of accelerating an existing checkpoint.
- It is one of the few entries here with a public implementation and an ICML 2025 record, which makes it easier to inspect than a kernel described only in an abstract.
- It is a useful complement to `yuan-2025-native-sparse-attention`: NSA co-designs sparsity during pretraining, while SpargeAttn asks how much can be skipped at inference time without touching weights.

## Core Contribution

The core operator combines sparse attention with quantization. In the first stage, a lightweight predictor identifies attention entries that are likely to contribute little, allowing the kernel to skip matrix multiplications before materializing the full attention matrix. In the second stage, an online softmax-aware filter makes additional skip decisions inside the attention computation while preserving the normalization required for softmax. The paper's claim is universality across model families, not just speed on one language model.

## Key Results

- The authors report significant acceleration across language, image, and video generation models without sacrificing end-to-end metrics.
- The method is training-free: it changes the attention implementation rather than requiring a new pretraining run or architecture-specific fine-tune.
- The implementation combines sparsity with quantization in a single attention path, so skipped work is not the only source of savings.
- The abstract does not list per-model speedup ratios, resolution settings, or benchmark scores; those figures require the full paper and the repository's benchmark scripts.

## Methodology

The kernel first runs a cheap predictor over query-key blocks to estimate which regions of the attention map can be ignored. The second stage applies a softmax-aware online filter that tracks the running normalization statistics needed for accurate attention, so pruning entries does not require a separate full pass. Sparsity skips matrix multiplications, and quantization reduces the cost of the remaining ones. The public repository provides the CUDA implementation and examples, which is the practical route to reproducing and tuning block thresholds on a target model.

## Practical Applicability

If you serve an existing language, image, or video model and the attention kernel is a measured bottleneck, SpargeAttn is worth benchmarking as a drop-in inference optimization before considering architectural change. Start with the repository's model integrations, measure end-to-end latency and output quality on your own prompts, and keep a dense-attention fallback for requests where quality regresses. If you are pretraining a new long-context model, compare it with trainable schemes such as NSA rather than assuming a training-free filter is sufficient.

## Limitations & Critiques

The abstract reports that end-to-end metrics are preserved but gives no numeric quality deltas or speedup ranges, so task-specific regressions cannot be ruled out from the summary. Evaluation across "diverse models" is not the same as an independent replication, and no third-party production deployment was identified as of 2026-12-26. Sparse and quantized attention can interact badly with long-context retrieval, low-bit KV caches, and other serving optimizations; the predictor threshold is also an extra tuning knob whose calibration cost is not described here. The code repository reduces but does not eliminate these risks, because kernel correctness and speed still depend on GPU generation and batch shape.

## Reproductions & Follow-up Work

The official code is available at https://github.com/thu-ml/SpargeAttn, which we verified returns HTTP 200 on 2026-12-26; this makes the paper's implementation inspectable, but no independent reproduction was identified in the metadata we checked. Follow-up work may extend the operator to new attention variants and GPU generations; check the repository for supported models before treating the ICML 2025 results as current for a newer architecture.

## Relation to the Arsenal

SpargeAttention sits beside training-time sparse attention in `yuan-2025-native-sparse-attention` and `lai-2026-minimax-sparse-attention`, and beside quantization entries in `inference-and-efficiency` such as `frantar-2022-gptq` and `lin-2023-awq`. The distinction is scope: this paper optimizes an inference kernel for existing checkpoints, while those works alter the model or its numeric format. It also relates to serving-system papers where sparse kernels must compose with paged KV caches and batching.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2502.18137)
- [arXiv](https://arxiv.org/abs/2502.18137) — abstract and metadata checked 2026-12-26.
- [Official Code](https://github.com/thu-ml/SpargeAttn) — repository checked 2026-12-26.
