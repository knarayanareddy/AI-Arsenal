---
id: tabbyapi
name: TabbyAPI
version_tracked: null
artifact_type: tool
category: llms
subcategory: inference-engines
description: "FastAPI server for ExLlamaV3 models with an OpenAI-compatible API, paged-attention batching, and a rolling release cadence"
github_url: "https://github.com/theroyallab/tabbyAPI"
license: AGPL-3.0
primary_language: Python
org_or_maintainer: theroyallab
tags: [llm, inference, quantization, local, structured-output]
maturity: beta
cost_model: open-source
github_stars: 1579
github_stars_last_30d: 2
trending_score: 30
last_commit: "2026-12-27"
docs_url: null
demo_url: null
paper_url: null
paper_id: null
phase: inference-engine
domain: [language]
relation_to_stack: [deploy-as-is, build-on-top]
health_signals: [actively-maintained, community-driven]
ecosystem_role:
  - "The official API front end for ExLlamaV3, wrapping a single-user EXL3 or FP16/BF16 model in an OpenAI-compatible server with chat templates and structured outputs."
best_for:
  - "You run quantized EXL3 checkpoints on one local NVIDIA or AMD Radeon GPU and want an OpenAI-compatible endpoint plus a built-in chat client."
  - "You need JSON-schema, regex, or EBNF constrained generation on top of ExLlamaV3 without writing a custom server."
  - "You want to switch local models from a folder, download from Hugging Face, and manage sampling or chat templates through one config file."
avoid_if:
  - "You are deploying a multi-tenant or SLA-backed production service; the maintainer explicitly describes TabbyAPI as a hobby project not meant for production servers."
  - "You need CPU-only inference, broad model-format support, or multi-node scheduling; this server is tied to ExLlamaV3 and local GPU execution."
  - "You cannot accept AGPL-3.0 licensing or a rolling release that may require dependency reinstalls and config changes."
upstream_dependencies: []
downstream_consumers: []
alternatives: [koboldcpp, sonar-engine, llama-cpp]
integrates_with: []
corresponding_tool_entry: null
added_date: "2026-12-26"
added_by: repo-maintainer
buzz_sources: []
featured: false
status: active
enrichment_status: reviewed
last_reviewed: '2026-12-26'
reviewed_by: ai-assisted
enrichment_notes: "Reviewed 2026-12-26. Official repo/README (AGPL-3.0; 1,577 stars; pushed 2026-12-25) and Private Local AI source review (https://blog.localai.hex7.com/exllamav3-and-tabbyapi-the-pair-that-ships-today-and-what-it-asks-of-your-hardware). Confirms ExLlamaV3 backend, OpenAI-compatible API and hobby/non-production disclaimer; consumer-GPU focus with MoE CPU offload. No GPU run."
---

## Overview

TabbyAPI is a FastAPI-based local inference server for ExLlamaV3 models. It loads EXL3, FP16, or BF16 checkpoints from a local folder, exposes an OpenAI-compatible HTTP API on port 5000, and includes a browser chat client. The README labels it the official API server for ExLlamaV3 and also states plainly that it is a rolling-release hobby project, not intended for production servers.

## Why it's in the Arsenal

ExLlamaV3 handles fast local inference, but users still need request handling, model loading, chat templates, and tool calling around it. TabbyAPI fills that gap with a small local server that speaks the OpenAI protocol and adds constrained decoding. It belongs in the catalog as a focused companion to ExLlama rather than as a general multi-user serving engine. Readers should choose it for single-user experiments, then move to vLLM, Sonar, or a managed service when concurrency and availability requirements grow.

## Architecture

TabbyAPI is a Python FastAPI application that imports ExLlamaV3 as its model backend. Its startup script creates a virtual environment, detects NVIDIA CUDA or AMD ROCm, installs the matching PyTorch and ExLlamaV3 build, and writes a `config.yml` from a sample file. Model loading can happen at startup or at runtime; a separate download command fetches Hugging Face repositories into the local models directory. The engine exposes continuous batching with paged attention on NVIDIA Ampere and newer GPUs, optional tensor parallelism, a Jinja2 chat-template layer, and a request proxy for sampler overrides. Constrained output supports JSON schema, regex, and EBNF, while the chat client is served from the same process.

