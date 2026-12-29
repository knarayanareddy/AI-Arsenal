---
id: serving-looped-sparse-models-with-vllm
title: "Serving Looped, Sparse Models with vLLM"
entry_type: guide
section: skills
description: "Serve a looped sparse-attention model with vLLM by understanding execution slots, KV layout, speculative drafters, and day-0 hardware recipes"
tags:
  - inference
  - efficiency
  - quantization
  - attention
  - caching
related_entries:
  - choose-llm
  - inference-optimization
  - choose-quantization-strategy
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
status: active
enrichment_status: draft
enrichment_notes: "Draft 2026-12-28. Primary source: vLLM blog, GLM-5.4 on vLLM: Day-0 Support for Large Looped Model (2026-12-23), plus vLLM v0.36.0 release notes (2026-12-25) for related context. Read the vLLM post and recipe link; no GPU serving run. Performance numbers are the vLLM authors' with synthetic acceptance lengths."
---

## Overview

GLM-5.4 is a 754B-parameter model with about 32B active parameters, 78 stored decoder layers, and 106 executed layers per token because a 28-layer block runs twice. It uses MLA with sparse attention (DSA), a 1M-token context, an indexer that runs fully every four layers and is reused by the next three, and MXFP8 released weights. vLLM published day-0 support on 2026-12-23. The post is a useful serving case because the model breaks common assumptions: layer count, KV cache layout, speculative drafter state, and prefill parallelism all need to account for the loop and one-cycle indexer.

## Why It's in the Arsenal

[Choosing an LLM](../../architectures/model-selection/choose-llm.md) covers model selection; [Inference Optimization](../core-concepts/inference-optimization.md) covers general serving techniques. This guide is for the step after selection: serving an architecture whose compiled execution graph differs from its parameter file. It shows how vLLM maps stored layers to execution slots, why long-context prefill uses context parallelism, and what to verify before trusting a day-0 recipe.

## Key Features

- Architecture: 754B total / ~32B active parameters; 78 stored decoder layers (3 dense, 75 MoE) unrolled into 106 execution slots; hidden size 6,144; 256 routed experts plus 1 shared, top-8; MLA with DSA, 64 heads, top-k 2,048; 1M context.
- Sparse attention: one full indexer every four layers, while the next three reuse its top-k. Later-cycle layers attend over a prefix bank and a 128-token window bank in one softmax.
- Speculative decoding: a native MTP head or a DFlash2 drafter that proposes five tokens per step. DFlash2 reads hidden states from execution slots 82, 88, 94, 100, and 106, counted by slot rather than stored layer.
- Prefill/decode disaggregation uses NIXL over multi-node NVLink with Mooncake Store offload; PCP×DCP prefill splits long requests across GPUs and KV stripes.
- Reported TP8 results on GB300 with DFlash2 K=5: specialized decode cut step time from 12.80 ms to 8.90 ms at one session (1.44×) and from 28.64 ms to 24.69 ms at 16 sessions (1.16×), with 32K-token prompts. The post labels acceptance lengths synthetic.

## Architecture / How It Works

vLLM unrolls the 78 stored layers into 106 execution slots at model build time. A second-cycle slot points to the same weights as its first-cycle twin, so weights load, quantize, and load-balance once; each slot owns only its attention layer and KV cache. At run time the forward pass loops over slots, with a small hook at each region boundary for the loop gate update. Top-k reuse is configured at build time, letting existing DSA attention code run unchanged. For long prompts, PCP splits tokens across a four-GPU tray and DCP spreads KV in 64-token stripes using `--cp-kv-cache-interleave-size 64`; the post says this layout requires `loop_kv_cache_swa: false` and works with prefix caching and disaggregation. In disaggregated mode, the prefill instance can build the drafter's KV cache with `prefill_context_kv_only`, and NIXL sends it with the model KV so decode can speculate from the first token.

## Getting Started

Start from the official recipe linked from the post (`https://recipes.vllm.ai/zai-org/GLM-5.4`) rather than inventing flags. The model entry point is:

```bash
vllm serve zai-org/GLM-5.4
```

Before sending traffic:

