---
id: inferrax
name: Inferrax
version_tracked: null
artifact_type: framework
category: llms
subcategory: inference-engines
description: Independent Rust and Metal LLM inference engine for Apple Silicon that hosts large MoE models with bounded selective residency
github_url: https://github.com/erfanzar/inferrax
license: MIT
primary_language: Rust
org_or_maintainer: erfanzar
tags:
  - llm
  - inference
  - local
  - quantization
  - efficiency
maturity: experimental
cost_model: open-source
github_stars: 1038
github_stars_last_30d: 252
trending_score: 50
last_commit: "2026-12-28"
docs_url: null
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
  - experimental
ecosystem_role:
  - Native Rust and Metal 4.1 inference-only server that keeps part of large MoE checkpoints resident and streams the rest
best_for:
  - You want to run a large MoE model on Apple Silicon with much lower resident memory by keeping only selected experts in memory
  - You need an OpenAI- or Anthropic-compatible server written in Rust with no Python or llama.cpp runtime dependency
  - You are researching bounded expert residency, Metal 4.1 kernels, or speculative decoding on Apple GPUs
avoid_if:
  - You need a mature, widely tested engine; Inferrax is days old with a small star count and an explicit inference-only scope
  - You run on NVIDIA, Linux, or non-Apple hardware, or need multimodal input rather than text
  - You need a stable production support contract or a broad model architecture list
upstream_dependencies: []
downstream_consumers: []
alternatives:
  - omlx
  - llama-cpp
  - basalt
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
enrichment_notes: "Reviewed 2026-12-26. Official repo/BENCHMARKS and CuriousLM report (https://curiouslm.com/blog/inferrax-mistral-5-95b-mac-23gb-memory-rust-metal-engine), which relays the author's 95B MoE ~23 GiB M5 Max result and early M1/M2 reports of slow or stalled runs; it did not run Inferrax. No Apple Silicon run."
---

## Overview

Inferrax is an inference-only LLM engine and OpenAI/Anthropic-compatible server written from scratch in Rust and Metal 4.1 for Apple Silicon. It reads MLX SafeTensors checkpoints directly through read-only mmap without Python, the MLX runtime, or llama.cpp, and the README claims it can host a 95B-A7B MoE model in roughly 23 GiB of unified memory on an M5 Pro-class machine. The project is early and focuses on bounded selective MoE residency, Metal kernels, and speculative decoding.

## Why it's in the Arsenal

- It introduces a distinct local-inference design for Apple Silicon: bounded selective expert residency plus direct MLX SafeTensors mmap rather than loading the whole checkpoint.
- A Rust and Metal 4.1 stack with no Python or llama.cpp dependency is useful for minimal deployment and research on Apple GPUs.
- OpenAI and Anthropic API compatibility lets existing clients test it without a custom SDK.

## Architecture

Inferrax reads MLX SafeTensors weights with read-only mmap and uses native Metal 4.1 kernels, including NAX tensor operations on M5 with fallback on Metal 3 and later. Rather than faulting an entire large MoE checkpoint into unified memory, it keeps a bounded selected set of experts resident and streams or selects the rest. It serves an OpenAI- and Anthropic-compatible HTTP API, supports on-load shared weight quantization, and documents speculative decoding for a supported model. Multimodal attachments are normalized to placeholders so prefix caching remains valid; this is a text-only runtime.

## Ecosystem Position

Inferrax overlaps oMLX and llama.cpp on Apple Silicon local inference, but it is a from-scratch native engine rather than a Python server over MLX or a general GGUF runtime. Compared with oMLX's managed batching server, Inferrax emphasizes selective MoE residency and Metal kernels; compared with vLLM or Basalt, it is Apple-only and inference-only. It is not a production multi-user platform, and its model support is narrower than mature engines.

## Getting Started

Build and test from the Rust repository as documented, then launch the server against a supported MLX SafeTensors checkpoint and point an OpenAI or Anthropic client at it. The README includes benchmark scripts, a live telemetry deck, and supported architecture notes; start with a small supported model to confirm Metal setup and memory use before attempting a 95B MoE model.

## Key Use Cases

1. **Large MoE on a Mac**: experiment with a 95B-A7B class model in unified memory on a high-memory Apple Silicon machine.
2. **Metal kernel research**: study Metal 4.1 NAX kernels, mmap loading, and selective expert residency without Python runtime overhead.
3. **Local agent backend**: serve a supported text model to Claude Code or an OpenAI SDK client through the compatibility API.

## Strengths

- Novel memory strategy for large MoE models on Apple Silicon.
- Native Rust and Metal implementation with no Python or llama.cpp runtime dependency.
- Apache-style MIT licence and both OpenAI and Anthropic API compatibility.

## Limitations

- The repository was created in December 2026 and had hundreds, not thousands, of stars at review time; treat it as experimental and do not rely on it for critical workloads.
- Apple Silicon macOS only, text-only runtime, and a short supported-architecture list; Metal 4.1 features depend on M5-class hardware and fall back elsewhere.
- All speed and memory figures in the README are self-reported benchmarks on specific machines; peak memory, disk I/O, and prompt behaviour need independent reproduction, and no run was performed here.

## Relation to the Arsenal

Inferrax belongs in the inference-engine phase as an experimental Apple Silicon counterpart to oMLX and llama.cpp. Read it for its selective MoE residency design, not as a default production server. It is a study-and-reference entry for local inference engineering on Mac hardware.

## Resources

- [GitHub repository](https://github.com/erfanzar/inferrax)
- [Inferrax benchmark notes](https://github.com/erfanzar/inferrax/blob/main/BENCHMARKS.md)
- [Apple Metal documentation](https://developer.apple.com/metal/)
