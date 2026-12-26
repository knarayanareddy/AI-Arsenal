---
title: "Model Layer Tools"
section: "tools/model-layer"
auto_generated: false
---

# Model Layer Tools

## What belongs here

LLM and image-model providers, local model runners, fine-tuning frameworks, model hubs/registries, and structured-generation libraries.

## What does NOT belong here

Hosting/serving infrastructure for those models belongs in Serving & Deployment; agent logic built on top of models belongs in Orchestration.

## Decision guidance

Before picking a tool in this phase, consider:

- See [Architecture Decision Trees](../../architectures/_index.md) for cross-cutting guidance.
- Key question to ask: Is this tool primarily about producing, training, or hosting model weights/outputs, not the pipeline around it?

<!-- AUTO-GENERATED REGISTRY BELOW — do not edit -->

## Model Layer in This Phase

### Recently Added

- [DeepInfra](./deepinfra.md)
- [Featherless AI](./featherless-ai.md)
- [Novita AI](./novita-ai.md)
- [Prime Intellect](./prime-intellect.md)
- [SambaNova Cloud](./sambanova-cloud.md)
- [Tinker](./tinker.md)
- [oneDNN](./onednn.md)
- [Oumi](./oumi-tool.md)
- [llmfit](./llmfit.md)
- [FastEmbed](./fastembed.md)

### Most Popular

_No star-tracked entries yet._

### Browse All

- [Hugging Face Accelerate](./accelerate.md) — Thin PyTorch wrapper that runs an existing training loop on CPU, TPU, or single and multi-GPU with fp8, fp16 and bf16 mixed precision
- [Axolotl](./axolotl.md) — Configuration-driven fine-tuning framework for many open-weight LLM families
- [Cerebras Inference](./cerebras-inference.md) — Wafer-scale-engine inference API claiming the fastest open-model token rates available
- [ClearML](./clearml.md) — Open-source MLOps suite bundling experiment tracking, dataset versioning, remote execution, pipelines, orchestration, Triton-backed serving and fractional GPUs
- [Cohere](./cohere.md) — Enterprise AI platform: Command models plus best-in-class Embed and Rerank APIs for search and RAG
- [DeepInfra](./deepinfra.md) — Serverless inference API for open models with per-token pricing, priority tiers and dedicated GPUs
- [DeepSpeed](./deepspeed.md) — Microsoft's distributed-training library: ZeRO sharding, offloading, and pipeline parallelism for training beyond single-GPU memory
- [DVC](./dvc.md) — Git-native version control for datasets and models — pointer files in Git, content in a cache, and a pipeline graph that reproduces only what changed
- [FastEmbed](./fastembed.md) — A lightweight ONNX Runtime library for embedding and reranking without PyTorch
- [Featherless AI](./featherless-ai.md) — Beta serverless GPU cloud serving open models with prepaid usage and a flat unlimited Chat plan
- [Groq](./groq.md) — Ultra-low-latency inference on custom LPU hardware, serving open models at hundreds of tokens per second
- [Guidance](./guidance.md) — Microsoft guidance library for controlling and constraining language model generation
- [Hugging Face Hub](./hugging-face-hub.md) — The default distribution platform for open models, datasets and demo Spaces — Git-backed repositories with LFS/Xet storage and a first-class Python client
- [Ideogram](./ideogram.md) — AI image generation with reliable text rendering in outputs
- [Ideogram AI](./ideogram-ai.md) — AI image generation platform with reliable text rendering and broad style coverage
- [Kimi K2.5](./kimi-k2-5.md) — AI assistant with deep understanding, analysis, and reasoning capabilities
- [Liger Kernel](./liger-kernel.md) — Fused Triton kernels for LLM training (RMSNorm, RoPE, SwiGLU, fused cross-entropy) that cut memory and raise throughput as near drop-in layer replacements
- [LLaMA-Factory](./llamafactory.md) — Unified fine-tuning framework and UI for many LLMs and training methods
- [llmfit](./llmfit.md) — Rust CLI and TUI that profiles your hardware and ranks open-weight models by fit, speed and context for local use
- [LM Format Enforcer](./lm-format-enforcer.md) — Token-filtering library that guarantees LLM output conforms to JSON Schema or regex, integrated into vLLM
- [Megatron-LM](./megatron-lm.md) — NVIDIA's reference framework for training transformer models at scale with tensor, pipeline, and sequence parallelism
- [MLflow](./mlflow.md) — Open-source platform for experiment tracking, model registry, and ML lifecycle management
- [MLX-LM](./mlx-lm.md) — Apple MLX library for running and fine-tuning LLMs on Apple Silicon
- [Novita AI](./novita-ai.md) — Model API and agent sandbox platform with per-token inference across language, image, audio and video
- [oneDNN](./onednn.md) — Open-source performance library offering highly optimized primitives for deep learning workloads, including convolutions, matrix multiplications, and attention…
- [OpenPipe ART](./openpipe-art.md) — Open-source Agent Reinforcement Trainer that fine-tunes multi-step LLM agents with RL (GRPO) using an LLM-judge reward instead of labeled steps
- [OpenRouter](./openrouter.md) — Unified API over 400+ models from all major providers with automatic fallbacks and pass-through pricing
- [Oumi](./oumi-tool.md) — An open-source, configuration-driven platform to train (SFT, DPO, GRPO), evaluate (LLM-as-a-judge, benchmarks), and infer/deploy multimodal and agentic LLMs ac…
- [Outlines](./outlines.md) — A library for constrained generation and structured outputs with LLMs
- [PEFT](./peft.md) — Hugging Face library for parameter-efficient fine-tuning methods
- [Prime Intellect](./prime-intellect.md) — Managed platform to post-train, deploy and improve models with RL, hosted evals and inference
- [PyTorch Lightning](./pytorch-lightning.md) — The organize-don't-abstract PyTorch training framework — LightningModule structures your code while the Trainer owns distribution and checkpointing
- [Qwen 3](./qwen-3.md) — Alibaba open-weight model family with multimodal and coding variants
- [SambaNova Cloud](./sambanova-cloud.md) — Hosted fast-inference API serving open models through a Chat Completions-style endpoint
- [Sentence Transformers](./sentence-transformers.md) — The standard Python library for computing, training, and fine-tuning text embedding and reranker models
- [Tinker](./tinker.md) — Managed fine-tuning and sampling API for open models from Thinking Machines with token-based pricing
- [Together AI](./together-ai.md) — Inference and fine-tuning cloud for 200+ open-source models with strong price/performance and dedicated endpoints
- [torchtune](./torchtune.md) — PyTorch-native post-training library with readable SFT, KD, DPO, PPO and GRPO recipes — development wound down in 2025, so treat it as reference code
- [TRL](./trl.md) — Hugging Face's library for post-training LLMs: SFT, DPO, GRPO, PPO, and reward modeling on top of Transformers
- [Unsloth](./unsloth.md) — Efficient fine-tuning toolkit for Llama, Qwen, Mistral, and other open models
- [Voyage AI](./voyage-ai.md) — Embedding and reranking models that consistently top retrieval benchmarks, now part of MongoDB
- [Weights & Biases](./weights-biases.md) — Experiment tracking and model management platform for ML and AI teams
