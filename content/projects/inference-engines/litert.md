---
id: litert
name: LiteRT
version_tracked: null
artifact_type: framework
category: multimodal
subcategory: inference-engines
description: "Google's on-device runtime, successor to TensorFlow Lite, for optimized ML and generative AI inference on edge hardware"
github_url: "https://github.com/google-ai-edge/LiteRT"
license: Apache-2.0
primary_language: C++
org_or_maintainer: Google AI Edge
tags: [inference, edge, local, quantization, vision, multimodal]
maturity: beta
cost_model: open-source
github_stars: 3792
github_stars_last_30d: 7
trending_score: 31
last_commit: "2026-12-28"
docs_url: "https://ai.google.dev/edge/litert"
demo_url: null
paper_url: null
paper_id: null
phase: inference-engine
domain: [vision, language, audio]
relation_to_stack: [build-on-top, deploy-as-is]
health_signals: [actively-maintained, org-backed, community-driven]
ecosystem_role:
  - "Google's edge runtime across Android, iOS, web, and embedded devices, combining converted .tflite models, the LiteRT-LM generative path, and unified NPU and GPU acceleration."
best_for:
  - "You are deploying a mobile or embedded model on Android, iOS, or a browser and want one runtime that reaches CPU, GPU, and vendor NPUs through a compiled model API."
  - "You are migrating from TensorFlow Lite or LiteRT 1.x and need the V2 runtime, LiteRT Torch conversion, or LiteRT-LM for on-device generative models."
  - "You want client-side inference through WebGPU and WebAssembly with LiteRT.js rather than only native mobile code."
avoid_if:
  - "Your target hardware is a data-centre GPU and the workload is high-concurrency LLM serving; use vLLM, SGLang, or TensorRT-LLM."
  - "Your team standardises on ONNX or PyTorch export and does not want conversion into LiteRT's model format; ExecuTorch or ONNX Runtime may fit better."
  - "You need an exact operator or NPU feature that is not yet exposed in LiteRT's compiled model API; verify conversion and delegate support on a device first."
upstream_dependencies: []
downstream_consumers: []
alternatives: [executorch, onnxruntime, iree]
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
enrichment_notes: "Reviewed 2026-12-26. Official repo/docs (Apache-2.0; 3,785 stars; pushed 2026-12-26) and DEV iPhone benchmark (https://dev.to/john-rocky/on-device-llm-on-iphone-which-runtime-is-fastest-mlx-vs-llamacpp-vs-litert-lm-vs-coreml-1b42). Confirms LiteRT/LiteRT-LM, conversion paths and edge focus; test shows 55 tok/s for Gemma 4 E2B. No local test."
---

## Overview

LiteRT is Google's on-device runtime and the successor to TensorFlow Lite. It runs optimized ML and generative AI models on edge platforms, with a V2 compiled model API, GPU acceleration through ML Drift, unified NPU access, and separate paths for generative models through LiteRT-LM and browser inference through LiteRT.js. Google publishes nightly builds and targets stable releases every six to eight weeks.

## Why it's in the Arsenal

TensorFlow Lite established the mobile runtime category, but the 2026 migration path is LiteRT V2, LiteRT-LM, and LiteRT.js. Teams choosing an edge runtime need a clear comparison between Google's stack, PyTorch's ExecuTorch, and ONNX Runtime. LiteRT is catalogued because it is the vendor-supported route for Android and WebGPU deployments, with model conversion paths for PyTorch, TensorFlow, and JAX and a growing generative AI surface. It is not a server inference engine, and the entry should be read with that boundary in mind.

## Architecture