1. Pick the hardware section that matches your cluster. The post documents GB300/B300, AMD MI350, Huawei Ascend 950/Atlas A3, and Alibaba T-Head Zhenwu PPUs; it states Ascend does not support single-node serving of GLM-5.4 yet.
2. Check the KV cache dtype and attention backend in the recipe. The GB300 configuration uses NVFP4 KV cache and FlashInfer sparse MLA; the MI350 example uses `--kv-cache-dtype fp8` and the ROCm AITER sparse MLA backend.
3. Confirm the context length in `/v1/models`; recipes with `--max-model-len auto` size context to available KV, so verify `max_model_len` before sending long requests.
4. Choose MTP or DFlash2 based on the recipe and hardware; verify that the drafter's KV is built and transferred correctly under disaggregation.
5. Benchmark with your own prompt and output distribution. The post's numbers use 32K prompts, TP8, DFlash2 K=5, and synthetic acceptance lengths, so they are not a forecast for other concurrency or context lengths.

## Use Cases

1. **Long-context agent backend:** serve prompts in the hundreds of thousands of tokens where a 1M-context model and PCP×DCP prefill are justified.
2. **High-throughput multi-session serving:** use prefill/decode disaggregation and speculative decoding when sessions share a large MoE model.
3. **New-architecture evaluation:** decide whether a looped sparse model is worth its multi-GPU footprint and compatibility constraints.
4. **Hardware porting:** use the per-vendor sections to see which kernels, KV formats, and limitations apply before building an image.

## Strengths

The post explains the actual execution mapping — stored layers to slots, shared weights, slot-owned KV, slot-indexed drafter hidden states — rather than only listing a model card. It reports step-time measurements across concurrency levels and identifies which hardware supports which path. The recipe links and disaggregation notes make the deployment path more concrete than a generic model launch.

## Limitations / When NOT to Use

This is vendor documentation for day-0 support, not an independent benchmark. The post explicitly says acceptance lengths are synthetic and measured on SPEED-Bench coding rather than replayed traffic. Most measurements use a specific GB300 TP8 configuration, MXFP8 weights, NVFP4 KV, 32K prompts, and DFlash2 K=5; other hardware, context lengths, or concurrency can behave differently. Ascend has no single-node support yet, and some vendor recipes limit context or disable prefix caching. The model requires a large multi-GPU deployment, and the base model weights are under their own licence, not an open-source licence. If your workload is short-prompt or single-tenant, a smaller model with simpler serving will usually have a much lower operational burden.

## Integration Patterns

Use [Choosing an LLM](../../architectures/model-selection/choose-llm.md) to decide whether the capability needs justify the 754B model and [Choosing a Quantization Strategy](../../architectures/serving-patterns/choose-quantization-strategy.md) for precision tradeoffs. Pair this with [Testing KV Cache Precision and Admission Before a vLLM Upgrade](./testing-kv-cache-precision-and-admission-in-vllm.md), because memory and admission changes interact on long-context serving. Add [Evals in Production](./evals-in-production.md) quality checks before promoting a new model or precision configuration.

## Resources

- [GLM-5.4 on vLLM: Day-0 Support for Large Looped Model](https://vllm.ai/blog/2026-12-23-glm54-day0) — vLLM blog, 2026-12-23.
- [GLM-5.4 vLLM recipe](https://recipes.vllm.ai/zai-org/GLM-5.4)
- [vLLM v0.36.0 release](https://github.com/vllm-project/vllm/releases/tag/v0.36.0) — 2026-12-25.
- [Choosing an LLM](../../architectures/model-selection/choose-llm.md)
- [Choosing a Quantization Strategy](../../architectures/serving-patterns/choose-quantization-strategy.md)
- [Testing KV Cache Precision and Admission Before a vLLM Upgrade](./testing-kv-cache-precision-and-admission-in-vllm.md)

## Buzz & Reception

The vLLM blog published day-0 support for GLM-5.4 on 2026-12-23. The post credits Z.ai, vLLM Ascend, vLLM, and SemiAnalysis for AgentX. No independent serving benchmark of GLM-5.4 on vLLM was identified when checked on 2026-12-28.

---
*Last reviewed: 2026-12-28 by @repo-maintainer*
