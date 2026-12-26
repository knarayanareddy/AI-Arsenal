---
id: chen-2025-qat-scaling-law
title: 'Scaling Law for Quantization-Aware Training'
phase: inference-and-efficiency
venue: arxiv-preprint
year: 2025
authors:
  - Chen, M.
  - Zhang, C.
  - Liu, J.
  - Zeng, Y.
  - Xue, Z.
  - et al.
arxiv_id: '2505.14302'
arxiv_url: https://arxiv.org/abs/2505.14302
pdf_url: https://arxiv.org/pdf/2505.14302
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: 'Fits quantization error across 268 QAT runs as a function of model size, training tokens, and group size, finding FC2 activation outliers are the main W4A4 bottleneck and weight error grows with more training data.'
key_contribution: 'Establishes a unified QAT scaling law covering model size, training tokens, and quantization group size, decomposes W4A4 error into weight and activation parts, and identifies FC2 activation outliers as the primary bottleneck.'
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
enrichment_notes: "Reviewed 2026-12-26. Official: arXiv:2505.14302 abs/HTML. Independent: OpenAlex https://openalex.org/W4415023098 (28 citations) confirms indexing. Abstract-level review; no hands-on run."
---

## Overview

This paper studies how quantization error scales in quantization-aware training (QAT), with a focus on 4-bit weights and activations (W4A4). Existing QAT scaling laws often omit training-token count and quantization granularity. The authors fit a unified scaling law across 268 QAT experiments, modeling error as a function of model size, training data volume, and quantization group size. They then decompose W4A4 error into weight and activation components to locate the dominant bottleneck.

## Why it's in the Arsenal

- It gives practitioners a scaling model for QAT rather than treating W4A4 accuracy as an empirical constant.
- The decomposition into weight and activation error leads to a concrete mixed-precision intervention for FC2 activation outliers.
- It contextualizes training-time quantization entries such as `esser-2025-silq` and `wang-2025-fp4-training`, and post-training comparisons in `zhang-2026-mxfp-ptq-benchmark`.

## Core Contribution

The core contribution is a unified scaling law for QAT that includes model size, training tokens, and quantization group size. Across 268 experiments, the authors show that quantization error decreases as model size grows but increases with more training tokens and coarser quantization granularity. They decompose W4A4 error into weight and activation components: both follow the overall trend but with different sensitivities. Specifically, weight error increases more rapidly with more training tokens, and activation error in the FC2 layer caused by outliers is identified as the primary W4A4 bottleneck. Applying mixed-precision quantization to that layer makes weight and activation errors converge to similar levels.

## Key Results

- Across 268 QAT experiments, quantization error decreases with larger model size, but rises with more training tokens and coarser quantization group size.
- W4A4 error decomposition shows weight and activation components follow the same overall trend with different sensitivities; weight quantization error increases more rapidly with more training tokens.
- Activation quantization error in the FC2 layer, caused by outliers, is identified as the primary bottleneck of W4A4 QAT error.
- Applying mixed precision to address this bottleneck brings weight and activation quantization errors to similar levels; with more training data, weight error eventually exceeds activation error.
- The abstract reports trends and fitted relationships but no fitted exponents, confidence intervals, model families, or absolute perplexity numbers.

## Methodology

The authors run 268 QAT experiments that vary model size, number of training tokens, and quantization group size. They fit a scaling law predicting quantization error from those variables. For 4-bit weights and activations, they decompose total error into weight and activation contributions and measure each component's sensitivity to the same factors. Outlier analysis points to the FC2 layer's activation quantization error as the dominant W4A4 bottleneck. They then test mixed-precision quantization on that component to see whether the two error components can be balanced. The abstract does not describe the model family, datasets, or optimizer used for the sweep.

## Practical Applicability

If you train models with QAT, this paper says to expect quantization error to rise as you train on more tokens and as group size gets coarser, while larger models tolerate quantization better. For W4A4, inspect FC2 activation outliers first; mixed precision there is a targeted intervention before changing the whole model's precision. Also track weight error as training data grows, because it can overtake activation error as the limiting factor. Use the paper to form hypotheses for your own QAT sweeps, then validate on your architecture, token budget, and target kernels.

## Limitations & Critiques

The abstract does not identify the model family, dataset, tokenizer, optimizer, or precision scheme used in the 268 runs, so the fitted exponents and the FC2 finding may not transfer unchanged to other architectures. No code or fitted coefficients are linked in the metadata, and no independent reproduction was identified as of 2026-12-26. The claim that weight error eventually exceeds activation error with more training data is a trend from the sweep; at very large token budgets, other bottlenecks such as normalization layers or attention projections could matter. The mixed-precision remedy targets FC2, but its hardware efficiency depends on kernels that combine different precisions; the paper summary does not report wall-clock overhead. The scaling law is an empirical fit, not a guarantee for extrapolating far beyond the experimental range.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-26, and the arXiv record lists no code repository. Related catalog work includes `esser-2025-silq` for simple QAT recipes, `wang-2025-fp4-training` for FP4 training, and `zhang-2026-mxfp-ptq-benchmark` for post-training microscaling formats. Follow-up work could test the FC2 mixed-precision intervention on other model families and measure end-to-end training speed.

## Relation to the Arsenal

This entry sits in inference-and-efficiency with training-time and post-training quantization papers. It supplies the scaling perspective behind `esser-2025-silq` and `wang-2025-fp4-training`, and a counterpart to PTQ-focused entries such as `frantar-2022-gptq`, `lin-2023-awq`, and `xiao-2025-ptqtp`. For deployment guidance under MXFP formats, compare `zhang-2026-mxfp-ptq-benchmark`; for the broader catalog, see the quantization tags and inference-phase entries.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2505.14302)
- [arXiv](https://arxiv.org/abs/2505.14302) — abstract and metadata checked 2026-12-26.
