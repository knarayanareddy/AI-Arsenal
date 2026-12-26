---
id: zou-2026-kvbuffer
title: 'KVBuffer: IO-aware Serving for Linear Attention'
phase: inference-and-efficiency
venue: neurips
year: 2026
authors:
  - Zou, L.
  - Zhong, L.
arxiv_id: '2605.19049'
arxiv_url: https://arxiv.org/abs/2605.19049
pdf_url: https://arxiv.org/pdf/2605.19049
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: 'Buffers recent keys and values so linear-attention serving can defer and batch state updates; in SGLang it reports up to 1.47x faster batch decoding and 5x more concurrent speculative-decoding requests.'
key_contribution: 'Identifies that recurrent linear-attention decoding is memory-bound on its large state, and introduces an IO-aware KVBuffer that enables chunkwise decoding, parallel speculative verification, and state-free short-context computation.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - inference
  - efficiency
  - attention
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: arXiv:2605.19049 abs/HTML, NeurIPS 2026 record. Independent: OpenAlex https://openalex.org/W7161800193 (7 citations) confirms indexing. Abstract-level review; no hands-on run."
---

## Overview

KVBuffer is an IO-aware serving mechanism for linear-attention language models. Linear attention has constant decoding cost in theory, but existing serving systems update a large recurrent state every decoding step. That state is much larger than a per-token key and value, so repeated updates become memory-bound. KVBuffer buffers recent keys and values to compute outputs more flexibly, deferring and batching state updates. The authors implement it in SGLang for Qwen3.5 and Nemotron-3 series models.

## Why it's in the Arsenal

- It exposes a serving bottleneck specific to linear attention that FLOP counts hide: reading and updating the large recurrent state dominates decoding.
- The buffer supports three concrete modes — chunkwise decoding, parallel speculative verification, and direct short-context computation — that map to real serving schedules.
- It complements architecture entries such as `guo-2025-log-linear-attention` and `nazari-2026-state-reduction-linear-attention`: those discuss state size and capacity, while this paper shows how to serve the state efficiently.

## Core Contribution

KVBuffer observes that recurrent linear-attention decoding updates a large state on every step and is therefore memory-access bound. By buffering recent keys and values, the system can defer state updates and apply them in batches, reducing average memory access and decoding latency. For speculative decoding, the buffer lets the engine verify draft tokens in parallel without storing temporary states. For short contexts, outputs are computed directly from the buffered keys and values, avoiding creation or update of the linear-attention state altogether. The implementation targets real serving engines rather than a standalone kernel.

## Key Results

- The authors report up to 1.47x faster batch decoding for the evaluated Qwen3.5 and Nemotron-3 models in SGLang.
- For speculative decoding with four draft tokens verified, KVBuffer increases the maximum number of serving requests by up to 5x.
- For short contexts, the buffer computes attention directly without creating or updating the linear-attention state.
- The evaluation is tied to the authors' SGLang implementation and specific model families; the abstract does not give the hardware, batch sizes, or baseline serving configurations.

## Methodology

In a conventional linear-attention serving loop, each decoded token reads and updates the full recurrent state, and each speculative draft may create temporary state copies. KVBuffer keeps a buffer of recent keys and values so it can perform chunkwise decoding: instead of updating the state on every token, it defers updates and applies them in batches, amortizing memory traffic. During speculative decoding, draft tokens are verified in parallel from the buffer, avoiding temporary state storage. For short contexts where buffered keys and values are enough, it skips state creation and computes attention directly. The authors integrated this mechanism into SGLang and benchmarked batch decoding and serving capacity on Qwen3.5 and Nemotron-3 models.

## Practical Applicability

If you serve hybrid or linear-attention models and your decoding throughput is limited by state-update memory traffic, KVBuffer is a relevant serving technique to evaluate. It is especially applicable when you use speculative decoding, because the buffer avoids temporary states and raises concurrency. Short-context requests may bypass state creation entirely, which helps conversational workloads. The measurements come from specific models and SGLang, so validate with your own batch distribution, GPU, and model family; it is not a drop-in change for vLLM or non-linear-attention engines without porting.

## Limitations & Critiques

The abstract reports gains only for an SGLang implementation on Qwen3.5 and Nemotron-3 series models; applicability to other serving engines, linear-attention variants, and hardware is untested. No code repository is linked in the metadata, and no independent reproduction was identified as of 2026-12-26, so reproducing the implementation requires rebuilding the buffer logic inside SGLang. The abstract does not state the hardware, batch sizes, baseline throughput, or short-context length threshold, making the 1.47x and 5x claims hard to translate to a specific deployment. The technique addresses memory access in linear attention, not the accuracy or capacity limits of fixed-size states; those remain architectural questions. As with any scheduling change, interactions with continuous batching and preemption policies need measurement.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-26, and the arXiv record lists no code repository. Related catalog work includes `nazari-2026-state-reduction-linear-attention` on shrinking linear-attention states and `guo-2025-log-linear-attention` on increasing state capacity; KVBuffer addresses the serving side when states are already large. It also connects to `kwon-2023-pagedattention` as another IO-aware serving mechanism, though PagedAttention manages explicit KV blocks rather than recurrent states. Follow-up work could integrate the buffer idea into more inference engines and combine it with state pruning.

## Relation to the Arsenal

KVBuffer sits in inference-and-efficiency beside `nazari-2026-state-reduction-linear-attention` and the other linear-attention entries in architectures. It also relates to speculative decoding work such as `kumar-2026-speculative-speculative-decoding`, because its strongest reported serving gain is in speculative decoding with four draft tokens. For the cache-management contrast, compare `kwon-2023-pagedattention` and `xiao-2023-streamingllm`: those manage explicit token key-value memory, whereas KVBuffer manages recurrent state IO for linear attention.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2605.19049)
- [arXiv](https://arxiv.org/abs/2605.19049) — abstract and metadata checked 2026-12-26.
