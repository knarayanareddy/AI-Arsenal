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

- [Understanding and Preventing KV Capacity Driven Metastability in Agentic LLM Serving](./chung-2026-kv-capacity-metastability.md)
- [Characterizing and Optimizing LLM Serving on Chiplet GPUs](./cui-2026-chiplet-gpu-serving.md)
- [KVSteer: Configuration-Aware Mixed-Precision KV Cache Allocation for Sparse MoE Models](./he-2026-kvsteer-mixed-precision-kv.md)
- [Godwit: Burning Model Weights for KV Cache During a Single Generation](./jamali-2026-godwit-weight-burning.md)
- [Good Readers Can Be Poor Writers: KV Cache Reuse in Looped Language Models](./li-2026-looped-kv-cache-reuse.md)
- [Pipelining the Loop Lattice: Exact Block-Speculative Decoding for Looped Language Models](./li-2026-looplattice-block-speculative.md)
- [Closing the Quantization Gap at Runtime: Online Error Compensation and Dynamic Precision for MoE Speculative Decoding](./li-2026-moe-speculative-runtime-compensation.md)
- [AttuneKV: Receiver-Aware KV-Cache Handoff for Efficient Multi-Agent Inference](./lin-2026-attunekv-kv-handoff.md)
- [Locating the Errors That Matter in a Quantized KV Cache](./song-2026-quantized-kv-error-location.md)
- [Speculative Decoding Already Knows Where Your Model Is Unsure](./vaddhiparthy-2026-speculative-decoding-uncertainty.md)

### Most Popular

_No star-tracked entries yet._

### Browse All

