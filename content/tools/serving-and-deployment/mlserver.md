---
id: mlserver
name: MLServer
type: tool
job:
  - production-serving
  - deployment
description: Python inference server implementing the KServe V2 protocol, with multi-model serving, adaptive batching and runtime plugins
url: https://github.com/SeldonIO/MLServer
cost_model: open-source
pricing_detail: Apache-2.0 open source and free to self-host; compute and infrastructure are separate costs.
tags:
  - inference
  - self-hosted
  - kubernetes
  - efficiency
  - batching
maturity: production
stack:
  - python
free_tier: true
free_tier_limits: Free and open source under Apache-2.0; no license fee for self-hosting.
self_hostable: true
open_source: true
source_url: https://github.com/SeldonIO/MLServer
docs_url: https://mlserver.readthedocs.io/
github_url: https://github.com/SeldonIO/MLServer
alternatives:
  - kserve
  - bentoml
  - ray-serve
  - triton-inference-server
integrates_with: []
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: null
verdict: solid-choice
verdict_rationale: Solid Python server for classic ML models using the KServe V2 API, with multi-model serving, adaptive batching and Seldon/KServe integration; not suited to high-throughput LLM chat.
status: active
phase: serving-and-deployment
audience:
  - production
best_when:
  - You need to serve scikit-learn, XGBoost, LightGBM, MLflow or custom Python models over KServe V2 REST and gRPC.
  - You need multi-model serving in one process, adaptive batching or parallel inference workers for CPU models.
  - You deploy through KServe or Seldon Core and need a lightweight Python runtime compatible with that ecosystem.
avoid_when:
  - You serve large language models or multimodal generative models where vLLM, SGLang or TensorRT-LLM provide better GPU throughput.
  - You need a C++ or Rust server with minimal memory overhead, or model formats outside Python runtimes.
version_tracked: null
enrichment_status: draft
enrichment_notes: "Verified 2026-12-26: GitHub README and Apache-2.0 LICENSE; SeldonIO/MLServer has 909 stars and was pushed 2026-12-10; docs at mlserver.readthedocs.io. README covers V2 REST/gRPC inference, multi-model serving, parallel inference workers, adaptive batching and runtime packages such as mlserver-sklearn; integrates with Seldon Core and KServe. No hands-on run."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

MLServer is an open-source Python inference server for machine-learning models. It implements the KServe V2 Dataplane protocol over both REST and gRPC, supports multiple models in one process, and runs models through pluggable inference runtimes. The project is part of the Seldon ecosystem and integrates with KServe and Seldon Core on Kubernetes. It is aimed at classic ML models, not large language models.

## Why It's in the Arsenal

Many AI systems include a mix of gradient-boosted models, classifiers, embedding models and LLM calls. MLServer gives the classic models a standard serving contract: V2 requests, multi-model endpoints, batching and worker scaling. It is lighter than a full serving platform and more standard than a custom Flask service, which makes it useful when KServe or Seldon Core is already in the stack.

## Key Features

- KServe V2 Inference Protocol support over REST and gRPC.
- Multi-model serving within a single server process.
- Adaptive batching that groups requests on the fly, and parallel inference workers for vertical scaling.
- Framework runtime packages such as `mlserver-sklearn`, plus support for custom runtimes.
- Integration with Seldon Core and KServe for Kubernetes-native deployment.
- Model settings in `model-settings.json` for models, versions and batching configuration.

## Architecture / How It Works

MLServer is a Python process that loads models defined by `model-settings.json` files or runtime discovery. Each model maps to an inference runtime, such as scikit-learn or a custom Python class. Incoming V2 REST or gRPC requests are decoded into tensors, optionally grouped by the adaptive batching middleware, then dispatched to runtime workers. Parallel inference workers let the server use multiple processes for CPU-bound models. On Kubernetes, KServe or Seldon Core creates MLServer pods and routes V2 requests to them; outside Kubernetes, the same process runs locally or in a container.

## Getting Started

Install the server and the runtime for your framework:

```bash
pip install mlserver mlserver-sklearn
```

Place a trained model and a `model-settings.json` file in a directory, then start the server with `mlserver start .`. MLServer serves V2 REST and gRPC endpoints for that model. The docs and examples cover scikit-learn, custom runtimes, batching settings and Kubernetes deployment with KServe or Seldon Core.

## Use Cases

- Serving scikit-learn or gradient-boosted models in a RAG or ranking pipeline over KServe V2.
- Hosting many small CPU models in one process instead of one deployment per model.
- Deploying a custom Python pre- or post-processing runtime through KServe or Seldon Core.
- Adding adaptive batching to improve throughput for CPU inference services.

## Strengths

- Standard KServe V2 REST and gRPC APIs avoid a proprietary client contract.
- Multi-model serving and per-model settings simplify managing many small models.
- Adaptive batching and parallel workers are built in rather than hand-rolled in Flask.
- Works with KServe and Seldon Core and runs standalone for local development.

## Limitations / When NOT to Use

- Not an LLM server: it lacks the paged attention, KV-cache management and tensor parallelism that vLLM or SGLang provide.
- Python runtime overhead makes it less suitable for very latency-sensitive or tiny models where C++ or Rust servers win.
- Each framework needs its runtime package or a custom runtime implementation; it is not a universal model loader.
- Running it at production scale still requires Kubernetes or a process manager, health checks and observability around the server.

## Integration Patterns

- Deploy MLServer as a KServe predictor or Seldon Core component and route V2 requests through the KServe ingress or Seldon gateway.
- Use the same server for feature-scoring models that sit beside an LLM gateway, keeping model versions under one deployment.
- Tune adaptive batching and worker counts per model based on request rate and p99 latency, not only CPU utilization.
- Build a custom runtime for feature preprocessing so the API accepts raw data while the model receives tensors.
- Export logs and metrics to the existing stack and verify V2 protocol compatibility with each client library.

## Resources

- [MLServer GitHub repository](https://github.com/SeldonIO/MLServer)
- [MLServer documentation](https://mlserver.readthedocs.io/)
- [MLServer quickstart](https://mlserver.readthedocs.io/en/latest/quickstart.html)
- [Seldon Core repository](https://github.com/SeldonIO/seldon-core)

## Buzz & Reception

MLServer is part of the Seldon ecosystem with KServe integration; no independent benchmark was verified for this draft on 2026-12-26.
