---
id: muse-inference
name: "muse-inference"
version_tracked: "v0.1.0rc7"
artifact_type: library
category: llms
subcategory: inference-engines
description: "Meta's standalone local inference engine for Muse Glimmer models, with ExecuTorch backends and an OpenAI-compatible HTTP API"
github_url: "https://github.com/meta-models/muse-inference"
license: "Apache-2.0"
primary_language: "Python"
org_or_maintainer: "Meta Models"
tags: [llm, inference, local, multimodal, self-hosted]
maturity: experimental
cost_model: open-source
github_stars: 786
trending_score: 0
last_commit: "2026-12-26"
docs_url: "https://github.com/meta-models/muse-inference"
demo_url: null
paper_url: null
paper_id: null
phase: inference-engine
domain: [language, vision, multimodal]
relation_to_stack: [deploy-as-is, study-and-reference]
health_signals: [actively-maintained, org-backed]
ecosystem_role:
  - "First-party local runtime for Meta's Muse models, packaging ExecuTorch exports, platform-specific backends, and agent/chat integrations behind one CLI and HTTP API."
best_for:
  - "You want to run Muse Glimmer 1.5 locally on an Apple-silicon Mac, an NVIDIA GPU, or an AMD ROCm GPU without an API key."
  - "You need an OpenAI-compatible local endpoint that can launch coding agents such as Pi, OpenCode, Hermes, or Open WebUI against the model."
  - "You are studying ExecuTorch-based LLM serving, platform-specific INT4/NVFP4 checkpoints, or speculative DFlash decoding on consumer hardware."
avoid_if:
  - "You need a generic runtime for arbitrary Hugging Face or GGUF models; muse-inference is scoped to Meta's Muse model family and its ExecuTorch exports."
  - "Your system is older than macOS 26.2 on Apple silicon, does not have an NVIDIA CUDA 13.2-capable GPU, or lacks ROCm 10.0; those are stated runtime requirements."
  - "You need a stable release with long-term support; the current release is a 0.1.0 release candidate with platform caveats and default text-only downloads."
upstream_dependencies: []
downstream_consumers: []
alternatives: [llama-cpp, ollama, omlx]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: repo README and metadata (786 stars; created 2026-12-08; pushed 2026-12-26; Apache-2.0; Python) and release notes through v0.1.0rc7 (image support opt-in on CUDA/Metal; ROCm default includes vision). No local serving run; performance not independently benchmarked here."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

muse-inference is Meta Models' standalone local inference engine for its Muse models, created on 2026-12-08 alongside the Muse Glimmer 1.5 release. It runs ExecuTorch-exported checkpoints on Apple silicon, NVIDIA CUDA, and AMD ROCm, and wraps them in a Python host that provides a CLI, an OpenAI-compatible HTTP API, a Python client, and direct launch modes for coding agents and Open WebUI. The repository had 786 stars and a push on 2026-12-26; the current release candidate is v0.1.0rc7.

## Why it's in the Arsenal

Muse Glimmer 1.5 is positioned as a local agentic and coding model, and muse-inference is the first-party runtime that makes its quantised checkpoints usable without a third-party stack. It fills an inference-engine gap between general GGUF runners such as [llama.cpp](../../projects/inference-engines/llama-cpp.md) and vendor-locked desktop apps: it is open source, exposes a standard HTTP API, and ships backend-specific INT4 and NVFP4 variants plus a DFlash drafter. Its launch options for Pi, OpenCode, Hermes, and Open WebUI show how Meta expects local agents to connect, which makes it useful for engineers testing offline coding workflows.

## Architecture

The engine uses a Python host around ExecuTorch model exports. `models.yaml` defines aliases, checkpoints, tokenizers, worker types, reasoning-effort levels, and backend variants: Apple silicon uses Metal INT4, NVIDIA uses INT4 or NVFP4 depending on compute capability, and ROCm uses native INT4 with vision included by default. Pulling a model resolves the official Hugging Face snapshot and verifies each file's SHA-256 against the snapshot; `muse-inference serve` starts the local server and exposes `/v1/models` and `/v1/chat/completions`. On NVIDIA, Helion prefill kernels are used by default when the GPU matches and can be disabled with `--no-helion-kernels`; DFlash speculative drafting is enabled where supported. Vision support arrives through a separate vision package or a `-text-vision` variant, and a conversation can hold one image at a time. The server can launch Pi, Oh My Pi, Hermes Agent, or OpenCode as child processes, or Open WebUI on port 8080.

## Ecosystem Position

