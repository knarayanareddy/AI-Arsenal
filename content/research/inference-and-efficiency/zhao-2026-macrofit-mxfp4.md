---
id: zhao-2026-macrofit-mxfp4
title: 'MacroFit: Hardware-Efficient Macro Scaling for MXFP4 Quantization'
phase: inference-and-efficiency
venue: arxiv-preprint
year: 2026
authors:
  - Zhao, L.
  - Li, H.
  - Yang, H.
  - Luo, W.
  - et al.
arxiv_id: '2612.40738'
arxiv_url: https://arxiv.org/abs/2612.40738
pdf_url: https://arxiv.org/pdf/2612.40738
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: MacroFit picks one shared power-of-two macro scale per output row for MXFP4 using a Hessian-weighted error model; it improves accuracy over MBS on three models with only 0.44% throughput loss in vLLM on MI355X.
key_contribution: Adds one per-row macro factor to MXFP4 blocks, selecting among 16 candidates by a dense empirical-Hessian score of how group quantization errors reinforce or cancel in the dot product.
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - inference
  - quantization
  - efficiency
added_date: '2026-12-28'
last_reviewed: '2026-12-28'
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: 'Reviewed 2026-12-28. Official: arXiv:2612.40738 API metadata and abs page (posted 2026-12-24). No code repo linked. Abstract-level check; no full paper or hands-on run. No independent reproduction identified.'
---

## Overview

MacroFit targets MXFP4 quantization for 4-bit weights and activations. MXFP4 uses E8M0 block scales restricted to powers of two. Macro Block Scaling improves resolution by selecting a shared macro factor to minimize weight reconstruction error, but finer scaling requires rescaling partial dot products. Sharing one factor per output row lets the GEMM kernel rescale the completed dot product once in its epilogue; that constraint also couples rounding errors across all MXFP4 groups in the row.

## Why it's in the Arsenal

- Improves MXFP4 quantization accuracy while keeping the inference kernel simple: one extra factor per output row is applied in the GEMM epilogue.
- Models how quantization errors across groups combine in the dot product instead of scoring groups independently, which is the gap MacroFit targets.
- Reports both model-quality gains and a vLLM serving measurement on AMD Instinct MI355X, making the accuracy-throughput tradeoff visible.

## Core Contribution

MacroFit is a per-row macro scaling method for MXFP4. It models how weight quantization errors across groups reinforce or cancel one another in the dot product. Sharing one factor per output row limits the joint search to 16 candidates regardless of row width. MacroFit scores those candidates offline using the dense empirical Hessian of quantized calibration activations and selects the factor that minimizes weight-induced output error. At inference, the model uses standard MXFP4 weight blocks plus one additional factor per output row, which the kernel applies in the epilogue.

## Key Results

- In the default per-row comparison (2026), MacroFit lowers WikiText-2 perplexity and raises six-task mean accuracy over MBS on Qwen3-8B, Gemma-4-12B, and Qwen3.5-35B-A3B.
- When serving Qwen3-8B with vLLM on AMD Instinct MI355X, MacroFit's per-row scaling incurs only a 0.44% reduction in output throughput relative to MXFP4 round-to-nearest (2026).

## Methodology

The method starts from MXFP4's power-of-two block scales and the macro block scaling idea. It fixes one macro factor per output row so the GEMM epilogue can rescale the dot product once. For each row, the method evaluates 16 candidate factors offline with a score derived from the dense empirical Hessian of quantized calibration activations; the chosen factor minimizes the estimated weight-induced output error. Evaluation covers three models on perplexity and six-task accuracy, plus a vLLM serving throughput test on Qwen3-8B and MI355X.

## Practical Applicability

If you deploy MXFP4 weight-and-activation quantization on hardware that supports it, MacroFit is an accuracy improvement to test before accepting a larger throughput cost. It needs calibration activations and a kernel that applies the per-row epilogue factor. The reported overhead is small on one model and GPU, so measure your own throughput and check the quality gain on your task mix rather than relying only on WikiText-2 and a six-task average.

## Limitations & Critiques

- No code repository is linked in the arXiv metadata and no independent reproduction was identified as of 2026-12-28; this entry checks only metadata and the abstract.
- The abstract does not give the magnitude of the perplexity or accuracy gains, the names of the six tasks, or the calibration cost and memory needed to compute the Hessian.
- Serving evidence is limited to Qwen3-8B with vLLM on AMD Instinct MI355X; other GPUs, model sizes, batch sizes, and long-context decoding are not covered by the 0.44% throughput result.
- MacroFit requires MXFP4 kernel and hardware support plus one factor per output row; it does not apply directly to INT4 formats, and interactions with other quantization methods are not described.

## Reproductions & Follow-up Work

No code repository is linked in the arXiv metadata, and no independent reproduction was identified as of 2026-12-28. Replication requires MXFP4 calibration data, the Hessian-based candidate selector, and a GEMM kernel that applies the per-row macro factor.

## Relation to the Arsenal

MacroFit belongs in inference-and-efficiency with quantization entries such as `zhang-2026-mxfp-ptq-benchmark`, `wang-2025-fp4-training`, `xu-2025-butterflyquant`, and `chen-2025-qat-scaling-law`. Those entries cover MXFP evaluation, FP4 training and quantization methods, and scaling behavior; MacroFit's specific contribution is per-row macro scaling for MXFP4 inference. It also connects to serving work where quantization accuracy must be balanced against kernel throughput.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.40738)
- [arXiv](https://arxiv.org/abs/2612.40738) — abstract and metadata checked 2026-12-28.
