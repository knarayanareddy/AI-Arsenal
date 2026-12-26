---
id: wang-2025-fp4-training
title: 'Optimizing Large Language Model Training Using FP4 Quantization'
phase: inference-and-efficiency
venue: icml
year: 2025
authors:
  - Wang, R.
  - Gong, Y.
  - Liu, X.
  - Zhao, G.
  - Yang, Z.
  - et al.
arxiv_id: '2501.17116'
arxiv_url: https://arxiv.org/abs/2501.17116
pdf_url: https://arxiv.org/pdf/2501.17116
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: 'Introduces an FP4 LLM training framework with a differentiable quantization estimator and outlier compensation, reporting near-BF16 accuracy on 13B-parameter models trained on up to 100B tokens.'
key_contribution: 'Makes FP4 LLM training feasible through a differentiable quantization estimator for weight updates, outlier clamping and compensation for activations, and a mixed-precision vector-wise quantization scheme.'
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
enrichment_notes: "Reviewed 2026-12-26. Official: arXiv:2501.17116 abs/HTML, ICML 2025 record. Independent: OpenAlex https://openalex.org/W4406961439 (87 citations) confirms indexing. Abstract-level review; no hands-on run."
---

## Overview

This paper presents an FP4 training framework for large language models. FP4 arithmetic promises lower training cost than FP8, but its limited representational capacity causes large quantization errors. The authors address those errors with a differentiable quantization estimator for weight updates and an outlier clamping and compensation strategy to prevent activation collapse. The framework also uses mixed-precision training and vector-wise quantization.

## Why it's in the Arsenal

- It extends the quantization frontier from inference and FP8 training down to FP4, which is relevant to teams planning training on next-generation low-precision hardware.
- The two techniques — differentiable quantization estimators and outlier compensation — are concrete mechanisms that explain why naive FP4 training fails.
- It pairs with `esser-2025-silq` for QAT deployment and `chen-2025-qat-scaling-law` for how quantization error scales with model size and tokens.

## Core Contribution

The paper introduces the first FP4 training framework for LLMs according to its authors. Its first component is a differentiable quantization estimator that yields precise weight updates despite the non-differentiable rounding step. The second is an outlier clamping and compensation strategy that prevents activation collapse under FP4. The framework also integrates a mixed-precision training scheme — preserving higher precision where needed — and vector-wise quantization. Together these aim to keep training stable enough for FP4 to approach BF16 and FP8 accuracy.

## Key Results

- The FP4 framework achieves accuracy comparable to BF16 and FP8 with minimal degradation in the authors' experiments.
- Experiments scale to 13B-parameter LLMs trained on up to 100B tokens.
- The method combines a differentiable quantization estimator, outlier clamping and compensation, mixed precision, and vector-wise quantization.
- The abstract does not report specific benchmark names, absolute accuracy scores, throughput or memory savings, or the hardware used; the efficiency case for FP4 therefore rests on the promise of next-generation hardware rather than measured wall-clock speedups here.

## Methodology

Training with low-precision weights and activations requires propagating gradients through quantization. The authors introduce a differentiable estimator so the weight update remains informative despite FP4 rounding. To prevent activation collapse, they clamp outliers and add compensation during the forward and backward paths. Mixed precision keeps sensitive operations at higher precision, while vector-wise quantization limits the scale-sharing granularity so each vector has appropriate dynamic range. The experiments train LLMs up to 13B parameters on up to 100B tokens and compare accuracy against BF16 and FP8 baselines. FP4 hardware support is described as emerging, not assumed to be broadly available at publication.

## Practical Applicability

If you plan training runs on hardware with native FP4 support, this paper offers a reference design for stabilizing FP4 training: differentiable quantization estimators, outlier handling, mixed precision, and vector-wise scales. It is a training-method paper, not an inference-only optimization, so adopting it requires control of the training stack. Start with the 13B-scale recipe and verify accuracy on your own tokens and evaluation suite; do not assume FP4 will match BF16 on long-context or reasoning-heavy workloads from this abstract alone. Check hardware and kernel support before building a plan around FP4 throughput.

## Limitations & Critiques

The abstract reports "comparable" accuracy with "minimal degradation" but provides no numeric table, benchmark names, or variance, so the quality cost cannot be independently checked from the metadata. No code repository is linked, and no independent reproduction was identified as of 2026-12-26. The largest experiment is 13B parameters and 100B tokens, which is below current frontier training scale; whether FP4 training remains stable at much larger sizes, longer contexts, or multimodal objectives is not demonstrated here. The method depends on mixed precision and vector-wise quantization, so the realized speed and memory savings may be smaller than raw FP4 arithmetic suggests, and those savings are not reported in the abstract. The approach assumes FP4-capable accelerators, which may not match broadly deployed hardware.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-26, and the arXiv record lists no code repository. Related catalog entries include `esser-2025-silq` for QAT, `chen-2025-qat-scaling-law` for QAT scaling, `zhang-2026-mxfp-ptq-benchmark` for microscaling FP post-training quantization, and `xu-2025-butterflyquant` for 2-bit inference quantization. Follow-up work could test FP4 training at larger model sizes and measure end-to-end throughput on hardware that supports the format.

## Relation to the Arsenal

This entry sits in inference-and-efficiency with the training-time quantization papers. It extends the precision range below FP8 and complements `esser-2025-silq`, which studies simple QAT at deployment-relevant precision, and `chen-2025-qat-scaling-law`, which models how quantization error changes with training tokens and model scale. For post-training alternatives at low precision, see `frantar-2022-gptq`, `lin-2023-awq`, and `xiao-2025-ptqtp`; for format benchmarks, see `zhang-2026-mxfp-ptq-benchmark`.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2501.17116)
- [arXiv](https://arxiv.org/abs/2501.17116) — abstract and metadata checked 2026-12-26.
