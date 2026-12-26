---
id: "tune-chunked-prefill-budget"
title: "Tune Chunked Prefill with max_num_batched_tokens"
category: "inference-optimization"
tags:
  - "inference"
  - "batching"
  - "self-hosted"
difficulty: "intermediate"
impact: "high"
time_to_implement: "20 minutes"
phase: "inference-and-serving"
effort: "minutes"
estimated_time: "~20 minutes"
reversible: true
verification_status: community-reported
verified_by: "community-reported (official documentation checked 2026-12-26)"
applies_to:
  - "vllm-serving"
  - "long-prompt-workloads"
gotchas:
  - "Disabling chunked prefill while max_num_batched_tokens is below max_model_len can crash the server at startup."
  - "A budget that is too small raises TTFT because a long prompt needs many scheduling iterations; a budget that is too large raises inter-token latency because prefills delay decode requests."
metrics: []
related_tips:
  - "tune-batch-size-against-tail-latency"
  - "benchmark-with-real-context-lengths"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
source_url: "https://docs.vllm.ai/en/latest/configuration/optimization.html"
enrichment_notes: "Checked 2026-12-26: vLLM Optimization and Tuning docs and Sarathi-Serve paper (https://arxiv.org/abs/2403.02310): chunked prefill defaults, decode priority, max_num_batched_tokens tradeoff, disabled-mode constraint. No hands-on benchmark."
---

## What & Why

In vLLM V1, chunked prefill is enabled by default when supported, and the scheduler uses `max_num_batched_tokens` as the token budget for each iteration. Pending decode requests are scheduled first; a prefill that does not fit in the remaining budget is split into chunks. The budget therefore decides how much a long prompt can delay active streams. The vLLM docs state that smaller values such as 2048 improve inter-token latency (ITL), higher values improve time to first token (TTFT), and values above 8192 are recommended for throughput on smaller models and large GPUs.

## Before / After

**Before:** a 30k-token prompt arrives while decodes are streaming, and the server has a budget as large as `max_model_len` (32k). The whole prompt is processed as one prefill, so decode tokens pause until that work finishes.

**After:** set `--max-num-batched-tokens 2048` on a latency-sensitive deployment. The 30k-token prompt is processed in roughly fifteen chunks, leaving room to interleave decode work between them. TTFT rises, but streaming streams keep moving.

## Implementation

Pick the target first: TTFT for interactive prompts, or ITL for live chat and streaming. Start from the documented tradeoff and test at production concurrency.

```bash
# ITL-oriented: chunk large prefills so decodes keep running
vllm serve Qwen/Qwen3-8B-Instruct \
  --max-model-len 32768 \
  --max-num-batched-tokens 2048

# TTFT/throughput-oriented for smaller models on large GPUs
vllm serve Qwen/Qwen3-8B-Instruct \
  --max-model-len 32768 \
  --max-num-batched-tokens 16384
```

Do not disable chunked prefill unless the budget is greater than `max_model_len`; the vLLM docs warn that startup can fail when a disabled budget is below the model length.

## Gotchas

- The budget is a global scheduling limit, so a value tuned for short chat hurts long-document prompts, and the reverse is also true.
- If requests queue because KV-cache space is exhausted, changing the token budget does not fix admission; check waiting-request and KV-usage metrics.

## When NOT to Apply

- Offline batch scoring where no one watches streaming latency and maximum throughput matters more.
- Workloads whose prompts always fit comfortably inside a small budget, where this flag adds little.

## Verification

Run a replay or load test with the production prompt-length mix at target concurrency. Compare p50/p95 TTFT and p95 ITL at two budgets while holding arrival rate and model fixed. Pick the largest ITL within the streaming SLO that still gives acceptable TTFT; alert if longer prompts make queue depth climb.
