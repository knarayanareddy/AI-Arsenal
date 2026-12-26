---
id: ray
name: Ray
type: tool
job: [production-serving, orchestration, fine-tuning]
description: Distributed compute engine for scaling Python and AI workloads — training, tuning, batch inference, and serving
url: "https://www.ray.io/"
cost_model: open-source
pricing_detail: Apache-2.0 open source; managed hosting available via Anyscale
tags: [inference, training, orchestration, self-hosted]
maturity: production
stack: [python]
free_tier: true
free_tier_limits: Fully open source; managed Anyscale platform is paid
self_hostable: true
open_source: true
source_url: "https://github.com/ray-project/ray"
docs_url: "https://docs.ray.io/"
github_url: "https://github.com/ray-project/ray"
alternatives: [modal, bentoml]
integrates_with: [vllm, pytorch]
added_date: "2026-07-08"
last_reviewed: "2026-12-26"
added_by: maintainer
reviewed_by: ai-assisted
phase: serving-and-deployment
audience: [production, research]
best_when:
  - You need to scale Python-native AI workloads (training, batch inference, serving) across a cluster without rewriting them in a distributed framework
  - You run heterogeneous pipelines (CPU preprocessing + GPU inference) that benefit from fine-grained task/actor scheduling on shared infrastructure
  - You're operating vLLM or other engines at multi-node scale — Ray is the de facto multi-node backbone (vLLM uses it for distributed serving)
avoid_when:
  - A single machine or a managed endpoint covers your scale — Ray's cluster operations burden (autoscaler, object store, placement groups) is real
  - Your team wants serverless simplicity; Modal or provider endpoints deliver scale-out without cluster management
version_tracked: null
verdict: recommended
verdict_rationale: The default distributed-compute substrate for Python AI at cluster scale, but only worth its ops cost once you actually outgrow one machine
status: active
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: docs.ray.io and ray-project/ray README. Independent: Ray OSDI 2018 paper (https://www.usenix.org/system/files/osdi18-moritz.pdf) and SiliconANGLE 1.0 coverage, 2020-09-30, confirm task/actor scheduling and distributed AI workloads."
---

> **TL;DR:** Distributed compute engine for scaling Python AI workloads — training, tuning, batch inference, and serving. Apache-2.0, self-hostable. Best when your pipeline outgrows one machine.

## Overview

Ray is a distributed compute engine with a core task/actor runtime plus AI libraries layered on top: Ray Train (distributed training), Ray Tune (hyperparameter search), Ray Data (batch/streaming data processing), and Ray Serve (model serving). It lets ordinary Python functions and classes run across a cluster with scheduling, fault tolerance, and a distributed object store handled by the runtime (43K+ GitHub stars, Apache-2.0, actively developed by Anyscale and a large contributor base).

## Why It's in the Arsenal

Ray earns a place because it is the substrate underneath much of production AI infrastructure — vLLM uses it for multi-node serving, and OpenAI, Uber, and Shopify have documented large-scale training/inference platforms on it. When a workload genuinely needs a cluster, Ray is the Python-native answer that avoids rewriting into Spark or Kubernetes-level primitives. It is a comparison point, not an unconditional recommendation — see Limitations.

## Key Features

- Task/actor programming model: decorate Python functions/classes to distribute them
- Ray Serve: composable model-serving with autoscaling and fractional GPU allocation
- Ray Data: streaming batch inference over large datasets with CPU/GPU pipelining
- Ray Train/Tune: distributed training and hyperparameter search integrated with PyTorch and Lightning

## Architecture / How It Works

A head node coordinates worker nodes; each node runs a raylet scheduler and shares a Plasma-based distributed object store. Tasks and actors are scheduled onto resources (including fractional GPUs and custom resources), with object references passed by handle rather than copied. The AI libraries build on this core, so training, data, and serving workloads can share one cluster.

Weights are loaded once and reused across requests, so the cost is memory and warm-up rather than a per-call fee, and cold-start latency is the first thing to measure after deployment. Internally the work is request to normalisation to result: the input is transformed into the shape the backend expects and returned in a form your code can parse unlike `modal`, `bentoml`; on the production-serving, orchestration path; under a open-source cost model; with `name`, `type`, `tool`. That intermediate representation is the thing to log when the output is wrong, because a silent transformation is the usual reason a result cannot be reproduced.

## Getting Started

```bash
pip install "ray[default]"
ray start --head  # start a local cluster
```

## Use Cases

1. **Scenario**: batch-embedding or batch-inference over millions of records, pipelining CPU preprocessing with GPU inference via Ray Data
2. **Scenario**: multi-node vLLM deployment where Ray provides the distributed process group
3. **Scenario where this is NOT the right fit**: a single-GPU app served from one box — a plain FastAPI + engine setup is simpler and easier to debug

## Strengths

- Python-native distribution: minimal rewrite to go from laptop to cluster
- One substrate for training, data, tuning, and serving instead of stitching four systems
- Battle-tested at extreme scale (documented use at OpenAI, Uber, Ant Group)

## Limitations / When NOT to Use

- Cluster operations (autoscaler tuning, object-store memory pressure, placement-group debugging) are a genuine skill investment
- For pure single-model serving, dedicated engines/servers are leaner; Ray Serve shines for composition, not minimal latency
- Local development against a cluster mismatch can hide serialization and resource bugs until deploy

## Integration Patterns

- *Wiring*: adopt Ray as a Python dependency or sidecar service against the `production-serving, orchestration, fine-tuning` job.  For an agent or workflow integration, keep the call behind a thin adapter so a provider or model swap is a configuration change rather than a refactor of every call site.
- *Alternatives*: `modal`, `bentoml` solve the same job in this phase. The decision between them is usually deployment model and operational cost rather than feature list, so compare what each one asks you to run: a managed service you pay per call, a self-hosted process you operate, or a library you embed in your own service.
- *Known integrations*: `vllm`, `pytorch` are the documented surfaces worth starting from, because they establish the expected request and response contract. Pin the version you build against — a client library upgrade can change default retrieval or batching behaviour without a breaking version bump.
- *Deployment and cost*: The Apache/MIT licence means there is no per-seat or per-call charge to design around; budget for the hosting instead.
- *Before production*: measure latency and error rate at your real traffic shape, set an explicit timeout and retry policy on every call, and decide what happens when the dependency is unavailable — a cached response, a degraded answer, or a hard failure. Add the calls to your tracing so the cost of this integration is visible next to the rest of the request.

## Resources

- [Primary site](https://www.ray.io/)
- [Documentation](https://docs.ray.io/)
- [Source](https://github.com/ray-project/ray)

## Buzz & Reception

The peer-reviewed OSDI 2018 paper describes Ray's task/actor programming model and scheduler for distributed AI workloads ([USENIX](https://www.usenix.org/system/files/osdi18-moritz.pdf)); SiliconANGLE covered the Ray 1.0 release (2020-09-30) and its use at Amazon and other firms.

---
*Last reviewed: 2026-12-26 by ai-assisted editorial pipeline*