muse-inference overlaps with local model runners such as [llama.cpp](../../projects/inference-engines/llama-cpp.md), [Ollama](../../projects/inference-engines/ollama.md), and [OMLX](../../projects/inference-engines/omlx.md) on Apple silicon, but its scope is strictly Meta's Muse checkpoints rather than a general GGUF or Hugging Face model catalogue. Compared with datacenter servers like [vLLM](../../projects/inference-engines/vllm.md), it trades multi-user throughput and broad model support for local-first setup on a single workstation. It complements coding-agent harnesses and Open WebUI by supplying an OpenAI-compatible endpoint; it is not a replacement for a multi-model gateway. Teams already standardised on llama.cpp or Ollama should treat muse-inference as a model-specific alternative, not a second general runtime.

## Getting Started

The documented quickstart uses `uv` on macOS or Linux with Python 3.11 or newer, then pulls and serves the Glimmer 1.5 checkpoint:

```bash
uv venv --python 3.12 .venv
source .venv/bin/activate
uv pip install muse-inference
muse-inference pull glimmer_1_5
muse-inference serve
```

For image input on Apple silicon or CUDA, pull the matching vision variant first, for example `muse-inference pull glimmer_1_5 --variant metal-int4-text-vision` or `--variant cuda-int4-text-vision`. On ROCm, install the ROCm 10.0 wheels from AMD's index and the GitHub release wheel, then follow the ROCm guide. Once the server is running, a coding agent can be launched with `muse-inference serve pi` (or `omp`, `hermes`, `opencode`), and the HTTP API is available at port 8000.

## Key Use Cases

1. **Offline coding agents**: launch Pi, OpenCode, Hermes, or Oh My Pi against a local Muse Glimmer server with no API key or internet access for inference.
2. **Local multimodal chat**: serve Muse Glimmer 1.5 with image or video variants in Open WebUI or through the Python client.
3. **Apple-silicon and ROCm evaluation**: compare INT4 Metal, CUDA INT4/NVFP4, and ROCm native INT4 paths on the same model and prompts.
4. **ExecuTorch serving research**: inspect the backend layout, DFlash drafting, Helion prefill kernels, and model-variant resolution logic.

## Strengths

- First-party Meta runtime with open Apache-2.0 code, an OpenAI-compatible HTTP API, and a Python client for the Muse Glimmer family.
- Supports Apple silicon, NVIDIA CUDA, and AMD ROCm with platform-specific quantised checkpoints and a DFlash drafter.
- Pull command verifies model files against a Hugging Face snapshot; local `.pte` and `.ptn` exports can also be served directly.
- Integration commands for Pi, Oh My Pi, Hermes, OpenCode, and Open WebUI reduce the work of connecting local agents.
- Strong attention in the window: 786 stars since 2026-12-08 and active release candidates through 2026-12-26.

## Limitations

The engine is model-family-specific: it runs Meta's Muse models and ExecuTorch exports, not arbitrary GGUF or Hugging Face checkpoints. Hardware requirements are strict, including macOS 26.2 or newer on Apple silicon, an NVIDIA driver for CUDA 13.2, or ROCm 10.0 on x86-64 Linux. Default downloads on Apple silicon and CUDA are text-only, and vision requires a separate variant; a conversation can hold only one image, and the launcher disables DFlash if an image is present when the installed launcher lacks support. The current release is a 0.1.0 release candidate, so flags and packaging may change. No independent throughput or quality benchmark was identified, and no local install or inference run was performed for this entry.

## Relation to the Arsenal

muse-inference belongs in the inference-engine phase beside [llama.cpp](../../projects/inference-engines/llama-cpp.md), [Ollama](../../projects/inference-engines/ollama.md), and [OMLX](../../projects/inference-engines/omlx.md). Read it together with the Muse Glimmer 1.5 model documentation and local-agent harnesses such as Pi and OpenCode. Choose it when you want a first-party, local-first path for Muse models; choose llama.cpp or vLLM when you need broad model coverage or multi-user serving.

## Resources

- [GitHub repository](https://github.com/meta-models/muse-inference)
- [Releases](https://github.com/meta-models/muse-inference/releases)
- [Muse Glimmer 1.5 model card](https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B)
- [Meta Muse Glimmer 1.5 announcement](https://research.meta.ai/blog/muse-glimmer-1-5)
- [ROCm setup guide](https://github.com/meta-models/muse-inference/blob/main/docs/rocm.md)

---
*Last reviewed: 2026-12-28 by @repo-maintainer — draft*
