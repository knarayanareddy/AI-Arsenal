---
title: "Inference and Efficiency Research"
section: "research/inference-and-efficiency"
auto_generated: false
---

# Inference and Efficiency Research

## What belongs here

Quantization, distillation, pruning, speculative decoding, batching strategies, KV-cache optimization, and other techniques whose primary contribution is making inference (not training) faster or cheaper without materially changing what the model computes.

## What does NOT belong here

A technique for making *training* more efficient (e.g. a parameter-efficient fine-tuning method like LoRA) belongs in `training-and-alignment/` instead, even though "efficiency" is in both folders' scope — the distinguishing question is training-time vs. inference-time. A change to the model architecture itself (a new attention mechanism designed for efficiency, like a linear-attention variant) belongs in `architectures/` if its primary framing is architectural, and here only if its primary framing is a serving/runtime optimization applied to an existing architecture.

## Engineering frame

When I am trying to reduce inference cost or latency for a model I'm already running, which technique should I reach for, and is it still the current best option or has something newer superseded it?

## Reading order guidance

- Start with [GPTQ](./frantar-2022-gptq.md) for post-training quantization — still one of the default options alongside AWQ and GGUF-style quantization.
- Read [Fast Inference from Transformers via Speculative Decoding](./leviathan-2022-speculative-decoding.md) next — implemented directly in vLLM, SGLang, TGI, and llama.cpp, making it one of the most production-validated techniques in this entire vertical.

## Papers in this phase

<!-- AUTO-GENERATED REGISTRY BELOW — do not edit -->

## Inference And Efficiency in This Phase

### Recently Added

- [Quantization Everywhere with Rotated Fourier Surrogate](./chen-2026-rfs-quantization.md)
- [TokenRouter: Efficient Serving System for Token-Level LLM Routing](./fu-2026-tokenrouter.md)
- [Validation-driven Deployment of LLM Inference Platforms for Agentic Workloads](./gretz-2026-validation-driven-deployment.md)
- [Surrogate-Guided Measured Search for Cost-Efficient LLM Serving Configurations](./kumaraswamy-2026-mars-serving-search.md)
- [Flide: Accelerating Decision Inference with Exact State Forking](./li-2026-flide.md)
- [LoopMax: Aggressive Speculative Decoding for Looped Transformers](./lu-2026-loopmax.md)
- [Multi-Token Prediction Done Right](./teoh-2026-soft-mtp.md)
- [SparseDecoding: Decoding-Aware Pruning for Accurate and Efficient LLM Inference](./wang-2026-sparsedecoding.md)
- [Medusa: Simple LLM Inference Acceleration Framework with Multiple Decoding Heads](./cai-2024-medusa.md)
- [FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness](./dao-2022-flashattention.md)

### Most Popular

_No star-tracked entries yet._

### Browse All

