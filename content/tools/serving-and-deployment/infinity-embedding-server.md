---
id: infinity-embedding-server
name: Infinity Embedding Server
type: tool
job:
  - production-serving
  - vector-search
description: High-throughput serving engine for text and multimodal embeddings, reranking, classification and token-vector retrieval
url: https://github.com/michaelfeil/infinity
cost_model: open-source
pricing_detail: Free to self-host. The native v3 server uses the Infinity Restricted MIT License 1.0; the Python v2 packages remain MIT. GPU and infrastructure costs are separate.
tags:
  - embeddings
  - retrieval
  - inference
  - self-hosted
  - efficiency
maturity: production
stack:
  - rust
  - python
free_tier: true
free_tier_limits: The server is free to self-host; no license fee. The v3 server has a restricted-source license and Python v2 packages are MIT.
self_hostable: true
open_source: true
source_url: https://github.com/michaelfeil/infinity
docs_url: https://github.com/michaelfeil/infinity
github_url: https://github.com/michaelfeil/infinity
alternatives:
  - text-embeddings-inference
  - vllm-tool
  - localai-tool
  - sglang-tool
integrates_with: []
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: Focused server for embeddings, reranking, classification and late-interaction retrieval, now with a Rust v3 core; best for multimodal or token-vector retrieval models, not LLM chat serving.
status: active
phase: serving-and-deployment
audience:
  - production
  - research
best_when:
  - You need a dedicated REST server for text or multimodal embeddings, reranking or classification behind a RAG pipeline.
  - You need token-vector or late-interaction retrieval models such as ColPali alongside standard dense embeddings.
  - You want a self-hosted embedding server with a newer Rust/LibTorch implementation and Docker packaging.
avoid_when:
  - You need a general-purpose chat-completion server for LLMs; use vLLM, SGLang or OVMS instead.
  - You need the plain MIT license across every component; the v3 server has a restricted-source license while the Python v2 packages remain MIT.
  - Your workload is low-volume and CPU-only, where a simple embedding library may be easier than a separate serving process.
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: github.com/michaelfeil/infinity README/LICENSE; Python MIT, v3 server uses Infinity Restricted MIT License. Independent Linux Dork review (https://linuxdork.com/self-hosted-apps/infinity) covers embeddings, reranking and classification, with more model architectures than TEI. No hands-on benchmark."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

Infinity is the embedding and reranking server from Michael Feil (`michaelfeil/infinity`); it is unrelated to InfiniFlow's Infinity vector database (`infiniflow-infinity`). It is an open serving engine for retrieval models. It exposes REST endpoints for embeddings, reranking, sequence classification and typed decision models. The current release is a native Rust/LibTorch v3 server for GPU inference, while the earlier Python v2 server remains available for existing deployments. Infinity supports dense text embeddings, multimodal models such as CLIP, CLAP and ColPali, and token-vector embeddings for late-interaction retrieval.

## Why It's in the Arsenal

RAG stacks often normalize everything on an LLM server, then discover that embedding and reranking throughput, model type or API shape do not fit. A dedicated retrieval server avoids coupling vector workloads to chat infrastructure. Infinity's support for reranking, classification and late-interaction models makes it broader than a plain text-embedding endpoint and a useful alternative to Text Embeddings Inference.

## Key Features

- `/v1/embeddings` for dense text and multimodal embeddings, including token-vector outputs.
- `/rerank` for cross-encoder reranking and `/v1/classify` for sequence classification or reward scoring.
- Support for late-interaction retrieval models such as ColPali, plus CLIP and CLAP multimodal embeddings.
- Native Rust/LibTorch v3 server with a GPU Docker image; Python v2 server and `infinity-emb` package remain available.
- Model caching through a mounted data volume and reproducible image tags.
- OpenAI-compatible embedding endpoint shape, which fits clients already using an OpenAI-style API.

## Architecture / How It Works

The v3 server loads a model checkpoint into GPU memory through LibTorch and serves requests over HTTP. It routes embedding, rerank and classification calls to model-specific heads, supports token-vector outputs for late-interaction scoring, and keeps model cache data on disk so restarts do not always redownload weights. The earlier Python v2 server performs the same broad job with PyTorch and exposes the `infinity_emb v2` command. Both are self-hosted; request batching and concurrency behavior should be load-tested on the target GPU.

## Getting Started

On a machine with an NVIDIA GPU (Ampere or newer) and the NVIDIA Container Toolkit, start the v3 server:

```bash
docker run --rm --gpus all -p 8000:8000 -v infinity-cache:/data \
  ghcr.io/michaelfeil/infinity_v3:nvidia-3.0.0 \
  --model-id sentence-transformers/all-MiniLM-L6-v2
```

Then send an embedding request:

```bash
curl http://localhost:8000/v1/embeddings \
  -H 'Content-Type: application/json' \
  -d '{"model":"sentence-transformers/all-MiniLM-L6-v2","input":["A document about semantic search."]}'
```

The README documents additional flags, supported endpoints and the Python v2 deployment path.

## Use Cases

- Embedding millions of document chunks with a dedicated GPU service isolated from chat workloads.
- Adding a cross-encoder reranker in front of vector search results without operating a full LLM server.
- Serving multimodal embeddings or ColPali late-interaction models for document-image retrieval.
- Classification or reward scoring with the same inference process that produces embeddings.

## Strengths

- Dedicated retrieval feature set: embeddings, rerank, classification and token-vector models in one server.
- Native Rust v3 core is a meaningful change from the earlier Python implementation and is actively developed.
- Docker image and cache volume make deployment reproducible.
- Multimodal and late-interaction support covers retrieval patterns that text-only embedding servers miss.

## Limitations / When NOT to Use

- The v3 server's Infinity Restricted MIT License 1.0 is not the plain MIT license of the Python packages; review it before commercial deployment.
- The native server targets NVIDIA GPUs (SM80 or newer); CPU-only serving is not the primary v3 path.
- It is not a chat or LLM text-generation server and does not replace vLLM or SGLang for generation.
- Throughput and latency claims depend on GPU, model and batch size; this entry has not measured them on a customer workload.

## Integration Patterns

- Put a reverse proxy or gateway in front of the embedding endpoint to add authentication, rate limits and TLS.
- Use `/rerank` after vector retrieval and before passing context to an LLM, measuring relevance and latency separately.
- For ColPali or token-vector models, store the multi-vector output in a compatible index and configure the retrieval client for late interaction.
- Mount a persistent cache volume and pin the container image tag for reproducible deployments.
- Export request metrics and latency to existing monitoring, then scale replicas behind a load balancer.

## Resources

- [Infinity GitHub repository](https://github.com/michaelfeil/infinity)
- [Infinity v3 deployment guide](https://michaelfeil.eu/infinity/main/deploy/)
- [Infinity Python v2 server](https://github.com/michaelfeil/infinity/tree/main/libs/infinity_emb)
- [Text Embeddings Inference (alternative)](https://huggingface.co/docs/text-embeddings-inference/index)

## Buzz & Reception

Infinity's repository notes the 2026-10 native Rust v3 server and model support; Linux Dork's independent review (https://linuxdork.com/self-hosted-apps/infinity) covers embeddings, reranking and classification, with more model architectures than TEI. No hands-on benchmark was run here.
