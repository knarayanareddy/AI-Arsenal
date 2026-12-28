---
id: nixl
name: NIXL (NVIDIA Inference Xfer Library)
version_tracked: null
artifact_type: library
category: llms
subcategory: libraries
description: "Point-to-point transfer library for disaggregated inference that moves KV cache and tensors across CPU, GPU, storage, and network backends"
github_url: "https://github.com/ai-dynamo/nixl"
license: Apache-2.0
primary_language: C++
org_or_maintainer: ai-dynamo (NVIDIA)
tags: [inference, caching, self-hosted]
maturity: beta
cost_model: open-source
github_stars: 1438
github_stars_last_30d: 2
trending_score: 30
last_commit: "2026-12-28"
docs_url: "https://github.com/ai-dynamo/nixl/blob/main/docs/nixl.md"
demo_url: null
paper_url: null
paper_id: null
phase: inference-engine
domain: [language, general-purpose]
relation_to_stack: [build-on-top, contribute-to]
health_signals: [actively-maintained, org-backed, community-driven]
ecosystem_role:
  - "The data-movement layer beneath disaggregated inference stacks, giving engines and routers one API for KV-cache and tensor transfers across memory, storage, and network plugins."
best_for:
  - "You are building or operating a disaggregated prefill/decode serving system and need to move KV cache between workers without writing backend-specific transfer code."
  - "You use NVIDIA Dynamo or another inference framework that already has a NIXL connector and want to select UCX, storage, or object-store backends."
  - "You need a C++ or Python API that abstracts CPU and GPU memory plus file, block, and object storage for inference data paths."
avoid_if:
  - "You serve one model on one GPU or one node with colocated prefill and decode; a transfer library adds dependencies without a workload to move."
  - "You need a complete serving server or scheduler rather than a transport layer; pair NIXL with Dynamo, vLLM, or another engine instead."
  - "You cannot operate RDMA, UCX, ETCD, or other backend prerequisites on your cluster."
upstream_dependencies: []
downstream_consumers: [dynamo, vllm]
alternatives: [mooncake, lmcache]
integrates_with: [dynamo, vllm]
corresponding_tool_entry: null
added_date: "2026-12-26"
added_by: repo-maintainer
buzz_sources: []
featured: false
status: active
enrichment_status: reviewed
last_reviewed: '2026-12-26'
reviewed_by: ai-assisted
enrichment_notes: "Reviewed 2026-12-26. Official repo/docs (Apache-2.0; 1,436 stars; pushed 2026-12-26) and Crusoe engineering case study (https://www.crusoe.ai/resources/blog/how-crusoes-root-cause-analysis-drove-a-70-memory-reduction-in-upstream-nixl). Confirms transfer-library backends, Dynamo use and a real production OOM/memory-footprint issue fixed upstream. No cluster test."
---

## Overview

NIXL is the NVIDIA Inference Xfer Library, a point-to-point data-transfer layer for AI inference frameworks such as NVIDIA Dynamo. It gives inference components one API for moving data across CPU memory, GPU memory, and storage such as files, block devices, and object stores. The design is built around a modular plugin architecture, with separate backends and a C++ core plus Python bindings.

## Why it's in the Arsenal

Disaggregated inference only works if prefill and decode workers can exchange KV cache cheaply and reliably. NIXL is the transport layer behind that pattern in the Dynamo ecosystem, and it is increasingly used by engines and routers as a common connector. It belongs in the inference-engine phase because it determines whether a multi-node serving topology is feasible, not because it runs models itself. Cataloguing it separately helps readers separate the scheduler, the engine, and the data plane when diagnosing latency or throughput.

## Architecture

NIXL wraps memory registration and transfer operations behind a common interface, then selects a backend plugin for the chosen transport or storage type. The repository documents UCX, GPU direct storage, ETCD-backed metadata, telemetry, and Python and C++ APIs, along with prebuilt distributions and source-build prerequisites. In a disaggregated deployment, a prefill worker writes KV blocks through NIXL and a decode worker reads them; the engine or Dynamo router still owns scheduling, placement, and request state. That separation means NIXL failures show up as transfer errors, timeouts, or missing blocks rather than as model errors, which changes where operators need telemetry.

