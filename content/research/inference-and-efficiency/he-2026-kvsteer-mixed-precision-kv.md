---
id: he-2026-kvsteer-mixed-precision-kv
title: 'KVSteer: Configuration-Aware Mixed-Precision KV Cache Allocation for Sparse MoE Models'
phase: inference-and-efficiency
venue: arxiv-preprint
year: 2026
authors:
  - He, A.
  - Wang, Y.
  - Zhang, H.
  - Cheng, Y.
arxiv_id: '2612.40477'
arxiv_url: https://arxiv.org/abs/2612.40477
pdf_url: https://arxiv.org/pdf/2612.40477
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: KVSteer allocates mixed-precision KV cache budgets across layer groups using end-to-end functional feedback instead of local reconstruction error; it cuts KL divergence 7.2% at 5 bits and speeds search 3.31x on sparse MoE models.
key_contribution: Shows that local KV reconstruction error mispredicts end-to-end loss in sparse MoE models because precision changes alter expert selection, then searches complete precision configurations with certified elimination and shared-prefix reuse.
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - inference
  - efficiency
  - quantization
  - caching
added_date: '2026-12-28'
last_reviewed: '2026-12-28'
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: 'Reviewed 2026-12-28. Official: arXiv:2612.40477 API metadata and abs page (posted 2026-12-24). No code repo linked. Abstract-level check; no full paper or hands-on run. No independent reproduction identified.'
---

## Overview

KVSteer targets cross-layer mixed-precision KV-cache quantization for sparse mixture-of-experts models. Most existing methods prioritize layers by local reconstruction error or static sensitivity estimates. The paper finds that in sparse MoE models layer groups with larger reductions in local KV error do not always yield larger end-to-end functional gains, because precision changes can alter downstream expert selection. Raising precision for the same layer group can reduce functional loss in one configuration and increase it in another.

## Why it's in the Arsenal

- Focuses on the interaction between KV precision and expert routing in sparse MoE models, which local reconstruction error misses.
- Optimizes complete precision configurations using functional feedback from natural execution instead of static layer-sensitivity scores.
- Reports KL, downstream task, and search-cost results across six sparse MoE models and three cache budgets.

## Core Contribution

KVSteer treats precision allocation across layer groups as a configuration search driven by functional feedback. It swaps precision between layer groups based on end-to-end behaviour observed during execution and uses shared-prefix reuse plus certified candidate elimination to reduce the number of forward passes required. The paper compares this with precision allocation based on local sensitivity. On six sparse MoE models it reports lower average KL divergence than local sensitivity, the highest average downstream task score at all three budgets, a 7.2% reduction in average KL divergence relative to the strongest baseline at 5 bits, and a 3.31x forward-pass speedup while preserving the search results.

## Key Results

- On six sparse MoE models (2026), KVSteer yields lower average KL divergence than precision allocation based on local sensitivity.
- In the main experiments, KVSteer achieves the highest average downstream task score at all three budgets and reduces average KL divergence by 7.2% relative to the strongest baseline at 5 bits, with a 3.31x forward-pass speedup while preserving search results (2026).

## Methodology

The method first analyses why local KV error mispredicts functional loss in sparse MoE models. It then defines precision allocations across layer groups and searches complete configurations using functional feedback from model execution, swapping precision between groups and pruning candidates with certified elimination while reusing shared prefixes. The paper evaluates six sparse MoE models at three bit budgets, reporting average KL divergence and average downstream task score against local-sensitivity allocation and other baselines.

## Practical Applicability

If you serve sparse MoE models with a fixed KV-cache bit budget, KVSteer suggests optimizing the precision layout for end-to-end outputs or KL rather than reconstruction error. Adopting it requires a calibration or search pass with access to model forward passes, plus changes to the KV-cache precision layout. Benchmark the search cost and downstream score on your own MoE checkpoint; the method is offline per model and budget, not an online policy.

## Limitations & Critiques

- No code repository is linked in the arXiv metadata and no independent reproduction was identified as of 2026-12-28; this entry checks only the abstract and metadata.
- The six sparse MoE models, three bit budgets, and downstream benchmarks are not named in the abstract, so the 7.2% KL improvement and best-average-score claim cannot be compared directly with a specific deployment.
- The paper reports a 3.31x forward-pass speedup for the search, but does not report production throughput or latency for the resulting quantized model, nor the calibration data and memory needed to run KVSteer.
- The approach is specific to sparse MoE routing interactions; for dense models or non-MoE architectures, local reconstruction heuristics may behave differently, and no online adaptation to changing workloads is described.

## Reproductions & Follow-up Work

No code repository is linked in the arXiv metadata, and no independent reproduction was identified as of 2026-12-28. Replication requires a sparse MoE model, a mixed-precision KV-cache implementation, the functional search procedure, and a calibration workload for each budget.

## Relation to the Arsenal

KVSteer belongs in inference-and-efficiency with KV-cache compression and quantization entries such as `cai-2025-r-kv`, `feng-2025-evicpress`, and `haverbeck-2026-risk-kv-cache-compression`. Those entries study redundancy-aware compression, tiered cache management, and compression risk; KVSteer focuses on precision allocation under MoE routing. It also relates to quantization entries like `zhang-2026-mxfp-ptq-benchmark` and MoE architecture entries such as `tu-2026-nested-moe` and `jiang-2024-mixtral`.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.40477)
- [arXiv](https://arxiv.org/abs/2612.40477) — abstract and metadata checked 2026-12-28.
