---
id: "validate-serving-simulator-against-fused-kernel-latency-before-capacity-planning"
title: "Validate a Serving Simulator Against Fused Kernel Latency Before Capacity Planning"
category: "latency-optimization"
tags:
  - inference
  - efficiency
  - caching
  - evaluation
difficulty: "advanced"
impact: "medium"
time_to_implement: "4 hours"
phase: inference-and-serving
effort: hours
estimated_time: "~4 hours"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - capacity-planning
  - serving-configuration
  - kv-cache
gotchas:
  - "Operator-level latency sums can miss CUDA graph fusion and cross-tier KV movement, so a simulator can rank configurations differently from the real engine."
  - "A simulator calibrated on one GPU or kernel version may drift after engine upgrades; re-check on a sample workload before each reservation."
  - "The TierSim simulator was described as planned for release after publication, so do not assume a runnable package is available from the abstract alone."
source_url: https://arxiv.org/abs/2612.22271
related_tips:
  - replay-captured-traces-to-size-serving-capacity
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Read arXiv:2612.22271 (TierSim / Plan Before You Deploy, posted 2026-12-14) on 2026-12-28: abs page and abstract checked. Simulator release was described as planned; no hands-on simulation."
---
## What & Why

Serving settings for scheduling, parallelism, KV-cache management, and speculation interact, and empirical tuning can require long GPU reservations. Simulators are meant to make that search cheaper, but the TierSim paper (arXiv:2612.22271, posted 2026-12-14) argues that operator-level simulators add isolated operator latencies while production engines fuse kernels into CUDA graph launches. It also says coarse-grained simulators miss cross-tier KV data movement. A configuration ranked well by such a model may underperform in the real serving loop.

## Before / After

**Before:**

```text
Pick a serving configuration by summing isolated kernel latencies.
Reserve the cluster and benchmark the chosen configuration.
```

**After:**

```text
Capture fused-launch traces from your engine on representative shapes.
Compare simulator step latency with measured latency; accept only within your error bound.
Run a short validation replay on the chosen configuration before reserving capacity.
```

## Implementation

Collect a workload trace that covers prompt lengths, output lengths, concurrency, and KV-cache pressure. Record engine launch timelines that include fused kernels, not separate operator timings. Replay the trace through the candidate simulator and compare simulated step, TTFT, and tail latency against a short measurement on the target hardware. If the error is large, reject the simulator ranking for this deployment or tune it before using it to choose scheduling, parallelism, KV tiers, or speculative decoding.

## Gotchas

- A model that ignores cache-block migration or CUDA graph recapture can misprice KV-cache choices.
- Fused-launch shapes change with batch size; a simulator validated only on one shape may fail at production concurrency.
- Do not treat the paper's planned simulator as an available package until the authors publish it.

## When NOT to Apply

- A single-GPU deployment where a short direct benchmark is cheaper than building trace calibration.
- You already measure the exact workload on the target cluster and do not need a simulator.

## Verification

Hold out a workload trace from configuration search. Report prediction error for step latency, TTFT, and P99 TTFT, and check whether the simulator's top configuration still wins in a short real run. Treat a configuration as unproven until those two checks agree.

---
*Last reviewed: 2026-12-28 by repo-maintainer*
