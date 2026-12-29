---
id: nguyen-2026-sieve-sparse-attention
title: 'SIEVE: Estimate-Aware Clustering in the Query-Induced Space for Sparse Attention'
phase: architectures
venue: arxiv-preprint
year: 2026
authors:
  - Nguyen, B.
  - Tsaras, D.
  - Nguyen, H. T.
  - She, R.
  - et al.
arxiv_id: '2612.40324'
arxiv_url: https://arxiv.org/abs/2612.40324
pdf_url: https://arxiv.org/pdf/2612.40324
code_url: https://github.com/nguyenngocbaocmt02/SIEVE
venue_url: null
practical_applicability: medium
reproduction_status: code-available
result_status: current
has_code: true
tldr: SIEVE clusters keys in the query-induced score space instead of by angular similarity, so long-context sparse attention keeps the tokens that matter at a fixed KV budget.
key_contribution: Shows that angular key clustering dilutes attention logits, then defines a query-induced metric and clustering objective that bounds attention-estimation error and missed-key probability.
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - attention
  - inference
  - efficiency
  - research
added_date: '2026-12-28'
last_reviewed: '2026-12-28'
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: 'Reviewed 2026-12-28. Official: arXiv:2612.40324 API metadata and abs page (posted 2026-12-24 ICLR 2027 per arXiv comment.). Official code repo HTTP 200. Abstract-level check; no full paper or hands-on run. No independent reproduction identified.'
---

## Overview

SIEVE is a sparse-attention indexing method for long-context decoding. It targets cluster-based indices that summarize keys through centroids, where the paper argues that clustering by angular similarity can place keys with very different query-key inner products in the same group. SIEVE instead clusters keys in the score space induced by the query distribution.

## Why it's in the Arsenal

- Targets the index quality of cluster-based sparse attention rather than only kernel speed, at an equal KV-cache budget.
- Combines a theoretical error objective with long-context and long-reasoning evaluations, and releases an official implementation.
- Useful when a serving stack already uses centroid-based sparse attention and needs better retrieval of important keys under a tight cache budget.

## Core Contribution

The paper starts from a concrete mismatch: angular proximity does not preserve the logits a decoding query will produce, so centroid estimates and top-k retrieval can both lose important keys. SIEVE constructs clusters under a robust metric tied to the query distribution and minimizes residual logit error. It also weights keys that are likely to become retrieval targets. The authors prove that this objective controls both the attention-estimate error and the probability that an important key is missed, turning an index heuristic into a bounded approximation.

## Key Results

- On long-context benchmarks (2026), SIEVE outperforms training-free sparse-attention baselines at equal budget and stays close to full attention while using only a small fraction of the KV cache.
- On long-reasoning benchmarks (2026), SIEVE shows no significant difference from full attention in mean accuracy and retains more multi-sample coverage than the sparse baselines.
- The arXiv comment records acceptance at ICLR 2027, and an official code repository is linked in the abstract (2026).

## Methodology

SIEVE operates during decoding on a clustered KV index. Keys are grouped in a space induced by the query distribution instead of by angle alone; the objective minimizes residual logit error under a robust query-induced metric and adds weight for keys likely to matter for retrieval. At decode time the index ranks centroids and estimates group contributions under the fixed budget. The paper evaluates long-context tasks and long-reasoning tasks at matched budgets, comparing against training-free sparse-attention baselines and full attention.

## Practical Applicability

If you serve long-context models with a centroid-based sparse-attention index and your cache budget is tight, SIEVE is a candidate to test against your current clustering rule. Measure retrieval recall of critical tokens and multi-sample reasoning coverage, not only mean accuracy, because the paper reports that averaging can hide missed samples. Integration still requires rebuilding the index and verifying its latency in your kernel or serving engine.

## Limitations & Critiques

- The abstract does not name the long-context datasets, model sizes, cache-budget fractions, or absolute latency and throughput gains, so the size of the win in a production serving stack is not established here.
- SIEVE changes how keys are clustered and scored; index construction, centroid maintenance, and update cost under streaming or batching are not quantified in the abstract.
- The long-reasoning evidence is summarized as no significant mean-accuracy difference plus higher multi-sample coverage; the specific reasoning benchmarks and variance estimates are not exposed.
- No independent reproduction was identified as of 2026-12-28. The paper is a December 2026 preprint; acceptance at ICLR 2027 is stated in the arXiv comment, not verified through proceedings. This entry checks only metadata and the abstract, not the full derivation or implementation.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-28. The official code repository at https://github.com/nguyenngocbaocmt02/SIEVE returned HTTP 200 on 2026-12-28, but this entry did not run it. Replication requires integrating the query-induced clustering objective into an index and matching the paper's equal-budget evaluation.

## Relation to the Arsenal

SIEVE belongs in the architectures phase beside other sparse-attention designs in the catalog, including `yuan-2025-native-sparse-attention`, `lai-2026-minimax-sparse-attention-2`, and `zhang-2025-spargeattention`. Those entries study trainable or blockwise sparse attention and kernel co-design; SIEVE focuses specifically on the clustering metric used by centroid-based sparse indices. It is also relevant to inference-and-efficiency entries such as `cai-2025-r-kv`, which compress KV state under a budget.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.40324)
- [arXiv](https://arxiv.org/abs/2612.40324) — abstract and metadata checked 2026-12-28.
- [Official Code](https://github.com/nguyenngocbaocmt02/SIEVE) — repository checked 2026-12-28.
