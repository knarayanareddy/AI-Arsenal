---
id: infire
name: "Infire"
version_tracked: null
artifact_type: library
category: llms
subcategory: inference-engines
description: "Cloudflare's Rust inference engine reference implementation with CUDA kernels, multi-GPU MoE support and RDMA prefill/decode disaggregation"
github_url: "https://github.com/cloudflareresearch/infire"
license: "Apache-2.0"
primary_language: "Rust"
org_or_maintainer: "Cloudflare Research"
tags: [llm, inference, research, efficiency, self-hosted]
maturity: experimental
cost_model: open-source
github_stars: 221
trending_score: 0
last_commit: "2026-12-10"
docs_url: "https://blog.cloudflare.com/open-sourcing-infire"
demo_url: null
paper_url: null
paper_id: null
phase: inference-engine
domain: [language]
relation_to_stack: [study-and-reference, fork-and-adapt, deploy-as-is]
health_signals: [actively-maintained, org-backed, research-origin]
ecosystem_role:
  - "A Rust-and-CUDA reference inference engine that documents multi-GPU MoE execution and disaggregated prefill/decode over RDMA for large serving clusters."
best_for:
  - "You are studying how an inference engine implements multi-GPU MoE, MLA KV caching, or RDMA prefill/decode disaggregation and want a readable Apache-2.0 codebase."
  - "You need a reference implementation for a three-server disaggregated topology (router, prefill, decode) on 8x H200-class machines with Mooncake and RDMA."
  - "You want to experiment with Rust-hosted GPU scheduling and a Python streaming API rather than a Python-first serving stack."
avoid_if:
  - "You need a production-ready server with current model coverage and community support; Cloudflare calls Infire a research project and is not using it for new deployments."
  - "Your cluster lacks 8x H200 GPUs, CUDA 13.0, and RDMA-capable private networking; the documented disaggregated setup has no application-layer authentication."
  - "You need a small-model CPU or Apple-silicon runtime; Infire targets NVIDIA CUDA servers and CUDA-kernel development."
upstream_dependencies: []
downstream_consumers: []
alternatives: [vllm, sglang, llama-cpp]
integrates_with: [mooncake]
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: Cloudflare blog published 2026-12-11 and GitHub metadata (221 stars; created 2026-11-26; pushed 2026-12-10; Rust). Internal 8x H200 benchmarks against SGLang 0.5.18 are Cloudflare-reported; project is explicitly not production-ready. No local run."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

Infire is Cloudflare's Rust-based large-language-model inference engine, open-sourced on 2026-12-11 under the Apache-2.0 license. It loads model weights onto one or more NVIDIA GPUs, batches requests, manages KV-cache pages, and generates tokens using CUDA kernels. Cloudflare originally built it for Workers AI, starting with Llama 3.1-8B and later adding Llama 4 Scout and Kimi K2.5 and K2.7 Code, before deciding to publish it as a reference implementation rather than use it for new deployments.

## Why it's in the Arsenal

Infire is one of the few openly licensed inference engines written in Rust with hand-tuned CUDA kernels, multi-GPU mixture-of-experts support, and a complete RDMA prefill/decode disaggregation design. Most serving engines are Python-first and large; Infire's blog and repository document the architecture and the tradeoffs behind a custom engine in enough detail to study. It fills a gap beside [vLLM](../../projects/inference-engines/vllm.md) and [SGLang](../../projects/inference-engines/sglang.md) for engineers who want a smaller codebase to learn from or fork when experimenting with GPU scheduling and kernel work.

## Architecture

The system is split between a Rust host layer and CUDA kernel code. Infire supports mixture-of-experts layers, including models that select multiple experts per token, and uses multi-head latent attention for Kimi-family models by caching a compact latent KV vector and positional key instead of full per-head key and value tensors. Multiple GPUs are coordinated through tensor and pipeline parallelism; Llama 4 Scout ran across four H100s, while Kimi K2.7 Code used eight H200 GPUs with tensor-parallel size eight. For disaggregated serving, three servers cooperate: `infire-server-router`, a prefill server started with `--execution-mode=prefill`, and a decode server. The prefill server tokenizes and processes the prompt, fills KV pages preallocated and registered for RDMA, then transfers the cache to the decode server's GPU memory over RDMA using Mooncake's transfer engine; FP8 is the only supported cache format in this mode. An HTTP endpoint exposes OpenAI-compatible chat completions, and a Python API provides both blocking generation and a polling loop for token-by-token streaming.

## Ecosystem Position

