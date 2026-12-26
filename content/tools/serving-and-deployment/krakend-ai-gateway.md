---
id: krakend-ai-gateway
name: KrakenD AI Gateway
type: tool
job:
  - production-serving
  - deployment
  - orchestration
description: Commercially licensed AI add-on to KrakenD's stateless Go gateway, with LLM routing, prompt guards, token budgets and MCP
url: https://www.krakend.io/ai-gateway/
cost_model: paid
pricing_detail: Commercially licensed add-on to KrakenD Enterprise; Community Edition is free under Apache-2.0 but excludes AI Router, Prompt Guard, AI governance and the MCP Server. Pricing is quote-based.
tags:
  - inference
  - routing
  - guardrails
  - self-hosted
  - efficiency
maturity: production
stack:
  - go
free_tier: false
free_tier_limits: null
self_hostable: true
open_source: false
source_url: null
docs_url: https://www.krakend.io/docs/
github_url: null
alternatives:
  - kong-ai-gateway
  - tyk-ai-gateway
  - apache-apisix-ai-gateway
  - higress-ai-gateway
integrates_with: []
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: Natural upgrade for KrakenD teams wanting AI routing and MCP in the same high-throughput Go gateway; AI features are a commercial add-on with quote-only pricing, not open source.
status: active
phase: serving-and-deployment
audience:
  - production
best_when:
  - You already run KrakenD and want to add model-provider routing, prompt guards and token budgets without operating a second gateway.
  - You need a stateless, self-hosted Go gateway that fits an existing declarative configuration and CI/CD workflow.
  - You want LLM requests and conventional APIs governed through the same gateway process and telemetry pipeline.
avoid_when:
  - You require an open-source AI gateway, because KrakenD Community Edition does not include AI Router, Prompt Guard, AI governance or the MCP Server.
  - You need published self-serve pricing; the AI Gateway is sold as a commercial license through sales.
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: krakend.io/ai-gateway and docs; AI Gateway is commercially licensed, Community Edition Apache-2.0 with basic MCP only. Independent: DeployOpen KrakenD vs APISIX (https://deployopen.com/comparisons/api-and-integration/krakend/krakend-vs-apache-apisix) confirms AI governance features target Enterprise. No hands-on test."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

KrakenD AI Gateway is the AI-traffic edition of the KrakenD API gateway. It adds provider integrations, an AI Router, prompt guardrails, token budgets, AI governance and a built-in MCP server to KrakenD's declarative, stateless gateway. The important licensing boundary is that these AI capabilities are not part of the open-source Community Edition; they belong to a commercially licensed product that shares the Enterprise binary.

## Why It's in the Arsenal

KrakenD is known for a small Go binary, declarative configuration and low overhead, which suits teams that treat gateways as infrastructure as code. Adding AI routing and MCP to that same process avoids a second proxy and a second policy model. The entry is useful chiefly for existing KrakenD users or teams that need stateless self-hosting and accept a commercial license.

## Key Features

- AI Router for selecting and routing requests across multiple model providers.
- Prompt Guard and AI governance rules for model access, request volume, quotas and permitted operations.
- Built-in MCP server, plus basic MCP proxying in the Community Edition.
- Token-budget enforcement and provider credential isolation from application authentication.
- OpenTelemetry metrics and traces with token-usage data.
- Semantic cache and stream manipulation introduced in the KrakenD 3.0 line.

## Architecture / How It Works

KrakenD compiles declarative endpoint and backend configuration into a stateless Go gateway process. The AI Gateway uses the same request pipeline: a client authenticates to KrakenD, the gateway applies prompt and governance checks, chooses a provider, forwards the request, and emits telemetry. Consumer identity is separated from upstream provider keys, so applications never hold model credentials. Because the process keeps no shared session state, horizontal scaling follows ordinary KrakenD deployment patterns.

## Getting Started

The Community Edition can be started from the KrakenD Docker image and configured with a `krakend.json` file. To use AI Router, Prompt Guard, governance or the MCP Server, contact KrakenD for the AI Gateway license and run the Enterprise binary with the licensed configuration. Define model providers and endpoints alongside existing API backends, then point clients at the gateway. Check license entitlements before enabling AI workloads: the company notes that API Gateway and AI Gateway share a binary but can have different licensed access.

## Use Cases

- An existing KrakenD deployment fronts several model providers and enforces token quotas per consumer.
- An organization keeps provider API keys inside the gateway and exposes only authenticated gateway routes to applications.
- A team exposes legacy HTTP APIs as MCP tools while keeping REST traffic in the same gateway.
- Platform teams need gateway traces with token usage in their existing OpenTelemetry backend.

## Strengths

- Stateless Go design fits container and Kubernetes deployment without session affinity.
- One gateway and configuration model for conventional APIs, LLM calls and MCP traffic.
- Provider key isolation and declarative policy fit GitOps and infrastructure-as-code workflows.
- Mature API-gateway feature set already includes authentication, rate limiting, caching and OpenTelemetry.

## Limitations / When NOT to Use

- The AI feature set sits behind a separate commercial entitlement, so open-source users cannot reproduce the same routing and guardrail behavior from the Community Edition.
- Procurement must negotiate a quote before testing production features, which slows teams used to credit-card signup.
- There are fewer public AI deployment war stories than for LiteLLM, Kong or APISIX, so proof-of-concept evidence is thin.
- It remains a proxy layer; model weights, capacity and inference acceleration must come from upstream providers or self-hosted runtimes.

## Integration Patterns

- Put KrakenD in front of provider endpoints and keep provider credentials in gateway configuration or a secret manager.
- Configure AI governance rules per endpoint and consumer, then export token and latency telemetry through OpenTelemetry.
- Expose existing API endpoints as MCP tools through the built-in server and gate access with KrakenD authentication.
- Reuse the same gateway deployment to govern ordinary REST calls and LLM requests from one service.
- Cache deterministic or semantically similar prompts where policy permits, then measure upstream token reduction.

## Resources

- [KrakenD AI Gateway product page](https://www.krakend.io/ai-gateway/)
- [KrakenD documentation](https://www.krakend.io/docs/)
- [KrakenD Community Edition on GitHub](https://github.com/krakend/krakend-ce)
- [KrakenD 3.0 release notes](https://www.krakend.io/blog/)

## Buzz & Reception

KrakenD publishes a customer quote from Coop Atlantique about its enterprise license; DeployOpen's independent comparison confirms AI governance features target Enterprise. No hands-on test was run here.
