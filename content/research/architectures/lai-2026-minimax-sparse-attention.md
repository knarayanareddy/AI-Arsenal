---
id: lai-2026-minimax-sparse-attention
title: 'MiniMax Sparse Attention'
phase: architectures
venue: arxiv-preprint
year: 2026
authors:
  - Lai, X.
  - Xu, W.
  - Yang, Y.
  - Chen, Q.
  - Xu, Y.
  - et al.
arxiv_id: '2606.13392'
arxiv_url: https://arxiv.org/abs/2606.13392
pdf_url: https://arxiv.org/pdf/2606.13392
code_url: https://github.com/MiniMax-AI/MSA
venue_url: null
practical_applicability: medium
reproduction_status: code-available
result_status: current
has_code: true
tldr: 'MSA adds a lightweight per-GQA-group block indexer before exact block-sparse attention, and reports 28.4x less attention compute at 1M context on a 109B model with 14.2x prefill and 7.6x decoding speedups on H800.'
key_contribution: 'Builds blockwise sparse attention on top of grouped-query attention with independent top-k block selection per GQA group, paired with an exp-free top-k and KV-outer kernel for tensor-core utilization.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - attention
  - inference
  - efficiency
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: checked arXiv:2606.13392 metadata/abstract via arXiv API; abs page HTTP 200; code repo HTTP 200. Abstract and metadata checked; no hands-on test. Later MSA2 paper is a separate entry. Independent: OpenAlex record https://openalex.org/W7164548514 lists 141 citations; title matched."
---

## Overview

MiniMax Sparse Attention (MSA) is a blockwise sparse-attention architecture built on grouped-query attention (GQA). A small Index Branch scores key-value blocks and selects a top-k subset for each GQA group; the Main Branch then runs exact block-sparse attention over the selected blocks. The paper reports results on a 109B-parameter natively multimodal model and pairs the algorithm with a GPU execution path.

## Why it's in the Arsenal

- It is a concrete production-oriented sparse-attention design: the paper links the attention architecture to a kernel and to a released model family, not just an algorithmic sketch.
- Per-GQA-group block selection is a distinct design choice from token-level sparsity; it keeps memory access block-granular and lets different query groups attend to different key blocks.
- It complements `yuan-2025-native-sparse-attention` and `zhang-2025-spargeattention`, which cover trainable hierarchical sparsity and training-free sparse kernels respectively.

## Core Contribution

MSA extends GQA with a lightweight Index Branch that scores key-value blocks and independently picks a Top-k subset for each GQA group. The Main Branch performs exact attention only over the selected blocks, preserving exact softmax within the sparse pattern rather than approximating values. The paper co-designs the GPU path around block-granular access: exp-free Top-k selection and KV-outer sparse attention are used to keep tensor cores busy. This makes the contribution jointly architectural and systems-level, with a streaming path intended for ultra-long contexts.

## Key Results

- On a 109B-parameter natively multimodal model, MSA performs on par with GQA while reducing per-token attention compute by 28.4x at 1M context.
- With the co-designed kernel on H800 GPUs, the authors report 14.2x prefill and 7.6x decoding wall-clock speedups.
- The paper states a production-grade natively multimodal model powered by MSA was publicly released as MiniMax-M3.
- The reported parity claim is against the same model family's GQA baseline; the abstract does not provide absolute benchmark scores or independent third-party comparisons.

## Methodology

The key-value cache is divided into blocks. For each GQA group, the lightweight Index Branch computes scores for candidate blocks and selects the Top-k blocks to attend to; the Main Branch then performs exact attention over those blocks for every query in the group. Because selection happens at block granularity and differs across groups, the kernel can use block-sparse matrix operations rather than irregular token gathers. The GPU implementation uses exp-free Top-k selection to reduce overhead and a KV-outer loop to improve tensor-core utilization. The method is evaluated on a large natively multimodal model trained with the sparse attention layer.

## Practical Applicability

If you are designing or serving a long-context model with GQA and need a sparse attention scheme that has a released kernel, MSA is a concrete design to inspect and benchmark. Its block-granular selection fits paged KV caches and block-sparse kernels better than per-token irregular sparsity. The 1M-context results depend on H800 kernels, model architecture, and training recipe; reproduce the comparison on your hardware and workload before assuming similar speedups. It is not an inference-only change for an existing dense model unless you can retrain or adapt the layers.

## Limitations & Critiques

The evaluation is authored by the model developer on a 109B proprietary-scale model and H800 GPUs; no independent reproduction was identified as of 2026-12-26. The abstract reports compute reduction and kernel speedup but not full quality tables, so it does not show where top-k block selection misses fine-grained evidence at 1M context. The method requires training or adaptation with the sparse indexer, and the released kernel is tied to specific GPU capabilities; portability to other accelerators is not established. Readers should also distinguish this paper from the later MiniMax Sparse Attention 2 report, which changes the design further.

## Reproductions & Follow-up Work

The inference kernel is available at https://github.com/MiniMax-AI/MSA and the model card at https://huggingface.co/MiniMaxAI/MiniMax-M3; the code repository returned HTTP 200 on 2026-12-26. No independent reproduction was identified in the metadata checked. Follow-up work in this catalog includes `lai-2026-minimax-sparse-attention-2`, a separate 2026 technical report on the next version of MSA; do not treat that entry as a replication of this paper.

## Relation to the Arsenal

MSA sits beside `yuan-2025-native-sparse-attention` as a trainable sparse-attention architecture and beside `zhang-2025-spargeattention` as an inference kernel paper. It also connects to `lai-2026-minimax-sparse-attention-2` for the later design, and to `kwon-2023-pagedattention` for block-based KV-cache management. Use it when comparing group-specific block selection with token-level sparsity or linear-attention alternatives such as `guo-2025-log-linear-attention`.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2606.13392)
- [arXiv](https://arxiv.org/abs/2606.13392) — abstract and metadata checked 2026-12-26.
- [Official Code](https://github.com/MiniMax-AI/MSA) — repository checked 2026-12-26.
- [MiniMax-M3 model card](https://huggingface.co/MiniMaxAI/MiniMax-M3) — linked from the abstract; not separately tested.
