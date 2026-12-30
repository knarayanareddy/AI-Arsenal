---
title: "Inference Engines"
section: "projects/inference-engines"
auto_generated: false
---

# Inference Engines

## What belongs here

Runtimes purpose-built for serving model weights efficiently — llama.cpp, vLLM, SGLang, TGI, Ollama, LMDeploy, llamafile.

## What does NOT belong here

The model weights themselves belong in [Foundation Models](../foundation-models/_index.md); agent/RAG frameworks you build applications with belong in [Frameworks](../frameworks/_index.md).

## Relation to the Tools vertical

Inference-engine entries here document the engine's architecture and production-readiness signals (e.g. TGI's maintenance-mode status). For deployment/hosting decision guidance, see `content/tools/serving-and-deployment/` and `content/tools/model-layer/`.

## Decision guidance

Before selecting an inference engine:
- Key question to ask: is my workload prefix-cache-heavy (favor SGLang), general-purpose high-throughput (favor vLLM), or local/single-machine (favor Ollama or llama.cpp directly)?
- If you need usage guidance rather than architectural depth: see [tools/serving-and-deployment/](../../tools/serving-and-deployment/_index.md)
- See [Choose an LLM](../../architectures/model-selection/choose-llm.md) and [Choose a Deployment Target](../../architectures/serving-patterns/choose-deployment-target.md) for cross-cutting guidance

## Projects in this category

<!-- AUTO-GENERATED REGISTRY BELOW — do not edit -->

## Inference Engines in This Phase

### Recently Added

- [hipEngine](./hipengine.md)
- [inferzero](./inferzero.md)
- [Infire](./infire.md)
- [muse-inference](./muse-inference.md)
- [ZINC](./zinc.md)
- [DeepInfer](./deepinfer.md)
- [ExecuTorch](./executorch.md)
- [ik_llama.cpp](./ik-llama-cpp.md)
- [IREE](./iree.md)
- [KoboldCpp](./koboldcpp.md)

### Most Popular

- [Ollama](./ollama.md) — ⭐ 191515
- [llama.cpp](./llama-cpp.md) — ⭐ 140827
- [vLLM](./vllm.md) — ⭐ 99670
- [whisper.cpp](./whisper-cpp.md) — ⭐ 56499
- [LocalAI](./localai.md) — ⭐ 51156
- [exo (exo-explore)](./exo.md) — ⭐ 48975
- [TextGen (formerly text-generation-webui)](./text-generation-webui.md) — ⭐ 47769
- [airllm](./airllm.md) — ⭐ 44630
- [Handy](./cjpais-handy.md) — ⭐ 43992
- [SGLang](./sglang.md) — ⭐ 40235

### Browse All