- [Medusa: Simple LLM Inference Acceleration Framework with Multiple Decoding Heads](./cai-2024-medusa.md) — Speeds up decoding by adding a few extra prediction heads that guess several future tokens at once, verified in parallel with tree attention — no separate draft model, 2-3x faster, and self-contained enough to bolt onto an existing model.
- [R-KV: Redundancy-aware KV Cache Compression for Reasoning Models](./cai-2025-r-kv.md) — R-KV targets redundant tokens in chain-of-thought KV caches: keeping 10% of the cache preserves nearly 100% of reasoning performance, and 16% even reaches 105% in the reported runs.
- [Scaling Law for Quantization-Aware Training](./chen-2025-qat-scaling-law.md) — Fits quantization error across 268 QAT runs as a function of model size, training tokens, and group size, finding FC2 activation outliers are the main W4A4 bottleneck and weight error grows with more training data.
- [Quantization Everywhere with Rotated Fourier Surrogate](./chen-2026-rfs-quantization.md) — Replaces the straight-through estimator's identity gradient with a Rotated Fourier Surrogate that reflects quantization's structure; across integer/float, weight/activation and QAT/distillation/PTQ settings it improves on strong quantization baselines.
- [Understanding and Preventing KV Capacity Driven Metastability in Agentic LLM Serving](./chung-2026-kv-capacity-metastability.md) — KV demand grows superlinearly with load, and agentic serving can enter metastable collapse when a burst fills KV storage and eviction forces recomputation; RampMeter admission control restores almost 90% of calls to SLO.
- [Characterizing and Optimizing LLM Serving on Chiplet GPUs](./cui-2026-chiplet-gpu-serving.md) — Chiplet GPUs break monolithic serving assumptions; a characterization finds cross-die synchronization, shared I/O contention, link asymmetry, and weak die isolation, and a vLLM-based prototype reports up to 5.08x throughput and 16.3x lower tail latency.
- [FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness](./dao-2022-flashattention.md) — Reframed attention as an IO problem: tiling and online softmax keep the computation in GPU SRAM, avoiding materializing the N×N matrix — exact attention, 2-4x faster and linear memory, now compiled into effectively all training and serving stacks
- [FlashAttention-2: Faster Attention with Better Parallelism and Work Partitioning](./dao-2023-flashattention2.md) — Rewrote FlashAttention to cut non-matmul FLOPs, parallelize across sequence length, and partition work better between GPU warps — roughly 2x faster than v1 and reaching 50-73% of A100 peak, the kernel now underpinning most training and long-context serving.
- [SiLQ: Simple Large Language Model Quantization-Aware Training](./esser-2025-silq.md) — A simple end-to-end QAT method that adds less than 0.1% to the total training budget and reports large gains over leading quantization methods on base and instruct models.
- [EVICPRESS: Joint KV-Cache Compression and Eviction for Efficient LLM Serving](./feng-2025-evicpress.md) — EVICPRESS decides compression and eviction jointly across KV-cache tiers using a shared quality-latency utility; on 12 datasets and 5 models it reports up to 2.19x faster TTFT at equivalent quality.
- [GPTQ: Accurate Post-Training Quantization for Generative Pre-trained Transformers](./frantar-2022-gptq.md) — Showed one-shot post-training quantization to 3-4 bits is feasible for 100B+ param models in hours with minimal accuracy loss -- reach for GPTQ (or AWQ) as a default quantization option before more disruptive approaches
- [TokenRouter: Efficient Serving System for Token-Level LLM Routing](./fu-2026-tokenrouter.md) — Serving system for token-level LLM routing: request-centric programming with a subserver per model and delayed batching; across routing algorithms and model pairs it reports 2.01-64.15x higher decoding throughput than existing systems.
- [Validation-driven Deployment of LLM Inference Platforms for Agentic Workloads](./gretz-2026-validation-driven-deployment.md) — Replaying captured agent traces reproduces per-session token load (95th percentile within 1.18x of recorded input tokens vs 4.98x for live re-runs), and a case study on llm-d shows models reached about half optimal concurrency on captured workloads.
- [The risk of KV cache compression](./haverbeck-2026-risk-kv-cache-compression.md) — Derives minimax risk for KV-cache compression and shows that once attention can sharply retrieve individual tokens, beating random sampling requires information about future queries, not just cache redundancy.
- [KVSteer: Configuration-Aware Mixed-Precision KV Cache Allocation for Sparse MoE Models](./he-2026-kvsteer-mixed-precision-kv.md) — KVSteer allocates mixed-precision KV cache budgets across layer groups using end-to-end functional feedback instead of local reconstruction error; it cuts KL divergence 7.2% at 5 bits and speeds search 3.31x on sparse MoE models.
- [Distilling the Knowledge in a Neural Network](./hinton-2015-distillation.md) — Introduced knowledge distillation — training a small 'student' model to match the soft output distribution of a large 'teacher' — the basis for compressing large models into cheap, fast ones for deployment
- [Godwit: Burning Model Weights for KV Cache During a Single Generation](./jamali-2026-godwit-weight-burning.md) — Godwit burns nested model sub-configurations during generation to free weight memory for the KV cache, extending context capacity; at equal memory it beats SnapKV and StreamingLLM on long-prompt QA.
- [Speculative Speculative Decoding](./kumar-2026-speculative-speculative-decoding.md) — Parallelizes drafting with verification: while the target checks draft tokens, the drafter prepares speculations for likely verification outcomes; Saguaro is reported 30% faster than optimized speculative decoding.
- [Surrogate-Guided Measured Search for Cost-Efficient LLM Serving Configurations](./kumaraswamy-2026-mars-serving-search.md) — Searches cloud instance, serving framework, precision, tensor parallelism and engine settings together using a roofline surrogate corrected by small measured batches; it finds configurations within about 3% of the cheapest measured while measuring under 0.3% of candidates.
- [Efficient Memory Management for Large Language Model Serving with PagedAttention](./kwon-2023-pagedattention.md) — Applied OS virtual-memory paging to the KV cache: non-contiguous fixed-size blocks eliminate the 60-80% memory waste of contiguous allocation, enabling 2-4x serving throughput — this is the vLLM paper, and paged KV caches are now universal
- [Fast Inference from Transformers via Speculative Decoding](./leviathan-2022-speculative-decoding.md) — Showed a small draft model's guesses can be verified in parallel by the full model with zero change to the output distribution, meaning production inference engines should implement speculative decoding to cut generation latency without sacrificing exactness
- [Flide: Accelerating Decision Inference with Exact State Forking](./li-2026-flide.md) — An exact inference engine for decision models that flattens request trees into one token stream using ForkAttention over GPU-resident metadata, answering queries up to 9.5x faster than vLLM and SGLang while staying closest to a float32 reference.
- [Good Readers Can Be Poor Writers: KV Cache Reuse in Looped Language Models](./li-2026-looped-kv-cache-reuse.md) — In looped transformers, KV-cache read and write policies are coupled: a half-KV policy flips from +4.4 to -8.0 points on Ouro, and class-keyed prefixes plus read-only reuse improve vLLM serving.
- [Pipelining the Loop Lattice: Exact Block-Speculative Decoding for Looped Language Models](./li-2026-looplattice-block-speculative.md) — LoopLattice pipelines block drafters for looped LMs without retraining: it improves single-request throughput over the fastest LoopMax rule by 16% on Ouro-1.4B and 26% on Ouro-2.6B on an H100.
- [Closing the Quantization Gap at Runtime: Online Error Compensation and Dynamic Precision for MoE Speculative Decoding](./li-2026-moe-speculative-runtime-compensation.md) — A diagnostic of MoE self-speculative decoding shows about 90% of the remaining acceptance gap is numerical expert error; runtime compensation cuts draft-target KL by 48-50% and improves mean accepted length.
- [AWQ: Activation-aware Weight Quantization for LLM Compression and Acceleration](./lin-2023-awq.md) — Showed ~1% of weight channels are 'salient' — identified by activation magnitudes, not weight values — and protecting them via per-channel scaling enables accurate 4-bit weight quantization without backpropagation; AWQ is now a standard deployment format
- [AttuneKV: Receiver-Aware KV-Cache Handoff for Efficient Multi-Agent Inference](./lin-2026-attunekv-kv-handoff.md) — AttuneKV ranks message tokens for receiver-side recomputation and retention from one receiver token's attention; at 12K incoming tokens it gives 2.92x faster TTFT than dense prefill and halves KV-handoff memory.
- [LoopMax: Aggressive Speculative Decoding for Looped Transformers](./lu-2026-loopmax.md) — Speculative decoding for looped Transformers reuses the target's weights and final-loop prefix KV cache to draft multiple tokens at shallow depth; across three looped Transformers and seven benchmarks it reports 9.9x average decoding speedup.
- [Mixture-of-Depths: Dynamically Allocating Compute in Transformer-Based Language Models](./raposo-2024-mixture-of-depths.md) — Lets a Transformer spend different amounts of compute on different tokens by having a per-layer router send only the top-k tokens through the block and the rest skip via residual -- a compute budget set by capacity, not by every token
- [The Disparate Impacts of Speculative Decoding](./sandler-2025-disparate-speculative-decoding.md) — Speculative-decoding speedups are not uniform across tasks: they shrink for under-fit and underrepresented tasks; the authors quantify this disparity and report a mitigation that improves their fairness metric by 12% on average.
- [Fast Transformer Decoding: One Write-Head is All You Need (Multi-Query Attention)](./shazeer-2019-mqa.md) — Multi-query attention: share one key/value head across all query heads, shrinking the KV cache by the head count and making incremental decoding memory-bandwidth-cheap — the idea GQA later refined and every modern serving stack depends on
- [Locating the Errors That Matter in a Quantized KV Cache](./song-2026-quantized-kv-error-location.md) — Not all KV quantization error matters: on Qwen2.5-7B, removing FP8 error along a shared key offset cuts only 5.44% of error energy but lifts math accuracy from 6% to 89%; protecting first-layer keys in vLLM keeps 98.25% of FP8 capacity.
- [Multi-Token Prediction Done Right](./teoh-2026-soft-mtp.md) — Shows standard Multi-Token Prediction gradients contain a noisy residual that interferes with NTP; Soft-MTP isolates the KL self-distillation term via a gradient-recovery trick, adds no parameters and improves NTP perplexity and speculative decoding from 167M to 1.2B.
- [Speculative Decoding Already Knows Where Your Model Is Unsure](./vaddhiparthy-2026-speculative-decoding-uncertainty.md) — Speculative-decoding acceptance is a free uncertainty signal: an offline estimator reproduces vLLM acceptance token for token (>=0.996 for 10/11 drafters on 8B targets) and improves tool-call AUROC by +0.017 to +0.019.
- [Optimizing Large Language Model Training Using FP4 Quantization](./wang-2025-fp4-training.md) — Introduces an FP4 LLM training framework with a differentiable quantization estimator and outlier compensation, reporting near-BF16 accuracy on 13B-parameter models trained on up to 100B tokens.
- [FlashAdapter-KV: Post-Training Cross-Layer Latent Indexing for SSD-Based Sparse Attention Serving](./wang-2026-flashadapter-kv-ssd.md) — FlashAdapter-KV adds head-preserving cross-layer INT4 latent index keys for SSD-offloaded sparse attention; on frozen Qwen3-8B it restores 32K multi-needle retrieval from 46% to 90-92% and scales NVMe decoding to 81.38 tok/s at 128K.
- [SparseDecoding: Decoding-Aware Pruning for Accurate and Efficient LLM Inference](./wang-2026-sparsedecoding.md) — Prunes LLMs using calibration matrices from dense autoregressive decoding rather than pre-collected text, plus an N:M sparse matrix-vector kernel; on Llama and Qwen models it reports up to 1.48x wall-clock decoding speedup on A100.
- [TorchSpec: A Framework for Disaggregated Speculative Decode Training](./wang-2026-torchspec-disaggregated-draft-training.md) — TorchSpec separates target-model hidden-state generation from draft training into independently sized GPU pools linked by a bounded-memory store, enabling 64K-context Kimi-K3 draft training without writing tens of TB to disk.
- [SmoothQuant: Accurate and Efficient Post-Training Quantization for Large Language Models](./xiao-2022-smoothquant.md) — Enables W8A8 (8-bit weight and activation) quantization of LLMs by migrating the quantization difficulty from hard-to-quantize activation outliers into the weights via a per-channel scaling, so both can use simple integer quantization
- [Efficient Streaming Language Models with Attention Sinks](./xiao-2023-streamingllm.md) — Discovered 'attention sinks': models dump attention mass on the first few tokens regardless of content, so evicting them collapses windowed attention — keeping just 4 initial tokens plus a sliding window enables stable million-token streaming with no retraining
- [PTQTP: Post-Training Quantization to Trit-Planes for Large Language Models](./xiao-2025-ptqtp.md) — Decomposes LLM weights into two ternary trit-planes for multiplication-free inference; PTQTP reports sub-4-bit PTQ quality rivaling 1.58-bit QAT while quantizing in about an hour.
- [ButterflyQuant: Ultra-low-bit LLM Quantization through Learnable Orthogonal Butterfly Transforms](./xu-2025-butterflyquant.md) — Replaces fixed Hadamard rotations before 2-bit quantization with learnable orthogonal butterfly transforms that adapt per layer, using 128 calibration samples and minutes of single-GPU training.
- [VeriCache: Turning Lossy KV Cache into Lossless LLM Inference](./yao-2026-vericache.md) — VeriCache drafts tokens with a lossy compressed KV cache, verifies them against the full cache stored outside GPU memory, and reports up to 4x higher throughput with outputs identical to full-cache decoding.
- [Benchmarking Post-Training Quantization of Large Language Models under Microscaling Floating Point Formats](./zhang-2026-mxfp-ptq-benchmark.md) — Systematic MXFP post-training quantization study: MXFP8 is near-lossless, MXFP4 remains hard, scaling-factor error is a key cause, and a simple pre-scale optimization significantly mitigates it.
- [MacroFit: Hardware-Efficient Macro Scaling for MXFP4 Quantization](./zhao-2026-macrofit-mxfp4.md) — MacroFit picks one shared power-of-two macro scale per output row for MXFP4 using a Hessian-weighted error model; it improves accuracy over MBS on three models with only 0.44% throughput loss in vLLM on MI355X.
- [Rivus: Out of HBM? Serving Infinite Remote CPU KV Cache at Local GPU Speed](./zhu-2026-rivus-remote-cpu-kv-cache.md) — Rivus serves the entire KV cache from remote CPU memory at 95.4-99.7% of local-GPU performance and cuts time-to-first-token up to 19.9x versus Mooncake, LMCache, and FlexKV.
- [KVBuffer: IO-aware Serving for Linear Attention](./zou-2026-kvbuffer.md) — Buffers recent keys and values so linear-attention serving can defer and batch state updates; in SGLang it reports up to 1.47x faster batch decoding and 5x more concurrent speculative-decoding requests.
