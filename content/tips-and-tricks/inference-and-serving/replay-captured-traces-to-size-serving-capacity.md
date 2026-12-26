---
id: replay-captured-traces-to-size-serving-capacity
title: Replay Captured Traces to Size Serving Capacity
category: inference-optimization
tags:
  - inference
  - efficiency
  - agents
  - benchmark
difficulty: advanced
impact: high
time_to_implement: 1 day
phase: inference-and-serving
effort: day
estimated_time: ~1 day
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - llm-serving
  - capacity-planning
  - agent-workloads
gotchas:
  - Captured traces cover only traffic that already happened; a new workflow can have a different turn count and token shape
  - Replay must not trigger real side effects such as payments, emails, or file writes; mock tool responses instead
  - Traces contain user data, so redact prompts and outputs before sharing them with capacity planning
  - Replay load is not identical to live traffic when tools introduce variable latency and retries
source_url: https://arxiv.org/abs/2611.25905
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the linked third-party source; guidance and gotchas checked against its text. No independent reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## What & Why

Capacity tests built from public or synthetic traces miss the shape of real agent sessions. A 2026 paper on deployment for agentic workloads found that replaying captured sessions reproduced per-session load: at the 95th percentile, replay stayed within 1.18 times the recorded input tokens, while live reruns reached 4.98 times. Replay gives a repeatable load without the variance of running the agent live against changing tools.

## Before / After

**Before:** A serving team load-tests with a generic chat trace. Four mixture-of-experts models sized with an optimal-concurrency estimate reach about half the optimal concurrency and about 60% of the throughput on captured workloads compared with public traces.

**After:** The team replays a set of recorded production sessions, with tool responses mocked, and sweeps concurrency. It measures input tokens, output tokens, cache behavior, and timeouts, then validates the result against a short live run.

## Implementation

Capture session ID, ordered model calls, prompt and output token counts, tool timing, and arrival rate. Redact content before storing. Replay in a load generator that preserves per-session ordering and between-call delays. Run a live sample beside replay to check the gap. Sweep load regimes, including KV-cache pressure, and record timeout and failure counts next to throughput.

## Gotchas

- Captured traces represent only paths already seen in production.
- Replaying tool calls against live systems can duplicate side effects; use recorded responses.
- A small trace set can be repeatable while still missing a rare but expensive workload family.

## When NOT to Apply

- Before launch, when no production traffic exists; use production-shaped synthetic sessions and profile them.
- The serving stack serves only single-turn requests with no tools or multi-step behavior; a simpler benchmark may suffice.

## Verification

Compare p95 input tokens per session for replay and a short live run. Compare predicted concurrency and throughput with observed values under the same workload. Check that the trace set covers your main task types and tool paths.
Source: https://arxiv.org/abs/2611.25905
