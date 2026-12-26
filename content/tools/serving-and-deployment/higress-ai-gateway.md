---
id: higress-ai-gateway
name: Higress AI Gateway
type: tool
job:
  - production-serving
  - deployment
  - orchestration
description: Open-source Envoy-based AI gateway for LLM APIs, MCP servers and Kubernetes inference workloads
url: https://higress.cn/en/
cost_model: open-source
pricing_detail: Apache-2.0 open-source edition is free to self-host; Alibaba Cloud sells a managed AI Gateway with serverless and Enterprise tiers.
tags:
  - inference
  - routing
  - guardrails
  - mcp
  - kubernetes
  - self-hosted
maturity: production
stack:
  - polyglot
free_tier: true
free_tier_limits: Open-source edition is free to self-host. Commercial managed service and enterprise features are separate paid offerings.
self_hostable: true
open_source: true
source_url: https://github.com/higress-group/higress
docs_url: https://higress.cn/en/docs/ai/quick-start
github_url: https://github.com/higress-group/higress
alternatives:
  - ai-gateway
  - apache-apisix-ai-gateway
  - kong-ai-gateway
  - litellm
integrates_with: []
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: A credible self-hosted option when a team already runs Kubernetes or Envoy and wants LLM, MCP and inference routing in one Apache-2.0 gateway; operating it still requires gateway skills.
status: active
phase: serving-and-deployment
audience:
  - production
  - prototype
best_when:
  - You want an Apache-2.0 gateway that proxies many LLM providers through one API and also hosts MCP servers for agents.
  - You run Kubernetes or Envoy and want Gateway API support, Wasm plugins and inference-pool routing in the same data plane.
  - You need token rate limiting, semantic caching or prompt safety checks without buying a managed AI gateway.
avoid_when:
  - You have no Kubernetes or Envoy operations capacity and want a fully managed endpoint with a vendor SLA.
  - You only need a single-provider API proxy and should not take on gateway configuration and plugin maintenance.
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: higress.cn/en docs; Apache-2.0, CNCF Sandbox. Independent: GatewayScore comparison (https://gatewayscore.com/compare/higress-vs-apache-apisix-ai-gateway) confirms broad provider support, caching, token quotas and PII masking, with plugin defaults needing audit. No hands-on test."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

Higress is an open-source, cloud-native API gateway with an AI Gateway mode for model APIs, MCP servers and Kubernetes inference workloads. The project is a CNCF Sandbox project, uses an Envoy-based data plane, and ships a Docker all-in-one quickstart. A commercial managed version exists on Alibaba Cloud, but the gateway itself is available under Apache-2.0.

## Why It's in the Arsenal

Most AI gateways either focus on hosted API routing or on Kubernetes ingress. Higress connects those jobs: it can convert and route requests for more than 100 LLM providers, host MCP servers, and apply Gateway API inference extensions to self-hosted model pools. For teams already using Envoy or Kubernetes, that reduces the number of data planes to operate.

## Key Features

- Unified protocol conversion and proxying for 100+ LLM models, with model-level fallback.
- MCP server hosting and an OpenAPI-to-MCP conversion path for exposing existing services as agent tools.
- Semantic caching, token usage tracking, token-level rate limiting and content-security checks.
- Gateway API conformance and support for Gateway API Inference Extension, including inference-pool and endpoint-picker routing.
- Wasm plugin support in Go, Rust and JavaScript, plus service discovery for Nacos, ZooKeeper, Consul and Eureka.
- Console, Kubernetes CRDs and Docker deployment paths.

## Architecture / How It Works

Higress puts an Envoy-based proxy in front of model providers and internal services, with a control plane that compiles routes, plugins and policies into gateway configuration. In AI mode, provider plugins translate OpenAI-style requests to each upstream format and expose token and latency metrics. MCP plugins let the gateway register, host and govern tool servers, while Gateway API inference resources let a Kubernetes cluster route requests to local model-serving pods. Wasm filters run custom authentication, guardrails or transformations inside the request path without forking the gateway.

## Getting Started

The fastest local check is the published all-in-one Docker image:

```bash
mkdir higress && cd higress
docker run -d --rm --name higress-ai -v ${PWD}:/data \
  -p 8001:8001 -p 8080:8080 -p 8443:8443 \
  higress-registry.cn-hangzhou.cr.aliyuncs.com/higress/all-in-one:latest
```

Port 8001 serves the console, 8080 is the HTTP gateway and 8443 is HTTPS. Open the AI quickstart to connect an OpenAI, Claude or local model provider, then send requests through the gateway. Kubernetes installations use the project's Helm charts and Gateway API resources.

## Use Cases

- Route requests across several commercial and local LLM providers with one endpoint and fallback policy.
- Host internal MCP servers behind authentication and rate limits so agents share governed tools.
- Serve Kubernetes-hosted models with inference-pool-aware routing instead of plain round-robin.
- Add semantic caching and token quotas to an existing API gateway estate.

## Strengths

- Combines API gateway, MCP gateway and inference routing in one Apache-2.0 data plane.
- Envoy and Gateway API foundation gives teams a route into existing Kubernetes networking and observability tooling.
- Plugin model supports Go, Rust and JavaScript, so custom policy does not require rebuilding the core proxy.
- CNCF Sandbox governance and active repository activity make the project suitable for a careful production pilot.

## Limitations / When NOT to Use

- The open-source project still needs an operator to manage upgrades, CRDs, plugin configuration and gateway capacity; the paid Alibaba Cloud service is separate.
- Provider-specific quirks and protocol changes require tracking upstream releases and plugin compatibility.
- The documentation mixes Chinese and English pages, and some advanced examples are China-cloud oriented.
- It is infrastructure, not a model host; inference-pool routing still depends on a separate serving runtime such as vLLM or SGLang.

## Integration Patterns

- Put Higress in front of a multi-provider model catalog and keep provider keys in gateway secrets.
- Register OpenAPI specs as MCP servers so coding agents and chat agents share one tool surface.
- Export gateway and token metrics to Prometheus or OpenTelemetry, then alert on provider error rates and token spikes.
- On Kubernetes, pair Gateway API InferencePool resources with vLLM or SGLang pods for endpoint-aware load balancing.
- Use Wasm plugins for organization-specific auth or PII redaction when built-in policies are insufficient.

## Resources

- [Higress AI Gateway product overview](https://higress.cn/en/ai-gateway)
- [AI Gateway quickstart](https://higress.cn/en/docs/ai/quick-start)
- [GitHub repository](https://github.com/higress-group/higress)
- [CNCF project page](https://www.cncf.io/projects/higress/)

## Buzz & Reception

The project homepage lists production case studies from Ctrip, Alibaba, Junrun HR and SOFA; GatewayScore's independent comparison confirms its caching, token quotas and provider breadth. No hands-on test was run here.
