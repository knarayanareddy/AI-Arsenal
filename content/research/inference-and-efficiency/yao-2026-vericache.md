---
id: yao-2026-vericache
title: 'VeriCache: Turning Lossy KV Cache into Lossless LLM Inference'
phase: inference-and-efficiency
venue: arxiv-preprint
year: 2026
authors:
  - Yao, J.
  - Shen, S.
  - Du, K.
  - Feng, S.
  - Seo, D.
  - et al.
arxiv_id: '2605.17613'
arxiv_url: https://arxiv.org/abs/2605.17613
pdf_url: https://arxiv.org/pdf/2605.17613
code_url: null
venue_url: null
practical_applicability: high
reproduction_status: no-code
result_status: current
has_code: false
tldr: 'VeriCache drafts tokens with a lossy compressed KV cache, verifies them against the full cache stored outside GPU memory, and reports up to 4x higher throughput with outputs identical to full-cache decoding.'
key_contribution: 'Makes lossy KV-cache compression output-equivalent by overlapping compressed-cache drafting with low-bandwidth full-cache verification, keeping the full cache off GPU and preserving long drafting horizons.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - inference
  - efficiency
  - caching
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: 'Checked 2026-12-26: arXiv:2605.17613 metadata/abstract via arXiv API; abs page HTTP 200. Abstract-level check only; no implementation or output-equivalence test. No code repository linked in arXiv metadata.'
---

## Overview

VeriCache addresses a gap between KV-cache compression and long autoregressive outputs. Lossy caches — token dropping or quantization — look accurate on short outputs, but their outputs can diverge from full-cache decoding as generation continues, producing failures in code generation and tool calling. VeriCache uses the compressed cache to draft tokens and verifies them against the full cache. It keeps the full cache out of GPU memory and overlaps full-cache swapping with compressed-cache decoding.

## Why it's in the Arsenal

- It reframes KV-cache compression from a lossy memory tradeoff into an output-equivalence guarantee, which is the property production code and tool-use workloads often need.
- The design is a systems insight, not only a quality heuristic: compressed decoding is HBM-bandwidth-bound while fetching full KV is PCIe/network-bound, so the two overlap.
- It composes with existing compression methods through a uniform compressor interface and with traditional speculative decoding, making it relevant to teams already running vLLM- or SGLang-style caches.

## Core Contribution

VeriCache introduces an inference framework whose output matches full-KV-cache decoding while keeping most of the throughput of lossy KV-cache compression. The compressed cache drafts candidate tokens; the full cache verifies them. The main system problem is that the full cache must stay out of GPU memory while its verification data is swapped in cheaply. VeriCache exploits two facts: compressed-KV decoding and full-KV swapping use different resources and can overlap, and compressed-cache outputs are often similar enough to full-cache outputs that a long drafting horizon amortizes each full-cache swap. It supports token-dropping and quantization compressors via a uniform interface and applies to long-context decoding and remote prefix caching.

## Key Results

- VeriCache reports up to 4x higher throughput than full-KV-cache inference while producing outputs identical to full-cache decoding.
- The design supports long-context decoding and remote prefix caching, and composes with traditional speculative decoding.
- It works with a broad family of token-dropping and quantization methods through a uniform compressor interface.
- The abstract does not report the full experiment matrix, target hardware, model sizes, or the accuracy baseline it compares against; those are needed to assess the 4x figure on a specific deployment.

## Methodology

The full KV cache is kept in a slower tier (CPU memory or remote storage), while a compressed KV cache remains on GPU for fast drafting. Draft tokens are generated from the compressed cache. Verification requires the full KV cache, so the system overlaps HBM-bound compressed decoding with PCIe- or network-bound full-cache swap. When the actual verification diverges from the draft, the system falls back to the verified full-cache result, preserving output equivalence. The length of the drafting horizon depends on how close compressed and full outputs are; long horizons amortize the swap cost. A uniform compressor interface lets token-dropping and quantization algorithms plug in.

## Practical Applicability

VeriCache is a candidate architecture for serving long-context code generation, tool-calling agents, and other workloads where a compressed KV cache is attractive for throughput but silent divergence is unacceptable. It requires a faster tier large enough to hold the full KV cache and enough bandwidth to stream verification data. Evaluate on your own compressor, model, output length distribution, and interconnect; the 4x headline will be lower if swap bandwidth is scarce or outputs diverge often. It is not a substitute for recomputing or truncating context for tasks that need exact long-range recall beyond the full cache's storage tier.

## Limitations & Critiques

The abstract reports up to 4x throughput but gives no model sizes, hardware, batch sizes, latency breakdown, or quality measurements for tasks where the compressor diverges; the claim is theoretical plus selected experiments. No code repository is linked in the arXiv metadata, and no independent reproduction was identified as of 2026-12-26. The approach assumes the full cache can be stored and fetched from another tier; if PCIe or network bandwidth is the bottleneck, or if storage is insufficient, the swap cost may erase the gain. "Identical outputs" depends on deterministic verification and numerical consistency between compressed drafting and full-cache verification, which can be affected by floating-point nondeterminism, quantization, and tensor-parallel communication. Keeping full KV outside GPU memory also adds capacity planning and privacy considerations for remote prefix caching.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-26, and the arXiv record lists no code repository. The risk analysis in `haverbeck-2026-risk-kv-cache-compression` explains why lossy caches can fail under sharp retrieval, while `yao-2026-vericache` is the complementary systems answer: keep the lossy path for speed but verify with the full cache. Follow-up work could combine it with tiered caching in `feng-2025-evicpress` or block management in `kwon-2023-pagedattention`.

## Relation to the Arsenal

VeriCache sits in inference-and-efficiency with `cai-2025-r-kv`, `feng-2025-evicpress`, and `haverbeck-2026-risk-kv-cache-compression`. Its distinguishing property is exact output equivalence rather than a better lossy compression heuristic. It also relates to speculative decoding entries such as `leviathan-2022-speculative-decoding` and `kumar-2026-speculative-speculative-decoding`, because verification against a full cache is structurally similar, though the draft source here is a compressed cache rather than a smaller model.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2605.17613)
- [arXiv](https://arxiv.org/abs/2605.17613) — abstract and metadata checked 2026-12-26.
