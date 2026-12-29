---
id: "kv-cache-residency"
title: "KV Cache Residency: GPU HBM vs Remote CPU Pool vs SSD-Backed Sparse Cache"
category: "serving-patterns"
decision_type: "spectrum"
decision_summary: "Decide where long-context KV cache lives: GPU HBM, remote CPU memory, SSD-backed sparse cache, or a shared compressed code, based on hit rate, latency, and serving-engine support."
approaches:
  - name: "GPU HBM Residency"
    description: "Keep all active key-value tensors in GPU memory. This gives the lowest access latency, but capacity is bounded by HBM; the 2KB Token paper notes that one Qwen3-4B token needs 147 KB in bf16, so a 24 GB GPU fits only four concurrent 32k sequences."
    when_to_use:
      - "Active contexts fit in HBM with headroom for a temporary burst in request load."
      - "Your serving engine and workload are latency-sensitive and do not support remote or SSD-backed cache paths."
    when_not_to_use:
      - "Many concurrent long-context sessions can fill HBM and trigger prefix eviction and recomputation."
      - "The workload needs cache capacity far beyond the GPU memory budget."
    tradeoffs:
      cost: "High for large capacity: you pay for GPU memory, and long contexts reduce concurrency."
      latency: "Lowest: cache reads stay on the GPU with no network or storage round-trip."
      accuracy: "Exact for the stored cache; eviction and recomputation can change output only if the serving layer loses state."
      reliability: "A temporary arrival burst can push an agent server into a metastable state if KV demand reaches capacity, according to the KV-capacity study."
      scalability: "Limited by HBM per GPU and the prefix-length distribution."
  - name: "Remote CPU Memory Pool"
    description: "Store the full KV cache in remote CPU memory and stream it to the GPU. Rivus reports 95.4-99.7% of local-GPU performance when the cache lives in remote CPU memory, with 66.7-98.5% cache hit rates across its tested prefix and extension lengths."
    when_to_use:
      - "HBM is too small for the active prefix set, but nodes have fast interconnect and a cluster capable of scheduling cache transfers."
      - "You need exact KV tensors rather than a compressed representation."
    when_not_to_use:
      - "The network or RDMA fabric is slow, congested, or not available."
      - "Prefix cache hit rates are low, so transfers become pure overhead."
    tradeoffs:
      cost: "Medium: CPU memory and network bandwidth replace some GPU memory, but cluster scheduling is required."
      latency: "Rivus overlaps layer-wise remote transfers with prefill and reports near-local performance, though each hit still pays a transfer."
      accuracy: "Exact KV storage, so quality depends on eviction and hit policy rather than compression."
      complexity: "High: transfer fragmentation, page layouts, and interference with GPU execution must be handled."
      scalability: "High when the cluster and interconnect can schedule many concurrent transfers."
  - name: "SSD-Backed Sparse Attention Cache"
    description: "Offload historical KV cache to NVMe SSD and use a sparse selector to fetch only the entries needed for each decode step. FlashAdapter-KV uses head-preserving cross-layer INT4 anchor latent keys and an asynchronous SSD engine for frozen dense models."
    when_to_use:
      - "Historical context is too long for HBM or CPU memory and the workload uses sparse attention over long prefixes."
      - "You can profile retrieval quality and accept an approximate sparse index."
    when_not_to_use:
      - "The model or serving stack cannot support a trained latent index or sparse attention kernels."
      - "The workload depends on exact full attention over the entire context."
    tradeoffs:
      cost: "Medium to high: NVMe storage is cheap, but index training, custom kernels, and SSD I/O scheduling add engineering cost."
      latency: "Same-layer sparse selectors expose NVMe random-read latency on the decode path; cross-layer lookahead and asynchronous I/O hide some of it."
      accuracy: "FlashAdapter-KV restores 32K multi-needle retrieval to 90.0-92.0% on frozen Qwen3-8B after a cross-head-collapsed baseline fell to 46.0%."
      complexity: "Very high: latent index training, cache layout, and NVMe-aware kernels."
      compute-requirements: "Requires SSD bandwidth and a GPU serving stack that supports the sparse attention path."
  - name: "Shared Cross-Layer Compressed Cache"
    description: "Compress all layers' keys and values for each token into one shared low-bit code and attend to it directly. The 2KB Token compresses a token 64-72x into a 2 KB int4 code and reports 98.8-99.3% of exact bf16 on an eight-task LongBench suite."
    when_to_use:
      - "The model is frozen and you can train a lightweight encoder and decoder before deployment."
      - "Memory capacity is the bottleneck across long contexts, and you can run a custom fused attention kernel."
    when_not_to_use:
      - "You need arbitrary exact KV values or cannot modify the serving kernel."
      - "The model or task mix has not been tested for retrieval losses under the compressed code."
    tradeoffs:
      cost: "Medium: one-time encoder and decoder training; lower memory traffic during serving."
      latency: "The paper reports 2.67x lower per-layer memory traffic than bf16 with a fused kernel."
      accuracy: "Retains 98.8-99.3% of exact bf16 on LongBench and matches bf16 on 32k RULER needle retrieval in the paper's tested models."
      complexity: "High: requires a self-distilled encoder/decoder and a custom attention kernel."
      flexibility: "Low for model changes: retraining the codec may be needed for a new base model."