- [Medusa: Simple LLM Inference Acceleration Framework with Multiple Decoding Heads](./cai-2024-medusa.md) — Speeds up decoding by adding a few extra prediction heads that guess several future tokens at once, verified in parallel with tree attention — no separate draft model, 2-3x faster, and self-contained enough to bolt onto an existing model.
- [Quantization Everywhere with Rotated Fourier Surrogate](./chen-2026-rfs-quantization.md) — Replaces the straight-through estimator's identity gradient with a Rotated Fourier Surrogate that reflects quantization's structure; across integer/float, weight/activation and QAT/distillation/PTQ settings it improves on strong quantization baselines.
- [FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness](./dao-2022-flashattention.md) — Reframed attention as an IO problem: tiling and online softmax keep the computation in GPU SRAM, avoiding materializing the N×N matrix — exact attention, 2-4x faster and linear memory, now compiled into effectively all training and serving stacks
- [FlashAttention-2: Faster Attention with Better Parallelism and Work Partitioning](./dao-2023-flashattention2.md) — Rewrote FlashAttention to cut non-matmul FLOPs, parallelize across sequence length, and partition work better between GPU warps — roughly 2x faster than v1 and reaching 50-73% of A100 peak, the kernel now underpinning most training and long-context serving.
- [GPTQ: Accurate Post-Training Quantization for Generative Pre-trained Transformers](./frantar-2022-gptq.md) — Showed one-shot post-training quantization to 3-4 bits is feasible for 100B+ param models in hours with minimal accuracy loss -- reach for GPTQ (or AWQ) as a default quantization option before more disruptive approaches
- [TokenRouter: Efficient Serving System for Token-Level LLM Routing](./fu-2026-tokenrouter.md) — Serving system for token-level LLM routing: request-centric programming with a subserver per model and delayed batching; across routing algorithms and model pairs it reports 2.01-64.15x higher decoding throughput than existing systems.
- [Validation-driven Deployment of LLM Inference Platforms for Agentic Workloads](./gretz-2026-validation-driven-deployment.md) — Replaying captured agent traces reproduces per-session token load (95th percentile within 1.18x of recorded input tokens vs 4.98x for live re-runs), and a case study on llm-d shows models reached about half optimal concurrency on captured workloads.
- [Distilling the Knowledge in a Neural Network](./hinton-2015-distillation.md) — Introduced knowledge distillation — training a small 'student' model to match the soft output distribution of a large 'teacher' — the basis for compressing large models into cheap, fast ones for deployment
- [Surrogate-Guided Measured Search for Cost-Efficient LLM Serving Configurations](./kumaraswamy-2026-mars-serving-search.md) — Searches cloud instance, serving framework, precision, tensor parallelism and engine settings together using a roofline surrogate corrected by small measured batches; it finds configurations within about 3% of the cheapest measured while measuring under 0.3% of candidates.
- [Efficient Memory Management for Large Language Model Serving with PagedAttention](./kwon-2023-pagedattention.md) — Applied OS virtual-memory paging to the KV cache: non-contiguous fixed-size blocks eliminate the 60-80% memory waste of contiguous allocation, enabling 2-4x serving throughput — this is the vLLM paper, and paged KV caches are now universal
- [Fast Inference from Transformers via Speculative Decoding](./leviathan-2022-speculative-decoding.md) — Showed a small draft model's guesses can be verified in parallel by the full model with zero change to the output distribution, meaning production inference engines should implement speculative decoding to cut generation latency without sacrificing exactness
- [Flide: Accelerating Decision Inference with Exact State Forking](./li-2026-flide.md) — An exact inference engine for decision models that flattens request trees into one token stream using ForkAttention over GPU-resident metadata, answering queries up to 9.5x faster than vLLM and SGLang while staying closest to a float32 reference.
- [AWQ: Activation-aware Weight Quantization for LLM Compression and Acceleration](./lin-2023-awq.md) — Showed ~1% of weight channels are 'salient' — identified by activation magnitudes, not weight values — and protecting them via per-channel scaling enables accurate 4-bit weight quantization without backpropagation; AWQ is now a standard deployment format
- [LoopMax: Aggressive Speculative Decoding for Looped Transformers](./lu-2026-loopmax.md) — Speculative decoding for looped Transformers reuses the target's weights and final-loop prefix KV cache to draft multiple tokens at shallow depth; across three looped Transformers and seven benchmarks it reports 9.9x average decoding speedup.
- [Mixture-of-Depths: Dynamically Allocating Compute in Transformer-Based Language Models](./raposo-2024-mixture-of-depths.md) — Lets a Transformer spend different amounts of compute on different tokens by having a per-layer router send only the top-k tokens through the block and the rest skip via residual -- a compute budget set by capacity, not by every token
- [Fast Transformer Decoding: One Write-Head is All You Need (Multi-Query Attention)](./shazeer-2019-mqa.md) — Multi-query attention: share one key/value head across all query heads, shrinking the KV cache by the head count and making incremental decoding memory-bandwidth-cheap — the idea GQA later refined and every modern serving stack depends on
- [Multi-Token Prediction Done Right](./teoh-2026-soft-mtp.md) — Shows standard Multi-Token Prediction gradients contain a noisy residual that interferes with NTP; Soft-MTP isolates the KL self-distillation term via a gradient-recovery trick, adds no parameters and improves NTP perplexity and speculative decoding from 167M to 1.2B.
- [SparseDecoding: Decoding-Aware Pruning for Accurate and Efficient LLM Inference](./wang-2026-sparsedecoding.md) — Prunes LLMs using calibration matrices from dense autoregressive decoding rather than pre-collected text, plus an N:M sparse matrix-vector kernel; on Llama and Qwen models it reports up to 1.48x wall-clock decoding speedup on A100.
- [SmoothQuant: Accurate and Efficient Post-Training Quantization for Large Language Models](./xiao-2022-smoothquant.md) — Enables W8A8 (8-bit weight and activation) quantization of LLMs by migrating the quantization difficulty from hard-to-quantize activation outliers into the weights via a per-channel scaling, so both can use simple integer quantization
- [Efficient Streaming Language Models with Attention Sinks](./xiao-2023-streamingllm.md) — Discovered 'attention sinks': models dump attention mass on the first few tokens regardless of content, so evicting them collapses windowed attention — keeping just 4 initial tokens plus a sliding window enables stable million-token streaming with no retraining