## Ecosystem Position

NIXL overlaps with KV-cache transport projects such as Mooncake and the storage and offload layer provided by LMCache, but it focuses on point-to-point transfers and pluggable backends rather than a full KV store or serving platform. It complements [Dynamo](./dynamo.md) and [vLLM](./vllm.md), which can use it as a connector instead of implementing every transport directly. Compared with running one colocated vLLM instance, NIXL only becomes relevant when prefill and decode are split across processes or nodes. Its closest comparison is therefore an architectural choice: disaggregated serving with NIXL rather than a single-process deployment.

## Getting Started

The README documents a PyPI wheel for Python users and a source build on Linux that requires UCX and optional ETCD. A minimal Python install is:

```bash
pip install nixl
```

Most teams should not start here in isolation. Begin with a supported engine or Dynamo deployment that already wires NIXL into its prefill/decode path, use its configuration to point at the desired backend, and read `docs/BackendGuide.md` plus the benchmark tooling before tuning a cluster.

## Key Use Cases

1. **Disaggregated prefill and decode**: connect workers that need to hand off KV cache across nodes and measure transfer time separately from model compute.
2. **Dynamo-based serving**: use NIXL as the data plane while Dynamo handles placement, routing, and lifecycle.
3. **Multi-backend transport experiments**: test UCX, storage, or object-store plugins against the same API to see which backend meets a latency budget.
4. **Telemetry and failure diagnosis**: use NIXL's docs and benchmark tools to isolate transfer bottlenecks from engine stalls.

## Strengths

- Provides a single C++ and Python API over CPU and GPU memory plus file, block, and object storage, so engines avoid backend-specific transfer code.
- Modular backend design lets operators choose transports without rewriting the inference application.
- Actively developed in the same organization as NVIDIA Dynamo, with prebuilt distributions and documentation for platform prerequisites.
- Complements rather than replaces the serving engine, which keeps the transport layer reusable across model and engine choices.

## Limitations

- NIXL is infrastructure, not a serving product; it does not schedule requests, manage replicas, or provide a model API on its own.
- Backend prerequisites such as UCX, RDMA, ETCD, and compatible drivers create a cluster compatibility matrix that must be tested before rollout.
- Disaggregated serving adds network latency, failure modes, and observability requirements; for many single-node deployments, colocated serving is simpler and can be faster end to end.
- The repository includes code derived from DeepEP and other components, so license and notice review is needed beyond the top-level Apache-2.0 header.
- No performance claim should be generalized without measuring the chosen backend, topology, and model on your own hardware.

## Relation to the Arsenal

Use NIXL together with [Dynamo](./dynamo.md) or [vLLM](./vllm.md) when configuring disaggregated serving. It is an alternative data plane to [LMCache](../../tools/serving-and-deployment/lmcache.md) or [Mooncake](../../tools/serving-and-deployment/mooncake.md), which provide caching or serving layers above raw transfers. For a Kubernetes deployment reference, see [vLLM Production Stack](./vllm-production-stack.md).

## Resources

- [GitHub repository](https://github.com/ai-dynamo/nixl)
- [NIXL documentation index](https://github.com/ai-dynamo/nixl/blob/main/docs/nixl.md)
- [Backend guide](https://github.com/ai-dynamo/nixl/blob/main/docs/BackendGuide.md)
- [Python API documentation](https://github.com/ai-dynamo/nixl/blob/main/docs/python_api.md)
- [NIXLBench README](https://github.com/ai-dynamo/nixl/blob/main/benchmark/nixlbench/README.md)

---
*Last reviewed: 2026-12-26 by @repo-maintainer — draft; source documents fetched 2026-12-26.*
