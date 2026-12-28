---
id: basalt
name: Basalt
version_tracked: null
artifact_type: framework
category: llms
subcategory: inference-engines
description: Local LLM inference engine for NVIDIA Blackwell GPUs with MoE expert offloading and OpenAI/Anthropic-compatible APIs
github_url: https://github.com/jesdga95/basalt
license: MIT
primary_language: C++
org_or_maintainer: jesdga95
tags:
  - llm
  - inference
  - local
  - efficiency
maturity: beta
cost_model: open-source
github_stars: 10718
github_stars_last_30d: 743
trending_score: 70
last_commit: "2026-12-28"
docs_url: https://basaltllm.com
demo_url: null
paper_url: null
paper_id: null
phase: inference-engine
domain:
  - general-purpose
  - language
relation_to_stack:
  - deploy-as-is
  - study-and-reference
health_signals:
  - actively-maintained
  - community-driven
ecosystem_role:
  - Blackwell-targeted local inference engine that keeps MoE experts in system RAM and exposes OpenAI and Anthropic API shapes
best_for:
  - You have an NVIDIA Blackwell GPU or DGX Spark and want a local server that can run large mixture-of-experts models with experts in system RAM
  - You need an OpenAI-compatible or Anthropic-compatible endpoint for coding tools and agents while keeping inference on your own hardware
  - You want to experiment with a newer, narrowly optimized local inference stack rather than a general multi-backend engine
avoid_if:
  - You run NVIDIA Hopper/Ampere, AMD, CPU-only, or Mac hardware; Basalt targets Blackwell (sm_120/sm_121) specifically
  - You need a mature engine with broad model coverage and years of production hardening; this project is focused on a listed model set and a newer hardware target
  - You need a fully managed service or a simple one-command installer for every platform; source builds and hardware setup remain part of the workflow
upstream_dependencies: []
downstream_consumers: []
alternatives:
  - vllm
  - llama-cpp
  - omlx
integrates_with: []
corresponding_tool_entry: null
added_date: '2026-12-25'
added_by: repo-maintainer
buzz_sources: []
featured: false
status: active
enrichment_status: reviewed
last_reviewed: '2026-12-26'
reviewed_by: ai-assisted
enrichment_notes: "Reviewed 2026-12-26. Official repo and GitHub metadata (9,975 stars; pushed 2026-12-25; MIT) plus gshell.dev benchmark on 2x RTX 5060 Ti (https://gshell.dev/blog/llm-engines-benchmark-rtx-5060-ti). Confirms Blackwell-only scope, strong MoE/long-prompt speed and weaker results on dense models. No hands-on run."
---

## Overview

Basalt is a local inference engine for large language models on NVIDIA Blackwell hardware. The README lists support for models such as Qwen3.8-Flash-Next, DeepSeek-V4.1-Flash, Qwen4-35B-A3B, GLM-5.3-Flash, Mistral 5 Nano, Gemma 4, and others; it runs on Linux and Windows x64 with Blackwell GPUs and Arm64 DGX Spark or RTX Spark machines. It keeps mixture-of-experts experts that do not fit in VRAM in system RAM, can optionally use multiple GPUs, and serves OpenAI and Anthropic API shapes.

## Why it's in the Arsenal

- It targets a concrete hardware frontier (Blackwell) and an explicit memory problem (MoE experts exceeding VRAM) instead of being another generic runtime.
- The OpenAI and Anthropic compatible servers let coding agents and existing SDK clients connect without a new client layer.
- It is a compact local option for teams that want to run open-weight models on Blackwell workstations or DGX Spark.

## Architecture

Basalt builds a native inference server for NVIDIA Blackwell GPUs (sm_120 for x64 and sm_121 for Arm64) and supports an optional multi-GPU path. Model weights that fit in VRAM stay on the GPU while MoE experts can be allocated in system RAM, trading host memory and bandwidth for the ability to host larger models. The server exposes OpenAI-compatible and Anthropic-compatible HTTP APIs, and the README documents requirements, a source quick-start, and supported model families. Because it is hardware-specific, kernels and supported models are tied to the GPU generation and driver environment.

## Ecosystem Position

Basalt overlaps vLLM and llama.cpp as local serving, but it is narrower: vLLM covers a wide range of hardware and production serving features, llama.cpp spans CPU, Metal, and multiple GPU backends, while Basalt optimizes for Blackwell and MoE memory offload. It is not an alternative to a hosted provider for elastic scale; it is a local engine. Compared with oMLX or Inferrax on Apple Silicon, Basalt occupies the NVIDIA Blackwell side of the local inference landscape.

## Getting Started

Review the hardware requirements, build or install from the repository, and start the server with a supported model. Connect an OpenAI or Anthropic SDK client to the local endpoint and verify generation, memory use, and throughput on a small prompt before loading a large MoE model. The README links an installation guide, model list, and community channel; check pinned versions and source-build steps.

## Key Use Cases

1. **Blackwell workstation serving**: host a large open-weight MoE model locally where VRAM alone is insufficient and system RAM can hold experts.
2. **Agent coding backend**: point a tool that expects an OpenAI or Anthropic API at a local model for privacy-sensitive work.
3. **Local inference experiments**: compare throughput and memory behavior of expert offloading on DGX Spark or desktop Blackwell GPUs.

## Strengths

- Explicit design for MoE expert offloading into system RAM on Blackwell.
- OpenAI and Anthropic API compatibility reduces client integration work.
- Open MIT implementation with a focused model list and active repository.

## Limitations

- Hardware support is narrow: Blackwell NVIDIA GPUs are required, so the engine is unusable on older NVIDIA cards, AMD, CPUs, or Macs.
- Model coverage is a curated list rather than the broad ecosystem supported by mature runtimes, and source build plus driver/kernel compatibility can add setup work.
- README performance and compatibility claims were not reproduced here; offloading experts to RAM trades speed for fit, and production readiness should be tested with your own latency and memory budget.

## Relation to the Arsenal

Basalt belongs in the inference-engine phase beside vLLM and llama.cpp as a hardware-specialized option. Read it when the deployment target is Blackwell and the workload is a large MoE model; for cross-hardware serving or Apple Silicon, use the broader engines in the catalog.

## Resources

- [GitHub repository](https://github.com/jesdga95/basalt)
- [Basalt website](https://basaltllm.com)
- [Installation guide](https://github.com/jesdga95/basalt/blob/main/docs/install.md)
