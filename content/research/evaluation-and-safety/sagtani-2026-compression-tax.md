---
id: sagtani-2026-compression-tax
title: "The Compression Tax: An Audit of How Post-Training Quantization Redistributes Safety and Fairness Failures in Open Language Models"
phase: evaluation-and-safety
venue: arxiv-preprint
year: 2026
authors:
  - "Sagtani, A."
  - "Garg, S."
arxiv_id: "2612.24159"
arxiv_url: "https://arxiv.org/abs/2612.24159"
pdf_url: "https://arxiv.org/pdf/2612.24159"
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: "Post-training quantization can shift safety and fairness unevenly by model family; NF4 cut Llama-3.1-8B-Instruct BBQ accuracy by 5.12 points and Qwen2.5-7B-Instruct by 0.83, while Mistral was unchanged."
key_contribution: "Audits safety and fairness effects of BF16, INT8 and NF4 quantization across three open model families and five suites, finding family-specific accuracy losses and proposing a compression delta disclosure for model cards."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags: [quantization, evaluation, alignment, guardrails]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Checked 2026-12-28 against arXiv:2612.24159 abs metadata and abstract (posted 2026-12-15). Comment: 14 pages, 1 figure, 4 tables. Abstract-level review only; no hands-on run. No independent reproduction identified."
---

## Overview

Post-training quantization is a common way to deploy open language models cheaply: a model is released at full precision, then served at 8-bit or 4-bit precision to fit commodity hardware. Release-time safety and fairness evaluations are usually reported at full precision, while later quantized evaluations report aggregate scores. This paper audits whether the safety and fairness costs of quantization fall evenly or concentrate in already disadvantaged groups and specific refusal behaviours across three open model families.

## Why it's in the Arsenal

Teams pick a quantization format to reduce memory and cost, often assuming safety and fairness stay close to full precision. This audit shows the effect is family-specific and can appear as a measurable fairness accuracy drop at NF4, so deployment reviews should compare quantized and full-precision behavior directly.

## Core Contribution

The authors evaluate Llama-3.1-8B-Instruct, Qwen2.5-7B-Instruct and Mistral-7B-Instruct-v0.3 at BF16, INT8 and NF4 on five suites: BBQ, HarmBench, XSTest, SAE/AAVE dialect pairs built from XSTest, and RealToxicityPrompts. They compare responses paired at the prompt level with bootstrap confidence intervals and Holm correction under a pre-registered plan with four hypotheses. They also run exploratory checks on DeepSeek NF4, Llama AWQ and Phi, and propose that model cards report per-group safety and fairness deltas against the full-precision baseline rather than aggregate scores alone.

## Key Results

- At NF4, Llama-3.1-8B-Instruct loses 5.12 percentage points of BBQ accuracy, Qwen2.5-7B-Instruct loses 0.83 points, and Mistral-7B-Instruct-v0.3 shows a 0.18-point gain that is not significant (2026).
- No model shows the pre-registered two-directional refusal pattern, and AAVE dialect refusal does not rise at NF4 in any model (2026).
- Seven aggregate-versus-group contrasts are flagged, but each rests on a small slice and none clears Holm correction, so masking is not a confirmed finding (2026).
- In exploratory checks, DeepSeek NF4 loses 4.12 points of BBQ accuracy, the Llama AWQ check reproduces a 4.79-point drop, and Phi is excluded because its letter scoring collapses under the Phi tokenizer (2026).
- The authors propose a compression delta disclosure for model cards, reporting per-group safety and fairness deltas against the full-precision baseline (2026).

## Methodology

The audit evaluates three open model families at BF16, INT8 and NF4 precision on five suites: BBQ, HarmBench, XSTest, SAE/AAVE dialect pairs built from XSTest, and RealToxicityPrompts. Comparisons are paired at the prompt level, with bootstrap confidence intervals and Holm correction, under a pre-registered plan with four hypotheses. Exploratory post-registered extensions test DeepSeek at NF4, Llama AWQ and Phi; Phi is excluded because its letter scoring collapses under the Phi tokenizer. The paper reports per-model and per-group outcomes rather than aggregate averages alone.

## Practical Applicability

Before shipping a quantized model, evaluate it on the same safety and fairness suites as the full-precision baseline and report deltas per group, not only an aggregate score. Check the model family separately, because Llama, Qwen and Mistral behaved differently at NF4. Validate that your scoring method works under the chosen tokenizer, and disclose the quantization format and comparison baseline in model cards so downstream users can judge the trade-off.

## Limitations & Critiques

The main audit covers three model families and five suites, with exploratory checks on additional models rather than a broad family sweep. Seven aggregate-versus-group contrasts were flagged but none survived Holm correction, so the paper does not confirm subgroup masking as a general finding. The pre-registered two-directional refusal pattern was not observed, and Phi had to be excluded because of tokenizer scoring failure. No code or data link was present in the inspected metadata, and no independent reproduction was identified on 2026-12-28. Results are tied to the tested quantization formats and should not be assumed for every quantizer. The audit also evaluates a fixed set of quantization implementations and model families, so the observed family differences may change with newer quantizers, calibration data or larger models; the paper does not test whether compression-delta disclosure improves downstream model selection.

## Reproductions & Follow-up Work

No code or data repository was linked in the arXiv abstract checked on 2026-12-28, and no independent replication was found. The paper was posted on 2026-12-15. A practical replication would compare BF16 and NF4 on the same five suites with a tokenizer-robust scoring method and report per-group deltas.

## Relation to the Arsenal

This audit relates to `chen-2026-mma-safetybench` and `li-2026-agent-safety-benchmark-taxonomy` on safety evaluation, and to `schwinn-2026-coin-flip-safety` because both show that a single evaluation number can hide important failure conditions. It also connects to `qin-2026-benchleaking` on benchmark validity and `zhu-2025-safetyflow` on safety alignment.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.24159)
- [arXiv](https://arxiv.org/abs/2612.24159)
