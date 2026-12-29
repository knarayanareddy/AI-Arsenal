---
id: yang-2026-halo-hybrid-block-diffusion
title: 'HALO: Hybrid Attention-Linear Block Diffusion Language Models'
phase: architectures
venue: arxiv-preprint
year: 2026
authors:
  - Yang, Z.
  - Zhou, Y.
  - Song, Y.
  - Yu, H.
  - et al.
arxiv_id: '2612.33231'
arxiv_url: https://arxiv.org/abs/2612.33231
pdf_url: https://arxiv.org/pdf/2612.33231
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: HALO adapts hybrid attention-linear models to block diffusion with decomposed bidirectional GDN and associative draft memory; a 9B model fine-tuned from Qwen3.5-9B beats its autoregressive baseline and LLaDA-2.1-flash.
key_contribution: Makes hybrid full-attention and Gated DeltaNet backbones compatible with block diffusion by decomposing recurrence updates and keeping a separate draft-memory stream for parallel decoding.
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - attention
  - transformers
  - training
  - inference
added_date: '2026-12-28'
last_reviewed: '2026-12-28'
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: 'Reviewed 2026-12-28. Official: arXiv:2612.33231 API metadata and abs page (posted 2026-12-20). No code repo linked. Abstract-level check; no full paper or hands-on run. No independent reproduction identified.'
---

## Overview

HALO targets hybrid language models that combine full attention with fixed-state Gated DeltaNet layers. Those hybrids reduce long-context cache memory but remain limited by sequential decoding. Block diffusion allows parallel generation, but GDN is restricted to causal recurrence and the paper reports state degradation across heavily masked tokens. HALO is a block-diffusion framework built for these hybrid attention-linear backbones.

## Why it's in the Arsenal

- Combines parallel block generation with the compact cache of attention-linear hybrids rather than choosing one property.
- Requires only lightweight supervised fine-tuning from Qwen3.5-9B, making the architecture easier to test than a from-scratch hybrid pretraining run.
- Reports a 9B model that surpasses its data-matched autoregressive baseline and a 100B diffusion baseline on several benchmark families.

## Core Contribution

HALO has two main components. Decomposed Bidirectional GDN decouples surrounding context from local Delta updates, allowing intra-block bidirectionality while preserving pretrained representations. Associative Draft Memory keeps previous-step predictions in a separate stream to provide dense context without perturbing masked states. At inference, HALO generates initial block drafts alongside prefix-cache updates and uses selective parallel decoding for stable long-horizon generation.

## Key Results

- Fine-tuned from Qwen3.5-9B with lightweight supervised fine-tuning alone (2026), HALO-9B surpasses its data-matched autoregressive baseline and the 100B LLaDA-2.1-flash across reasoning, science, and coding benchmarks according to the paper.
- The authors report lossless parallel acceleration while retaining a compact long-context cache (2026); the abstract gives no per-benchmark scores or speedup numbers.

## Methodology

The framework starts from a hybrid full-attention and Gated DeltaNet backbone. It decomposes GDN updates into surrounding context and local Delta terms so masked-token training can be bidirectional inside a block without breaking pretrained behavior. Associative Draft Memory stores prior-step predictions outside the masked state, and inference combines block drafts with prefix-cache updates and selective parallel decoding. The main experiment fine-tunes Qwen3.5-9B with supervised data and compares against an autoregressive baseline and LLaDA-2.1-flash.

## Practical Applicability

If you are adapting hybrid attention-linear models for parallel decoding, HALO is a research prototype to watch rather than a drop-in serving change. It needs model-specific fine-tuning and code that is not linked in the arXiv metadata. Treat the reported lossless acceleration as a claim to verify with your own block sizes, context lengths, and latency measurements.

## Limitations & Critiques

- No code repository is linked in the arXiv metadata and no independent reproduction was identified as of 2026-12-28.
- The abstract gives no numeric benchmark scores, decoding speedups, block sizes, context lengths, or memory measurements, so the size of the claimed lossless acceleration cannot be checked from this entry.
- HALO-9B is fine-tuned from Qwen3.5-9B; the paper summary does not separate gains from the hybrid architecture, block diffusion, and supervised fine-tuning.
- The framework is designed around Gated DeltaNet layers and block diffusion; transfer to other linear-attention layers or autoregressive-only serving is not established, and long-horizon stability beyond the reported benchmarks is not quantified.

## Reproductions & Follow-up Work

No code repository is linked in the arXiv metadata, and no independent reproduction was identified as of 2026-12-28. Replicating HALO requires the Qwen3.5-9B base model, the decomposed GDN and draft-memory training code, and a block-diffusion inference engine.

## Relation to the Arsenal

HALO belongs in the architectures phase with hybrid and linear-attention work such as `feng-2026-recurloop-transformer`, `gu-2023-mamba`, `jolicoeur-martineau-2026-sliding-window-beats-linear-attention`, and `ackermann-2026-hadamard-linear-attention`. Its distinction is using block diffusion rather than autoregressive decoding to get parallel generation from a hybrid attention-linear backbone. It also relates to inference-and-efficiency entries on parallel and speculative decoding.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.33231)
- [arXiv](https://arxiv.org/abs/2612.33231) — abstract and metadata checked 2026-12-28.
