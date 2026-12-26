---
id: nazari-2026-state-reduction-linear-attention
title: 'On State Reduction in Linear Attention'
phase: architectures
venue: arxiv-preprint
year: 2026
authors:
  - Nazari, P.
  - Rusch, T. K.
arxiv_id: '2602.04852'
arxiv_url: https://arxiv.org/abs/2602.04852
pdf_url: https://arxiv.org/pdf/2602.04852
code_url: https://github.com/camail-official/LinearAttentionPruning
venue_url: null
practical_applicability: medium
reproduction_status: code-available
result_status: current
has_code: true
tldr: 'Trained linear-attention states are often low-rank, so key and query matrices can be structurally pruned after pretraining; the authors report halving the recurrent state with only a modest perplexity increase.'
key_contribution: 'Analyzes how keys and values determine the rank of a linear-attention recurrent state and introduces a hardware-aware structured pruning method based on rank-revealing QR that remains compatible with fast kernels.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - attention
  - efficiency
  - inference
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: checked arXiv:2602.04852 metadata/abstract via arXiv API; abs page HTTP 200; code repo HTTP 200. Abstract and metadata checked; no pruning run or downstream reproduction. Independent: OpenAlex record https://openalex.org/W7127929031 lists 24 citations; title matched."
---

## Overview

This paper studies the recurrent state of linear-attention models. It observes that trained states often have a low-rank structure, meaning the model does not use the state capacity its architecture provides. The authors analyze how keys and values determine that rank, then propose structural pruning of key and query matrices to reduce state size while keeping compatibility with fast linear-attention kernels. The code is public.

## Why it's in the Arsenal

- It offers a post-training compression route for linear-attention models, complementing work that changes the attention layer during pretraining.
- The paper connects an empirical observation (low-rank state) to a concrete hardware-aware pruning method, not just a rank analysis.
- It matters for the central tradeoff in linear attention: a state that is smaller than full attention's KV cache but larger than per-token keys and values, as seen in serving papers such as `zou-2026-kvbuffer`.

## Core Contribution

The authors analyze how keys and values shape the rank of the recurrent state in linear attention, providing a theoretical account of memory utilization. They conjecture that low-rank states can be substantially reduced after pretraining and propose a hardware-aware strategy that structurally prunes key and query matrices. Several existing pruning strategies are adapted to this framework, and the paper introduces a robust structured method based on rank-revealing QR decomposition. Because the pruning is structural rather than unstructured, the resulting model remains compatible with existing fast kernels.

## Key Results

- Trained linear-attention models often exhibit a low-rank recurrent state, indicating underexploited capacity, according to the paper's analysis.
- The authors report that the recurrent state of pretrained linear-attention models can often be halved with only a modest increase in language-modeling perplexity.
- Downstream task performance remains competitive after pruning in their evaluations across model sizes.
- The abstract does not report exact perplexity deltas, task names, or model sizes; those details require the paper and the released code.

## Methodology

The recurrent state in linear attention accumulates key-value outer products as tokens are processed. The paper relates the rank of that state to properties of keys and values. It then prunes key and query matrices structurally, choosing dimensions so the state shrinks while the computation still matches fast-kernel layouts. Rank-revealing QR decomposition supplies a principled way to select dimensions. The evaluation applies the pruning to pretrained linear-attention models across multiple sizes and measures language-modeling perplexity and downstream task performance. Replication is supported by the public code repository.

## Practical Applicability

If you already have a pretrained linear-attention model and memory is dominated by its recurrent state, post-training structural pruning is a candidate to evaluate before considering a smaller architecture or retraining. Halving the state is the reported operating point; measure perplexity and your own task quality, because modest average perplexity degradation can hide larger losses on retrieval or reasoning. Because the method is designed to keep fast-kernel compatibility, check that your serving kernel supports the pruned dimensions. It is not a way to turn a dense softmax model into a linear-attention model; it applies to models already using linear attention.

## Limitations & Critiques

The abstract reports "modest increase" in perplexity and "competitive" downstream performance but provides no numbers, so the acceptable compression level is not quantified in the metadata. No independent reproduction was identified as of 2026-12-26, although the code is public. The analysis and experiments cover linear-attention models of unspecified size; whether low-rank state persists uniformly across training objectives, modalities, or long-context fine-tuning is not established. Structured pruning of query and key projections may also interact with tensor parallelism and fused kernels, requiring re-benchmarking of the serving path. The paper's claims are about state reduction, not about improving the model's maximum achievable quality.

## Reproductions & Follow-up Work

The code repository is available at https://github.com/camail-official/LinearAttentionPruning and returned HTTP 200 on 2026-12-26. No independent reproduction was identified in the metadata checked. Follow-up work could combine state reduction with the multi-state construction in `guo-2025-log-linear-attention` or with serving optimizations for linear attention in `zou-2026-kvbuffer`; those are adjacent directions, not replications.

## Relation to the Arsenal

This entry sits in architectures with `lu-2025-regla` and `guo-2025-log-linear-attention`, both of which modify linear-attention quality or capacity at training time. It also connects to efficiency work: `zou-2026-kvbuffer` explains why a large linear-attention state makes decoding memory-bound, and this paper asks whether that state can be shrunk after training. For the baseline linear-attention contribution, compare `gu-2023-mamba`, which uses a selective state-space recurrence.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2602.04852)
- [arXiv](https://arxiv.org/abs/2602.04852) — abstract and metadata checked 2026-12-26.
- [Official Code](https://github.com/camail-official/LinearAttentionPruning) — repository checked 2026-12-26.
