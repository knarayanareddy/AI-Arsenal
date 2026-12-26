---
id: feng-2025-evicpress
title: 'EVICPRESS: Joint KV-Cache Compression and Eviction for Efficient LLM Serving'
phase: inference-and-efficiency
venue: arxiv-preprint
year: 2025
authors:
  - Feng, S.
  - Liu, Y.
  - Li, H.
  - Chen, X.
  - Shen, S.
  - et al.
arxiv_id: '2512.14946'
arxiv_url: https://arxiv.org/abs/2512.14946
pdf_url: https://arxiv.org/pdf/2512.14946
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: 'EVICPRESS decides compression and eviction jointly across KV-cache tiers using a shared quality-latency utility; on 12 datasets and 5 models it reports up to 2.19x faster TTFT at equivalent quality.'
key_contribution: 'Formulates KV-cache management as utility maximization over compression and eviction configurations across storage tiers, with periodic profiling and fast cache placement instead of treating the two decisions separately.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - inference
  - efficiency
  - caching
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: arXiv:2512.14946 abs/HTML. Independent: OpenAlex https://openalex.org/W7116107563 (18 citations) confirms indexing. Abstract-level review; no hands-on run."
---

## Overview

EVICPRESS is a KV-cache management system for LLM serving. Existing systems either evict caches to slower storage or compress them so more fit in fast memory. EVICPRESS argues that these choices should be made jointly across all cached contexts. It uses a unified utility function that combines generation quality and delay, periodically profiles eviction-compression configurations, and rearranges KV caches across storage tiers to maximize utility.

## Why it's in the Arsenal

- It treats serving-time KV-cache management as a scheduling problem over multiple contexts, not a per-request compression choice.
- The utility function makes the quality-versus-delay tradeoff explicit and lets the system apply conservative compression to contexts that are sensitive to errors.
- It complements `cai-2025-r-kv` (a token-redundancy policy for reasoning) and `yao-2026-vericache` (verification against a full cache) by covering the multi-tier placement layer.

## Core Contribution

EVICPRESS proposes a unified utility function that quantifies the effect of lossy compression or eviction on both quality and delay across all contexts. A profiling module periodically updates utility scores for every possible eviction-compression configuration for every context. A fast heuristic then rearranges KV caches across storage tiers to maximize the summed utility on each tier. This joint optimization lets the system choose, for example, to keep a compression-sensitive context less compressed while evicting or compressing a less sensitive context more aggressively.

## Key Results

- Evaluation covers 12 datasets and 5 models; EVICPRESS reports up to 2.19x faster time-to-first-token (TTFT) at equivalent generation quality.
- Compared with baselines that only evict or only compress KV cache, EVICPRESS achieves higher hit rates on fast devices, which corresponds to lower delay.
- It preserves generation quality by applying conservative compression to contexts that are sensitive to compression errors.
- The abstract does not name the models, datasets, storage tiers, or the exact baseline configurations, so the 2.19x upper bound should not be treated as an average across workloads.

## Methodology

Each cached context has multiple possible states: full precision in fast memory, lossy-compressed in fast memory, evicted to a slower tier, or a combination across tiers. EVICPRESS assigns each configuration a utility value based on its effect on generation quality and latency. Because those effects change as workloads and cache contents change, a profiling module periodically refreshes the scores. A fast placement heuristic then moves cache entries across tiers to maximize the utility on fast devices. This turns cache management into continuous re-optimization over quality and delay rather than two independent policies.

## Practical Applicability

If you run a multi-tenant LLM serving system where KV caches from many contexts compete for GPU memory, EVICPRESS is a reference architecture for joint placement and compression. It is most relevant if you already have a tiered cache and can tolerate profiling overhead; on a single-request deployment or with uniform short prompts, simpler eviction may suffice. Because the paper reports an upper-bound TTFT gain at equivalent quality, benchmark your own mix of context lengths, sensitivity to compression, and storage bandwidth before adopting it.

## Limitations & Critiques

The abstract reports an upper bound (up to 2.19x faster TTFT) across 12 datasets and 5 models but gives no mean, median, or per-model breakdown, and does not name the baselines or storage tiers. No code repository is linked in the arXiv metadata, and no independent reproduction was identified as of 2026-12-26. The utility-based search depends on profiling every context's sensitivity to compression, which adds runtime overhead and cold-start cost; the abstract does not quantify that overhead. The quality model may also miss task-specific needs, such as code generation failing only after long outputs, which a short calibration might not detect. Applying the system to encrypted or privacy-sensitive caches adds a data-governance layer not discussed here.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-26, and the arXiv record lists no code repository. Adjacent work in this catalog includes `yao-2026-vericache`, which guarantees output equivalence by verifying compressed drafts against the full cache, and `cai-2025-r-kv`, which compresses reasoning caches with a token-redundancy policy. EVICPRESS could serve as the placement layer around such compressors. Follow-up work could combine its utility model with output verification and exact cache reuse.

## Relation to the Arsenal

EVICPRESS belongs in inference-and-efficiency alongside `cai-2025-r-kv`, `yao-2026-vericache`, `haverbeck-2026-risk-kv-cache-compression`, and `zou-2026-kvbuffer`. It is the multi-context, multi-tier cache-management entry, whereas the others focus on a single cache's compression policy, safety, or hardware-aware serving. It builds on block-based cache management from `kwon-2023-pagedattention` and relates to prefix caching and serving systems that must keep TTFT low under memory pressure.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2512.14946)
- [arXiv](https://arxiv.org/abs/2512.14946) — abstract and metadata checked 2026-12-26.
