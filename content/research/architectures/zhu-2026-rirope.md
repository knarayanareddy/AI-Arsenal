---
id: zhu-2026-rirope
title: Native Position Reindexing for Sparse Attention
phase: architectures
venue: arxiv-preprint
year: 2026
authors:
  - Zhu, L.
  - Qiu, Z.
  - Li, Z.
  - Wan, Z.
  - et al.
arxiv_id: '2611.37952'
arxiv_url: https://arxiv.org/abs/2611.37952
pdf_url: https://arxiv.org/pdf/2611.37952
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: Co-designs positional encoding with sparse attention by reindexing each query's selected tokens to consecutive positions during training and inference; RiRoPE gained 6.14 RULER points at 64K and 4.40 HELMET points on OLMo-3-7B.
key_contribution: Shows sparse-attention positions should be trained natively rather than inherited from dense attention, and solves the key-reuse problem with structure-aware rotation reuse and fused kernels that keep tensor-core matrix multiplication.
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - attention
  - transformers
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the arXiv record and the linked venue or third-party index page; title, authors, venue, code and reproduction fields checked. Abstract-level check only; no full-paper reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## Overview

Sparse attention changes which keys each query sees, but most sparse-attention models keep positional encodings designed for dense attention. This means positional distances for selected tokens can be large and poorly covered during training. Native Position Reindexing proposes giving each query's selected tokens consecutive positions in their original order during both training and inference, so relative distances are bounded by the attention budget rather than the full sequence length.

## Why it's in the Arsenal

- It identifies a concrete mismatch in long-context sparse attention and offers a positional-encoding fix that is trained rather than applied only at inference.
- The kernel-level solution to rotation reuse is the practical bridge between the idea and real speedups; without it, query-dependent positions would erase sparse attention's efficiency.

## Core Contribution

The paper makes position reindexing native to sparse-attention training and instantiates it for rotary embeddings as ReIndexing RoPE (RiRoPE). Query-dependent rotations prevent straightforward reuse of rotated keys, so the authors introduce structure-aware rotation reuse and fused kernels that preserve tensor-core matrix multiplication without materialising per-pair rotated keys. They also compare native training with inference-only reindexing, using RULER and HELMET benchmark scores on OLMo-3-7B at context lengths up to 512K.

## Key Results

- With matched OLMo-3-7B continued pretraining, RiRoPE outperformed a sparse-attention baseline using RoPE with YaRN at 64K by 6.14 RULER points (74.10 to 80.24) and 4.40 HELMET points (42.97 to 47.37).
- At 512K, eight times the training length, it retained about 90% of its 64K RULER score without further training or positional retuning.
- Native training outperformed inference-only switching by 21.24 RULER points at 256K.

## Methodology

For each query, the selected tokens are reindexed consecutively in their original order, and RoPE rotations are computed from those query-dependent positions. Training and inference both use this rule. The authors implement structure-aware rotation reuse and fused kernels to avoid materialising per-pair keys, then run matched OLMo-3-7B continued-pretraining comparisons against RoPE with YaRN at 64K, 256K and 512K, measuring RULER and HELMET.

## Practical Applicability

If you use sparse attention for long-context inference, check whether your positional encoding still assumes dense attention distances. RiRoPE's lesson is to train with the same query-dependent reindexing used at inference and to implement rotation reuse in the kernel; inference-only switching left a 21-point gap at 256K in the reported setup. Test at your target context length and with your serving kernels, because the benefit depends on both.

## Limitations & Critiques

The experiments use matched OLMo-3-7B continued pretraining and two long-context evaluations, so the result may vary with model family, pretraining recipe and sparse-attention pattern. The abstract does not report latency or memory measurements for the fused kernels, and custom kernels are required to realise the efficiency claim. No code link was listed in the arXiv metadata checked on 2026-12-25, and no independent reproduction was identified.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-25. The arXiv record lists no code repository; the paper describes fused kernels and rotation reuse, so a replication would need a kernel implementation on the target GPU stack.

## Relation to the Arsenal

This entry is part of architectures work on sparse and long-context attention, alongside MSA2 and Recurloop. It is also relevant to inference-efficiency entries because the positional fix only pays off when rotation reuse avoids materialising per-pair keys.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2611.37952)
- [arXiv](https://arxiv.org/abs/2611.37952) — abstract and submission history checked 2026-12-25.
- [Hugging Face Papers discussion](https://huggingface.co/papers/2611.37952)