key_factors:
  - "How much of the active context fits in HBM after accounting for weights, activations, and a load burst."
  - "Measured prefix cache hit rate; remote or SSD offload only pays when the same prefixes are reused."
  - "Interconnect and storage latency relative to the time budget for each decode step."
  - "Whether the serving engine supports per-layer or cross-layer cache layouts, RDMA, or asynchronous SSD I/O."
  - "Tolerance for approximate retrieval or compressed KV representations on long-context tasks."
has_decision_framework: true
decision_tree: |
  flowchart TD
      Start["KV cache is limiting serving capacity"] --> Fit{"Do active contexts fit in HBM with burst headroom?"}
      Fit -->|"Yes"| HBM["Keep cache in GPU HBM and monitor capacity"]
      Fit -->|"No"| Reuse{"Is prefix hit rate high on a fast cluster interconnect?"}
      Reuse -->|"Yes"| CPU["Use remote CPU KV pool with scheduled transfers"]
      Reuse -->|"No"| Sparse{"Can the model use a trained sparse index over SSD?"}
      Sparse -->|"Yes"| SSD["Use head-preserving SSD-backed sparse cache"]
      Sparse -->|"No"| Codec{"Can you train a codec and run a fused compressed-attention kernel?"}
      Codec -->|"Yes"| Compressed["Use a shared cross-layer compressed cache"]
      Codec -->|"No"| Recompute["Shorten context or add capacity; accept eviction and recompute cost"]
      HBM --> Monitor["Watch KV demand and eviction rate"]
      CPU --> Monitor
      SSD --> Monitor
      Compressed --> Monitor
confidence: "evolving"
tradeoffs_as_of: "2026-12-28"
related_decisions:
  - "kv-cache-precision"
  - "choose-caching-strategy"
  - "choose-serving-stack"
  - "choose-quantization-strategy"
common_mistakes:
  - "Provisioning GPU memory from average KV usage; the KV-capacity study shows active KV demand grows superlinearly with load and a burst can trigger prefix eviction and recomputation collapse."
  - "Offloading the cache without measuring prefix hit rate; low reuse turns every request into a remote transfer with little saved compute."
  - "Adding an SSD-backed cache with a same-layer sparse selector that leaves NVMe random-read latency exposed on the decode critical path."
  - "Compressing keys across heads without checking long-context retrieval; FlashAdapter-KV's cross-head-collapsed baseline dropped 32K multi-needle retrieval to 46.0% before its head-preserving design restored it."
  - "Treating a compressed cache as lossless without evaluating needle retrieval, math, and tool-call tasks that depend on exact keys."
  - "Forgetting to re-profile after changing context length, concurrency, model, or serving engine."
tags: [inference, caching, efficiency, memory]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
status: "active"
enrichment_status: "draft"
---

## Overview

Long-context agents turn the KV cache from a small optimization into the main memory consumer. Four papers posted on arXiv between 2026-12-23 and 2026-12-24 describe different places to put that cache and different failure modes: GPU HBM runs out faster than memory utilization suggests, a temporary load burst can trigger KV-capacity metastability, remote CPU memory can serve the cache at near-GPU speed, SSD-backed sparse attention can extend history, and a shared cross-layer code can compress a token's cache 64-72x.

## The Decision

Keep the cache in GPU HBM when the active contexts fit with room for a burst. When they do not, choose the next tier by reuse and infrastructure: a remote CPU pool when branch and prefix reuse are high on a fast cluster fabric, an SSD-backed sparse cache when the historical context is long and the serving stack can use a trained index, or a shared compressed cache when the model is frozen and a custom kernel is acceptable. These options trade exactness, latency, and operational complexity differently; do not choose by storage price alone.

## Decision Framework

Start with a capacity check that includes bursts. The KV-capacity paper shows that active KV demand grows superlinearly with request load and that a temporary arrival burst can push a server to its cache limit; prefix eviction then forces later calls to recompute KV and performance collapses. A server with low average GPU memory utilization can still be near its KV limit.

Next, measure reuse. Rivus reports 66.7-98.5% cache hit rates in its tested settings and 95.4-99.7% of local-GPU performance when the cache resides in remote CPU memory. Those numbers depend on prefix reuse and a data plane that avoids RDMA fragmentation and overlaps transfers with prefill. If your workload creates mostly unique long contexts, remote CPU transfer may not pay off. For long agent histories, compare a sparse SSD path and a compressed cache on the tasks you serve: needle retrieval and tool use can fail before average chat quality moves.

## Approach Deep-Dives

