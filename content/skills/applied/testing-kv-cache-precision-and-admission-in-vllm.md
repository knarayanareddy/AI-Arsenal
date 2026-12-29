---
id: testing-kv-cache-precision-and-admission-in-vllm
title: "Testing KV Cache Precision and Admission Before a vLLM Upgrade"
entry_type: guide
section: skills
description: "Measure KV cache precision and scheduler admission together; extra cache memory can slow serving when requests are admitted without room for their outputs"
tags:
  - inference
  - efficiency
  - quantization
  - attention
  - caching
related_entries:
  - inference-optimization
  - quantization
  - choose-quantization-strategy
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
status: active
enrichment_status: draft
enrichment_notes: "Draft 2026-12-28. Primary sources: vLLM v0.36.0 release notes (2026-12-25) and vllm-project/vllm issue #77219 (opened 2026-12-23; measurements on vLLM 0.31.0). Read both pages; no GPU benchmark run. Issue findings are from an older version and are not presented as a v0.36 fix."
---

## Overview

KV cache changes look like free capacity, but the scheduler decides whether that capacity becomes completed work. vLLM v0.36.0, published 2026-12-25, adds native FP8-KV attention on Hopper SM90 through FlashAttention 4, an NVFP4 KV cache for full-attention layers paired with FP8 for sliding-window layers, and KV cache sizing warmup writing to the null block. A separate issue opened on 2026-12-23, #77219, shows the admission side: on vLLM 0.31.0 an extra 0.4 GiB of KV cache made serving 3.68% slower on an A10G because the scheduler admitted requests whose outputs did not fit, causing 44 preemptions per run instead of 4. Pairing the memory saving with output reservation at admission turned the same memory into a 1.49% speedup with zero preemptions.

## Why It's in the Arsenal

[Inference Optimization](../core-concepts/inference-optimization.md) explains KV cache and batching; [Choosing a Quantization Strategy](../../architectures/serving-patterns/choose-quantization-strategy.md) compares precision options. This guide adds the missing operational step: test memory capacity and admission policy as one change, and measure preemptions rather than assuming more KV blocks mean higher throughput. It is relevant whenever you enable FP8 or NVFP4 KV cache, change `gpu_memory_utilization`, or turn off a memory estimate.

## Key Features

