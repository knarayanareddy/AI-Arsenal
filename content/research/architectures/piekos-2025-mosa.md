---
id: piekos-2025-mosa
title: 'Mixture of Sparse Attention: Content-Based Learnable Sparse Attention via Expert-Choice Routing'
phase: architectures
venue: arxiv-preprint
year: 2025
authors:
  - Piękos, P.
  - Csordás, R.
  - Schmidhuber, J.
arxiv_id: '2505.00315'
arxiv_url: https://arxiv.org/abs/2505.00315
pdf_url: https://arxiv.org/pdf/2505.00315
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: 'MoSA uses expert-choice routing to let each attention head choose k tokens, cutting per-head attention from O(T²) to O(k² + T) and reporting up to 27% better perplexity than dense attention at equal compute.'
key_contribution: 'Applies expert-choice routing to self-attention so each head learns which k tokens to attend to, enabling arbitrary content-based sparse patterns and more heads under a fixed compute budget.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - attention
  - efficiency
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: checked arXiv:2505.00315 metadata and abstract via arXiv API; abs page HTTP 200. Abstract and metadata checked; no full paper or hands-on test. No code repository linked in the arXiv metadata. Independent: OpenAlex record https://openalex.org/W4417525765 lists 23 citations; title matched."
---

## Overview

Mixture of Sparse Attention (MoSA) brings expert-choice routing from mixture-of-experts models into self-attention. Each attention head selects k tokens from a sequence of length T, allowing arbitrary content-based sparse patterns instead of fixed windows or block masks. This reduces the attention complexity per head from O(T²) to O(k² + T) and frees budget to add more heads. The paper reports perplexity and wall-clock comparisons against dense baselines.

## Why it's in the Arsenal

- It gives an attention-specific use of expert-choice routing: the router runs from the token side (each head chooses tokens), which is a different sparsity mechanism from token-to-block top-k selection in `lai-2026-minimax-sparse-attention`.
- The paper reports both quality and system outcomes — perplexity, wall-clock time, training memory, and KV-cache size — rather than only asymptotic complexity.
- It connects MoE routing literature (`fedus-2021-switch-transformer`, `jiang-2024-mixtral`) to attention sparsity, making it a useful bridge entry between those lines.

## Core Contribution

MoSA replaces the dense attention pattern with a learned, content-based selection. Inspired by mixture-of-experts with expert-choice routing, each attention head chooses the k tokens it will attend to; the selected set can be arbitrary rather than constrained to a local window or fixed block layout. Because the head only attends to k tokens, the attention cost drops to O(k² + T), and the saved budget can support more heads with higher specialization. The paper positions this as dynamic learned sparsity, in contrast to static sparse structures.

## Key Results

- MoSA reduces each attention head's complexity from O(T²) to O(k² + T) and allows more heads within the same compute budget.
- Among tested sparse-attention variants, the authors report MoSA is the only one that outperforms the dense baseline, with up to 27% better perplexity for an identical compute budget.
- Perplexity-matched MoSA models were simultaneously faster in wall-clock time, used less memory for training, and drastically reduced KV-cache size compared with dense Transformer baselines, despite using an unoptimized torch implementation.
- These comparisons are against dense and sparse baselines chosen by the authors; the abstract does not name every baseline or the model scale.

## Methodology

The layer treats each attention head like an expert in an expert-choice MoE: a routing function scores tokens and selects k tokens for that head, after which the head applies attention over the selected subset. The complexity per head is k² for the selected attention scores plus T for the selection step. Because selection depends on token content, the pattern adapts per input rather than following a static mask. The prototype uses a PyTorch implementation without an optimized kernel, so reported wall-clock advantages are not attributable to a custom CUDA kernel; the paper compares convergence and resource use against dense and other sparse baselines.

## Practical Applicability

If you are exploring trainable sparse attention, MoSA is a useful baseline because it combines content-based selection with an explicit compute-budget comparison: more heads versus k tokens per head. It is not an inference-only optimization for existing dense checkpoints; the routing and layer must be trained. Start from the O(k² + T) cost model, choose k against your latency target, and verify whether the selection router adds overhead that your serving stack can hide. The reported KV-cache savings are especially relevant if your bottleneck is memory at long context.

## Limitations & Critiques

The abstract does not give the model sizes, training token counts, k values, sequence lengths, or baseline accuracy table, so the reported up-to-27% perplexity advantage is difficult to contextualize. The experiments use an unoptimized torch implementation, which means a production kernel could change the throughput comparison in either direction and the routing step may become a larger overhead. No code repository is linked in the arXiv metadata, and no independent reproduction was identified as of 2026-12-26. Content-based routing can be unstable or uneven across heads, and the paper's sparse comparisons are not exhaustive; full attention with optimized kernels and modern serving optimizations remains a strong baseline.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-26, and the arXiv record lists no code repository. Follow-up work on MoE routing and sparse attention is adjacent rather than a direct replication: `fedus-2021-switch-transformer` established expert-choice routing in MoE layers, while `lai-2026-minimax-sparse-attention` uses block-level top-k selection within grouped-query attention. Implementing MoSA requires adding the token-selection router and reproducing the matched-compute training comparison.

## Relation to the Arsenal

MoSA belongs in architectures alongside `fedus-2021-switch-transformer`, `jiang-2024-mixtral`, and `tu-2026-nested-moe` for routing, and alongside `yuan-2025-native-sparse-attention` and `lai-2026-minimax-sparse-attention` for sparse attention. Its distinguishing feature is that learned routing operates at the head-and-token level rather than at the block or feature level. For cache behavior, compare it with `kwon-2023-pagedattention` and KV-cache compression methods in `inference-and-efficiency`.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2505.00315)
- [arXiv](https://arxiv.org/abs/2505.00315) — abstract and metadata checked 2026-12-26.
