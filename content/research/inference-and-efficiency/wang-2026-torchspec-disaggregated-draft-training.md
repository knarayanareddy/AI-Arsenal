---
id: wang-2026-torchspec-disaggregated-draft-training
title: 'TorchSpec: A Framework for Disaggregated Speculative Decode Training'
phase: inference-and-efficiency
venue: arxiv-preprint
year: 2026
authors:
  - Wang, Y.
  - Liu, Y.
  - Wu, Q.
  - Eldenk, D.
  - et al.
arxiv_id: '2612.40677'
arxiv_url: https://arxiv.org/abs/2612.40677
pdf_url: https://arxiv.org/pdf/2612.40677
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: TorchSpec separates target-model hidden-state generation from draft training into independently sized GPU pools linked by a bounded-memory store, enabling 64K-context Kimi-K3 draft training without writing tens of TB to disk.
key_contribution: A disaggregated training framework for speculative-decoding drafters that streams target hidden states through bounded memory, supports offline replay, and trained Kimi-K3 EAGLE-3, DFlash2, and DSpark drafts at up to 64K context.
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - inference
  - efficiency
  - training
added_date: '2026-12-28'
last_reviewed: '2026-12-28'
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: 'Reviewed 2026-12-28. Official: arXiv:2612.40677 API metadata and abs page (posted 2026-12-24). No code repo linked. Abstract-level check; no full paper or hands-on run. No independent reproduction identified.'
---

## Overview

TorchSpec targets the data-generation cost of training speculative-decoding draft models. Popular draft-training algorithms such as EAGLE-3 and DFlash need target hidden states for every token, which requires a forward pass through a large target model. For a frontier target such as Kimi-K3, a common recipe has about 300K samples up to 64K tokens, and offline generation can write tens of terabytes of hidden states before draft training starts. TorchSpec disaggregates target inference and draft training into separately sized GPU pools connected by a store that streams states through bounded memory.

## Why it's in the Arsenal

- Addresses the hidden-state storage and per-GPU memory wall that limits draft training for frontier targets at long context.
- Decouples target inference capacity from draft training capacity instead of fixing their ratio by colocation.
- Reports training three released Kimi-K3 drafters at up to 64K context and gives a serving-throughput result for DFlash2.

## Core Contribution

TorchSpec makes target inference and draft training independent GPU pools. A store streams target hidden states through bounded memory instead of writing them to disk, and an offline replay mode lets draft-training algorithms such as DSpark and DFlash make multiple epochs over the same data. In the paper's Kimi-K3 configuration at 64K context, target weights and the draft's training state under forward KL loss together exceed per-GPU memory; disaggregation removes that colocation constraint. TorchSpec was used to train the released Kimi-K3 drafts EAGLE-3, DFlash2, and DSpark without persisting hidden states to storage.

## Key Results

- TorchSpec trained the released Kimi-K3 drafts EAGLE-3, DFlash2, and DSpark at context lengths up to 64K without writing hidden states to storage (2026).
- A single DSpark training run processed about 2.18B input tokens in 1.1K GPU-hours; the DFlash2 draft improves serving throughput over non-speculative decoding by 2.1x at concurrency 1 and 1.16x at concurrency 32 (2026).

## Methodology

The framework separates a target-inference pool from a draft-training pool and connects them with a store that streams hidden states through bounded memory. Draft-training jobs can use an offline replay mode to iterate over the same streamed data for multiple epochs. The paper trains EAGLE-3, DFlash2, and DSpark drafters for Kimi-K3 at up to 64K context, reports the token volume and GPU-hours for a DSpark run, and measures DFlash2 serving throughput at two concurrency levels.

## Practical Applicability

If you train speculative-decoding drafters for large targets or long contexts, TorchSpec suggests disaggregating target forward passes from draft training and streaming states rather than materializing a hidden-state dataset. This is infrastructure work: it needs a pool scheduler, a state store, and enough network bandwidth. Use it when hidden-state storage or per-GPU memory blocks colocated training; for small targets or short contexts, colocation may remain simpler.

## Limitations & Critiques

- No code repository is linked in the arXiv metadata and no independent reproduction was identified as of 2026-12-28; the framework does not appear to be released in the abstract.
- The abstract does not report cluster size, interconnect, store bandwidth, or how disaggregation affects end-to-end training time versus a colocated baseline beyond the DSpark GPU-hour figure.
- Results are tied to Kimi-K3 and three draft families; transfer to other targets and draft algorithms, and the accuracy of the trained drafts, are not detailed in the abstract.
- Disaggregation adds a streaming store and scheduling layer, which can introduce new failure modes in long runs; offline replay helps multiple epochs, but online draft training is described only as future work.

## Reproductions & Follow-up Work

No code repository is linked in the arXiv metadata, and no independent reproduction was identified as of 2026-12-28. Replicating TorchSpec requires target-model inference workers, draft-training workers, and a streaming hidden-state store with bounded memory.

## Relation to the Arsenal

TorchSpec sits in inference-and-efficiency beside speculative-decoding entries such as `leviathan-2022-speculative-decoding`, `kumar-2026-speculative-speculative-decoding`, `sandler-2025-disparate-speculative-decoding`, and `teoh-2026-soft-mtp`. Those entries cover the decoding algorithms and draft architectures; TorchSpec addresses how to generate the hidden-state training data at frontier scale. It also relates to distributed training and serving infrastructure work in the catalog.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.40677)
- [arXiv](https://arxiv.org/abs/2612.40677) — abstract and metadata checked 2026-12-28.
