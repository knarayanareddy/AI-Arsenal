---
id: cai-2025-r-kv
title: 'R-KV: Redundancy-aware KV Cache Compression for Reasoning Models'
phase: inference-and-efficiency
venue: arxiv-preprint
year: 2025
authors:
  - Cai, Z.
  - Xiao, W.
  - Sun, H.
  - Luo, C.
  - Zhang, Y.
  - et al.
arxiv_id: '2505.24133'
arxiv_url: https://arxiv.org/abs/2505.24133
pdf_url: https://arxiv.org/pdf/2505.24133
code_url: null
venue_url: null
practical_applicability: high
reproduction_status: no-code
result_status: current
has_code: false
tldr: 'R-KV targets redundant tokens in chain-of-thought KV caches: keeping 10% of the cache preserves nearly 100% of reasoning performance, and 16% even reaches 105% in the reported runs.'
key_contribution: 'Identifies token redundancy specific to reasoning-model KV caches and introduces a redundancy-aware compression policy that keeps far more reasoning quality at small cache budgets than generic eviction baselines.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - inference
  - efficiency
  - reasoning
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: 'Checked 2026-12-26: arXiv:2505.24133 metadata/abstract via arXiv API; abs page HTTP 200. Abstract-level check only; no compression run or math-reasoning reproduction. No code repository linked in arXiv metadata.'
---

## Overview

R-KV addresses KV-cache growth in reasoning models that generate long chains of thought. Those long outputs make the KV cache expensive, but existing compression methods can break the reasoning process and cause failures. R-KV identifies redundant tokens in reasoning traces and compresses the cache around that redundancy. The paper reports results on two mathematical-reasoning datasets and compares against generic KV-cache compression baselines.

## Why it's in the Arsenal

- It targets a concrete deployment failure: KV-cache compression that works on chat can fail badly on long chain-of-thought reasoning.
- The paper reports both quality at fixed cache budgets and serving outcomes — memory saving and throughput — which makes the tradeoff usable for capacity planning.
- It complements training-time and cache-management work such as `haverbeck-2026-risk-kv-cache-compression` and `feng-2025-evicpress`, which study when compression is possible and how to schedule it across tiers.

## Core Contribution

R-KV's central observation is that reasoning-model KV caches contain redundancy that generic compression heuristics do not target. The method is a redundancy-aware KV-cache compression policy for reasoning models. Instead of keeping a fixed fraction of tokens or applying a generic importance heuristic, it compresses the cache with the structure of reasoning traces in mind, preserving the cache budget needed for the reasoning path. The paper compares its policy with existing compression baselines on mathematical reasoning tasks.

## Key Results

- Using only 10% of the KV cache, R-KV preserves nearly 100% of full-KV-cache performance in the authors' experiments, while existing KV-cache baselines reach only 60% of that performance at the same budget.
- At 16% of the KV cache, R-KV is reported to achieve 105% of full-KV-cache performance, indicating the compression can sometimes improve over the full cache on the tested tasks.
- The cache reduction is associated with 90% memory savings and 6.6x throughput over standard chain-of-thought reasoning inference.
- Evaluation uses two mathematical-reasoning datasets; the abstract does not name the models, exact denominators for the 60% baseline claim, or results on non-math agentic tasks.

## Methodology

Reasoning models emit a long chain of tokens before a final answer, so the KV cache grows with the full reasoning trace. R-KV analyzes redundancy in those tokens and selects which keys and values to retain under a small budget. The paper reports a 10% and 16% cache-budget evaluation and compares against existing KV-cache compression baselines on two math-reasoning datasets. It also reports serving measurements: memory saving from the smaller cache and throughput relative to standard chain-of-thought inference. The abstract does not expose the scoring function or eviction granularity, so the exact algorithm requires the paper.

## Practical Applicability

If you serve reasoning models with long chain-of-thought outputs and memory limits force KV-cache compression, R-KV is a strong candidate to benchmark before using generic token-eviction policies. Start at 10–16% cache budgets on your own reasoning tasks, and verify that the quality advantage holds for code, tool use, and long-context reasoning rather than only math word problems. Because the compression changes what the model can retrieve during the reasoning trace, keep a full-cache fallback for tasks where a wrong intermediate step cascades.

## Limitations & Critiques

The evidence is limited to two mathematical-reasoning datasets; no code-generation, agentic tool-use, or general long-context tasks are reported in the abstract, so transfer to those workloads is unproven. No code repository is linked in the arXiv metadata, and no independent reproduction was identified as of 2026-12-26, leaving the exact eviction criterion and implementation details inaccessible without reconstructing them. The 105% figure at 16% cache suggests noise or task-specific effects that need confidence intervals, which the abstract does not provide. The 6.6x throughput claim is relative to standard chain-of-thought inference and will depend on batch size, model, and serving stack. Comparing the 10% result against a 60% baseline also requires details of the baselines, which are not named in the abstract.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-26, and the arXiv record lists no code repository. Follow-up work may test redundancy-aware compression on non-math reasoning or combine it with tiered cache management as in `feng-2025-evicpress`. The theoretical analysis in `haverbeck-2026-risk-kv-cache-compression` is relevant context for when a small cache can preserve enough information, but it is not a replication. Replication requires reimplementing the token-redundancy policy and testing at matched cache budgets.

## Relation to the Arsenal

R-KV sits in inference-and-efficiency beside `haverbeck-2026-risk-kv-cache-compression`, `yao-2026-vericache`, `feng-2025-evicpress`, and `zou-2026-kvbuffer`. Those entries cover the theory of cache compression risk, a verification wrapper that turns lossy caches into output-equivalent decoding, joint compression-and-eviction across tiers, and serving for linear-attention states. R-KV's distinction is a workload-aware policy for reasoning models specifically. It also connects to `kwon-2023-pagedattention` for block-managed KV caches and to reasoning-focused entries in the agents literature.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2505.24133)
- [arXiv](https://arxiv.org/abs/2505.24133) — abstract and metadata checked 2026-12-26.
