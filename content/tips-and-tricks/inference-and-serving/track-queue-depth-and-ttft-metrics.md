---
id: "track-queue-depth-and-ttft-metrics"
title: "Track Queue Depth and TTFT in Prometheus"
category: "debugging-llm-apps"
tags:
  - "monitoring"
  - "inference"
  - "observability"
difficulty: "intermediate"
impact: "high"
time_to_implement: "45 minutes"
phase: "inference-and-serving"
effort: "hours"
estimated_time: "~45 minutes"
reversible: true
verification_status: community-reported
verified_by: "community-reported (official documentation checked 2026-12-26)"
applies_to:
  - "vllm-serving"
  - "prometheus-monitoring"
gotchas:
  - "Averages hide the queue: track p95 or p99 TTFT and the waiting-request gauge together, because a growing queue can leave mean latency flat until it saturates."
  - "Scraping only one replica or dropping pod labels makes the waiting count look low while another replica is backed up; aggregate across every serving replica."
metrics: []
related_tips:
  - "measure-effective-task-completion-under-load"
  - "warm-up-model-servers-before-routing-traffic"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
source_url: "https://docs.vllm.ai/en/latest/design/metrics.html"
enrichment_notes: "Checked 2026-12-26: vLLM Metrics design page and Prometheus histogram docs (https://prometheus.io/docs/practices/histograms/): TTFT and inter-token latency histograms, waiting/running gauges, KV-cache usage; histogram quantiles approximate. No live Prometheus test."
---

## What & Why

GPU utilisation can look healthy while requests sit in the scheduler queue. vLLM exports Prometheus metrics that separate admission delay from generation: `vllm:num_requests_waiting`, `vllm:num_requests_running`, `vllm:kv_cache_usage_perc`, and histograms such as `vllm:time_to_first_token_seconds` and `vllm:inter_token_latency_seconds`. Watching waiting requests and tail TTFT shows saturation earlier than error rate or average latency. A rising waiting gauge means the engine cannot admit work fast enough; a rising TTFT histogram confirms users feel it.

## Before / After

**Before:** dashboards show GPU utilization near 90% and request success near 100%. During a traffic spike the queue grows, TTFT doubles, and the first alert fires only when clients time out.

**After:** the dashboard graphs waiting requests and p95 TTFT per model. A sustained non-zero waiting gauge or a TTFT SLO breach opens a page while requests are still slow but not failing.

```promql
# p95 time to first token over 5 minutes
histogram_quantile(0.95,
  sum by (le, model_name) (
    rate(vllm:time_to_first_token_seconds_bucket[5m])
  )
)

# Requests waiting for admission, summed across replicas
sum(vllm:num_requests_waiting)
```

## Implementation

Enable the Prometheus endpoint, scrape every vLLM replica, and keep a stable `model_name` label via `--served-model-name`. Add three panels: waiting requests, p95 TTFT, and `vllm:kv_cache_usage_perc`. Alert on sustained waiting above your admission threshold and on TTFT above the SLO for five minutes. Pair this with logs or per-request metrics when you need to separate queue time from prefill time.

## Gotchas

- Histogram quantiles aggregate badly across buckets without `sum by (le)`. Use the histogram query shape shown in the vLLM Grafana example.
- `vllm:num_requests_waiting` counts requests inside the engine scheduler; a gateway queue in front of the engine can be the real bottleneck.
- High-cardinality labels such as user or request IDs do not belong on these metrics; use traces for per-request data.
- Long prompts can raise TTFT without a large waiting queue. Inspect prompt-token histograms before adding replicas.

## When NOT to Apply

- Offline batch inference with no interactive latency SLO.
- Single-user local models where there is no meaningful queue and no Prometheus stack.
- Deployments that already monitor an external queue and TTFT at the gateway and do not need engine-level detail.

## Verification

Replay a production-shaped load with a deliberate spike. Confirm that the waiting gauge rises before client errors, that the TTFT quantile tracks client-observed first-token latency, and that the alert fires within the configured window. Compare the engine metric with a per-request timing log on a sample of calls.
