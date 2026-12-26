---
id: "test-fp8-kv-cache-on-long-contexts"
title: "Test FP8 KV Cache on Long-Context Workloads"
category: "inference-optimization"
tags:
  - "inference"
  - "quantization"
  - "caching"
difficulty: "advanced"
impact: "medium"
time_to_implement: "2 hours"
phase: "inference-and-serving"
effort: "hours"
estimated_time: "~2 hours"
reversible: true
verification_status: community-reported
verified_by: "community-reported (official documentation checked 2026-12-26)"
applies_to:
  - "vllm-serving"
  - "long-context-inference"
gotchas:
  - "Uncalibrated FP8 KV cache uses default scales of 1.0; the vLLM docs recommend calibration with a dataset via llm-compressor for accuracy, so compare quality, not only memory."
  - "Hybrid attention models with sliding-window layers and models with head dimension 256 can regress in prefill; the vLLM FP8 KV-cache post advises skipping sliding-window layers and recommends measuring both prefill and decode."
metrics: []
related_tips:
  - "use-int8-for-safer-compression"
  - "measure-kv-cache-hit-rate"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
source_url: "https://docs.vllm.ai/en/latest/features/quantization/quantized_kvcache"
enrichment_notes: "Checked 2026-12-26: vLLM Quantized KV Cache docs and JarvisLabs FP8/NVFP4 benchmark (https://jarvislabs.ai/blog/kv-cache-quantization-fp8-nvfp4): about 1.9x KV capacity, small long-context changes on Qwen, some Gemma risk; kernel/setup matters. Not locally run."
---

## What & Why

A long-context server can run out of KV-cache memory before it runs out of weights memory. FP8 KV cache stores keys and values in eight-bit floats, reducing per-token cache size and allowing more context or concurrent sequences. vLLM accepts `--kv-cache-dtype fp8` and supports per-tensor or per-attention-head scaling. The memory win has quality and speed conditions: default scales are 1.0 unless calibrated, models with head dimension 256 showed slower prefill in the vLLM FP8 KV-cache post, and hybrid sliding-window models benefit from skipping those layers. Treat this as an optimisation to evaluate on your workload, not a default.

## Before / After

**Before:** `--kv-cache-dtype auto` runs KV cache in the model dtype. A 128k-context request plus concurrent traffic fills the GPU block pool and starts queueing or preempting requests.

**After:** test `--kv-cache-dtype fp8` with calibration on your serving data, and on hybrid models skip sliding-window layers when supported. Measure task quality on long prompts and TTFT/ITL before enabling it for all traffic.

```bash
# Baseline vs FP8 KV-cache experiment
vllm serve Qwen/Qwen3-8B-Instruct \
  --max-model-len 32768 \
  --kv-cache-dtype fp8
```

## Implementation

For models with sliding-window layers, the vLLM post shows `--kv-cache-dtype-skip-layers sliding_window` as the recommended variant. For production, follow the docs' calibration path with `llm-compressor` and a dataset that matches your prompts.

## Gotchas

- Calibration data that does not match production lengths or domains can shift quality; include long, short, and representative prompts.
- FP8 KV cache reduces memory, not attention compute. A compute-bound decode workload can see small or negative speedups.
- Backend support depends on GPU and attention implementation; per-head scaling is documented only with FlashAttention plus calibration.
- KV-cache quantisation is separate from weight quantisation. You can run an FP8 KV cache on a BF16 model.

## When NOT to Apply

- KV-cache memory is not limiting and requests already meet TTFT and ITL targets.
- The model's attention implementation or GPU does not support FP8 KV cache in your vLLM version.
- Strict output-parity requirements where any change in logits needs a new evaluation and rollout plan.

## Verification

Run a long-context quality set and a mixed-length latency test at the same concurrency. Compare answer accuracy or task score, TTFT, ITL, and `vllm:kv_cache_usage_perc` against the auto baseline. Repeat with and without calibration and on a shorter context; enable only if quality stays within your tolerance and memory or throughput improves.