**GPU HBM residency.** The baseline is fastest and simplest, but capacity is tight. The 2KB Token paper calculates that one token of bf16 KV cache costs 147 KB on Qwen3-4B, so a 24 GB GPU runs out at four concurrent 32k sequences; Llama-3.1-8B runs out at two. Keep headroom for a burst, track active KV demand, and alert on eviction or recomputation spikes rather than only on GPU memory utilization.

**Remote CPU memory pool.** Rivus keeps the full KV cache in remote CPU memory and reports 95.4-99.7% of local-GPU performance across 16K-128K prefixes and 2K-8K extensions. Its design eliminates RDMA fragmentation caused by PagedAttention, overlaps layer-wise remote transfers with prefill, and tries not to interfere with GPU forward execution. This tier is attractive when HBM is the limit and the cluster can schedule many concurrent transfers, but it requires a fast fabric and real cache reuse.

**SSD-backed sparse attention.** FlashAdapter-KV addresses long histories beyond HBM by offloading KV cache to NVMe SSD. The paper reports that same-layer sparse selectors expose random-read latency and that a cross-head-collapsed index drops RULER-32K multi-needle retrieval to 46.0% on frozen Qwen3-8B. Its head-preserving INT4 anchor latent keys restore 32K retrieval to 90.0-92.0% and scale physical NVMe decoding to 81.38 tokens per second at 128K and batch 32. This is an approximate path that needs a trained index, custom kernels, and SSD-aware scheduling.

**Shared cross-layer compressed cache.** The 2KB Token compresses all layers' keys and values for a token 64-72x into one shared 2 KB int4 code and attends to it in a fused Triton kernel without unpacking to bf16. On Qwen3-4B and Llama-3.1-8B-Instruct it retains 98.8-99.3% of exact bf16 on eight LongBench tasks, matches bf16 on 32k RULER needle retrieval, and reports 2.67x lower per-layer memory traffic. The catch is that it needs a trained encoder and decoder and a custom kernel; it is not a configuration flag on a standard serving stack.

## Common Mistakes

- **Using only average GPU memory utilization.** KV demand can approach capacity while average utilization looks safe; watch active KV and eviction.
- **Ignoring burst behavior.** A brief arrival burst can trigger a recomputation collapse that persists after the burst ends.
- **Offloading without cache reuse.** Remote CPU memory helps when prefixes are reused; measure hit rate first.
- **Choosing a same-layer sparse selector for SSD.** FlashAdapter-KV shows why cross-layer lookahead and head-preserving keys matter for NVMe latency and retrieval quality.
- **Treating compression as lossless.** Validate long-context retrieval, math, and tool calls on your own model before replacing exact KV.
- **Mixing residency changes with precision changes.** Change where the cache lives and how it is quantized in separate experiments.

## When This Guidance Might Be Outdated

This page is marked evolving because all four mechanisms are new and tied to specific models, kernels, and hardware. GPU HBM capacity, CXL memory, interconnect speeds, and SSD bandwidth will change the crossover points. The 2KB Token codec requires retraining for a new model; FlashAdapter-KV depends on a frozen dense GQA backbone and sparse attention kernels; Rivus depends on cluster scheduling and RDMA. Re-benchmark the residency tiers whenever the base model, context length, concurrency, or serving engine changes.

## Related Decisions

- [KV Cache Precision](./kv-cache-precision.md) decides how many bits each cache entry uses; this page decides where the cache lives.
- [Choosing a Caching Strategy](./choose-caching-strategy.md) covers prompt and semantic caches; KV residency is the lower-level tensor cache beneath them.
- [Choosing an LLM Serving Stack](./choose-serving-stack.md) determines whether remote CPU, SSD, or compressed cache paths are supported.
- [Choosing a Quantization Strategy](./choose-quantization-strategy.md) covers weight and activation precision, which changes the memory budget available to KV cache.

## Resources

- [Rivus: Out of HBM? Serving Infinite Remote CPU KV Cache at Local GPU Speed](https://arxiv.org/abs/2612.40458) — arXiv:2612.40458, posted 2026-12-24; remote CPU cache data plane and results.
- [FlashAdapter-KV: Post-Training Cross-Layer Latent Indexing for SSD-Based Sparse Attention Serving](https://arxiv.org/abs/2612.39343) — arXiv:2612.39343, posted 2026-12-23; head-preserving SSD sparse cache.
- [The 2KB Token: Attending Directly to a Shared Cross-Layer KV Cache](https://arxiv.org/abs/2612.40502) — arXiv:2612.40502, posted 2026-12-24; compressed shared cache and LongBench/RULER results.
- [Understanding and Preventing KV Capacity Driven Metastability in Agentic LLM Serving](https://arxiv.org/abs/2612.38927) — arXiv:2612.38927, posted 2026-12-23; superlinear KV demand and burst collapse.
- [KV Cache Precision](./kv-cache-precision.md)

---
*Last reviewed: 2026-12-28 by repo-maintainer*