- [9router](./9router.md) — Local OpenAI-compatible proxy that tiers provider calls and rewrites tool_result payloads before forwarding them upstream
- [AIBrix](./aibrix.md) — Cloud-native control plane from the vLLM project for deploying, routing, autoscaling and serving LLM inference on Kubernetes
- [airllm](./airllm.md) — Runs 70B-plus checkpoints by streaming transformer layers from host RAM into a few GB of VRAM instead of quantizing weights
- [tvm](./apache-tvm.md) — Compiler stack that lowers deep-learning graphs through tensor IR to code for CPUs, GPUs, and accelerators
- [Basalt](./basalt.md) — Local LLM inference engine for NVIDIA Blackwell GPUs with MoE expert offloading and OpenAI/Anthropic-compatible APIs
- [Candle](./candle.md) — Rust machine-learning framework from Hugging Face built around a small Tensor type with CPU, CUDA, Metal and WASM backends and safetensors-native weight loading
- [candle-vllm](./candle-vllm.md) — Rust LLM serving engine on Hugging Face's candle, with an OpenAI-compatible API, Web UI, PagedAttention, continuous batching and TurboQuant KV compression
- [Handy](./cjpais-handy.md) — MIT-licensed Rust desktop app for fully offline Whisper-family speech-to-text, built as a Tauri v2 native client
- [flash-attention](./dao-ailab-flash-attention.md) — BSD-3-Clause exact-attention kernels that avoid materializing the attention matrix, cutting memory and speeding up sequence length
- [DeepInfer](./deepinfer.md) — DeepSeek's open-source inference framework for DeepSeek-V4.1-Flash, focused on offline large-scale serving on NVIDIA SM100 and Ascend 950
- [NVIDIA Dynamo](./dynamo.md) — Datacenter-scale distributed inference serving framework for large language and multimodal models
- [ExecuTorch](./executorch.md) — PyTorch-native export path and runtime for on-device AI across phones, laptops, embedded devices, and microcontrollers
- [ExLlamaV2](./exllamav2.md) — Archived consumer-GPU inference library behind the EXL2 quantisation format — superseded by ExLlamaV3; read it for the design, serve with TabbyAPI
- [exo (exo-explore)](./exo.md) — Clusters your everyday devices — phones, laptops, desktops — into one inference pool, sharding a model too big for any single machine
- [faster-whisper](./faster-whisper.md) — Whisper reimplemented on CTranslate2 — up to 4x faster transcription than openai/whisper at equal accuracy, with int8 quantization for CPU and modest GPUs
- [FastVideo](./fastvideo.md) — A unified inference and post-training framework for accelerating video-generation models via techniques like sliding-tile attention and distillation
- [flashinfer](./flashinfer-ai-flashinfer.md) — JIT-compiled CUDA kernels for attention, sampling, and quantization, dispatched to by high-throughput LLM serving engines
- [ggml](./ggml-org-ggml.md) — C tensor library with a build-graph execution model, providing quantized matmul kernels for local inference
- [gLLM](./gllm.md) — Research-grade serving engine combining paged attention, chunked prefill and composable tensor, expert and pipeline parallelism
- [mediapipe](./google-ai-edge-mediapipe.md) — Apache-2.0 cross-platform pipeline for live media shipping ready-made face, hand, pose, and segmentation graphs that run on-device
- [alphafold3](./google-deepmind-alphafold3.md) — AlphaFold 3 inference pipeline for biomolecular complex structure and interaction prediction
- [GPTCache](./gptcache.md) — A semantic cache for LLM applications that stores past query embeddings and responses to serve similar future queries from cache, cutting API cost and latency
- [Hugging Face Optimum](./hf-optimum.md) — Hugging Face's extension of Transformers that accelerates training and inference on specialized hardware via ONNX Runtime, TensorRT, OpenVINO
- [hipEngine](./hipengine.md) — ROCm-native local inference engine for AMD Radeon GPUs with custom HIP kernels, continuous batching and OpenAI-compatible serving
- [transformers.js](./huggingface-transformers-js.md) — Runs Transformer models in browsers and Node with ONNX Runtime Web, WebGPU, and WASM backends
- [ik_llama.cpp](./ik-llama-cpp.md) — llama.cpp fork with extra quantization formats, CPU-focused kernels, and serving features that diverged from upstream in 2024
- [Inferrax](./inferrax.md) — Independent Rust and Metal LLM inference engine for Apple Silicon that hosts large MoE models with bounded selective residency
- [inferzero](./inferzero.md) — From-scratch C++ inference engine for Intel integrated and Arc GPUs, with GGUF loading, MoE SSD streaming and compatible APIs
- [Infire](./infire.md) — Cloudflare's Rust inference engine reference implementation with CUDA kernels, multi-GPU MoE support and RDMA prefill/decode disaggregation
- [IREE](./iree.md) — MLIR-based compiler and runtime that lowers ML models to a portable IR for CPUs, GPUs, and edge accelerators
- [KoboldCpp](./koboldcpp.md) — Single-file GGUF runner with a bundled web UI, local API, and CPU, CUDA, Vulkan, Metal, and ROCm backends
- [KTransformers](./ktransformers.md) — CPU/GPU heterogeneous inference for giant MoE models — experts on CPU with AMX kernels, attention on GPU, running DeepSeek-class models on desktops
- [LightLLM](./lightllm.md) — A lightweight, pure-Python LLM inference and serving framework emphasizing scalability and high throughput via token-level scheduling and efficient attention
- [LiteRT](./litert.md) — Google's on-device runtime, successor to TensorFlow Lite, for optimized ML and generative AI inference on edge hardware
- [LitServe](./litserve.md) — Lightning-built serving engine for AI models on top of FastAPI, adding batching, streaming, GPU autoscaling, and multi-model workers with minimal code
- [llama.cpp](./llama-cpp.md) — C/C++ inference engine for GGUF models on CPUs, consumer GPUs and Apple silicon, with a unified `llama` CLI and OpenAI-compatible server
- [Llamafile](./llamafile.md) — Single-file LLM distribution: llama.cpp plus Cosmopolitan Libc in one executable that runs uninstalled on Windows, macOS, Linux and BSD
- [LLM Compressor](./llm-compressor.md) — Library for quantizing, compressing, and optimizing LLMs for production inference with vLLM using compressed-tensors
- [llm-d](./llm-d.md) — Kubernetes-native distributed LLM inference framework with routing, disaggregation, and batch-serving components
- [FastChat](./lm-sys-fastchat.md) — Apache-2.0 research platform from LMSYS covering model training, multi-backend serving, and the Chatbot Arena evaluation harness
- [LMDeploy](./lmdeploy.md) — Toolkit for compressing, deploying, and serving LLMs with TurboMind and PyTorch backends
- [LocalAI](./localai.md) — Self-hosted drop-in OpenAI API replacement serving text, embeddings, images, and audio from one binary — multiple backends, consumer hardware, no GPU required
- [doctr](./mindee-doctr.md) — OCR library for documents that pairs a text-detection backend with a recognizer and reconstructs word-level geometry for downstream extraction
- [mistral.rs](./mistral-rs.md) — Pure-Rust cross-modality LLM inference server — text, vision, image generation, and speech behind OpenAI-compatible APIs with ISQ in-place quantization
- [MLC LLM](./mlc-llm.md) — ML-compilation deployment engine: one model definition compiled to Metal, Vulkan, CUDA, ROCm, WebGPU, OpenCL and WASM for phones, browsers and desktops
- [mllm](./mllm.md) — C++ multimodal LLM runtime for mobile and edge devices with vision and inference benchmarks
- [NVIDIA Model Optimizer (ModelOpt)](./model-optimizer.md) — NVIDIA library for quantization, pruning, distillation, NAS, speculative decoding, and sparsity across PyTorch, ONNX, and Hugging Face models
- [muse-inference](./muse-inference.md) — Meta's standalone local inference engine for Muse Glimmer models, with ExecuTorch backends and an OpenAI-compatible HTTP API
- [NIXL (NVIDIA Inference Xfer Library)](./nixl.md) — Point-to-point transfer library for disaggregated inference that moves KV cache and tensors across CPU, GPU, storage, and network backends
- [Nunchaku (SVDQuant)](./nunchaku.md) — An inference engine implementing SVDQuant 4-bit quantization for diffusion transformers, absorbing outliers via low-rank components to run big image models on
- [DALI](./nvidia-dali.md) — GPU-accelerated data loading and augmentation library whose operator graph and execution engine keep accelerators busy during training and inference
- [TensorRT](./nvidia-tensorrt.md) — NVIDIA inference SDK that fuses and specialises a framework graph into an optimised engine plan for one GPU
- [TransformerEngine](./nvidia-transformerengine.md) — NVIDIA library of fused transformer primitives with FP8 and FP4 GEMM paths, low-precision attention, and framework plugin integration
- [OGX (Open GenAI Stack)](./ogx.md) — Open-source agentic API server, formerly Llama Stack, with OpenAI, Anthropic, and Google GenAI-compatible endpoints and pluggable model providers
- [Ollama](./ollama.md) — Local runtime for downloading, running, and serving open-weight models on developer machines
- [oMLX](./omlx.md) — LLM inference server for Apple Silicon with continuous batching, tiered KV caching, and a macOS menu-bar app
- [onnx](./onnx-onnx.md) — Versioned serialization format and operator schema for ML graphs, plus checker and shape-inference tooling
- [ONNX Runtime](./onnxruntime.md) — Microsoft's cross-platform inference runtime for the ONNX graph format — one exported model runs on CPU, GPU, mobile, and browser via execution providers
- [OpenVINO](./openvino.md) — Intel's open toolkit for optimizing and deploying AI inference across CPUs, integrated GPUs, and NPUs, with model conversion, quantization
- [Otari](./otari.md) — Self-hosted AI gateway that routes one endpoint to 40+ providers with virtual keys, budgets, and usage tracking
- [Piper](./piper-tts.md) — A fast, local neural text-to-speech system optimized for the Raspberry Pi and low-power devices, using VITS-based voices exported to onnxruntime
- [llama_deploy](./run-llama-llama-deploy.md) — Deployment layer that turns a LlamaIndex agentic workflow into running services with API and control-plane surfaces
- [Semantic Router (vLLM)](./semantic-router.md) — An intelligent mixture-of-models router that classifies each request semantically and routes it to the most suitable model for efficient heterogeneous LLM
- [SGLang](./sglang.md) — High-performance serving framework for large language and multimodal models
- [sherpa-onnx](./sherpa-onnx.md) — An offline, on-device speech toolkit (STT, TTS, diarization, VAD, enhancement) built on next-gen Kaldi and onnxruntime with bindings for a dozen languages and
- [Shimmy](./shimmy.md) — A pure-Rust, OpenAI-API-compatible local inference server that is GGUF-native, supports WebGPU, and avoids Python or llama.cpp dependencies
- [Superlinked Inference Engine](./sie.md) — Superlinked open-source inference server and production cluster for serving the model mix used by agent applications
- [silero-vad](./snakers4-silero-vad.md) — Small CPU-fast voice-activity detector that gates streaming ASR and realtime voice interfaces
- [Sonar](./sonar-engine.md) — Hugging Face-compatible inference engine, formerly Aphrodite Engine, with paged KV cache, continuous batching, and broad quantization support
- [vLLM Speculators](./speculators.md) — Unified library for building, evaluating, and storing speculative-decoding algorithms for LLM inference
- [SpeechRecognition (Python)](./speechrecognition.md) — A long-standing Python library offering one simple API over many speech-to-text engines and APIs, both offline and online, including Whisper, Vosk
- [Surogate Engine](./surogate.md) — Native C++/CUDA toolkit that combines LLM fine-tuning and serving with GGUF, FP4, BF16, and FP8 support
- [TabbyAPI](./tabbyapi.md) — FastAPI server for ExLlamaV3 models with an OpenAI-compatible API, paged-attention batching, and a rolling release cadence
- [TensorRT-LLM](./tensorrt-llm.md) — NVIDIA's open-source LLM inference library with hand-tuned kernels, in-flight batching and FP8/FP4 quantization for peak GPU throughput
- [Text Generation Inference](./text-generation-inference.md) — Hugging Face's Rust-and-Python LLM server, now archived after entering maintenance mode in December 2025
- [TextGen (formerly text-generation-webui)](./text-generation-webui.md) — AGPL-3.0 desktop and local-server front end for self-hosted LLMs with vision, tool calling, and OpenAI-compatible APIs
- [vLLM](./vllm.md) — High-throughput inference and serving engine for LLMs with batching and OpenAI-compatible APIs
- [vLLM-MLX](./vllm-mlx.md) — MLX-backed OpenAI- and Anthropic-compatible local inference server for Apple Silicon with batching, vision, and MCP tool calling
- [vLLM-Omni](./vllm-omni.md) — Framework for efficient inference with omni-modality models across text, vision, audio, and generation pipelines
- [vLLM Production Stack](./vllm-production-stack.md) — Reference Kubernetes deployment stack for vLLM with a KV-cache-aware router, LMCache offloading, Prometheus/Grafana metrics, and Helm charts
- [Vosk](./vosk-api.md) — An offline speech-recognition API with small, portable Kaldi-based models and bindings for Python, Java, C#, Node, and mobile, supporting 20+ languages
- [WebLLM](./web-llm.md) — In-browser LLM inference engine that runs WebGPU-accelerated models through a TypeScript SDK and an OpenAI-compatible API
- [whisper.cpp](./whisper-cpp.md) — A dependency-free C/C++ port of OpenAI's Whisper that runs speech-to-text on CPU and consumer hardware via the ggml/GGUF tensor library
- [WhisperX](./whisperx.md) — Whisper transcription with accurate word-level timestamps (forced phoneme alignment) and speaker diarization, at 70x-realtime batched throughput
- [xLLM](./xllm.md) — Inference engine for LLMs, VLMs, and DiT models optimized for Huawei Ascend and other non-NVIDIA AI accelerators
- [ZINC](./zinc.md) — Zig inference engine for GGUF models on AMD Radeon GPUs and Apple Silicon, with OpenAI API, browser chat and speculative drafting