## Ecosystem Position

TabbyAPI overlaps with KoboldCpp and other local runners because all three provide a local web UI and API over quantized weights. The distinction is backend and scope: TabbyAPI is an ExLlamaV3-only server, while KoboldCpp is built around GGUF and llama.cpp and Sonar is a multi-user vLLM derivative. Compared with using ExLlamaV3 directly, TabbyAPI adds an HTTP layer and chat templates but keeps the same single-process local model. It complements OpenAI-compatible agent clients that only need a base URL, and it compares with llama.cpp's server when the model format is GGUF rather than EXL3.

## Getting Started

The quick-start flow clones the repository, downloads an EXL3 model, and starts the server. On Linux or macOS:

```bash
git clone https://github.com/theroyallab/tabbyAPI
cd tabbyAPI
./start.sh download turboderp/LFM2.5-8B-A1B-exl3 --revision 4.10bpw
./start.sh --model-name LFM2.5-8B-A1B-exl3
```

On Windows use `start.bat`. A CUDA container image is also published to GitHub Container Registry; the README warns to keep `--shm-size=8g` because tensor parallelism and CPU MoE offload use POSIX shared memory. Open `http://127.0.0.1:5000`, check the console for the generated API key, and point OpenAI-compatible clients at `http://127.0.0.1:5000/v1`.

## Key Use Cases

1. **Single-user chat or writing setup**: run one EXL3 model locally, use the bundled chat client, and experiment with samplers or templates from the config file.
2. **Structured local generation**: use JSON-schema, regex, or EBNF constraints through the API when an application needs parseable output from an EXL3 checkpoint.
3. **Testing agent clients against a local model**: point an OpenAI-compatible client at the local endpoint and verify tool-call and streaming behavior before moving to a shared server.
4. **Downloading and switching models on one workstation**: keep several model folders under `models/` and change the active model without building a custom loader.

## Strengths

- Provides the missing OpenAI-compatible HTTP layer and chat UI for ExLlamaV3 with a short startup path.
- Supports constrained generation, draft-model speculative decoding, runtime model loading, and Hugging Face downloads in one package.
- Ships NVIDIA CUDA and AMD ROCm startup paths plus a published CUDA container image.

## Limitations

- The maintainer explicitly warns that TabbyAPI is a rolling-release hobby project not meant for production servers; APIs, dependencies, and config can change without a stable deprecation window.
- It is tied to ExLlamaV3 and EXL3 or FP16/BF16 checkpoints on local GPUs, so GGUF, CPU-only, and multi-node clusters are out of scope.
- It does not provide a database, multi-tenant authentication, or a scheduler across several model processes; concurrency is bounded by one process's paged-attention batching.
- AGPL-3.0 licensing may block redistribution inside proprietary products.
- The README positions the project for a small number of users, so availability, authentication beyond a shared API key, and scaling are not its goals.

## Relation to the Arsenal

TabbyAPI is the server front end for ExLlamaV3 and the local-format option beside GGUF-based [KoboldCpp](./koboldcpp.md); the earlier ExLlamaV2 library is catalogued separately as [ExLlamaV2](./exllamav2.md). For a multi-user serving engine, compare [Sonar](./sonar-engine.md) or [vLLM](./vllm.md); for an OpenAI-compatible gateway across remote providers, see [LiteLLM](../../tools/serving-and-deployment/litellm.md).

## Resources

- [GitHub repository](https://github.com/theroyallab/tabbyAPI)
- [TabbyAPI quick start](https://github.com/theroyallab/tabbyAPI#getting-started)
- [ExLlamaV3 backend](https://github.com/turboderp-org/exllamav3)

---
*Last reviewed: 2026-12-26 by @repo-maintainer — enrichment_status: reviewed*
