---
id: song-2026-quantized-kv-error-location
title: Locating the Errors That Matter in a Quantized KV Cache
phase: inference-and-efficiency
venue: arxiv-preprint
year: 2026
authors:
  - Song, W.
  - Zhang, H.
  - Zhu, Y.
  - Tian, H.
  - et al.
arxiv_id: '2612.38796'
arxiv_url: https://arxiv.org/abs/2612.38796
pdf_url: https://arxiv.org/pdf/2612.38796
code_url: null
venue_url: null
practical_applicability: high
reproduction_status: no-code
result_status: current
has_code: false
tldr: 'Not all KV quantization error matters: on Qwen2.5-7B, removing FP8 error along a shared key offset cuts only 5.44% of error energy but lifts math accuracy from 6% to 89%; protecting first-layer keys in vLLM keeps 98.25% of FP8 capacity.'
key_contribution: Shows that a shared offset cancels in exact attention but changes FP8 rounding, making error direction and layer location more important than error norm; KeepL0 protects only first-layer keys in vLLM.
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - inference
  - efficiency
  - quantization
  - caching
added_date: '2026-12-28'
last_reviewed: '2026-12-28'
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: 'Reviewed 2026-12-28. Official: arXiv:2612.38796 API metadata and abs page (posted 2026-12-23). No code repo linked. Abstract-level check; no full paper or hands-on run. No independent reproduction identified.'
---

## Overview

This paper examines which errors in a quantized KV cache actually degrade model accuracy. Two corrections can match the error norm for a given key yet produce 89% and 5.3% accuracy on 100 math problems. The authors isolate the difference on Qwen2.5-7B by rounding only first-layer keys and running that layer's attention in FP32. They find that a shared offset cancels in exact attention but changes how eight-bit floating point (FP8) rounds each key.

## Why it's in the Arsenal

- Challenges the common practice of judging KV quantization by total error norm: error direction and layer location matter more in the reported experiments.
- Identifies a specific first-layer effect and implements KeepL0 in vLLM, protecting only first-layer keys while retaining most FP8 capacity and throughput.
- Gives a concrete, low-complexity intervention that serving engineers can test against full-cache FP8 and higher-precision baselines.

## Core Contribution

The paper separates harmless quantization error from error that changes model answers. Removing error along the shared offset eliminates just 5.44% of prompt key error energy yet raises accuracy from 6% to 89% on 100 math problems, while random corrections of equal energy average 5.3%. In a second experiment, restoring one layer's keys in an otherwise FP8 cache costs 512 extra bytes per token. Restoring the first layer yields 169 correct answers on 200 unseen problems, whereas restoring the layer with the largest centered relative error yields eight. The vLLM implementation KeepL0 therefore protects only first-layer keys.

## Key Results

- On Qwen2.5-7B (2026), removing error along the shared offset eliminates only 5.44% of prompt key error energy but raises accuracy on 100 math problems from 6% to 89%, while equal-energy random corrections average 5.3%.
- In a separate experiment restoring one layer's keys for 512 extra bytes per token, the first layer yields 169 correct answers on 200 unseen problems, versus eight for the layer with the largest centered relative error (2026).
- KeepL0 protects only first-layer keys, retains 98.25% of FP8 capacity, and keeps median decoding throughput within 1% of FP8 across four workloads in vLLM (2026).

## Methodology

The authors round only first-layer keys on Qwen2.5-7B and run that layer's attention in FP32 to isolate the effect of the shared offset. They compare error-energy removal with random corrections of equal energy, then restore individual layers' keys in an otherwise FP8 cache to measure accuracy per extra 512 bytes per token. KeepL0 implements the first-layer protection in vLLM, and the paper reports capacity retention and median decoding throughput across four workloads.

## Practical Applicability

If you serve models with an FP8 KV cache and accuracy on math or reasoning matters, protect first-layer keys rather than only minimizing total quantization error. KeepL0-style selective precision is a small change compared with redesigning the cache layout, but it consumes extra memory (about 512 bytes per token in the experiment). Test on your own model and tasks and confirm that the first-layer effect generalizes beyond Qwen2.5-7B.

## Limitations & Critiques

- No code repository is linked in the arXiv metadata and no independent reproduction was identified as of 2026-12-28; this entry checks only the abstract and metadata.
- The main result is on Qwen2.5-7B with 100 math problems and a 200-problem unseen set; other models, architectures, and task families may not show the same first-layer sensitivity.
- KeepL0 retains 98.25% of FP8 capacity and adds 512 extra bytes per token for the tested case; the abstract does not report tail latency, memory-bandwidth effects, or results at longer contexts.
- The study focuses on FP8; lower-bit KV caches, other quantization schemes, and interactions with eviction or compression methods are not covered in the abstract.

## Reproductions & Follow-up Work

No code repository is linked in the arXiv metadata, and no independent reproduction was identified as of 2026-12-28. Replication requires an FP8 KV-cache implementation, the first-layer KeepL0 change in vLLM, Qwen2.5-7B, and the math evaluation sets described in the paper.

## Relation to the Arsenal

This entry sits in inference-and-efficiency with quantization and KV-cache work such as `xiao-2022-smoothquant`, `xiao-2025-ptqtp`, `xu-2025-butterflyquant`, `zhang-2026-mxfp-ptq-benchmark`, and `cai-2025-r-kv`. Those entries cover quantization methods, benchmarks, and KV compression; this paper's distinct contribution is locating which KV quantization errors and layers matter, and showing that first-layer protection is a cheap intervention.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.38796)
- [arXiv](https://arxiv.org/abs/2612.38796) — abstract and metadata checked 2026-12-28.
