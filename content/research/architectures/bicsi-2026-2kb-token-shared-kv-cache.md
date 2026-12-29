---
id: bicsi-2026-2kb-token-shared-kv-cache
title: 'The 2KB Token: Attending Directly to a Shared Cross-Layer KV Cache'
phase: architectures
venue: arxiv-preprint
year: 2026
authors:
  - Bicsi, L.
arxiv_id: '2612.40502'
arxiv_url: https://arxiv.org/abs/2612.40502
pdf_url: https://arxiv.org/pdf/2612.40502
code_url: null
venue_url: null
practical_applicability: high
reproduction_status: no-code
result_status: current
has_code: false
tldr: Compresses all layers of a token's KV cache into one shared 2 KB int4 code attended directly in a fused Triton kernel, keeping 98.8-99.3% of bf16 LongBench quality while cutting KV memory 64-72x.
key_contribution: Introduces a cross-layer shared 2 KB int4 KV code and a fused Triton attention kernel that never unpacks keys or values back to bf16, trained offline on frozen models with self-distilled KL healing.
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - attention
  - inference
  - efficiency
  - caching
added_date: '2026-12-28'
last_reviewed: '2026-12-28'
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: 'Reviewed 2026-12-28. Official: arXiv:2612.40502 API metadata and abs page (posted 2026-12-24). No code repo linked. Abstract-level check; no full paper or hands-on run. No independent reproduction identified.'
---

## Overview

The 2KB Token attacks the memory cost of long-context KV caching. The paper reports that on Qwen3-4B a bf16 token's keys and values take 147 KB across layers, so a 24 GB GPU exhausts memory at four concurrent 32k-token sequences, and at two on Llama-3.1-8B. It replaces a token's per-layer keys and values with a single shared 2 KB int4 code and attends to that code directly through a fused Triton kernel.

## Why it's in the Arsenal

- Targets KV capacity and memory traffic together, with a code layout designed for direct attention rather than dequantization before every layer.
- Keeps model weights frozen and trains only a lightweight encoder and decoder offline, making it cheaper to try on existing open-weight checkpoints.
- Reports both quality retention and serving outcomes, including larger batch capacity and higher peak throughput on a single 24 GB GPU.

## Core Contribution

Instead of compressing each layer's KV separately, the method stores all layers' keys and values for one token in a single shared int4 code of about 2 KB. Each layer reads only a depth-local cyclic slice of that code, which the authors say cuts per-layer memory traffic 2.67x below bf16 without approximation in the access pattern. A fused Triton kernel computes attention against the compressed representation without unpacking it to bf16. The lightweight encoder and decoder are trained offline in a few hours on one GPU by self-distilled KL healing while the base model stays frozen. The paper also shows composition with SnapKV for an additional compression step.

## Key Results

- Across Qwen3-4B and Llama-3.1-8B-Instruct (2026), the 2 KB token retains 98.8-99.3% of exact bf16 on an 8-task LongBench evaluation and matches bf16 on 32k RULER needle retrieval.
- Composing the method with SnapKV reaches 1 KB per token (144x compression) with zero accuracy drop in the reported tests (2026).
- On one 24 GB L4, decoding is reported 7.9-9.0x faster than reconstructing K/V per layer at matched batch sizes, and unlocks 21-32x larger batches: up to 64 concurrent 32k sequences (over 2M cached tokens) and 2.0-5.25x higher peak throughput (2026).

## Methodology

An encoder maps a token's layer-wise keys and values into a shared int4 code; each layer accesses a depth-local cyclic slice, and a decoder can reconstruct values when needed. A fused Triton kernel attends directly to the code, so the working set per layer is the slice rather than the full bf16 cache. The encoder and decoder are optimized offline with self-distilled KL healing on a frozen base model. The evaluation covers Qwen3-4B and Llama-3.1-8B-Instruct, LongBench, RULER needle retrieval at 32k, SnapKV composition, and decode throughput and concurrency on an L4 GPU.

## Practical Applicability

If long-context serving is limited by KV capacity on a single GPU, this layout is a candidate to benchmark against per-layer quantization and eviction. It is most attractive when you can run a custom Triton kernel and train a lightweight per-model encoder, because the method is not a drop-in flag. Test your own reasoning, coding, and agentic tasks: the reported 98.8-99.3% retention is on eight LongBench tasks, not a guarantee of exact behavior everywhere.

## Limitations & Critiques

- No code repository is linked in the arXiv metadata, so the fused Triton kernel, encoder training recipe, and serving integration must be reconstructed before the 7.9-9.0x decode claim can be checked.
- The quality evidence covers Qwen3-4B and Llama-3.1-8B-Instruct on eight LongBench tasks, 32k RULER needle retrieval, and a SnapKV composition; harder multi-hop retrieval, code, and agentic workloads are not reported in the abstract.
- The method leaves 0.7-1.2% of bf16 LongBench quality behind, which may matter for long chains of reasoning even if it is small on aggregate benchmarks.
- The encoder and decoder are model-specific and trained offline for a few hours on one GPU; there is no per-token adaptive fallback described in the abstract, and no independent reproduction was identified as of 2026-12-28.

## Reproductions & Follow-up Work

No code repository is linked in the arXiv metadata and no independent reproduction was identified as of 2026-12-28. Replication requires implementing the shared int4 code layout, the fused Triton kernel, and the self-distilled encoder/decoder training for a target base model.

## Relation to the Arsenal

This entry sits in architectures because it proposes a new shared cross-layer KV representation and attention kernel, while its main payoff is inference efficiency. It relates to `kwon-2023-pagedattention` for block-managed KV caches, `xiao-2023-streamingllm` and `cai-2025-r-kv` for KV eviction and compression, and `feng-2025-evicpress` for tiered cache management. Unlike eviction methods, it keeps a compressed representation of every token rather than discarding tokens.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.40502)
- [arXiv](https://arxiv.org/abs/2612.40502) — abstract and metadata checked 2026-12-28.