Infire overlaps with [vLLM](../../projects/inference-engines/vllm.md) and [SGLang](../../projects/inference-engines/sglang.md) in high-throughput GPU serving, and with [llama.cpp](../../projects/inference-engines/llama-cpp.md) only for basic GGUF-free generation; its scope is NVIDIA CUDA servers, not CPUs or consumer backends. Cloudflare's internal benchmark on 8x H200 with Kimi K2.7 Code reports up to roughly 44% faster prefill and 14% faster decode than SGLang 0.5.18 at higher concurrency, but the company also states that Infire is a generation behind on model support and is not production-ready. Its disaggregation path is complementary to Mooncake's RDMA transport, while its role beside SGLang and vLLM is closer to a reference implementation than a drop-in alternative. Teams needing current model coverage should prefer the established engines.

## Getting Started

Compiling Infire requires a Rust toolchain, an NVIDIA driver, and CUDA toolkit 13.0 or newer. The blog's example starts a server for Kimi K2.7 Code on an 8x H200 machine and sends a chat completion:

```bash
./infire-server \
  --model-path /path/to/Kimi-K2.7-Code \
  --listen-ip 127.0.0.1 \
  --listen-port 1234 \
  --tensor-parallel-size 8

curl -H 'Content-Type: application/json' \
  -d '{"messages":[{"role":"user","content":"What is the capital of France?"}]}' \
  http://127.0.0.1:1234/v1/chat/completions
```

For smaller experiments, the engine also supports Llama 3.1-8B on a single GPU. The Python package exposes `infire.LLM.load(...)` for blocking or polling generation. Disaggregated mode needs separate prefill and decode hosts, Mooncake RDMA networking, and a private network because it has no application-layer authentication.

## Key Use Cases

1. **Kernel and runtime research**: study how a Rust host coordinates CUDA kernels, MoE routing, MLA caches, and multi-GPU execution in one repository.
2. **Disaggregated serving prototype**: reproduce the router/prefill/decode topology with Mooncake RDMA to measure KV-transfer cost and concurrency behavior.
3. **Large-MoE benchmarking**: compare Kimi K2.7 Code or Llama 4 Scout throughput against SGLang or vLLM on identical hardware.
4. **Python streaming integration**: use the polling API to drive token generation from a Rust executor inside a custom application.

## Strengths

- Apache-2.0 Rust and CUDA source with a detailed engineering blog explaining design choices and lessons.
- Implements multi-GPU MoE inference, MLA KV caching, tensor/pipeline parallelism, and RDMA prefill/decode disaggregation.
- Provides both an OpenAI-compatible HTTP endpoint and a Python API with blocking and polling generation.
- Cloudflare publishes concrete internal benchmark results and the hardware topology, which helps others reproduce the setup.
- The repository had 221 GitHub stars and a push within the window, indicating real interest in the release.

## Limitations

Infire is explicitly a reference implementation and not production-ready; Cloudflare says it is a generation behind on newer models and does not plan to use it for new deployments. The code is tied to NVIDIA CUDA 13.0 and large GPU topologies, and the documented Kimi example assumes 8x H200 GPUs. Disaggregated serving requires RDMA-capable network interfaces, Mooncake, and a private network because there is no application-layer authentication, and it supports only FP8 KV cache. Model support is narrow and lags releases such as Kimi K3.1 Pro; supporting new architectures requires manual kernel and engine review. Cloudflare's throughput numbers are internal and were not independently reproduced here, and no local build or run was performed for this entry.

## Relation to the Arsenal

Infire belongs in the inference-engine phase as a research reference beside [vLLM](../../projects/inference-engines/vllm.md), [SGLang](../../projects/inference-engines/sglang.md), and [llama.cpp](../../projects/inference-engines/llama-cpp.md). Read it when studying Rust-based GPU runtimes, MoE serving, or disaggregated prefill/decode with [Mooncake](../../tools/serving-and-deployment/mooncake.md). It is not the default choice for production model serving; use the mature engines when model coverage, community support, and stable operations matter more than reading a compact custom implementation.

## Resources

- [GitHub repository](https://github.com/cloudflareresearch/infire)
- [Cloudflare open-source blog](https://blog.cloudflare.com/open-sourcing-infire)
- [Mooncake KV transport](https://github.com/kvcache-ai/Mooncake)
- [Cloudflare Workers AI](https://www.cloudflare.com/developer-platform/products/workers-ai/)

---
*Last reviewed: 2026-12-28 by @repo-maintainer — draft*