- vLLM v0.36.0 adds native FP8-KV attention on Hopper SM90 through FlashAttention 4 (PR #63139) and NVFP4 KV for full attention with FP8 for sliding-window layers (PR #69031).
- The release also adds the `--attention-backend CAKE` option, KV cache sizing warmup writing to the null block (#72725, #75342), and several KV offloading and connector changes.
- The v0.36.0 release notes warn that Hopper SM90 with FP8 KV cache (`head_dim` in `{64, 96, 128, 192, 256}`) may trigger a one-time CuTeDSL JIT compilation on the first prefix-cached prefill.
- Issue #77219 measured Llama-3.1-8B-Instruct in bf16 on vLLM 0.31.0, on an A10G with 156 requests of 2,048 prompt tokens and 64 output tokens, submitted at once, greedy, prefix caching off, median of nine timings.
- In that issue, stock vLLM ran 13 requests at once with 4 preemptions per run; turning off the CUDA graph estimate gave 30,976 tokens of KV cache, 15 running requests, 44 preemptions, and +3.68% time versus stock.
- Adding output reservation at admission changed the same configuration to 14 running requests, 0 preemptions, and −1.49% time; adding faster decode kernels reached −4.09%. Across L4, L40S, RTX PRO 4500, and A10G, the issue reports −4.09% to −8.14% versus stock and 48–56 preemptions per run reduced to zero.

## Architecture / How It Works

A request is admitted when the scheduler can allocate KV blocks for the prompt and, under a reservation policy, for the output tokens it may generate. Every running request's KV grows as decoding proceeds. If memory is freed without reserving room for outputs, the scheduler can admit one more prompt, then discover that completed outputs no longer fit and preempt requests to make room. Preemption forces recomputation or swapping and can increase latency even though the cache holds more tokens. Issue #77219 describes the arithmetic: 30,976 tokens held the prompts of 15 requests (30,720 tokens) but not their outputs (31,680 tokens). Its proposed fix is to reserve `prompt + max_tokens` at admission (referencing PR #66680) and to enable that reservation together with the memory saving.

The same pattern applies beyond that env variable. Any change that increases usable KV capacity — a different KV dtype, a larger `gpu_memory_utilization`, an offload connector, or a new attention backend — can raise concurrency past the point where outputs fit. Measure the scheduler outcome, not just the reported KV token count.

## Getting Started

Install a candidate release in an isolated environment and keep a stock baseline:

```bash
pip install vllm
```

Then build a repeatable comparison rather than copying one environment variable from the issue:

1. Pin model, dtype, prompt length, output length, request count, prefix caching, and sampling settings.
2. Run the stock configuration and the candidate KV-precision or memory configuration on the same GPU with the same workload. Lock clocks when possible.
3. Record KV tokens, maximum running requests, preemptions per run, scheduler steps, TTFT, output throughput, and p95 latency.
4. If the candidate raises preemptions, test an admission reservation pair: admit only when the prompt and expected output fit alongside running requests' future outputs. Do not assume every workload supports the same `max_tokens` bound.
5. Test the Hopper FP8 KV path separately for first-prefill JIT delay; warm up if needed and report cold-start latency.
6. Compare quality on a small task set when changing KV precision; capacity and throughput results do not establish that accuracy is unchanged.

## Use Cases

1. **Long-context serving:** increase KV capacity without creating a preemption cliff when concurrent prompts near the limit.
2. **Hopper migration:** evaluate native FP8 KV with FlashAttention 4 against the existing cache format, including first-prefill warmup.
3. **Mixed sliding-window models:** test NVFP4 full-attention plus FP8 sliding-window KV, measuring both throughput and quality.
4. **Scheduler tuning:** verify that a memory-saving flag or larger KV budget actually improves completed requests per second.

## Strengths

The issue gives a clear, reproducible counterexample showing why capacity alone is not a throughput result. It reports preemptions, steps, and timing across four GPUs, not only one aggregate speedup. The release notes identify the exact KV cache changes and the Hopper JIT caveat, so the test plan can target the affected configurations.

## Limitations / When NOT to Use

Issue #77219 uses vLLM 0.31.0, an older release, and a single Llama-3.1-8B bf16 model; its numbers should not be assumed to carry to v0.36.0. The issue was open and labelled backlog when checked on 2026-12-28; it is evidence of a failure mode, not proof of a shipped v0.36 fix. The release notes are first-party vendor material and do not report neutral accuracy results for FP8 or NVFP4 KV. The issue's GPU set excludes newer Hopper and Blackwell parts, and its 2,048-token prompt is much shorter than some production contexts. If your workload is latency-sensitive rather than capacity-bound, or your model leaves output-length prediction too uncertain, a more conservative admission bound or a smaller KV dtype improvement may be safer.

## Integration Patterns

Use [Choosing a Quantization Strategy](../../architectures/serving-patterns/choose-quantization-strategy.md) to frame FP8 and NVFP4 tradeoffs and [Inference Optimization](../core-concepts/inference-optimization.md) for KV cache basics. For a worked day-0 serving configuration with specific KV layouts, read [Serving Looped, Sparse Models with vLLM](./serving-looped-sparse-models-with-vllm.md). Pair any serving change with output-quality checks from [Evals in Production](./evals-in-production.md) so a faster configuration is not accepted without an accuracy check.

## Resources

- [vLLM v0.36.0 release](https://github.com/vllm-project/vllm/releases/tag/v0.36.0) — published 2026-12-25.
- [vLLM issue #77219: Pair more KV cache with output reservation at admission](https://github.com/vllm-project/vllm/issues/77219) — opened 2026-12-23.
- [Inference Optimization](../core-concepts/inference-optimization.md)
- [Choosing a Quantization Strategy](../../architectures/serving-patterns/choose-quantization-strategy.md)
- [Quantization](../core-concepts/quantization.md)

## Buzz & Reception

vLLM v0.36.0 was published on 2026-12-25 with 1,055 commits from 427 contributors, according to the release notes. Issue #77219 was opened on 2026-12-23. No independent verification of the issue's configuration on v0.36.0 was identified when checked on 2026-12-28.

---
*Last reviewed: 2026-12-28 by @repo-maintainer*
