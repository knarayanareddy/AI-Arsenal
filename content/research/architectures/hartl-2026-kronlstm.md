---
id: hartl-2026-kronlstm
title: Kronecker Delta Rule for Long Context Linear Attention
phase: architectures
venue: arxiv-preprint
year: 2026
authors:
  - Hartl, A.
  - Zólyomi, L.
  - List, M.
  - Klambauer, G.
  - et al.
arxiv_id: '2610.26834'
arxiv_url: https://arxiv.org/abs/2610.26834
pdf_url: https://arxiv.org/pdf/2610.26834
code_url: https://github.com/NX-AI/KronLSTM
venue_url: null
practical_applicability: low
reproduction_status: code-available
result_status: current
has_code: true
tldr: KronLSTM adds a Kronecker Delta Rule update to xLSTM's linear attention, revising targeted associations along one matrix direction; it is competitive with DeltaNet models and strongest on long-context benchmarks.
key_contribution: Introduces a minimally invasive associative-memory update rule whose dynamics form a Markov chain with uniformly bounded expected memory norm, so long-context recurrent attention stays stable without extra normalisation of the memory state.
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - transformers
  - attention
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the arXiv record and the linked venue or third-party index page; title, authors, venue, code and reproduction fields checked. Abstract-level check only; no full-paper reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## Overview

KronLSTM extends the xLSTM family of linear-attention architectures with a new associative-memory update rule, the Kronecker Delta Rule. The rule corrects targeted associations by modifying the memory matrix along a single direction, which the authors argue reduces interference with previously stored information compared with standard delta-rule updates. They target long-context language modeling and provide an analytical account of the memory's stability.

## Why it's in the Arsenal

- Linear-attention and recurrent-memory architectures are a practical route to long-context inference without quadratic attention, and stability of the memory state is a common implementation concern.
- The paper combines a new update rule with a mathematical stability argument and open code/models, making it useful as a comparable long-context attention baseline.

## Core Contribution

The Kronecker Delta Rule is a memory-revision mechanism that changes an associative matrix memory along one direction in matrix space. The authors show that the resulting memory dynamics can be described as a Markov chain converging to a steady-state distribution, and that the expected norm of the memory matrix remains uniformly bounded over the input sequence. This gives a stability guarantee without adding separate normalisation or stabilisation mechanisms for the memory state. The paper evaluates the update against DeltaNet-family baselines on language-model benchmarks, with reported strength on long-context tasks.

## Key Results

- Experiments report that KronLSTM is competitive with, and often outperforms, existing linear-attention architectures including models of the (Gated) DeltaNet family.
- Performance is described as particularly strong on long-context benchmarks, though the abstract does not give per-benchmark scores or context lengths.
- The stability analysis proves a uniformly bounded expected memory norm throughout the input sequence and convergence of the memory dynamics as a Markov chain, rather than relying on empirical clipping.

## Methodology

KronLSTM modifies xLSTM's linear-attention memory update so that targeted associations are revised along one matrix direction. The authors analyse the update as a Markov chain with a steady-state distribution and bound the expected memory norm, then compare language-modeling and long-context performance against linear-attention and DeltaNet-family baselines. Code and models are released.

## Practical Applicability

If you are implementing or evaluating long-context recurrent linear attention, KronLSTM offers a drop-in-style update rule and a stability property to check. Benchmark it against DeltaNet-family models on your own context lengths and serving stack: the abstract reports competitive and long-context gains but does not provide the exact suite, and recurrent attention performance depends heavily on kernel implementation and state precision.

## Limitations & Critiques

The abstract gives no numeric benchmark table, context-length range or model sizes, so the strength of the long-context advantage cannot be sized from the summary alone. The theoretical bound concerns the expected memory norm under the stated dynamics; it does not cover numerical precision, kernel approximations or finite-sample training behavior. No independent reproduction was identified as of 2026-12-25; the GitHub repository returned HTTP 200 on that date.

## Reproductions & Follow-up Work

Code and models are linked from the arXiv record at the NX-AI KronLSTM repository and a Hugging Face collection, both reachable on 2026-12-25. No independent reproduction was identified as of that date.

## Relation to the Arsenal

KronLSTM sits with architectures entries on attention and state memory, and with long-context and efficiency work. It is relevant wherever a project trades dense attention for recurrent linear memory and needs a stability argument.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2610.26834)
- [arXiv](https://arxiv.org/abs/2610.26834) — abstract and submission history checked 2026-12-25.
- [Official Code](https://github.com/NX-AI/KronLSTM) — linked from the arXiv record; repository reachable on 2026-12-25.
- [Hugging Face Papers discussion](https://huggingface.co/papers/2610.26834)
