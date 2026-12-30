---
id: zhu-2026-rivus-remote-cpu-kv-cache
title: 'Rivus: Out of HBM? Serving Infinite Remote CPU KV Cache at Local GPU Speed'
phase: inference-and-efficiency
venue: arxiv-preprint
year: 2026
authors:
  - Zhu, Z.
  - Lin, H.
  - Wang, Y.
  - Zhou, Y.
  - et al.
arxiv_id: '2612.40458'
arxiv_url: https://arxiv.org/abs/2612.40458
pdf_url: https://arxiv.org/pdf/2612.40458
code_url: null
venue_url: null
practical_applicability: high
reproduction_status: no-code
result_status: current
has_code: false
tldr: Rivus serves the entire KV cache from remote CPU memory at 95.4-99.7% of local-GPU performance and cuts time-to-first-token up to 19.9x versus Mooncake, LMCache, and FlexKV.
key_contribution: A distributed remote-CPU KV-cache data plane that removes RDMA fragmentation for PagedAttention, overlaps layer-wise transfers with prefill, schedules cluster-wide transfers inside compute-overlap windows, and adapts the control plane.
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - inference
  - caching
  - efficiency
added_date: '2026-12-28'
last_reviewed: '2026-12-28'
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: 'Reviewed 2026-12-28. Official: arXiv:2612.40458 API metadata and abs page (posted 2026-12-24). No code repo linked. Abstract-level check; no full paper or hands-on run. No independent reproduction identified.'
---

## Overview

Rivus is a distributed KV-caching framework for serving a model's entire KV cache from remote CPU memory at near-local-GPU speed. The paper identifies three data-plane problems: RDMA transfer fragmentation caused by PagedAttention, the need to overlap layer-wise remote transfers with prefill, and interference with GPU forward execution. It also schedules many concurrent transfers across a cluster within compute-overlap windows.

## Why it's in the Arsenal

- Decouples KV capacity from local HBM and reports near-local-GPU performance when the whole cache lives in remote CPU memory.
- Combines a data plane for fragmentation, transfer overlap, and GPU interference with a cluster-level control plane that schedules transfers within compute windows.
- Reports large TTFT and throughput gains against three established KV-caching systems across frontier models and representative workloads.

## Core Contribution

Rivus has three data-plane capabilities. It eliminates RDMA transfer fragmentation caused by PagedAttention; overlaps layer-wise remote transfers with prefill computation; and minimizes interference with GPU forward execution. With the entire KV cache in remote CPU memory rather than local HBM, the paper reports 95.4-99.7% of local-GPU performance across 16K-128K prefixes and 2K-8K extends at 66.7-98.5% cache hit rates. Its control plane schedules cluster-wide transfers within compute-overlap windows at the minimum bandwidth needed to complete on time, and adapts to many concurrent KV load, offload, and prefill-to-decode transfers.

## Key Results

- With the entire KV cache in remote CPU memory (2026), Rivus achieves 95.4-99.7% of local-GPU performance across 16K-128K prefixes and 2K-8K extends, at 66.7-98.5% cache hit rates.
- Across GLM-5.3, DeepSeek-V4-Pro, and Llama 4 Maverick workloads, Rivus achieves up to 19.9x lower TTFT and up to 3.13x higher prefill-heavy throughput at matched TTFT than Mooncake, LMCache, and FlexKV (2026).

## Methodology

Rivus replaces fragmented RDMA transfers with a data path that fits PagedAttention-style KV blocks, schedules layer-wise remote transfers to overlap prefill, and limits interference with the GPU forward pass. A control plane manages KV load, offload, and prefill-to-decode transfers across a cluster, placing each transfer in the compute-overlap window and choosing the minimum bandwidth that still finishes on time. The evaluation covers long prefixes, decode extends, several frontier models, and comparisons with Mooncake, LMCache, and FlexKV on TTFT and prefill-heavy throughput.

## Practical Applicability

If you serve long-context or prefill-heavy workloads and HBM capacity is a bottleneck, Rivus is a strong systems design to study before building a remote-KV tier. Adopting it requires RDMA networking, a CPU-memory KV pool, and integration with the serving engine's PagedAttention layout. Start by measuring your cache hit rates and prefill overlap windows; the near-local performance depends on keeping remote transfers hidden behind compute.

## Limitations & Critiques

- No code repository is linked in the arXiv metadata and no independent reproduction was identified as of 2026-12-28; this entry checks only the abstract and metadata.
- The abstract does not report cluster size, RDMA fabric generation, CPU memory capacity, or model sizes for the 95.4-99.7% result, so the hardware assumptions behind near-local performance are unclear.
- The comparison covers Mooncake, LMCache, and FlexKV; results may depend on their configuration and on cache hit rates as low as 66.7%. Fault tolerance, multi-tenant isolation, and CPU memory cost are not evaluated in the abstract.
- Remote CPU memory still adds network hops and operational complexity compared with local HBM; the paper does not report tail-latency distributions or behaviour under network contention in the abstract.

## Reproductions & Follow-up Work

No code repository is linked in the arXiv metadata, and no independent reproduction was identified as of 2026-12-28. Replication requires an RDMA cluster, a PagedAttention-compatible serving engine, the Rivus data and control planes, and the three baseline KV-cache systems.

## Relation to the Arsenal

Rivus belongs in inference-and-efficiency with KV-cache management and serving entries such as `kwon-2023-pagedattention`, `feng-2025-evicpress`, `zou-2026-kvbuffer`, and `cai-2025-r-kv`. PagedAttention defines the block layout that causes the fragmentation Rivus addresses; EvicPress and KVBuffer study tiered cache management; Rivus focuses on a high-performance remote-CPU KV tier and cluster transfer scheduling.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.40458)
- [arXiv](https://arxiv.org/abs/2612.40458) — abstract and metadata checked 2026-12-28.
