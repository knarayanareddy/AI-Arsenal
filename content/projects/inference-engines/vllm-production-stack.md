---
id: vllm-production-stack
name: vLLM Production Stack
version_tracked: null
artifact_type: platform
category: llms
subcategory: platforms
description: "Reference Kubernetes deployment stack for vLLM with a KV-cache-aware router, LMCache offloading, Prometheus/Grafana metrics, and Helm charts"
github_url: "https://github.com/vllm-project/production-stack"
license: Apache-2.0
primary_language: Other
org_or_maintainer: vLLM project
tags: [inference, kubernetes, routing, caching, self-hosted]
maturity: beta
cost_model: open-source
github_stars: 2784
github_stars_last_30d: 5
trending_score: 30
last_commit: "2026-11-07"
docs_url: "https://docs.vllm.ai/projects/production-stack"
demo_url: null
paper_url: null
paper_id: null
phase: inference-engine
domain: [language, general-purpose]
relation_to_stack: [deploy-as-is, build-on-top]
health_signals: [org-backed, community-driven]
ecosystem_role:
  - "The vLLM project's reference Kubernetes topology for multi-replica serving, joining vLLM engines, a cache-aware request router, LMCache offload, Helm charts, and Prometheus/Grafana dashboards."
best_for:
  - "You already run vLLM on Kubernetes with GPUs and need a concrete Helm-based starting point for multiple replicas, routing, and metrics."
  - "You want to route requests by session or routing key so repeated prompts reuse KV cache on the same backend."
  - "You are evaluating KV-cache offloading through LMCache and want the stack's tutorial configuration rather than assembling it yourself."
avoid_if:
  - "You run a single vLLM process on one machine; Helm, Kubernetes, and an extra router add operations without a scheduling problem to solve."
  - "You need autoscaling or disaggregated prefill in production today; the README lists both as roadmap items rather than finished features."
  - "You do not have GPU-capable Kubernetes, Prometheus, and Helm operational experience; the stack assumes all three."
upstream_dependencies: [vllm]
downstream_consumers: []
alternatives: [llm-d, aibrix, dynamo]
integrates_with: [vllm, lmcache]
corresponding_tool_entry: null
added_date: "2026-12-26"
added_by: repo-maintainer
buzz_sources: []
featured: false
status: active
enrichment_status: reviewed
last_reviewed: '2026-12-26'
reviewed_by: ai-assisted
enrichment_notes: "Reviewed 2026-12-26. Official repo/docs (Apache-2.0; 2,779 stars; pushed 2026-11-07) and Todea six-way Kubernetes routing benchmark (https://todea.co.kr/en/blog/inference-routing-benchmark). Confirms Helm deployment, router, Prometheus/Grafana and LMCache integration; prefixaware mode favored reuse but ignored load in that test. No cluster run."
---

## Overview

vLLM Production Stack is the vLLM project's reference system for deploying vLLM on Kubernetes. It packages vLLM serving engines, a request router, a Prometheus and Grafana observability stack, and Helm charts into a reproducible topology. The README also walks through optional LMCache configuration for KV-cache offloading and lists autoscaling and disaggregated prefill as roadmap work.

## Why it's in the Arsenal

Once a team moves past one GPU and one vLLM process, the hard questions become routing, cache locality, metrics, and upgrade consistency across replicas. Production Stack answers those with an opinionated reference deployment instead of a new engine. It sits beside llm-d and AIBrix as Kubernetes-level serving projects, but its distinguishing feature is that it is the vLLM project's own baseline: fewer translation layers when your model already runs on vLLM. It is a better fit for platform teams than for application developers running a laptop demo.

## Architecture

The stack is installed through Helm and contains three main parts. vLLM serving engines run the models; a request router forwards calls to backends using routing keys or session identifiers so that related requests can reuse KV cache; and Prometheus plus Grafana collect and display engine and request metrics. The README also provides tutorials for adding LMCache KV-cache offloading and shows a Grafana dashboard with healthy instances, latency distribution, time-to-first-token, running and pending requests, GPU KV usage, and KV cache hit rate. The deployed service exposes the same OpenAI-compatible API as vLLM.

## Ecosystem Position

Production Stack overlaps with [llm-d](./llm-d.md) and [AIBrix](./aibrix.md), which also add routing, scheduling, and Kubernetes deployment around vLLM or compatible engines, and with [Dynamo](./dynamo.md) for distributed serving. It complements [vLLM](./vllm.md) and [LMCache](../../tools/serving-and-deployment/lmcache.md), using both directly. Compared with a plain vLLM Deployment, it adds a router and dashboards but also more moving parts. Teams that do not need cache-aware routing can compare it with a minimal vLLM StatefulSet before adopting the full chart.

## Getting Started

Prerequisites are a running Kubernetes cluster with GPUs, Helm, and enough storage for model weights. The README's minimal path clones the repository and installs the chart with a tutorial values file:

```bash
git clone https://github.com/vllm-project/production-stack.git
cd production-stack
helm repo add vllm https://vllm-project.github.io/production-stack
helm install vllm vllm/vllm-stack -f tutorials/assets/values-01-minimal-example.yaml
```

Follow the repository's tutorials to validate the installation and send a request, then adjust `helm/values.yaml` for model, replica, and routing settings.

## Key Use Cases

1. **First multi-replica vLLM deployment**: use the Helm chart and minimal tutorial as a baseline, then benchmark your own traffic against a single-replica deployment.
2. **KV-cache-aware routing**: send requests with a session or routing key so repeated prompts are likely to hit the same backend.
3. **Cache-offload evaluation**: enable the LMCache tutorial to test whether GPU memory pressure falls enough to justify the offload path.
4. **Platform observability**: import the Grafana dashboard and use TTFT, queue, and KV-hit metrics to decide whether to scale replicas.

## Strengths

- Maintained in the vLLM project, so router, engine, and chart versions are intended to work together.
- Ships a complete reference topology with vLLM engines, routing, LMCache tutorials, Helm values, and Prometheus/Grafana dashboards.
- The router supports session and routing-key affinity, which addresses cache reuse rather than only round-robin load balancing.
- Documentation is versioned alongside vLLM and includes step-by-step deployment tutorials.

## Limitations

- Autoscaling based on vLLM metrics and disaggregated prefill are listed as roadmap items, so do not plan a production rollout that assumes they already exist in the chart.
- The stack assumes Kubernetes, GPU operators, Helm, Prometheus, and Grafana expertise; the operational surface is much larger than a single vLLM server.
- The repository's latest push was 2026-11-07, over a month before this review; confirm chart compatibility with your vLLM version before upgrading either side.
- The README and tutorials are the primary operational documentation; there is no claim of a managed control plane or vendor support.
- The router and cache-affinity design need testing under skewed request mixes, because uneven sessions can overload one backend.

## Relation to the Arsenal

vLLM Production Stack is the cluster-deployment layer for [vLLM](./vllm.md), alongside [llm-d](./llm-d.md) and [AIBrix](./aibrix.md). It uses [LMCache](../../tools/serving-and-deployment/lmcache.md) for optional KV-cache offloading and should be evaluated with [LiteLLM](../../tools/serving-and-deployment/litellm.md) or another gateway if applications need multi-provider routing above the cluster.

## Resources

- [GitHub repository](https://github.com/vllm-project/production-stack)
- [Production Stack documentation](https://docs.vllm.ai/projects/production-stack)
- [LMCache project](https://github.com/LMCache/LMCache)

---
*Last reviewed: 2026-12-26 by @repo-maintainer — draft; source documents fetched 2026-12-26.*
