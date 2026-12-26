---
id: "separate-prefill-and-decode-pools"
title: "Separate Prefill and Decode Pools with Disaggregated Serving"
category: "inference-optimization"
tags:
  - "inference"
  - "self-hosted"
  - "batching"
difficulty: "advanced"
impact: "high"
time_to_implement: "half a day"
phase: "inference-and-serving"
effort: "day"
estimated_time: "~half a day"
reversible: true
verification_status: community-reported
verified_by: "community-reported (official documentation checked 2026-12-26)"
applies_to:
  - "vllm-serving"
  - "multi-gpu-deployments"
gotchas:
  - "Disaggregated prefill does not improve throughput by itself, so adding it to a throughput-bound cluster can raise cost without raising tokens per second."
  - "If the prefill and decode pools are sized for different arrival rates, one tier becomes the queue and tail ITL rises again; monitor KV-transfer failures and queueing separately."
metrics: []
related_tips:
  - "tune-chunked-prefill-budget"
  - "set-shutdown-timeout-to-drain-streams"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
source_url: "https://docs.vllm.ai/en/latest/usage/disagg_prefill.html"
enrichment_notes: "Checked vLLM Disaggregated Prefilling docs (experimental) on 2026-12-26: split instances, independent TTFT/ITL tuning, tail ITL control, no throughput gain. Independent DistServe paper (https://arxiv.org/abs/2401.09670) evaluates prefill/decode disaggregation. No hands-on run."
---

## What & Why

A single vLLM instance runs prompt prefill and token decode in the same scheduler. Long prompts can create prefill jobs that run while other requests are decoding, which raises tail inter-token latency (ITL). Disaggregated prefill puts prefill and decode in separate vLLM instances and transfers KV cache between them. The vLLM docs list two reasons for this: tune TTFT and ITL with different parallel strategies, and control tail ITL. Chunked prefill can also reduce that interference, but the docs say the right chunk size is hard to predict, while disaggregation is a more reliable way to control tail ITL.

## Before / After

**Before:** one `vllm serve` process on GPUs 0-1 handles both phases. A burst of 30k-token prompts causes active chat streams to stall while prefills run, even though average throughput is stable.

**After:** a prefiller instance and a decoder instance run on separate GPUs, with a proxy in front. The proxy sends new prompts to the prefiller and forwards the request plus KV state to the decoder. The decoder only schedules decode work, so long prompts no longer sit in its batch.

```text
Prefiller:  --kv-transfer-config '{"kv_connector":"NixlConnector","kv_role":"kv_producer"}'
Decoder:    --kv-transfer-config '{"kv_connector":"NixlConnector","kv_role":"kv_consumer"}'
Proxy:      routes each request through prefiller -> decoder
```

The docs use these NixlConnector roles in the disaggregated-prefill guide. Check the guide for the exact proxy and network setup for your vLLM version.

## Implementation

Start from the official disaggregated serving example. Size each pool from measured work: prefill is compute-bound; decode is memory-bound. Keep KV-transfer traffic on a fast network. Canary a small traffic share, watch TTFT and ITL separately, then move the route.

## Gotchas

- This feature is marked experimental, and connector flags or proxy code can change between releases.
- KV cache transfer adds a network dependency; slow or failing transfers show up as timeouts or stalled requests.
- Disaggregation does not raise throughput. If your goal is tokens per second, tune the single engine first.

## When NOT to Apply

- Single-GPU deployments with no fast interconnect for KV transfer.
- Throughput-only batch workloads where tail ITL has no user.

## Verification

Run a mixed workload with short chat prompts and long documents. Compare p95 TTFT and p95 ITL against the single-instance baseline at the same request rate. Confirm that transfer failures and retries stay at zero, and watch whether either pool reaches its queue limit during peak load.
