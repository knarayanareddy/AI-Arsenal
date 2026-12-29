---
id: jamali-2026-godwit-weight-burning
title: 'Godwit: Burning Model Weights for KV Cache During a Single Generation'
phase: inference-and-efficiency
venue: arxiv-preprint
year: 2026
authors:
  - Jamali, H.
  - Harris, F. C.
arxiv_id: '2612.40182'
arxiv_url: https://arxiv.org/abs/2612.40182
pdf_url: https://arxiv.org/pdf/2612.40182
code_url: https://github.com/Hossein-j/godwit
venue_url: null
practical_applicability: low
reproduction_status: code-available
result_status: current
has_code: true
tldr: Godwit burns nested model sub-configurations during generation to free weight memory for the KV cache, extending context capacity; at equal memory it beats SnapKV and StreamingLLM on long-prompt QA.
key_contribution: Formulates generation under a fixed memory budget as finite-horizon control over irreversible weight burning, with a dynamic-programming schedule, and tests when deliberate capability sacrifice beats KV-cache eviction.
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - inference
  - caching
  - efficiency
added_date: '2026-12-28'
last_reviewed: '2026-12-28'
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: 'Reviewed 2026-12-28. Official: arXiv:2612.40182 API metadata and abs page (posted 2026-12-24). Official code repo HTTP 200. Abstract-level check; no full paper or hands-on run. No independent reproduction identified.'
---

## Overview

Godwit studies a memory tradeoff for a single generation: a model whose weights and growing KV cache fill device memory eventually stops. Godwit Endurance Inference uses a model with nested sub-configurations that burns its own weights during generation, downward only, and hands the freed memory to the KV cache. The paper formulates this as finite-horizon control under the constraint W(c_t)+K_t <= M with irreversible burning.

## Why it's in the Arsenal

- Proposes a distinct alternative to KV eviction: sacrifice part of a nested model's weights to extend the context horizon for the current generation.
- Provides a dynamic-programming burn schedule plus code, and documents conditions a framework and checkpoint must satisfy.
- Reports pre-registered analyses and comparisons with SnapKV and StreamingLLM at equal memory on long-prompt question answering.

## Core Contribution

Godwit Endurance Inference treats generation as finite-horizon control. At each burn level c_t, weights W(c_t) and KV cache K_t must fit memory M. Burning is downward and irreversible, so a dynamic-programming schedule chooses when to drop to a smaller nested sub-configuration and releases memory for the cache. The paper measures three conditions: burning helps when the context memory a task accumulates is comparable to the burnable weight budget; each burn level must be one allocation shared with no kept weight; and the cache must grow without recopying. On Gemma 3n E4B, a smaller configuration reading a cache written by its large parent showed a measurable distribution shift but no detected accuracy cost in the tested cases.

## Key Results

- On Qwen3-8B at batch 1 (2026), burning extends the horizon by exactly the predicted 36,864 tokens; on Gemma 3n E4B at batch 16 it extends by 19,455 tokens per sequence, within one token of the registered prediction.
- At equal memory, burning outperforms KV-cache eviction once the prompt is several times the eviction budget: on 4k-token prompts GEI solves 62% of problems against 36% for SnapKV and 0% for StreamingLLM, and on 16k-token prompts 40% against 6% and 0% (2026).

## Methodology

The method uses a model trained with nested sub-configurations. During one generation it burns weights downward to free memory for the KV cache, following a dynamic-programming schedule under the W(c_t)+K_t <= M constraint. The paper checks cache survival when a smaller configuration reads a parent's cache, including mid-answer and first-token switches. It runs pre-registered horizon-extension and QA comparisons at 4k and 16k prompts, and tests whether the extension matches predictions.

## Practical Applicability

Godwit applies only when you serve a model checkpoint trained with nested sub-configurations and need very long single generations under a fixed memory budget. For standard fixed checkpoints, it is not an option. If you have nested checkpoints, evaluate whether the capability loss from burning is acceptable and whether batched serving gives enough context accumulation to benefit; single-sequence gains may be limited.

## Limitations & Critiques

- Godwit requires models trained with nested sub-configurations and framework support for shared burn-level allocations; the abstract says burning helps under batched serving rather than for a single sequence on current trained-nesting checkpoints.
- Burning weights is irreversible during generation, so the model becomes smaller as context grows; the quality cost beyond the tested QA prompts is not fully characterized.
- The foreign-cache switch shows a measurable distribution shift even when no accuracy cost was detected; the tested settings cover Qwen3-8B and Gemma 3n E4B, not arbitrary nesting designs.
- No independent reproduction was identified as of 2026-12-28. The official code repository returned HTTP 200, but this entry is based on abstract and metadata and does not verify every pre-registered run.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-28. The official repository at https://github.com/Hossein-j/godwit returned HTTP 200 on 2026-12-28. Replication requires a nested-configuration checkpoint, the dynamic-programming burn schedule, and the long-prompt QA harness.

## Relation to the Arsenal

Godwit sits in inference-and-efficiency beside KV-cache eviction and compression entries such as `xiao-2023-streamingllm`, `cai-2025-r-kv`, and `feng-2025-evicpress`. Those methods discard or compress cache entries; Godwit instead gives the cache more room by shrinking weights. It also relates to `kwon-2023-pagedattention` for KV memory management and to model-compression work.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.40182)
- [arXiv](https://arxiv.org/abs/2612.40182) — abstract and metadata checked 2026-12-28.
- [Official Code](https://github.com/Hossein-j/godwit) — repository checked 2026-12-28.
