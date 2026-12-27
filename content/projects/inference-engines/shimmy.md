---
version_tracked: null
demo_url: null
paper_url: null
paper_id: null
model_sizes: []
benchmark_scores: []
supports_quantization: false
supported_formats: []
api_compatible: null
org_or_maintainer: "Michael-A-Kuykendall"
upstream_dependencies: []
downstream_consumers: []
alternatives: [llama-cpp, ollama, vllm]
integrates_with: []
corresponding_tool_entry: null
buzz_sources: []
featured: false
github_stars_last_30d: 401
trending_score: 47
added_date: "2026-07-19"
added_by: maintainer
status: active
id: shimmy
name: "Shimmy"
artifact_type: tool
category: llms
subcategory: inference-engines
description: "A pure-Rust, OpenAI-API-compatible local inference server that is GGUF-native, supports WebGPU, and avoids Python or llama.cpp dependencies"
github_url: https://github.com/Michael-A-Kuykendall/shimmy
license: "Apache-2.0"
primary_language: "Rust"
tags:
  - "inference"
  - "llm"
  - "local"
  - "edge"
  - "self-hosted"
  - "efficiency"
maturity: beta
cost_model: self-hostable
github_stars: 6053
last_commit: "2026-11-12"
docs_url: https://github.com/Michael-A-Kuykendall/shimmy
phase: inference-engine
domain:
  - "language"
relation_to_stack:
  - "deploy-as-is"
  - "build-on-top"
health_signals:
  - "community-driven"
  - "experimental"
ecosystem_role:
  - "Pure-Rust GGUF local inference server with OpenAI-compatible API"
  - "Portable CPU/WebGPU endpoint for edge and desktop applications"
best_for:
  - "Embedding local GGUF inference in Rust services"
  - "Running an OpenAI-compatible endpoint on CPU or WebGPU"
avoid_if:
  - "You need broad model-format coverage or mature multi-GPU serving"
  - "Your team requires an enterprise-backed inference SLA"
enrichment_status: reviewed
last_reviewed: '2026-12-26'
reviewed_by: ai-assisted
enrichment_notes: "Reviewed 2026-12-26. Official repo (Apache-2.0; pushed 2026-11-12) confirms Shimmy source, Airframe v2 runtime and independent maintenance. Independent: CCM WSL2/Intel GPU test (https://cncsmonster.github.io/en/posts/shimmy-ollama-rust-alternative-wsl2-intel-en) found v1.9.0 failed on Qwen3.5 and lacked SafeTensors inference. Solo-maintainer risk remains; no hands-on test."
---

## Overview

Shimmy targets developers who want local model inference without bringing a Python stack or a llama.cpp process into their deployment. Its pure-Rust implementation and OpenAI-compatible HTTP surface make a compact endpoint suitable for desktop, edge, and Rust-native services.

## Why it's in the Arsenal

Shimmy earns a slot for taking a narrow but valuable deployment position: a local OpenAI-compatible endpoint implemented entirely in Rust. GGUF-native loading and WebGPU support let Rust applications and edge devices avoid a Python service or a separate llama.cpp dependency.

## Architecture

The server loads GGUF models, exposes familiar OpenAI-style chat/completions behavior, and can use WebGPU for accelerated execution where available. Because the runtime is Rust-native, binary packaging and embedding are attractive, but model loading, context memory, batching, and GPU backend support remain important operational details.

## Ecosystem Position

Shimmy complements llama.cpp, Ollama, and larger engines such as vLLM while competing on simplicity and portability rather than fleet throughput. It is an alternative for local or edge endpoints, not a replacement for a Kubernetes-scale scheduler, tensor-parallel runtime, or broad provider gateway.

## Getting Started

Install the Rust binary or build Shimmy from the repository, obtain a compatible GGUF model, and launch the local server with the documented model path and host options. Point an OpenAI SDK at the endpoint, then compare WebGPU and CPU latency, context limits, and streaming behavior for the selected model.

## Key Use Cases

Use Shimmy to embed local model inference in a Rust desktop or edge application, expose a private OpenAI-style endpoint on a developer workstation, or test GGUF models without operating a larger serving cluster. It is best evaluated with the exact model architecture and hardware planned for deployment.

## Strengths

The pure-Rust implementation removes Python and llama.cpp runtime dependencies, while GGUF support and WebGPU broaden packaging options. OpenAI API compatibility makes existing client code and agent integrations reusable for common chat and completion flows.

## Limitations

A solo-maintainer, sponsor-funded project has a different support and release risk than an org-backed engine. GGUF compatibility and WebGPU performance vary by model and hardware; OpenAI API compatibility may cover common calls without matching every extension, streaming edge case, or batching behavior.

## Relation to the Arsenal

Shimmy complements Ollama, llama.cpp, and high-throughput engines such as vLLM, competing primarily on binary simplicity and edge portability rather than fleet throughput. It belongs in inference engines and can serve the model and agent entries above it without becoming a gateway or scheduler.

## Resources

- [GitHub](https://github.com/Michael-A-Kuykendall/shimmy)
