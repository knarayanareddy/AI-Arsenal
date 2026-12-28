---
id: executorch
name: ExecuTorch
version_tracked: null
artifact_type: framework
category: llms
subcategory: inference-engines
description: "PyTorch-native export path and runtime for on-device AI across phones, laptops, embedded devices, and microcontrollers"
github_url: "https://github.com/pytorch/executorch"
license: BSD-3-Clause
primary_language: C++
org_or_maintainer: PyTorch
tags: [inference, edge, local, quantization, pytorch, multimodal]
maturity: beta
cost_model: open-source
github_stars: 5268
github_stars_last_30d: 4
trending_score: 30
last_commit: "2026-12-28"
docs_url: "https://docs.pytorch.org/executorch/stable/"
demo_url: null
paper_url: null
paper_id: null
phase: inference-engine
domain: [language, vision, multimodal]
relation_to_stack: [build-on-top, deploy-as-is]
health_signals: [actively-maintained, org-backed, community-driven]
ecosystem_role:
  - "PyTorch's on-device runtime: export a model to a .pte file, partition supported subgraphs onto NPU, GPU, or DSP delegates, and ship a right-sized runtime from phones down to microcontrollers."
best_for:
  - "You trained or adapted a model in PyTorch and need to run it on Android, iOS, embedded Linux, a microcontroller, or another edge target without rewriting the model in another format."
  - "You want to choose hardware delegates per target while keeping a portable CPU fallback and a trimmed operator set."
  - "You need profiling and numeric debugging hooks such as ETDump and ETRecord inside a mobile or embedded deployment pipeline."
avoid_if:
  - "You are deploying a large language model on server GPUs; vLLM, SGLang, or TensorRT-LLM are the appropriate runtimes."
  - "Your target hardware or operators are not covered by a maintained ExecuTorch backend, or your model cannot be captured through torch.export."
  - "You need the niche of a single vendor runtime with fewer moving parts; a vendor SDK may be simpler for one fixed device family."
upstream_dependencies: []
downstream_consumers: []
alternatives: [litert, onnxruntime, iree]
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
enrichment_notes: "Reviewed 2026-12-26. Official repo/docs (BSD-3-Clause; 5,264 stars; pushed 2026-12-26) and Meet Prajapati Android benchmark (https://meetprajapati.com/blogs/executorch-android-offline-llama-chat-benchmarks). Confirms torch.export/.pte flow, delegates, selective build and ETDump; Pixel 8a test shows ~20-23 tok/s but factual errors. No local device run."
---

## Overview

ExecuTorch is PyTorch's on-device inference framework. It captures a PyTorch model through `torch.export`, lowers it to a backend-specific `.pte` file, and runs it through a C++ runtime designed for phones, laptops, embedded boards, and microcontrollers. The README positions it as PyTorch-native AI inference spanning mobile, edge, and embedded targets, with export, delegate, runtime, and debugging tools in one workflow.

## Why it's in the Arsenal

Edge inference has usually required exporting PyTorch models into a separate format or vendor SDK. ExecuTorch keeps the source model and training workflow in PyTorch while exposing an explicit partitioning step: supported graph regions go to CPU, GPU, NPU, or DSP delegates, and unsupported regions fall back to portable CPU kernels. That makes it the natural comparison for LiteRT and ONNX Runtime on mobile and embedded devices, and it is the runtime side of the PyTorch deployment story rather than a server engine.

## Architecture

The flow has three stages. `torch.export` captures the model graph and metadata; export tooling partitions the graph and emits a `.pte` file per target; the ExecuTorch runtime executes that file using the kernels and delegates linked into the build. Selective build lets the developer include only the operator kernels a deployment needs, which matters on memory-constrained devices. The runtime offers ETDump and ETRecord for profiling and inspection, numeric debugging hooks, and a versioned deployment contract: a `.pte` built with stable APIs is documented to load and execute for at least one following non-patch runtime release. Supported targets include mobile GPUs and NPUs, Arm Cortex-M, Ethos-U, Cadence DSPs, and Espressif MCUs, though the README says model examples are starting points rather than a compatibility promise.

## Ecosystem Position

ExecuTorch overlaps with [LiteRT](./litert.md), Google's on-device runtime and TensorFlow Lite successor, and with [ONNX Runtime](./onnxruntime.md), which serves ONNX graphs across edge and server targets. Its differentiator is direct capture of PyTorch models through `torch.export` with program metadata, rather than conversion from a neutral model interchange format. That keeps one export API and one model source across mobile targets. It compares with [IREE](./iree.md), which uses MLIR and a compiler-first flow, and with vendor NPU SDKs that may offer deeper tuning for one chip but less portable fallback. For server deployments, it complements rather than competes with vLLM or TensorRT-LLM.

## Getting Started

Install the Python package in a Python 3.11 to 3.15 environment, then follow the export tutorial for your target. The README notes that the Linux package is a CUDA build and macOS and Windows packages are CPU builds:

```bash
pip install executorch
```

Use the official export guide to produce a `.pte`, then run it with the ExecuTorch runtime or one of the model examples. Before shipping, verify numerical accuracy, memory use, and latency on the actual device.

## Key Use Cases

1. **Mobile LLM deployment**: export a small quantized language model to a `.pte` and run it through the iOS or Android runtime with a mobile GPU or NPU delegate.
2. **Embedded vision or audio**: ship a compact model to a Cortex-M MCU, Ethos-U NPU, or DSP where a Python runtime cannot run.
3. **Selective runtime builds**: include only the operators and delegates a product needs to reduce binary size and boot time.
4. **On-device profiling**: use ETDump and numeric debugging to find where a model's latency or accuracy diverges after export.

## Strengths

- Keeps the source workflow in PyTorch and exposes export, partitioning, runtime, and debug tooling in one chain.
- Supports CPU, GPU, NPU, and DSP delegates while retaining portable CPU fallback kernels for unsupported regions.
- Selective build and a minimal C++ runtime target devices from phones down to microcontrollers.
- Provides an explicit runtime compatibility policy for `.pte` files built against stable APIs.
- Active, PyTorch-governed project with official documentation and model examples.

## Limitations

- Deployment still depends on operator, runtime, and backend coverage for the chosen model; a supported example does not guarantee a custom architecture will export and run correctly.
- Accelerator performance varies by chip and delegate, and unsupported graph regions fall back to CPU, which can erase the expected speedup.
- The toolchain has more concepts than a single-platform SDK: export, partitioning, delegate selection, selective build, and runtime linking all affect the result.
- `.pte` files are target-specific, so a product supporting several device families must build and test multiple artifacts.
- Large server-class models are outside its intended envelope; use a server engine for GPU-serving workloads.

## Relation to the Arsenal

ExecuTorch is the PyTorch-native edge runtime beside [LiteRT](./litert.md), [ONNX Runtime](./onnxruntime.md), and [IREE](./iree.md). Use it when a model originates in PyTorch and must reach mobile or embedded hardware; use [vLLM](./vllm.md) or [TensorRT-LLM](./tensorrt-llm.md) for server GPU serving.

## Resources

- [GitHub repository](https://github.com/pytorch/executorch)
- [ExecuTorch documentation](https://docs.pytorch.org/executorch/stable/)
- [Export guide](https://docs.pytorch.org/executorch/main/using-executorch-export.html)
- [Getting started](https://docs.pytorch.org/executorch/main/getting-started.html)

---
*Last reviewed: 2026-12-26 by @repo-maintainer — enrichment_status: reviewed*
