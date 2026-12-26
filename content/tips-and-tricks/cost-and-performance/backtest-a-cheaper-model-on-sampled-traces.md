---
id: backtest-a-cheaper-model-on-sampled-traces
title: "Test a Cheaper Model on Sampled Production Traces First"
category: "cost-reduction"
tags:
  - evaluation
  - llm
  - efficiency
difficulty: "intermediate"
impact: "high"
time_to_implement: "2-3 hours"
phase: "cost-and-performance"
effort: hours
estimated_time: "~2-3 hours"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - production-llm-systems
gotchas:
  - "Replay tools against production side effects can send duplicate emails or create duplicate orders; point the backtest at sandboxed tools or recorded tool fixtures."
  - "Sampling only successful or recent traces biases the result. Include failures, edge-case features, and the traffic segments you plan to route to the cheaper model."
metrics: []
source_url: "https://langfuse.com/docs/evaluation/experiments/datasets"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: Langfuse datasets docs for experiment/benchmark runs. Independent: RouteLLM paper https://arxiv.org/abs/2406.18665 confirms routing queries to cheaper models using preference data. Cost-routing pattern; no hands-on run."
---

## What & Why

Switching to a cheaper model because its price per token is lower can increase total cost if it needs more retries, longer prompts, or human correction. Before routing a feature to a cheaper model, replay a stratified sample of real production traces against the candidate under the same tools and prompts. Compare quality, tokens, latency, and cost per successful outcome. Langfuse's datasets docs describe the experiment structure for testing LLM applications; production traces supply the input distribution.

## Before / After

**Before:** A price sheet shows a cheaper model, so routing changes for all users. A week later, support escalations rise because one feature now fails structured extraction on complex inputs.

**After:** A sample of 150 traces across features and risk tiers is frozen into a dataset. The candidate runs with sandboxed tools and the same rubric; only the feature slice whose quality holds moves, behind a canary.

## Implementation

Freeze inputs, expected context, and fixture tool outputs. Run the current and candidate models through the same harness, then compare pass rate and cost per successful task.

```python
import json

def replay(dataset, model, run_model, judge):
    rows = []
    for item in dataset:
        out = run_model(model=model, messages=item["messages"], tools=item["fixture_tools"])
        verdict = judge(item["rubric"], item["expected"], out)
        rows.append({
            "trace_id": item["trace_id"], "feature": item["feature"],
            "model": model, "passed": verdict.passed,
            "input_tokens": out.usage.input_tokens,
            "output_tokens": out.usage.output_tokens,
            "cost_usd": out.cost_usd, "latency_ms": out.latency_ms,
        })
    return rows

# Report pass rate and cost per passed example by feature, not only overall.
```

Route the cheapest model that clears the quality bar for each feature, and keep the current model as fallback. Use a small canary with a kill switch for online traffic.

## Gotchas

- Redact or restrict personal data before exporting production traces into an evaluation dataset.
- Compare models with the same rubric and judge version, and spot-check judge calls against human labels; a judge that prefers verbose answers can favor one model.
- Prompt caching and batch discounts change effective cost. Measure the actual billed mix rather than comparing list prices.

## When NOT to Apply

- If trace retention is prohibited or unavailable, build a smaller synthetic and golden dataset instead of replaying production traffic.
- A workload with tiny spend where the evaluation effort and judge calls cost more than expected savings does not need a full backtest.

## Verification

Report pass rate, cost per successful task, and p95 latency by feature for the current and candidate models on the same frozen sample. Only route a feature after a human reviews a sample of disagreements and a canary shows no regression. Community-reported practice; no controlled routing experiment was run.
