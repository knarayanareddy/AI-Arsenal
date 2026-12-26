---
id: wang-2026-sparsedecoding
title: 'SparseDecoding: Decoding-Aware Pruning for Accurate and Efficient LLM Inference'
phase: inference-and-efficiency
venue: arxiv-preprint
year: 2026
authors:
  - Wang, Q.
  - Niu, X.
  - Su, M.
  - Zhao, S.
  - et al.
arxiv_id: '2610.12327'
arxiv_url: https://arxiv.org/abs/2610.12327
pdf_url: https://arxiv.org/pdf/2610.12327
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: Prunes LLMs using calibration matrices from dense autoregressive decoding rather than pre-collected text, plus an N:M sparse matrix-vector kernel; on Llama and Qwen models it reports up to 1.48x wall-clock decoding speedup on A100.
key_contribution: Aligns Hessian-based pruning with the decoding activation distribution by collecting layer-wise activations during dense autoregressive generation and excluding prefill, and adds an N:M sparse matrix-vector kernel with bitmask indexing and fixed-step traversal.
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - inference
  - efficiency
  - llm
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the arXiv record and the linked venue or third-party index page; title, authors, venue, code and reproduction fields checked. Abstract-level check only; no full-paper reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## Overview

LLM decoding is memory-bound, so layer-wise training-free pruning guided by the Hessian is a common way to cut latency by reading fewer nonzero parameters. SparseDecoding observes a distribution shift in this line of work: the Hessian is usually computed on pre-collected natural sequences, while decoding feeds the model its own generated tokens. That mismatch makes decoding activations deviate from those used for pruning, hurting accuracy. Existing methods also focus on sparse matrix-matrix multiplication rather than the sparse matrix-vector operations that dominate decoding.

## Why it's in the Arsenal

- It identifies a concrete calibration bug in Hessian-based decoding pruning: text calibration and generated-token calibration are different distributions.
- The paper pairs the algorithmic change with an N:M SpMV kernel, which is the operation that actually determines decoding speed.

## Core Contribution

SparseDecoding has two axes. Algorithmically, it builds calibration matrices from layer-wise activations collected during the dense model's autoregressive generation, excluding prefill, so the pruning objective matches decoding activations. On the systems side, it develops an optimized N:M sparse matrix-vector kernel with bitmask indexing and fixed-step traversal, targeting the memory-bound SpMV operations that dominate decoding rather than only SpMM.

## Key Results

- On Llama-3.1-8B, Llama-3.3-70B and Qwen3-14B/32B, SparseDecoding consistently outperformed standard fixed-text calibration on long-form generation benchmarks, according to the abstract.
- It achieved up to 1.48x end-to-end wall-clock decoding speedup on A100 GPUs.
- The method is training-free and layer-wise, and its kernel specifically accelerates N:M sparse matrix-vector multiplication with bitmask indexing and fixed-step traversal.

## Methodology

The authors collect layer-wise activations while the dense model generates tokens autoregressively, leaving out the prefill phase, and use them to construct calibration matrices for Hessian-guided layer-wise pruning. They implement an N:M SpMV kernel with bitmask indexing and fixed-step traversal. Evaluation covers four representative Llama and Qwen models on long-form generation, comparing accuracy against fixed-text calibration and measuring end-to-end wall-clock decoding speed on A100 GPUs.

## Practical Applicability

If you prune LLMs for decoding latency, calibrate on generated tokens rather than only on natural text, and check whether your kernel actually accelerates SpMV. The reported gains depend on GPU generation and batch regime; benchmark on your target GPU and sequence-length distribution. The method is training-free, so it can be added to an inference pipeline without retraining the model.

## Limitations & Critiques

The evaluation is limited to four models and A100 GPUs, and the abstract does not report accuracy deltas or performance on short generations. N:M sparsity requires hardware or kernel support and can interact with other serving optimizations such as quantization and paged attention. No code link was listed in the arXiv metadata checked on 2026-12-25, and no independent reproduction was identified.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-25. The arXiv record lists no code repository; replicating the speedup requires re-implementing the calibration loop and the N:M SpMV kernel on the target hardware.

## Relation to the Arsenal

SparseDecoding sits beside quantization and pruning work in inference-and-efficiency. It also relates to serving-system papers such as TokenRouter and MARS, where kernel-level savings must survive end-to-end deployment measurements.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2610.12327)
- [arXiv](https://arxiv.org/abs/2610.12327) — abstract and submission history checked 2026-12-25.
- [Hugging Face Papers discussion](https://huggingface.co/papers/2610.12327)
