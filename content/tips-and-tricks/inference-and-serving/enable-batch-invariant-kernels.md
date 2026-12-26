---
id: "enable-batch-invariant-kernels"
title: "Enable Batch-Invariant Kernels for Reproducible Outputs"
category: "inference-optimization"
tags:
  - "inference"
  - "batching"
  - "evaluation"
difficulty: "advanced"
impact: "medium"
time_to_implement: "1 hour"
phase: "inference-and-serving"
effort: "hours"
estimated_time: "~1 hour"
reversible: true
verification_status: community-reported
verified_by: "community-reported (official documentation checked 2026-12-26)"
applies_to:
  - "vllm-serving"
  - "regression-evaluation"
gotchas:
  - "Batch invariance is beta in vLLM and does not cover every feature; speculative decoding is outside the guarantee and unsupported model or hardware combinations may refuse to start."
  - "The flag can cost throughput or latency, so measure its overhead at production concurrency before enabling it for all traffic."
metrics: []
related_tips:
  - "measure-effective-task-completion-under-load"
  - "replay-captured-traces-to-size-serving-capacity"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
source_url: "https://docs.vllm.ai/en/stable/features/batch_invariance"
enrichment_notes: "Checked vLLM Batch Invariance docs and issue #27433 on 2026-12-26: VLLM_BATCH_INVARIANT=1 makes outputs deterministic across batch size/order; feature is beta. Independent Thinking Machines lab note (https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/) covers batch-dependent nondeterminism. No hands-on run."
---

## What & Why

Batched inference can change floating-point reduction order depending on batch size and request order. Two identical prompts served at concurrency 1 and concurrency 32 can therefore produce different tokens, even with greedy decoding. That makes regression evaluations noisy and can make an A/B test blame a model change for a batch-composition change. vLLM's batch-invariance mode aims to make output deterministic and independent of batch size or request order.

## Before / After

**Before:** a fixed evaluation prompt with `temperature=0` returns answer A when sent alone and answer B when sent in a batch of 32. The evaluation diff looks like a regression, but the model and prompt did not change.

**After:** enable batch invariance in the environment before starting the engine. The same prompt returns the same token sequence across batch sizes and shuffled request orders, so a diff reflects a real change.

```bash
VLLM_BATCH_INVARIANT=1 vllm serve Qwen/Qwen3-8B-Instruct \
  --served-model-name qwen3-8b-chat
```

## Implementation

Turn the flag on for evaluation and reproducibility runs first. Run the same prompt set at batch sizes 1, 8, and 32, with shuffled ordering and with prefix caching on and off. Compare output hashes or exact strings. When you move the flag to production, keep a non-invariant canary to measure throughput and latency overhead. Record the vLLM version, GPU type, model revision, and attention backend with every evaluation.

## Gotchas

- Batch invariance is marked beta. Some model families or configurations may not start with the flag, and future versions can change the supported set.
- Speculative decoding is outside the guarantee. Disable it when you need reproducible comparisons.
- Sampling with temperature above zero still depends on the RNG seed; batch invariance removes batch-order effects, not random sampling.
- Pin sampler settings and model revision too.

## When NOT to Apply

- High-throughput production serving where small token differences are acceptable and the flag's overhead is not justified.
- Workloads using speculative decoding or features outside the supported set.

## Verification

Write a small replay test that sends the same prompts individually and in mixed batches with shuffled order. Assert that token IDs or output hashes match for every prompt under `temperature=0`. If they differ, record the first differing index and inspect logs for unsupported features. Benchmark p50/p95 latency and tokens per second with the flag on and off.
