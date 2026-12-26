---
id: chen-2026-rfs-quantization
title: Quantization Everywhere with Rotated Fourier Surrogate
phase: inference-and-efficiency
venue: arxiv-preprint
year: 2026
authors:
  - Chen, T.
  - Chen, S.
  - Qu, X.
  - Zhao, D.
  - et al.
arxiv_id: '2612.00568'
arxiv_url: https://arxiv.org/abs/2612.00568
pdf_url: https://arxiv.org/pdf/2612.00568
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: Replaces the straight-through estimator's identity gradient with a Rotated Fourier Surrogate that reflects quantization's structure; across integer/float, weight/activation and QAT/distillation/PTQ settings it improves on strong quantization baselines.
key_contribution: Introduces a unified, plug-and-play gradient estimator for quantization with theoretical guarantees for well-conditioned gradients and an optimized kernel with negligible overhead, rather than discarding the quantizer's derivative as STE does.
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - inference
  - efficiency
  - quantization
  - training
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the arXiv record and the linked venue or third-party index page; title, authors, venue, code and reproduction fields checked. Abstract-level check only; no full-paper reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## Overview

Quantization is a core tool for efficient neural-network deployment, but its optimization overwhelmingly relies on the Straight-Through Estimator (STE). STE replaces the quantization operator's derivative with an identity mapping, discarding its structure and creating a mismatch between forward and backward passes that can limit quantized model quality. Rotated Fourier Surrogate (RFS) introduces a gradient estimator that reflects quantization's structure while remaining stable and cheap.

## Why it's in the Arsenal

- It questions a default component in almost every quantization-aware training stack, and the proposed estimator is designed to be plug-and-play rather than tied to one quantization scheme.
- The evaluation spans integer and floating-point, weight and activation, and training, distillation and post-training quantization, making it relevant across model types.

## Core Contribution

RFS extends STE with a principled gradient estimator that analytically reflects the quantization operator while remaining stable and computationally efficient. The authors provide theoretical guarantees for well-conditioned gradients and favourable optimization properties. They also supply an optimized kernel that keeps computational overhead negligible, and position the method as a unified surrogate across quantization paradigms rather than a specialised fix for one format. Experiments compare the estimator against strong quantization baselines across model architectures and training regimes, including benchmark metrics on reasoning and classification tasks.

## Key Results

- RFS was evaluated across integer and floating-point quantization, weight and activation quantization, quantization-aware training, quantization-aware distillation and post-training quantization.
- Experiments covered large language models, diffusion language models, vision transformers and convolutional neural networks, and applications including generative recommendation, image classification, pre-training and reasoning post-training.
- Across these settings the authors report consistent improvements over strong state-of-the-art quantization baselines, with negligible computational overhead from the optimized kernel.

## Methodology

The paper defines the Rotated Fourier Surrogate as a gradient estimator for the quantization operator, analyses its gradient conditioning and optimization properties, and implements an optimized kernel. Evaluation sweeps quantization formats (integer and floating point), weight versus activation quantization, optimization regimes (QAT, quantization-aware distillation, PTQ), model architectures and downstream applications, comparing against established quantization baselines.

## Practical Applicability

If you are fine-tuning or distilling quantized models, RFS is a candidate drop-in replacement for STE in the backward pass; test it first on your existing QAT or PTQ recipe with the same evaluation suite. Because the paper reports consistent improvements across paradigms but no single headline number, budget for benchmarking on your model family, precision format and hardware kernel.

## Limitations & Critiques

The abstract claims broad improvements but gives no numeric tables, model sizes or calibration budgets, so effect size and cost cannot be sized from the summary. Theoretical guarantees for gradient conditioning do not guarantee downstream accuracy gains for every architecture or quantization granularity. No code link was listed in the arXiv metadata checked on 2026-12-25, and no independent reproduction was identified.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-25. The arXiv record lists no code repository; the paper describes an optimized kernel, so replication requires the surrogate derivation and kernel implementation.

## Relation to the Arsenal

This entry belongs in inference-and-efficiency with quantization work such as GPTQ and AWQ in the catalog, and with training-and-alignment methods for quantized fine-tuning. It is also relevant to post-training recipes that use distillation.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.00568)
- [arXiv](https://arxiv.org/abs/2612.00568) — abstract and submission history checked 2026-12-25.
- [Hugging Face Papers discussion](https://huggingface.co/papers/2612.00568)
