---
id: ye-2026-mapped-attention-virtual-pages
title: 'MappedAttention: Grouping Similar Keys into Virtual Pages for Sparse Attention'
phase: architectures
venue: arxiv-preprint
year: 2026
authors:
  - Ye, X.
  - Lin, Q.
  - Li, X.
  - Wong, K.-C.
arxiv_id: '2612.30315'
arxiv_url: https://arxiv.org/abs/2612.30315
pdf_url: https://arxiv.org/pdf/2612.30315
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: MappedAttention groups similar KV blocks into virtual pages with coherent router keys without moving the cache; at 1M tokens it runs the router 7.88x faster and the decode step 1.39x faster than the original router.
key_contribution: A training-free sparse-attention router that groups similar blocks into virtual pages using a causal online key-similarity rule and split-plane NVFP4 page keys, reducing router scan cost without sacrificing attention quality.
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - attention
  - caching
  - inference
added_date: '2026-12-28'
last_reviewed: '2026-12-28'
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: 'Reviewed 2026-12-28. Official: arXiv:2612.30315 API metadata and abs page (posted 2026-12-18). No code repo linked. Abstract-level check; no full paper or hands-on run. No independent reproduction identified.'
---

## Overview

MappedAttention targets the router cost in native sparse attention. In those systems, tokens are grouped into pages, one router key is scored per page, and only top pages are attended. At one million tokens, the paper reports that routers occupy 32.3% of each Qwen4-35B-A3B decode step at batch size 32. Enlarging contiguous pages speeds the scan but mixes unrelated neighbouring tokens and dilutes page context.

## Why it's in the Arsenal

- Targets the router scan itself, which becomes a large share of decode time at million-token contexts.
- Is training-free and groups keys by similarity without moving the KV cache, so it can be layered onto existing sparse-attention indices.
- Reports quality and speed on Qwen4 and says the router generalizes to DeepSeek-V4-Flash and GLM-5.3-Flash without calibration.

## Core Contribution

MappedAttention builds virtual pages containing similar blocks rather than contiguous blocks. A causal online rule groups blocks using key similarity and rotary span, with a local adjacency bonus, without moving the KV cache. The page keys are stored in split-plane NVFP4 and refreshed on a split cadence, which cuts router key reads by 12.64x. Because the page keys are more coherent, the router can scan fewer, larger pages while preserving the attention quality of the original router.

## Key Results

- At one million tokens (2026), the in-model router runs 7.88x faster and the decode step runs 1.39x faster than its original router instance; split-plane NVFP4 page keys cut router key reads by 12.64x.
- Qwen4 averages 77.6% over five reasoning, long-code, and retrieval tasks, against 76.3% with its original router and 75.8% with enlarged contiguous pages (2026).
- Without calibration, MappedAttention generalizes to DeepSeek-V4-Flash and GLM-5.3-Flash and sparsifies the full-attention layers of three hybrid models (2026).

## Methodology

The method starts from native sparse attention, where pages are contiguous and router keys are scanned at each decode step. It defines a causal online grouping rule based on key similarity and rotary span with a local adjacency bonus, and assigns coherent virtual page keys without relocating KV entries. Split-plane NVFP4 with a split refresh cadence stores and updates those keys. The paper benchmarks the router and decode step at one million tokens, evaluates five tasks on Qwen4, and tests transfer to DeepSeek-V4-Flash, GLM-5.3-Flash, and hybrid models without calibration.

## Practical Applicability

If you serve long-context sparse attention at very long contexts and the router scan is a measurable part of decode time, virtual-page grouping is a candidate to prototype. It needs support in the indexer and storage format for split-plane NVFP4 keys. Compare end-to-end latency, not just router time, and verify that the quality parity on five tasks holds for your retrieval workload.

## Limitations & Critiques

- No code repository is linked in the arXiv metadata and no independent reproduction was identified as of 2026-12-28; this entry is abstract-level only.
- The quality averages (77.6% vs 76.3% and 75.8%) cover five tasks, so the result is close to the baseline and does not establish broad quality preservation.
- The headline 7.88x router speedup and 1.39x decode-step speedup are at one million tokens for specific models; end-to-end latency, batching effects, and memory overhead of page metadata are not reported in the abstract.
- The NVFP4 split-plane key format and refresh cadence may require specific hardware or kernel support. The paper names Qwen4, DeepSeek-V4-Flash, and GLM-5.3-Flash, but model availability and reproducibility details are not in the abstract.

## Reproductions & Follow-up Work

No code repository is linked in the arXiv metadata, and no independent reproduction was identified as of 2026-12-28. Replicating MappedAttention requires the native sparse-attention indexer, the virtual-page grouping rule, split-plane NVFP4 key storage, and the same long-context benchmark harness.

## Relation to the Arsenal

MappedAttention belongs in architectures beside other sparse-attention entries such as `yuan-2025-native-sparse-attention`, `lai-2026-minimax-sparse-attention-2`, and `zhang-2025-spargeattention`. Those designs define sparse attention patterns and kernels; MappedAttention changes how page keys are grouped and stored for routing. It also relates to indexing and memory work such as `kwon-2023-pagedattention` and to long-context efficiency entries in inference-and-efficiency.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.30315)
- [arXiv](https://arxiv.org/abs/2612.30315) — abstract and metadata checked 2026-12-28.
