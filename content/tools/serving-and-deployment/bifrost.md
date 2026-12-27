---
id: bifrost
name: Bifrost
type: tool
job:
  - production-serving
  - deployment
description: Self-hosted Go AI gateway with provider routing, failover, semantic caching and MCP tool controls
url: https://www.getbifrost.ai
cost_model: freemium
pricing_detail: Apache-2.0 core is free to self-host; enterprise features and support require a commercial license.
tags:
  - routing
  - llm
  - mcp
maturity: production
stack:
  - go
free_tier: true
free_tier_limits: Open-source Apache-2.0 core is free to self-host; enterprise governance and support are licensed separately.
self_hostable: true
open_source: true
source_url: https://github.com/maximhq/bifrost
docs_url: https://docs.getbifrost.ai
github_url: https://github.com/maximhq/bifrost
alternatives:
  - litellm
  - portkey
  - llmgateway
  - semantic-router-tool
integrates_with:
  - openrouter
  - langsmith
  - langwatch
added_date: '2026-12-25'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: Strong self-hosted option for provider routing and MCP tool filtering; verify the vendor-reported latency claim on your own workloads.
status: active
phase: serving-and-deployment
audience:
  - production
best_when:
  - You route traffic across multiple model providers and need automatic fallbacks, load balancing and per-team budgets in one self-hosted service.
  - You want an OpenAI-compatible endpoint that also filters which MCP tools each virtual key can see.
avoid_when:
  - You need a fully managed gateway with no servers to operate, because Bifrost's primary open-source path is self-hosted.
  - You only use one provider at low volume and do not need routing, caching or key-level governance, where a thin client library is simpler.
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: docs.getbifrost.ai and Apache-2.0 repo. Independent: Odyssey Cloud gateway benchmark (https://odysseycloud.io/blog/ai-gateway-benchmark-2026) measured 10,648 req/s but OOM in streaming at 2,000 req/s on one instance. Supports 20+ providers, fallbacks, semantic caching, MCP filtering. No hands-on test."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

Bifrost is a self-hosted AI gateway written in Go. It exposes an OpenAI-compatible API in front of 20+ model providers and adds fallback routing, load balancing, semantic caching, per-consumer budgets and MCP tool filtering. The project distributes an Apache-2.0 open-source core and an enterprise edition.

## Why It's in the Arsenal

Provider outages and rate limits are normal operating conditions for production agents. Bifrost puts failover and cost controls in the request path, and its MCP filtering gives teams a way to limit tools per virtual key without building a separate proxy.

## Key Features

- Unified OpenAI-compatible API across OpenAI, Anthropic, Bedrock, Vertex, Azure and other providers.
- Automatic provider and model fallbacks with configurable routing rules.
- Semantic caching and request-level observability.
- Hierarchical budgets and rate limits per virtual key, team or customer.
- MCP tool allow-lists scoped to virtual keys.

## Architecture / How It Works

Bifrost sits between application SDKs and model providers. A request arrives on the OpenAI-compatible endpoint, is matched to routing and budget rules, and is forwarded to a provider adapter. On failure or rate limiting, the router can retry against a fallback. Semantic caching checks a vector similarity threshold before calling a provider, while the MCP layer acts as a policy filter between clients and tool servers. The core is a single Go service designed for low per-request overhead.

## Getting Started

Deploy the open-source gateway using the documented Docker or binary path, add provider API keys and base URLs, then point an OpenAI-compatible client at the gateway. Create virtual keys with budgets and optional MCP allow-lists before exposing it to applications. The docs include provider-by-provider guides and migration notes for v1.x to v2.x.

## Use Cases

- Routing a multi-tenant product across several model providers with per-team spend caps.
- Failing over from a primary model provider to a secondary one when latency or error rates rise.
- Exposing selected MCP tools to different internal applications through virtual keys.

## Strengths

- Bundles routing, fallback, budgets and MCP tool controls in one self-hosted service instead of stacking separate proxies.
- OpenAI-compatible API avoids rewriting application clients when switching providers.
- Virtual-key hierarchy makes cost ownership concrete for teams and customers.
- The Go implementation is lightweight to deploy and the core is Apache-2.0 licensed.

## Limitations / When NOT to Use

You run and scale the gateway yourself, including upgrades, metrics and high-availability setup. Odyssey Cloud's benchmark found Bifrost ran out of memory in streaming at 2,000 requests per second on one 4-vCPU instance; reproduce the result on your hardware. Semantic caching can return stale or semantically close answers, so it needs threshold tuning and an opt-out path for sensitive requests. Advanced enterprise governance and support are not part of the free core, and the gateway still depends on the reliability of each upstream provider.

## Integration Patterns

- Put Bifrost behind an application gateway or service mesh so internal services call one OpenAI-compatible endpoint.
- Use virtual keys per product or customer, with budgets and MCP allow-lists attached to each key.
- Export traces and metrics to LangSmith, LangWatch or your observability stack for route-level debugging.
- Run two gateway replicas behind a load balancer if failover itself must survive a node outage.

## Resources

- [Bifrost documentation](https://docs.getbifrost.ai)
- [GitHub repository](https://github.com/maximhq/bifrost)
- [Product site](https://www.getbifrost.ai)

## Buzz & Reception

Odyssey Cloud's Dec 2026 benchmark measured Bifrost at 10,648 requests per second maximum throughput but out of memory during streaming at 2,000 requests per second on one 4-vCPU instance. Bifrost also publishes its own benchmarks; the open-source core is Apache-2.0 on GitHub. No hands-on test was run for this entry.
