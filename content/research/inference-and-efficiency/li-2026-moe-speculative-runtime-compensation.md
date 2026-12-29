---
id: li-2026-moe-speculative-runtime-compensation
title: 'Closing the Quantization Gap at Runtime: Online Error Compensation and Dynamic Precision for MoE Speculative Decoding'
phase: inference-and-efficiency
venue: arxiv-preprint
year: 2026
authors:
  - Li, Y.
  - Zhou, J.
  - Yin, Y.
  - Li, Y.
arxiv_id: '2612.40254'
arxiv_url: https://arxiv.org/abs/2612.40254
pdf_url: https://arxiv.org/pdf/2612.40254
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: A diagnostic of MoE self-speculative decoding shows about 90% of the remaining acceptance gap is numerical expert error; runtime compensation cuts draft-target KL by 48-50% and improves mean accepted length.
key_contribution: Shows that after shared target KV caches roughly 90% of the acceptance gap in quantized MoE self-speculative decoding comes from numerical expert output error, and adds calibration-free runtime compensators plus dynamic tiered precision.
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - inference
  - efficiency
  - quantization
  - routing
added_date: '2026-12-28'
last_reviewed: '2026-12-28'
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: 'Reviewed 2026-12-28. Official: arXiv:2612.40254 API metadata and abs page (posted 2026-12-24). No code repo linked. Abstract-level check; no full paper or hands-on run. No independent reproduction identified.'
---

## Overview

This paper studies quantized self-speculative decoding for mixture-of-experts models, where low-bit routed experts draft tokens and full-precision weights verify them in parallel. Low-bit quantization sharply degrades mean accepted length E[tau]. Through a layer- and component-level diagnostic study on Granite-3.1-3B-A800M-Instruct, the authors show that after sharing target KV caches, roughly 90% of the remaining acceptance gap comes from numerical expert output error rather than routing mismatch. Severe cross-prompt expert shift, with Top-12 Jaccard 0.46, limits static offline mixed-precision allocation.

## Why it's in the Arsenal

- Diagnoses where acceptance is lost in quantized MoE self-speculative decoding instead of treating quantization error as a single aggregate.
- Introduces calibration-free runtime mechanisms that fit inside the draft-and-verify loop and stack with existing quantization methods.
- Reports a fused Triton verify kernel with low overhead, making the compensation practical to integrate into a serving kernel.

## Core Contribution

The paper introduces VECD-MoE, and an inversion-free orthogonal variant VECD-GS, for a quantized MoE model: both use verified target observations inside each expert's routing cone to maintain an ephemeral dual-linear low-rank compensator over SwiGLU gate_up and down projections, with zero permanent extra bits. A second mechanism, Dynamic Tiered Precision, reallocates equal 4.0-bit budgets across routing ranks or draft tokens without calibration. A fused dual-output Triton verify kernel emits BF16 outputs and exact quantization residuals from one weight load. Under lossless verification at gamma=6, VECD-MoE cuts draft-target KL divergence by 48-50%, beats out-of-sample static mixed-precision baselines at greedy and stochastic decoding, and stacks orthogonally onto ProQuant and Hadamard-Clip.

## Key Results

- Under lossless verification with gamma=6 (2026), VECD-MoE cuts draft-target KL divergence by 48-50% and beats out-of-sample static mixed-precision baselines across greedy and stochastic decoding.
- With ProQuant and Hadamard-Clip, 4-bit exceeds uniform 5-bit and 3-bit exceeds uniform 4-bit; held-out blind evaluation gains +0.51 to +0.53 E[tau] at T=0.6 with 13/16 wins (2026).
- The fused dual-output Triton verify kernel emits BF16 outputs and exact quantization residuals from one weight load at 0.987x standard BF16 latency (1.84x faster than two-pass) (2026).

## Methodology

The authors first run a layer- and component-level diagnostic on the Granite-3.1-3B-A800M-Instruct model, separating routing mismatch from numerical expert output error after target KV cache sharing. VECD-MoE uses verified target observations within an expert's routing cone to update a low-rank ephemeral compensator for the SwiGLU gate_up and down projections; VECD-GS gives an inversion-free orthogonal variant. Dynamic Tiered Precision reallocates a 4.0-bit budget across routing ranks or draft steps. The fused Triton kernel computes the BF16 output and quantization residuals in one pass over weights during verification of draft tokens.

## Practical Applicability

If you serve a MoE model with quantized self-speculative decoding and reject tokens mainly because the low-bit draft diverges from the full-precision verifier, runtime expert compensation and dynamic precision are worth prototyping. Both fit inside the draft-and-verify loop and need no offline calibration; they do require changes to expert projections and the verify kernel. Measure accepted length, end-to-end latency, and output quality on your own MoE checkpoint rather than relying on the single-model diagnostic.

## Limitations & Critiques

- No code repository is linked in the arXiv metadata and no independent reproduction was identified as of 2026-12-28; this entry relies on the abstract and metadata.
- The diagnostic centres on Granite-3.1-3B-A800M-Instruct, and the blind evaluation reports 13 of 16 wins; the abstract does not establish gains across larger MoE models or diverse serving workloads.
- The reported quality metrics are draft-target KL and mean accepted length rather than broad downstream benchmarks; compensation may change outputs in ways not captured by acceptance alone.
- The fused kernel and compensators add engineering complexity, and the abstract does not report memory overhead of ephemeral low-rank states or end-to-end throughput under concurrent requests.

## Reproductions & Follow-up Work

No code repository is linked in the arXiv metadata, and no independent reproduction was identified as of 2026-12-28. Replication requires a quantized MoE model with self-speculative decoding, the VECD-MoE or VECD-GS compensator, dynamic tiered precision, and the fused Triton verify kernel.

## Relation to the Arsenal

This entry sits in inference-and-efficiency with speculative-decoding work such as `kumar-2026-speculative-speculative-decoding`, `teoh-2026-soft-mtp`, and `leviathan-2022-speculative-decoding`, and with quantization entries such as `wang-2025-fp4-training` and `xu-2025-butterflyquant`. It also connects to MoE architecture entries like `jiang-2024-mixtral` and `tu-2026-nested-moe`, because its diagnostic turns on expert routing and expert output error.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.40254)
- [arXiv](https://arxiv.org/abs/2612.40254) — abstract and metadata checked 2026-12-28.
