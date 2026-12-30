---
id: cui-2026-chiplet-gpu-serving
title: Characterizing and Optimizing LLM Serving on Chiplet GPUs
phase: inference-and-efficiency
venue: arxiv-preprint
year: 2026
authors:
  - Cui, C.
  - Zhou, Y.
  - Liu, M.
arxiv_id: '2612.39729'
arxiv_url: https://arxiv.org/abs/2612.39729
pdf_url: https://arxiv.org/pdf/2612.39729
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: Chiplet GPUs break monolithic serving assumptions; a characterization finds cross-die synchronization, shared I/O contention, link asymmetry, and weak die isolation, and a vLLM-based prototype reports up to 5.08x throughput and 16.3x lower tail latency.
key_contribution: Systematizes four architectural bottlenecks of chiplet GPUs for LLM serving, gives three design guidelines, and evaluates a vLLM-based prototype for disaggregated prefill-decode on an eight-GPU MI300X server.
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - inference
  - efficiency
  - research
added_date: '2026-12-28'
last_reviewed: '2026-12-28'
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: 'Reviewed 2026-12-28. Official: arXiv:2612.39729 API metadata and abs page (posted 2026-12-23). No code repo linked. Abstract-level check; no full paper or hands-on run. No independent reproduction identified.'
---

## Overview

This paper studies how chiplet-based GPUs change LLM serving. Modern serving systems were designed around monolithic GPUs and overlook physically distributed compute, memory, and I/O. Under concurrent computation and communication, chiplet topologies can show performance anomalies that span die boundaries and depend on transfer direction, concurrency, synchronization, and placement. The authors characterize these effects and build a chiplet-aware serving prototype.

## Why it's in the Arsenal

- Makes chiplet-specific interference visible instead of treating a multi-die GPU as one uniform device.
- Turns the characterization into three concrete serving guidelines covering transport choice, queue and synchronization placement, and topology-aware partitioning.
- Reports the prototype's throughput, tail-latency, and stability results on an eight-GPU MI300X server with models from 30B to 671B parameters.

## Core Contribution

The characterization identifies four root causes: cross-die synchronization, shared I/O contention, physical link asymmetry, and insufficient die-level isolation. From these, the authors derive three design guidelines for chiplet-aware serving: select resource-efficient transports according to physical data paths, coordinate execution with hardware-aware queue placement and synchronization, and respect physical resource boundaries through topology-aware placement and die-level partitioning. They build a prototype atop vLLM and evaluate disaggregated prefill-decode serving across four LLMs on an eight-GPU MI300X server.

## Key Results

- The paper identifies four chiplet-GPU bottlenecks for LLM serving: cross-die synchronization, shared I/O contention, physical link asymmetry, and insufficient die-level isolation (2026).
- On an eight-GPU MI300X server (2026), the vLLM-based prototype for disaggregated prefill-decode serving achieves up to 5.08x the throughput and 16.3x lower tail latency of colocated serving across four LLMs from 30B to 671B parameters, while eliminating observed runtime crashes under tensor-parallel serving.

## Methodology

The authors run a systematic characterization of chiplet GPUs under concurrent computation and communication, varying transfer direction, concurrency, synchronization, and placement to isolate cross-die interference. They map the findings to four root causes and three serving guidelines, then implement topology-aware placement, transport selection, and queue/synchronization changes in a vLLM-based prototype. Evaluation compares disaggregated prefill-decode serving with colocated serving for four LLMs on an eight-GPU MI300X server.

## Practical Applicability

If you run disaggregated LLM serving on chiplet GPUs such as MI300X, this paper suggests auditing where transfers cross dies and how queues and synchronization are placed. Topology-aware placement and transport choice can matter more than generic serving flags. Start with your GPU topology and request mix; the reported gains are relative to colocated serving, so compare also against a well-tuned disaggregated baseline on your hardware.

## Limitations & Critiques

- No code repository is linked in the arXiv metadata and no independent reproduction was identified as of 2026-12-28; this entry checks only the abstract and metadata.
- The prototype is evaluated on one eight-GPU MI300X server; the four LLM families and their exact sizes are not named in the abstract, and gains may differ on other chiplet GPUs or interconnect topologies.
- The 5.08x throughput and 16.3x tail-latency gains are compared with colocated serving, not with the best available disaggregated configuration; the exact trip counts, batch sizes, and SLOs are not in the abstract.
- Chiplet-aware changes add scheduling and placement complexity, and their interaction with other serving optimizations such as KV-cache offload or speculative decoding is not examined in the abstract.

## Reproductions & Follow-up Work

No code repository is linked in the arXiv metadata, and no independent reproduction was identified as of 2026-12-28. Replicating the result requires a chiplet GPU such as MI300X, a vLLM-based disaggregated serving stack, and a topology-aware placement and transport implementation.

## Relation to the Arsenal

This entry sits in inference-and-efficiency beside serving and cluster work such as `kumaraswamy-2026-mars-serving-search`, `kwon-2023-pagedattention`, `zou-2026-kvbuffer`, and `zhu-2026-rivus-remote-cpu-kv-cache`. Those entries address request scheduling, paged KV caches, cache buffering, and remote-CPU KV tiers; this paper focuses on chiplet-GPU topology and cross-die interference as a serving bottleneck.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.39729)
- [arXiv](https://arxiv.org/abs/2612.39729) — abstract and metadata checked 2026-12-28.
