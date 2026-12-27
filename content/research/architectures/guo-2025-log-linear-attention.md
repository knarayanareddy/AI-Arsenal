---
id: guo-2025-log-linear-attention
title: 'Log-Linear Attention'
phase: architectures
venue: iclr
year: 2026
authors:
  - Guo, H.
  - Yang, S.
  - Goel, T.
  - Xing, E. P.
  - Dao, T.
  - et al.
arxiv_id: '2506.04761'
arxiv_url: https://arxiv.org/abs/2506.04761
pdf_url: https://arxiv.org/pdf/2506.04761
code_url: null
venue_url: "https://proceedings.iclr.cc/paper_files/paper/2026/hash/939a9a2604f13729a4ec36ad25d10c60-Abstract-Conference.html"
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: 'Replaces the fixed-size state of linear attention with a logarithmically growing set of hidden states, keeping matmul-rich training and log-linear compute while adding capacity that pure RNN-style attention lacks.'
key_contribution: 'Generalizes linear attention and state-space models to retain O(log T) hidden states instead of one fixed state, with a growth function that preserves a parallel matmul form and improves quality on Mamba-2 and Gated DeltaNet case studies.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - attention
  - transformers
  - efficiency
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: checked arXiv:2506.04761 metadata/abstract via arXiv API and the ICLR 2026 proceedings record; no code repository linked in arXiv metadata. Independent: OpenAlex https://openalex.org/W4416076333 lists 63 citations. Abstract-level check; no full paper or hands-on test."
---

## Overview

Log-Linear Attention addresses a structural limit shared by linear attention and state-space models: they summarize the entire past in one fixed-size hidden state. The paper keeps a set of hidden states that grows logarithmically with sequence length, and chooses a growth schedule that still admits a matmul-rich parallel form. It is a general framework, illustrated by building log-linear variants of Mamba-2 and Gated DeltaNet.

## Why it's in the Arsenal

- It isolates the central tradeoff in subquadratic sequence models: constant-memory recurrence is cheap but loses detail, while full attention stores too much.
- The paper gives an engineering template for adding memory levels to existing linear-attention architectures without reverting to quadratic attention.
- It belongs with `gu-2023-mamba`, `feng-2026-recurloop-transformer`, and `tian-2026-looptitan`, which explore the boundary between recurrent state and explicit context storage.

## Core Contribution

The contribution is an attention mechanism whose hidden state is not a single vector or matrix but a collection of O(log T) states. With a particular growth function, the model can be trained using a parallel scan-like or matmul-rich decomposition whose compute cost is log-linear in sequence length. Because the framework is described independently of a specific recurrent rule, it can wrap existing linear-time layers: the authors instantiate log-linear variants of Mamba-2 and Gated DeltaNet and compare them with their linear-time versions. The mechanism trades some memory and compute for more preserved context than a fixed-state RNN.

## Key Results

- Log-linear attention replaces the fixed-size hidden state with a logarithmically growing set of hidden states and has compute cost that is log-linear in sequence length under the chosen growth function.
- The paper instantiates the framework on Mamba-2 and Gated DeltaNet and reports that the log-linear variants perform well compared with their linear-time versions.
- The abstract reports no numeric perplexity, accuracy, or throughput table, so the size of the quality gain and the wall-clock cost cannot be derived from the summary alone.
- The comparison is against linear-time variants of the same families; it is not presented as a head-to-head win over full softmax attention in the abstract.

## Methodology

Standard linear attention and SSM layers update a single recurrent state per head. Log-linear attention keeps multiple states at different temporal resolutions, adding new states as the sequence grows so that older context is not forced through one fixed-capacity summary. The growth function is chosen so the computation can still be expressed as matmul-rich operations across the sequence, preserving GPU efficiency during training rather than reverting to a slow sequential loop. The paper treats the construction as a framework and applies it to two existing architectures against their linear-time baselines to show that the idea is portable across recurrent designs; the abstract reports that the variants perform well but provides no latency or token-level results.

## Practical Applicability

If you are choosing a long-context architecture and the constant-state bottleneck of linear attention is a concern, log-linear attention suggests a middle point: keep more than one state and design their growth so the layer remains efficiently trainable. For engineers working on serving, the extra states mean the inference-time memory and update cost is not constant; benchmark the resulting cache footprint against attention and linear-attention baselines. If you already run a fixed-state architecture and cannot retrain, this is not an inference-only patch.

## Limitations & Critiques

The abstract leaves the evaluation details unspecified: no model sizes, token counts, benchmark names, or numeric deltas are given, and the phrase "perform well" makes the effect size hard to assess. No code repository is linked in the arXiv metadata, and no independent reproduction was identified as of 2026-12-26. Log-linear state growth lowers the asymptotic penalty relative to full attention but does not make memory constant; the practical memory cost at very long contexts, the overhead of maintaining multiple states on GPU, and interactions with paged or quantized KV caches remain open questions. The case studies cover two architecture families, so transfer to other recurrent rules or to multimodal models is not established here.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-26, and the arXiv record lists no code repository. Related catalog entries on recurrent and linear attention include `gu-2023-mamba`, `feng-2026-recurloop-transformer`, and `tian-2026-looptitan`; those explore selective state-space recurrence and looped-depth alternatives, not replications of this framework. Replicating the paper requires implementing the multi-state growth schedule and the parallel training form.

## Relation to the Arsenal

This entry sits in architectures beside `gu-2023-mamba` and `feng-2026-recurloop-transformer`. Mamba provides the selective state-space baseline that one case study modifies; the recurrent looped-transformer entries explore depth rather than state growth. For efficiency tradeoffs, pair it with `kwon-2023-pagedattention` and `xiao-2023-streamingllm`, which address how explicit KV memory is managed once a model keeps one. Log-linear attention is a candidate when the question is architectural capacity rather than cache policy.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2506.04761)
- [arXiv](https://arxiv.org/abs/2506.04761) — abstract and metadata checked 2026-12-26.
- [ICLR 2026 proceedings](https://proceedings.iclr.cc/paper_files/paper/2026/hash/939a9a2604f13729a4ec36ad25d10c60-Abstract-Conference.html)