LiteRT V2 introduces a compiled model API that handles accelerator selection and asynchronous execution without requiring the caller to wire accelerator delegates manually. A model is converted to `.tflite` or, for generative workloads, `.litertlm`; the conversion pipeline can use LiteRT Torch for PyTorch models or the AI Edge Quantizer for post-training quantization. At runtime, CPU work can go through XNNPack, GPU work through ML Drift, and supported work to vendor NPUs. LiteRT-LM supplies language-model runtimes in Python, C++, Kotlin, Swift, and JavaScript, while LiteRT.js brings WebGPU and WebAssembly execution to the browser. The repository also ships a C++ Tensor API and a CLI toolkit for agent-assisted workflows.

## Ecosystem Position

LiteRT overlaps with [ExecuTorch](./executorch.md), which is PyTorch-native and uses `.pte` files and delegates, and with [ONNX Runtime](./onnxruntime.md), which executes ONNX graphs on edge and server hardware. Its strongest differentiator is Google's model-conversion and mobile deployment path, including Android and WebGPU tooling. Compared with [IREE](./iree.md), LiteRT is a runtime and conversion stack for deployed edge models, while IREE is an MLIR compiler and runtime toolkit. LiteRT complements Google's MediaPipe and AI Edge samples, and it is an alternative rather than a complement to a server engine such as vLLM.

## Getting Started

The README points to the AI Edge integration overview for platform-specific runtime integration. For the command-line toolkit, it documents a Python 3.13 virtual environment and an early-access package:

```bash
uv venv --clear --python=3.13 --seed
source .venv/bin/activate
uv pip install litert-cli-nightly
litert --help
```

For production runtime integration, follow the AI Edge LiteRT overview and use the migration guide if you are moving from TensorFlow Lite or LiteRT 1.x.

## Key Use Cases

1. **Android or iOS image and vision models**: convert a model to `.tflite`, use the compiled model API, and test delegation across CPU, GPU, and NPU on target devices.
2. **On-device generative AI**: package an LLM or diffusion model for LiteRT-LM and run it through the C++, Python, Kotlin, Swift, or JavaScript APIs.
3. **Browser ML**: deploy client-side inference through LiteRT.js with WebGPU and WebAssembly instead of shipping a native app.
4. **TensorFlow Lite migration**: move an existing TFLite application to the V2 API and check the new accelerator-selection and I/O buffer behavior.

## Strengths

- Direct successor to TensorFlow Lite with an explicit migration guide and a bimonthly release cadence.
- Unified compiled model API reduces delegate plumbing while exposing NPU, GPU, and CPU acceleration.
- Covers native mobile, embedded, and browser deployment through LiteRT-LM and LiteRT.js.
- Conversion support spans PyTorch, TensorFlow, and JAX, and the quantizer supports on-device optimization.
- Backed by Google's AI Edge documentation, samples, and active repository.

## Limitations

- The runtime is edge-focused; it does not replace a multi-user data-centre serving engine for large models.
- The V2 API, LiteRT-LM, and LiteRT.js are newer than legacy TensorFlow Lite, so migration and compatibility checks are necessary before relying on older guides.
- NPU access still depends on chipset vendor support and the operator coverage of the selected accelerator.
- Conversion can change numerical behavior; validate accuracy on representative data after quantization or format conversion.
- Using a nightly package such as `litert-cli-nightly` is not a stable production dependency; pin a released version for deployment.

## Relation to the Arsenal

LiteRT is the Google edge-runtime option beside [ExecuTorch](./executorch.md), [ONNX Runtime](./onnxruntime.md), and [IREE](./iree.md). For models that run in a web browser through WebGPU, compare with [WebLLM](./web-llm.md). For server-side serving, use [vLLM](./vllm.md) or [TensorRT-LLM](./tensorrt-llm.md).

## Resources

- [GitHub repository](https://github.com/google-ai-edge/LiteRT)
- [LiteRT documentation](https://ai.google.dev/edge/litert)
- [LiteRT migration guide](https://ai.google.dev/edge/litert/migration)
- [LiteRT-LM](https://github.com/google-ai-edge/LiteRT-LM)

---
*Last reviewed: 2026-12-26 by @repo-maintainer; source documents fetched 2026-12-26.*
