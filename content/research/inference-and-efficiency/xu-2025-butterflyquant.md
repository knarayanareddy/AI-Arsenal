---
id: xu-2025-butterflyquant
title: 'ButterflyQuant: Ultra-low-bit LLM Quantization through Learnable Orthogonal Butterfly Transforms'
phase: inference-and-efficiency
venue: arxiv-preprint
year: 2025
authors:
  - Xu, B.
  - Dong, Z.
  - Elachqar, O.
  - Shang, Y.
arxiv_id: '2509.09679'
arxiv_url: https://arxiv.org/abs/2509.09679
pdf_url: https://arxiv.org/pdf/2509.09679
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: 'Replaces fixed Hadamard rotations before 2-bit quantization with learnable orthogonal butterfly transforms that adapt per layer, using 128 calibration samples and minutes of single-GPU training.'
key_contribution: 'Parameterizes orthogonal rotations as continuous Givens-angle butterfly transforms, enabling gradient-based, layer-adaptive outlier suppression with O(n log n) cost and guaranteed orthogonality.'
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
enrichment_notes: "Reviewed 2026-12-26. Official: arXiv:2509.09679 abs/HTML. Independent: Emergent Mind analysis of ButterflyQuant's rotations and 2-bit results (https://www.emergentmind.com/papers/2509.09679) and OpenAlex https://openalex.org/W7081565578 (17 citations). Abstract-level review; no hands-on run."
---

## Overview

ButterflyQuant targets extreme low-bit (2-bit) quantization of large language models, where outliers in activations cause severe quality loss. Rotation-based methods such as QuIP and QuaRot apply orthogonal transforms before quantization, but usually with fixed Hadamard matrices that cannot adapt to each layer's weight distribution. ButterflyQuant replaces those fixed rotations with learnable butterfly transforms parameterized by continuous Givens rotation angles. The authors report fast calibration on a single GPU using 128 samples.

## Why it's in the Arsenal

- It makes the rotation before quantization trainable while keeping exact orthogonality, which is a different lever from scale optimization in GPTQ or AWQ.
- The layer-adaptive point — different transformer layers have different outlier patterns — is a useful diagnostic for quantization engineers.
- It addresses the 2-bit regime where post-training methods struggle most, complementing lower-bit training approaches such as `esser-2025-silq` and `wang-2025-fp4-training`.

## Core Contribution

ButterflyQuant identifies that Hadamard matrices, while optimal in worst-case coherence, are fixed and non-differentiable, so they cannot adapt to layer-specific outlier distributions. It instead uses butterfly transforms parameterized by continuous Givens rotation angles, which are differentiable and orthogonal by construction. The parameterization has O(n log n) computational complexity and n log n / 2 learnable parameters. The authors add a uniformity regularization on post-transformation activations to make them easier to quantize. Learning the rotations requires only 128 calibration samples and, according to the abstract, converges within minutes on one GPU.

## Key Results

- ButterflyQuant uses learnable orthogonal butterfly transforms with continuous Givens angles, guaranteeing orthogonality while allowing gradient-based optimization of rotations.
- The transform costs O(n log n) with n log n / 2 learnable parameters, and calibration uses 128 samples on a single GPU.
- The authors argue layer-adaptive rotations suppress activation outliers better than fixed one-size-fits-all Hadamard transforms for 2-bit quantization.
- The abstract reports no weight-only or weight-activation perplexity numbers, model sizes, or comparison table; the quality gain over QuIP and QuaRot cannot be quantified from the summary.

## Methodology

An orthogonal rotation can be absorbed into weights and activations by computational invariance, reducing activation outliers before rounding. Classical methods use fixed Hadamard matrices. ButterflyQuant constructs an orthogonal transform as a product of butterfly stages with learnable Givens angles, so gradients can update the rotation while orthogonality holds by construction. A uniformity regularizer pushes post-rotation activations toward a smoother distribution. The calibration step optimizes the angles on a small sample (128 examples) and is reported to take minutes on one GPU. The paper evaluates 2-bit quantization conceptually; specific models and benchmark tables are in the full text.

## Practical Applicability

If you are pushing LLM quantization to 2 bits and already use rotations, learnable per-layer butterfly transforms are a plausible improvement to test during calibration, especially when a fixed Hadamard rotation leaves layer-specific outliers. The low calibration cost (128 samples, minutes on one GPU) makes experimentation cheap. However, no code is linked and the abstract gives no accuracy numbers, so plan to reproduce the transform and evaluation before relying on it. For 4-bit weight-only serving, well-established GPTQ or AWQ baselines may already be sufficient; start here only when activation outliers are the limiting factor.

## Limitations & Critiques

The abstract provides no quantitative results — no perplexity, accuracy, or downstream benchmark scores — so the claimed advantage over fixed Hadamard rotations is not measurable from the metadata. No code repository is linked, and no independent reproduction was identified as of 2026-12-26. The method optimizes rotations during quantization; the learnable transform must be fused into kernels to capture inference savings, and the abstract does not report wall-clock decoding throughput. The 128-sample calibration could under-represent long-tail activations in domains different from the calibration corpus, and 2-bit quantization remains sensitive to model architecture and activation distribution. The uniformity regularizer adds a hyperparameter with no reported sensitivity study in the abstract. Comparisons are with rotation-based methods such as QuIP and QuaRot; other 2-bit approaches that combine rotations with error compensation may behave differently.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-26, and the arXiv record lists no code repository. Related catalog entries include `frantar-2022-gptq` and `lin-2023-awq` for post-training weight quantization baselines, `xiao-2022-smoothquant` for activation-outlier migration, and `xiao-2025-ptqtp` for an alternative ternary ultra-low-bit format. Replication requires implementing the butterfly transform, calibration loop, and uniformity regularizer before running 2-bit evaluations.

## Relation to the Arsenal

ButterflyQuant sits in inference-and-efficiency with `frantar-2022-gptq`, `lin-2023-awq`, `xiao-2022-smoothquant`, and `xiao-2025-ptqtp`. Its distinct axis is making the orthogonal rotation itself learnable per layer. For the training alternative to post-training 2-bit quantization, compare `esser-2025-silq`; for a systematic evaluation of low-precision formats, see `zhang-2026-mxfp-ptq-benchmark`. The paper does not change the model architecture; its gains, if any, come from better calibration of the quantization transform.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2509.09679)
- [arXiv](https://arxiv.org/abs/2509.09679) — abstract and metadata checked 2026-12-26.
