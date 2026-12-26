---
id: yuan-2025-native-sparse-attention
title: 'Native Sparse Attention: Hardware-Aligned and Natively Trainable Sparse Attention'
phase: architectures
venue: arxiv-preprint
year: 2025
authors:
  - Yuan, J.
  - Gao, H.
  - Dai, D.
  - Luo, J.
  - Zhao, L.
  - et al.
arxiv_id: '2502.11089'
arxiv_url: https://arxiv.org/abs/2502.11089
pdf_url: https://arxiv.org/pdf/2502.11089
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: 'Trains sparse attention end to end: NSA mixes compressed coarse tokens with selected fine-grained tokens in a hardware-aligned kernel, and models pretrained with it match or beat full attention while running faster at 64K context.'
key_contribution: 'Combines coarse token compression with fine-grained token selection for sparse attention, and co-designs the algorithm with hardware so the sparse path is trainable and faster in prefill, decoding, and backward passes.'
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
enrichment_notes: "Reviewed 2026-12-26: checked arXiv:2502.11089 metadata and abstract via arXiv API; abs page HTTP 200. Abstract and metadata checked; no full paper or hands-on test. No code repository linked in the arXiv metadata. Independent: OpenAlex record https://openalex.org/W4412944812 lists 847 citations; title matched."
---

## Overview

Native Sparse Attention (NSA) is a sparse attention mechanism designed to be used during pretraining rather than bolted onto an already trained dense model. It combines a coarse pass over compressed token representations with a fine-grained pass over selected tokens. The paper argues that sparse attention only becomes useful if the kernel layout matches modern accelerator arithmetic intensity and the sparse pattern can be learned end to end.

## Why it's in the Arsenal

- It treats sparsity as a training-time architecture and kernel co-design problem, not only an inference trick applied after the model is complete.
- The design is a useful reference for engineers evaluating long-context attention: the paper reports comparisons against full attention across general benchmarks, long-context evaluation, and reasoning tasks rather than reporting kernel speed alone.
- It belongs beside `lai-2026-minimax-sparse-attention-2` and `lai-2026-minimax-sparse-attention`, which show later blockwise sparse attention designs built around grouped-query attention and production kernels.

## Core Contribution

NSA replaces dense attention with a dynamic hierarchy: coarse-grained token compression preserves global context, while fine-grained token selection keeps local precision. The paper's second contribution is the hardware-aligned implementation, which balances arithmetic intensity and organizes the sparse computation for modern accelerators. By making the sparse path differentiable and efficient in both forward and backward passes, NSA can be used during pretraining instead of being restricted to training-free inference acceleration.

## Key Results

- Models pretrained with NSA maintain or exceed full-attention models on general benchmarks, long-context tasks, and instruction-based reasoning, according to the paper's abstract.
- NSA reports substantial speedups over full attention at 64K sequence length across decoding, forward propagation, and backward propagation.
- The paper presents these gains as lifecycle-wide evidence: the sparse branch is exercised during training, not only during decoding, which is the main difference from training-free sparse attention methods.

## Methodology

The attention operator has two sparse branches. The compression branch summarizes blocks of keys and values into coarser tokens so every query can attend to a compact global view. The selection branch keeps a smaller set of fine-grained tokens chosen for the query, preserving local details that compression would blur. The combined pattern is dynamic rather than a fixed window or dilated mask. The implementation groups work to match accelerator-friendly block shapes and reports arithmetic-intensity balancing as a first-class design constraint.

## Practical Applicability

If you are pretraining a long-context model from scratch and can change the attention kernel, NSA is a candidate to evaluate against full attention with matched token budgets. If you already have a trained dense model, its training-time design is not a drop-in replacement; look at training-free methods such as `zhang-2025-spargeattention` or cache policies instead. For serving, measure end-to-end throughput and task quality at your target sequence length, because the paper's headline comparisons are at 64K context.

## Limitations & Critiques

The abstract reports speedups and quality parity qualitatively but omits the exact model sizes, training token counts, kernel throughput figures, and full benchmark table. No code repository is linked in the arXiv metadata, and no independent reproduction was identified as of 2026-12-26, so the implementation must be reconstructed from the paper. The coarse-plus-fine hierarchy is evaluated on 64K-length sequences; behavior at longer contexts, on retrieval-heavy tasks that need many small facts, and under different accelerators is not established by the summary. Hardware-aligned sparse kernels can also interact with tensor parallelism, quantization, and paged KV-cache serving in ways that a single-model benchmark does not settle.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-26, and the arXiv record lists no code repository. The MiniMax Sparse Attention papers in this catalog are related blockwise sparse-attention designs, not replications of NSA's compression-and-selection scheme. Replication requires implementing both sparse branches and their block layout before matching the reported training and inference measurements.

## Relation to the Arsenal

This entry sits in architectures with `lai-2026-minimax-sparse-attention`, `lai-2026-minimax-sparse-attention-2`, and `feng-2026-recurloop-transformer`. Those entries address neighboring long-context problems: blockwise top-k selection over grouped-query attention and recurrent alternatives to full attention. NSA is the training-time sparse-attention reference for comparisons with those designs and with training-free sparse kernels in `inference-and-efficiency`.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2502.11089)
- [arXiv](https://arxiv.org/abs/2502.11089) — abstract and metadata checked 2026-12-26.
