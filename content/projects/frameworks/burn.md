---
id: burn
name: Burn
version_tracked: null
artifact_type: framework
category: llms
subcategory: frameworks
description: "Rust deep learning framework with pluggable GPU and CPU backends, autodiff, fusion and ONNX and PyTorch model interop"
github_url: "https://github.com/tracel-ai/burn"
license: "MIT OR Apache-2.0"
primary_language: Rust
org_or_maintainer: "Tracel AI"
tags: [training, inference, self-hosted, efficiency, local]
maturity: beta
cost_model: open-source
github_stars: 16524
github_stars_last_30d: 10
trending_score: 31
last_commit: "2026-12-28"
docs_url: "https://burn.dev/docs/burn"
demo_url: null
paper_url: null
paper_id: null
phase: framework
domain: [general-purpose, language, vision]
relation_to_stack: [build-on-top, study-and-reference]
health_signals: [actively-maintained, org-backed, community-driven]
ecosystem_role:
  - "Rust-native tensor and deep learning framework abstracting GPU and CPU backends behind one model API"
best_for:
  - "You are writing inference or training code in Rust and need one tensor and module API across CUDA, ROCm, Metal, Vulkan, WebGPU and CPU backends."
  - "You want to ship models as native binaries and select a backend at runtime, including a pure-Rust CPU path for Wasm or no_std targets."
avoid_if:
  - "Your team and model zoo are Python and PyTorch first, and portability to Rust is not a requirement; the Python ecosystem has broader library coverage."
  - "You need API stability guarantees before committing production code; Burn's README says breaking changes are expected while it is in active development."
upstream_dependencies: []
downstream_consumers: []
alternatives: [tinygrad, candle, jax-ml-jax]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: GitHub API (16,514 stars; pushed 2026-12-25; MIT/Apache-2.0) and docs; README confirms CubeCL backends, Flex, burn-onnx/store and 0.22 LibTorch removal. Independent: Decebal Dobrica's Rust AI radar (https://decebaldobrica.com/blog/2026-06-18-rust-ai-crate-radar-agents-inference) credits CubeK/CubeCL but rates Burn Assess. No cargo build."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

Burn is a deep learning framework written in Rust. It provides tensor, module and optimizer APIs, an autodiff system and a backend abstraction that targets multiple GPUs and CPUs from the same model code. Around the core is a growing Rust AI stack: CubeCL for GPU compute, burn-onnx for model import, burn-store for weights, and domain crates for vision, reinforcement learning and datasets.

## Why it's in the Arsenal

Most model code is Python, but production inference and edge deployment often needs a native binary with explicit memory and backend control. Burn is the most complete attempt to offer a PyTorch-like research loop in Rust without giving up cross-vendor GPU backends. It is worth cataloguing as the Rust peer to Tinygrad and Candle, and as a reference for a backend-swapping compiler architecture that does not lock a model to one hardware vendor.

## Architecture

Models use Burn's `Module` derive, tensor operations and optimizers, with autodiff and operator fusion applied as runtime context or decorators over the same tensor API. The backend layer is the distinctive part: CubeCL provides a GPU compute language and compiler behind the CUDA, ROCm, Metal, Vulkan and WebGPU backends as well as a CubeCL CPU backend, while Flex is a separate pure-Rust eager CPU backend with no native dependencies that runs on Wasm and `no_std` and supports autodiff only. A `Device` selects the active backend at runtime, so one binary can include several backends. `burn-onnx` imports ONNX graphs as native Rust code, and `burn-store` handles weights including PyTorch and Safetensors formats. README notes that LibTorch was deprecated in 0.22 and removed from main, moving GPU users to CubeCL backends.

## Ecosystem Position

Burn competes with Tinygrad and Candle for Rust-native deep learning, and conceptually with PyTorch and JAX for model development. Tinygrad takes a simpler compiler-first approach across many accelerators; Candle is a Rust inference-focused framework in the inference-engines phase; Burn spans training and inference with a pluggable backend matrix. It overlaps with ONNX tooling through `burn-onnx`, importing models rather than requiring a single runtime. The trade-off is ecosystem depth: Python libraries still dominate pretrained models and research code, while Burn offers native binaries and a single model API over many hardware targets.

## Getting Started

```bash
cargo add burn
# Enable a backend crate in Cargo.toml; targets include CUDA, ROCm, Metal, Vulkan, WebGPU and CPU.
# The Burn Book: https://burn.dev/books/burn/
```

The README says Rust 1.95 or later is required. Start with a small MLP or a model imported with `burn-onnx`, choose one backend and verify forward and backward passes before enabling fusion or multiple backends.

## Key Use Cases

1. **Native inference service**: compile a model into a Rust binary and choose CUDA on servers, Metal on Apple laptops or WebGPU where no vendor runtime is installed.
2. **Embedded or WebAssembly deployment**: use the Flex CPU backend to run models in Wasm or `no_std` environments without a C++ or CUDA dependency.
3. **Backend comparison**: run the same model code on several backends and use `burn-bench` or your own harness to compare latency and memory.
4. **ONNX migration**: import an existing ONNX graph through `burn-onnx` and inspect or adapt it as Rust code before deployment.

## Strengths

- One model implementation can target multiple GPU APIs and CPU paths by changing the backend type or feature set.
- CubeCL exposes the GPU compute layer as part of the ecosystem, so custom kernels do not require leaving Rust.
- ONNX import and PyTorch/Safetensors weight loading shorten the path from existing models to a Rust binary.
- The project publishes a book, examples and benchmark tooling, not only crates.

## Limitations

- README explicitly says Burn is in active development with breaking changes and no stability guarantees; pin versions and budget migration work.
- Backend capabilities are not identical: for example, Flex is a pure-Rust CPU path with a narrower feature set than the accelerated backends, and LibTorch support was removed from main after deprecation.
- The Rust ML ecosystem is much smaller than Python's; fewer ready-made layers, pretrained checkpoints and tutorials exist.
- The README's incremental-compilation timing and performance claims are project statements; this review did not compile or benchmark Burn.

## Relation to the Arsenal

Burn belongs in the framework phase beside Tinygrad, Candle and JAX. Choose it when Rust deployment, backend selection and native binaries are primary requirements; choose Tinygrad for a smaller research compiler, and Candle for a Rust inference-focused library. It can import models from PyTorch through `burn-store` and ONNX through `burn-onnx` rather than requiring training to start from scratch.

## Resources

- [GitHub repository](https://github.com/tracel-ai/burn)
- [Burn documentation](https://burn.dev/docs/burn)
- [The Burn Book](https://burn.dev/books/burn/)
