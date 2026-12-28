---
id: iree
name: IREE
version_tracked: null
artifact_type: framework
category: llms
subcategory: inference-engines
description: "MLIR-based compiler and runtime that lowers ML models to a portable IR for CPUs, GPUs, and edge accelerators"
github_url: "https://github.com/iree-org/iree"
license: Apache-2.0
primary_language: C++
org_or_maintainer: iree-org
tags: [inference, edge, local, self-hosted, efficiency]
maturity: beta
cost_model: open-source
github_stars: 4069
github_stars_last_30d: 4
trending_score: 30
last_commit: "2026-12-28"
docs_url: "https://iree.dev/"
demo_url: null
paper_url: null
paper_id: null
phase: inference-engine
domain: [language, vision, general-purpose]
relation_to_stack: [build-on-top, deploy-as-is]
health_signals: [actively-maintained, org-backed, community-driven]
ecosystem_role:
  - "A compiler-first inference stack that turns models into MLIR and ahead-of-time executables, targeting CPUs, GPUs, and edge accelerators from one IR."
best_for:
  - "You need to compile a model ahead of time for several CPU, GPU, or edge targets instead of shipping a Python runtime to every device."
  - "You want to apply MLIR-based fusion, tiling, and code generation to a model and tune it for a specific target architecture."
  - "You are building an ML runtime into a larger C++ product and need a redistributable runtime with the compiler kept off the deployment device."
avoid_if:
  - "You want to launch a hosted API or serve a model immediately with the least setup; vLLM, Ollama, or ONNX Runtime have a shorter path."
  - "Your model relies on Python operators or custom kernels that cannot be lowered through the supported frontends and dialects."
  - "You cannot own compiler-version upgrades and target-specific tuning; IREE is a compiler project before it is a turnkey server."
upstream_dependencies: []
downstream_consumers: []
alternatives: [apache-tvm, onnxruntime, executorch]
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
enrichment_notes: "Reviewed 2026-12-26. Official repo/docs (Apache-2.0; 4,065 stars; pushed 2026-12-26) and PyShine source tour (https://pyshine.com/iree). Confirms MLIR Flow/Stream/HAL/VM stack, AOT compilation, compact runtime and CPU/GPU/embedded targets; complex compiler with vendor-heavy backing. No model compilation."
---

## Overview

IREE (Intermediate Representation Execution Environment) is an MLIR-based end-to-end compiler and runtime. It lowers machine-learning models into a unified intermediate representation and compiles them for CPUs, GPUs, and other targets. The project separates the compiler from the runtime so that a model can be compiled ahead of time and executed by a small runtime on the deployment device.

## Why it's in the Arsenal

Most inference runtimes consume a model and dispatch kernels at runtime; IREE compiles the graph. That places it in the same broad category as Apache TVM and ahead-of-time model compilers, but with MLIR and LLVM as its foundation. It is useful when deployment targets are diverse, Python is unwelcome on the device, or a team needs to own code generation. It also provides a reference point for readers comparing ONNX Runtime, ExecuTorch, and LiteRT, whose conversion pipelines sit at different points between graph capture and executable code.

## Architecture

IREE imports models from frontends such as TensorFlow, TOSA, StableHLO, or ONNX through MLIR dialects, then applies progressive lowering through linalg, flow, stream, and hardware-specific dialect layers. Scheduling decisions cover tiling, fusion, bufferization, and memory planning; code generation targets CPU, Vulkan, CUDA, ROCm, or other backends depending on the build. The runtime loads compiled VM modules and executes them against HAL drivers, allowing the same compiled program to target multiple devices. The README lists separate `iree-base-compiler`, `iree-base-runtime`, and `iree-base-core` PyPI packages, and the project maintains nightly and release builds for several operating systems and architectures.

## Ecosystem Position

IREE overlaps with [Apache TVM](./apache-tvm.md), another compiler-and-runtime approach to model deployment, and with [ONNX Runtime](./onnxruntime.md), which executes ONNX graphs without requiring the same ahead-of-time compilation step. Its MLIR foundation and multi-dialect frontend range compare with the more format-specific [ExecuTorch](./executorch.md) and [LiteRT](./litert.md) paths. IREE is complementary to model training frameworks because it consumes their exported graphs rather than owning training. It is not an alternative to a Kubernetes serving stack for chat APIs; it can be a kernel or execution layer beneath one, but the scheduler and API must come from elsewhere.

## Getting Started

The README points new users to `iree.dev` and publishes PyPI compiler and runtime packages:

```bash
pip install iree-base-compiler iree-base-runtime
```

Use the website's getting-started guides to select a frontend, compile a model for a target backend, and run the resulting module with `iree-run-module` or the Python runtime. Pin a release rather than mixing compiler and runtime builds from different dates.

## Key Use Cases

1. **Ahead-of-time edge deployment**: compile a vision or language model for an embedded CPU or GPU, then ship only the runtime and compiled artifact.
2. **Cross-target benchmarking**: compile one model for several backends and compare latency and memory against ONNX Runtime or native vendor SDKs.
3. **Custom operator tuning**: write MLIR transformations or target-specific lowering when off-the-shelf kernels do not meet a latency target.
4. **Embedding in a C++ product**: link the runtime into an application while keeping the compiler in a build environment.

## Strengths

- Built on MLIR and LLVM, giving it reusable compiler infrastructure, multiple frontends, and hardware backends.
- Ahead-of-time compilation can produce a small deployment artifact and keep the compiler off the target device.
- Separates compiler and runtime packages, which simplifies CI build artifacts and device deployment.
- Active open-source project with release and nightly builds, public docs, talks, and a broad contributor base.

## Limitations

- Compiler setup and target tuning are more involved than installing a ready-made serving engine; it is a tool for teams with build and runtime engineering capacity.
- Model coverage depends on frontend import and dialect lowering; unsupported operators or dynamic-shape patterns can fail or fall back poorly.
- Backend performance varies with the selected driver and flags, so a single benchmark does not generalize across hardware.
- The project is broad and fast-moving; compiler and runtime versions should be pinned and tested together.
- IREE does not provide a model registry, request router, or multi-tenant serving API; those must be supplied separately.

## Relation to the Arsenal

IREE is the compiler-first option beside [Apache TVM](./apache-tvm.md) and the runtime-focused [ONNX Runtime](./onnxruntime.md), [ExecuTorch](./executorch.md), and [LiteRT](./litert.md). For turnkey serving, use [vLLM](./vllm.md) or [TensorRT-LLM](./tensorrt-llm.md); for an on-device browser runtime, see [WebLLM](./web-llm.md).

## Resources

- [GitHub repository](https://github.com/iree-org/iree)
- [IREE documentation](https://iree.dev/)
- [IREE PyPI compiler package](https://pypi.org/project/iree-base-compiler/)
- [IREE PyPI runtime package](https://pypi.org/project/iree-base-runtime/)

---
*Last reviewed: 2026-12-26 by @repo-maintainer — draft; source documents fetched 2026-12-26.*
