---
id: "alert-on-reasoning-traces-truncated-before-the-answer"
title: "Flag Reasoning Traces Truncated Before the Answer"
category: "inference-optimization"
tags:
  - inference
  - reasoning
  - quantization
  - evaluation
difficulty: "intermediate"
impact: "high"
time_to_implement: "30 minutes"
phase: inference-and-serving
effort: minutes
estimated_time: "~30 minutes"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - reasoning-models
  - quantized-serving
  - token-budget-alerts
gotchas:
  - "Some APIs hide reasoning tokens or never expose an answer delimiter; confirm what your provider returns before relying on delimiter detection."
  - "A larger-output retry can double cost and still fail if the model keeps reflecting; cap retries and compare against a non-quantized route."
  - "Hard-capping reflection can remove legitimate self-correction, so track task accuracy alongside the truncation rate."
source_url: https://arxiv.org/abs/2612.24291
related_tips:
  - set-max-tokens-to-bound-tail-latency-and-cost
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Read arXiv:2612.24291 (ConciseQuant, posted 2026-12-15) on 2026-12-28: abs page and abstract checked. MATH-500 Qwen3.5-9B results are author-reported; no hands-on run."
---
## What & Why

A quantized reasoning model can spend its whole generation budget on reflection and stop before closing the thinking section, so the response contains no final answer. The ConciseQuant paper (arXiv:2612.24291, posted 2026-12-15) reports that on Qwen3.5-9B W4A4 with MATH-500 under a 10,000-token budget, 78% of its net strict-accuracy gain came from converting truncated, unfinished traces into completed correct answers. If your logs record only "wrong answer", you miss this serving failure and may blame model quality instead of the token budget.

## Before / After

**Before:**

```json
{"finish_reason": "length", "strict_correct": false}
```

**After:**

```json
{"finish_reason": "length", "answer_delimiter_seen": false,
 "output_tokens": 10000, "truncated_before_answer": true}
```

## Implementation

Inspect each response for the provider's answer delimiter or final-answer channel. Flag a response when `finish_reason` is `length` and the delimiter is absent. Emit a metric such as `truncated_before_answer_rate` and a structured log field. Alert when the rate crosses a baseline threshold. For flagged requests, test a bounded retry with a larger answer allowance or a fallback route, then measure whether strict accuracy improves enough to pay for the extra tokens.

## Gotchas

- Hidden reasoning tokens or provider-specific fields can make a normal response look delimiter-less; validate on known-good samples first.
- Retrying every truncation can multiply spend; cap retries and compare the retry route on a fixed evaluation set.
- A shared output cap can trade answer completion for reflection; do not assume a larger cap is free or that shorter reflection is always better.

## When NOT to Apply

- Non-reasoning models, or providers that do not expose reasoning tokens or an answer delimiter.
- Workloads where an empty or partial final answer is an accepted outcome, such as deliberately bounded classification.

## Verification

Replay a fixed evaluation batch before and after changing the token allowance or routing. Compare `truncated_before_answer_rate`, strict final-answer accuracy, mean output tokens, and total tokens per solved problem. The paper reports 48.2% to 56.4% strict accuracy and 19.1% fewer tokens per solved problem for its offline PTQ method; a configuration change alone is not expected to reproduce that result.

---
*Last reviewed: 2026-12-28 by repo-maintainer*
