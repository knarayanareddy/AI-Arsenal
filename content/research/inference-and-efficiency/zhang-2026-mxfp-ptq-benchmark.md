---
id: zhang-2026-mxfp-ptq-benchmark
title: 'Benchmarking Post-Training Quantization of Large Language Models under Microscaling Floating Point Formats'
phase: inference-and-efficiency
venue: arxiv-preprint
year: 2026
authors:
  - Zhang, M.
  - Li, J.-F.
  - Sun, Z.
  - Bai, H.
  - Zhen, H.-L.
  - et al.
arxiv_id: '2601.09555'
arxiv_url: https://arxiv.org/abs/2601.09555
pdf_url: https://arxiv.org/pdf/2601.09555
code_url: null
venue_url: null
practical_applicability: high
reproduction_status: no-code
result_status: current
has_code: false
tldr: 'Systematic MXFP post-training quantization study: MXFP8 is near-lossless, MXFP4 remains hard, scaling-factor error is a key cause, and a simple pre-scale optimization significantly mitigates it.'
key_contribution: 'Benchmarks more than seven PTQ algorithms across 15 evaluations and three LLM families under microscaling floating-point formats, and identifies quantization scaling factors as a critical MXFP4 error source with a simple pre-scale fix.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - quantization
  - evaluation
  - inference
  - efficiency
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: arXiv:2601.09555 abs/HTML. Independent: OpenAlex https://openalex.org/W7166884434 (10 citations) confirms indexing. Abstract-level review; no hands-on run."
---

## Overview

This paper benchmarks post-training quantization (PTQ) under microscaling floating-point (MXFP) formats. Most PTQ algorithms were designed for integer formats, and their behavior under MXFP is not well understood. The authors evaluate more than seven PTQ algorithms across 15 benchmarks and three LLM families. They report that MXFP8 is consistently near-lossless, while MXFP4 still causes substantial accuracy degradation and remains challenging.

## Why it's in the Arsenal

- It is a format-specific evaluation entry: instead of proposing another quantizer, it maps which existing PTQ paradigms work when weights use MXFP scales.
- The finding that scaling-factor error is a major MXFP4 problem, and that pre-scale optimization helps, is directly actionable for deployment engineers.
- It connects integer-quantization entries such as `frantar-2022-gptq` and `lin-2023-awq` to the microscaling format family that newer accelerators support.

## Core Contribution

The paper contributes a systematic empirical study of PTQ under MXFP formats. It covers over seven PTQ algorithms, 15 evaluation benchmarks, and three LLM families, then reports four main findings: MXFP8 is consistently near-lossless; MXFP4 degrades accuracy substantially; PTQ effectiveness depends strongly on format compatibility, with some algorithmic paradigms consistently better than others; and performance trends are consistent across model families and modalities, with language-model sensitivity dominating over the vision encoder in multimodal LLMs. It further identifies the quantization scaling factor as a key MXFP4 error source and tests a pre-scale optimization to mitigate it.

## Key Results

- MXFP8 consistently achieves near-lossless performance in the study, while MXFP4 introduces substantial accuracy degradation and remains challenging.
- PTQ effectiveness under MXFP depends strongly on format compatibility, and some algorithmic paradigms are consistently more effective than others.
- PTQ performance shows highly consistent trends across model families and modalities; quantization sensitivity is dominated by the language model rather than the vision encoder in multimodal LLMs.
- The scaling factor is a critical error source in MXFP4, and a simple pre-scale optimization strategy significantly mitigates its impact.
- The abstract does not name the seven PTQ algorithms, 15 benchmarks, or three model families, and gives no numeric scores; those details require the full paper.

## Methodology

The authors adapt post-training quantizers to MXFP formats and compare their accuracy across seven-plus algorithms, 15 benchmarks, and three LLM families, including multimodal models. They analyze where error arises, isolating the scaling factor used by microscaling formats, and propose a pre-scale optimization that adjusts scaling choices before quantization. They also compare language-model versus vision-encoder sensitivity in multimodal models. The study is empirical: no new quantizer family is claimed, but the results give guidance for porting integer-focused PTQ algorithms to MXFP.

## Practical Applicability

If you deploy models on hardware that uses MXFP8 or MXFP4, this study suggests MXFP8 can be used with little quality loss under a compatible PTQ algorithm, while MXFP4 needs extra care. Check the format compatibility of your chosen PTQ method rather than assuming an integer-quantization recipe transfers unchanged. For MXFP4, experiment with pre-scale optimization of quantization scaling factors before pursuing more expensive recovery methods. In multimodal models, prioritize language-model sensitivity over vision-encoder quantization when tuning budgets. Use the full paper for algorithm names and benchmark tables, and reproduce on your own model family and evaluation set.

## Limitations & Critiques

The abstract summarizes qualitative findings without naming the seven-plus PTQ algorithms, the 15 benchmarks, the three LLM families, or exact accuracy numbers; this makes the comparison difficult to audit from the metadata alone. No code repository is linked, and no independent reproduction was identified as of 2026-12-26. The study is limited to post-training quantization; QAT under MXFP, such as training with microscaling formats, is outside scope and may show different sensitivity. The claim that language-model sensitivity dominates the vision encoder is specific to the multimodal models tested. Pre-scale optimization is described as simple and significant, but its runtime cost and interaction with inference kernels are not quantified in the abstract. Different MXFP hardware implementations and rounding modes could change results.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-26, and the arXiv record lists no code repository. Related catalog entries include `frantar-2022-gptq`, `lin-2023-awq`, and `xiao-2022-smoothquant` for integer and activation quantization baselines; `xiao-2025-ptqtp` and `xu-2025-butterflyquant` for ultra-low-bit approaches; and `esser-2025-silq` and `wang-2025-fp4-training` for QAT and FP4 training. Follow-up work could benchmark MXFP-aware QAT and kernel throughput alongside these PTQ results.

## Relation to the Arsenal

This entry sits in inference-and-efficiency as the MXFP-format evaluation reference. It complements the method papers `frantar-2022-gptq`, `lin-2023-awq`, `xiao-2022-smoothquant`, and `xiao-2025-ptqtp` by saying which quantization approaches transfer to microscaling formats, and it connects to training-time quantization in `esser-2025-silq` and `wang-2025-fp4-training`. For model-level evaluation strategy, pair it with the benchmark entries in `content/benchmarks/general-llm/` and the evaluation guidance in architectures.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2601.09555)
- [arXiv](https://arxiv.org/abs/2601.09555) — abstract and metadata checked 2026-12-26.
