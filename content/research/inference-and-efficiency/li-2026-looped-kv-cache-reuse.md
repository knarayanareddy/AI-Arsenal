---
id: li-2026-looped-kv-cache-reuse
title: 'Good Readers Can Be Poor Writers: KV Cache Reuse in Looped Language Models'
phase: inference-and-efficiency
venue: arxiv-preprint
year: 2026
authors:
  - Li, M.
  - Li, X.
arxiv_id: '2612.41143'
arxiv_url: https://arxiv.org/abs/2612.41143
pdf_url: https://arxiv.org/pdf/2612.41143
code_url: https://github.com/ElementQi/looped-kv
venue_url: null
practical_applicability: medium
reproduction_status: code-available
result_status: current
has_code: true
tldr: 'In looped transformers, KV-cache read and write policies are coupled: a half-KV policy flips from +4.4 to -8.0 points on Ouro, and class-keyed prefixes plus read-only reuse improve vLLM serving.'
key_contribution: Shows that cache-reading policies and cache-writing policies in looped Transformers cannot be evaluated in isolation, and introduces class-keyed prefixes and read-only terminal reuse for faster, corruption-free vLLM inference.
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - attention
  - caching
  - inference
  - transformers
added_date: '2026-12-28'
last_reviewed: '2026-12-28'
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: 'Reviewed 2026-12-28. Official: arXiv:2612.41143 API metadata and abs page (posted 2026-12-24). Official code repo HTTP 200. Abstract-level check; no full paper or hands-on run. No independent reproduction identified.'
---

## Overview

Looped language models reuse the same Transformer layers across several passes per token and write new keys and values on each pass. This paper shows that the policy used to read earlier KV entries and the policy that writes new entries are coupled: even a discarded pass reshapes later writes. The authors study this effect on frozen Ouro and ARLoop models and propose cache-prefix and reuse rules for vLLM.

## Why it's in the Arsenal

- Identifies a correctness trap in looped-model cache reuse: prefix entries from one loop policy can corrupt the cache built under another.
- Releases an official implementation and reports concrete vLLM serving improvements for short replies and shared prefixes.
- Connects theoretical analysis of read dependencies with practical class-keyed prefixes and read-only terminal reuse, making it directly useful to serving engineers.

## Core Contribution

The authors separate the reader and writer roles in looped attention. On Ouro-1.4B they show that half-KV policy 1133 leads 1222 by 4.4 points on Ouro's own cache, but trails by 8.0 when each policy builds its own cache. On ARLoop, pairing one policy's writes with another's reads beats both. Tracing read dependencies yields exact prefill critical paths, copying bounds, and prefix classes (2R-3 classes for 2^R-R-1 two-slot policies). Based on those classes, the paper adds class-keyed prefixes to prevent silent corruption and read-only terminal reuse (RTR-RO) to share a trained-depth prefix across depths.

## Key Results

- On Ouro-1.4B with 1,280 MMLU-Pro items (2026), half-KV policy 1133 leads policy 1222 by 4.4 points on Ouro's cache yet trails by 8.0 points when each policy builds its own cache.
- In vLLM, class-keyed prefixes prevent silent corruption and halve 8K serving time on 8-token replies (1.04x at 256 tokens) (2026).
- Read-only terminal reuse shares one trained-depth prefix across depths, giving 2.97x faster prefill and reducing memory from 72 to 24 GiB at 12 passes (2026).

## Methodology

The paper models looped attention as alternating read and write steps across passes, traces which earlier cache entries affect later writes, and derives prefill critical paths and prefix equivalence classes. It then implements class-keyed prefixes in vLLM so cached entries are only reused within a compatible class, and defines read-only terminal reuse where later depths consume a prefix written at one trained depth. Experiments compare policies with shared and separately built caches on Ouro and ARLoop, and measure serving time, prefill speed, and memory on vLLM.

## Practical Applicability

If you serve a looped language model, treat cache prefixes as keyed by loop policy and depth instead of using a generic prompt-prefix cache. Class-keyed prefixes are the safety fix if you already reuse KV across calls; read-only terminal reuse is the performance option when several depths can share one prefix. Measure short replies separately from long generations because the reported gain is largest for 8-token replies and only 1.04x at 256 tokens.

## Limitations & Critiques

- The evaluation centres on frozen Ouro-1.4B and ARLoop; other looped architectures, larger models, and training-time interactions are not covered in the abstract.
- The theoretical prefix classes and critical paths depend on exact two-slot policy assumptions; the abstract does not show how sensitive the serving gains are to approximate caching or mixed policies.
- The 8K serving-time halving is measured on 8-token replies and shrinks to 1.04x at 256 tokens, so workloads with long outputs should not expect the same improvement.
- No independent reproduction was identified as of 2026-12-28. The official code repository returned HTTP 200, but this entry does not verify its test coverage or vLLM version compatibility.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-28. The official repository at https://github.com/ElementQi/looped-kv returned HTTP 200 on 2026-12-28. Replication requires the Ouro and ARLoop checkpoints, the class-keyed prefix logic, and a vLLM build matching the paper's version.

## Relation to the Arsenal

This entry sits in inference-and-efficiency alongside KV-cache and serving work such as `kwon-2023-pagedattention` for prefix reuse, `cai-2025-r-kv` for KV-cache budgets, and `lu-2026-loopmax` for looped-model inference. It also connects to looped-transformer architecture entries such as `feng-2026-recurloop-transformer` and `tian-2026-looptitan`. Its distinct contribution is showing that reuse keys must encode loop policy and depth, not just token position.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.41143)
- [arXiv](https://arxiv.org/abs/2612.41143) — abstract and metadata checked 2026-12-28.
- [Official Code](https://github.com/ElementQi/looped-kv) — repository checked 2026-12-28.
