---
id: apache-apisix-ai-gateway
name: Apache APISIX AI Gateway
type: tool
job:
  - production-serving
  - deployment
  - orchestration
description: Apache-2.0 API gateway with AI plugins for multi-provider proxying, token limits, prompt controls and observability
url: https://apisix.apache.org/ai-gateway/
cost_model: open-source
pricing_detail: Apache-2.0 open source and free to self-host; infrastructure and model-provider usage are the only direct costs.
tags:
  - inference
  - routing
  - guardrails
  - self-hosted
  - monitoring
maturity: production
stack:
  - polyglot
free_tier: true
free_tier_limits: The gateway is free and open source under Apache-2.0. Self-hosting and upstream model usage are billed separately by your infrastructure and model providers.
self_hostable: true
open_source: true
source_url: https://github.com/apache/apisix
docs_url: https://apisix.apache.org/docs/apisix/plugins/ai-proxy/
github_url: https://github.com/apache/apisix
alternatives:
  - higress-ai-gateway
  - kong-ai-gateway
  - tyk-ai-gateway
  - litellm
integrates_with: []
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: Mature Apache-2.0 gateway that adds AI proxy and token-control plugins to an existing plugin ecosystem; best when you already run APISIX or need self-hosted gateway primitives.
status: active
phase: serving-and-deployment
audience:
  - production
best_when:
  - You already operate Apache APISIX and want to add AI provider routing, token quotas and prompt controls without a second gateway.
  - You need a self-hosted Apache-2.0 gateway with a large plugin ecosystem and support for API and AI traffic in one deployment.
  - You want provider load balancing, retries, token accounting and AI request logging built from gateway plugins you can inspect.
avoid_when:
  - You need a managed SaaS control plane, vendor SLA or turnkey hosted gateway without running APISIX yourself.
  - Your team has no APISIX or Lua/plugin operations experience and wants a minimal single-purpose proxy.
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: apisix.apache.org AI gateway and ai-proxy docs; Apache-2.0 LICENSE. Independent: Geekflare APISIX review (https://geekflare.com/open-source/apisix-ai-gateway) confirms fallbacks, token limits and semantic cache; notes no dollar spend tracking and team audit logs need API7 Enterprise. No hands-on test."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

Apache APISIX AI Gateway uses the APISIX API gateway and its AI plugins to sit between applications and model providers. Instead of a separate AI proxy, APISIX adds OpenAI, Anthropic, Bedrock and other provider handling through the `ai-proxy` family of plugins, then reuses its normal routing, authentication, rate limiting and telemetry features. The project is Apache-2.0 licensed and self-hosted.

## Why It's in the Arsenal

Many organizations already run APISIX for API traffic and need to add AI endpoints without operating another gateway. APISIX's plugin architecture also lets platform teams inspect and extend the request path in Lua, Go, Java, Python or Node.js. That is useful when AI governance must fit existing internal standards rather than a vendor-defined policy model.

## Key Features

- Multi-provider AI proxying through the `ai-proxy` plugin, with protocol handling for OpenAI, Anthropic and Bedrock-style requests.
- Weighted round-robin, consistent-hash and semantic routing for load balancing across model endpoints.
- Token-consumption limits backed by local or Redis counters, with request rejection after a configured quota.
- AI request logging with model, latency, token usage and time-to-first-token metrics.
- Prompt controls, content moderation, RAG integration and guardrails composed from APISIX plugins.
- A large existing plugin catalog for authentication, traffic control, transformations and observability.

## Architecture / How It Works

APISIX handles each request in its gateway runtime and runs plugins in the route lifecycle. The AI proxy plugin selects an upstream provider, adds credentials, converts between provider protocols and normalizes usage information. Other plugins can inspect the prompt, enforce a token quota, cache a response or emit metrics. Redis-backed plugins share quota state across gateway replicas; local plugins keep state per node. Because AI behavior is plugin-based, teams can mix conventional API routes and model routes in one data plane and manage configuration through the Admin API or declarative config.

## Getting Started

Install APISIX with the official Docker, Helm or package instructions, then define a route and enable the AI plugins for that route. A minimal setup uses `ai-proxy` with the provider name, model, endpoint and authentication credentials, plus `ai-rate-limiting` when token quotas are needed. The plugin reference documents each attribute and the request formats it accepts; use the policy docs to check protocol conversion and streaming behavior before exposing a route. No separate AI gateway service is required.

## Use Cases

- An API platform team exposes several LLM providers behind one route with common authentication and rate limits.
- A cost-sensitive team enforces per-consumer token quotas using Redis counters across gateway replicas.
- A RAG service routes retrieval calls and chat completions through one gateway with shared logging.
- Operators want AI and conventional API traffic in the same APISIX configuration and monitoring stack.

## Strengths

- Reuses an established Apache-2.0 gateway rather than introducing a new control plane.
- Plugin ecosystem allows custom authentication, transformation, caching and moderation in the same request pipeline.
- Multi-language plugin runners make it possible to extend AI policy without modifying the core.
- Clear token-accounting and rate-limiting primitives are documented alongside the AI proxy plugin.

## Limitations / When NOT to Use

- Self-hosted operation means your team owns upgrades, etcd or configuration storage, plugin compatibility and capacity planning.
- AI features are assembled from plugins, so a team must understand APISIX's route and plugin lifecycle; it is not a one-click AI product.
- Token quota plugins need shared storage such as Redis for accurate multi-replica enforcement, adding another dependency.
- There is no first-party hosted AI gateway with a managed control plane in this open-source offering.

## Integration Patterns

- Route provider calls through `ai-proxy` and attach existing auth plugins so applications use one gateway credential.
- Pair `ai-rate-limiting` with Redis for cross-replica token quotas per consumer or route.
- Use request-transformation plugins to normalize prompts or inject system instructions before the provider call.
- Forward AI access logs and metrics to the existing observability stack, then dashboard token and latency by route.
- Keep conventional API routes and AI routes in one APISIX deployment to share mTLS, plugins and audit logging.

## Resources

- [Apache APISIX AI Gateway overview](https://apisix.apache.org/ai-gateway/)
- [ai-proxy plugin documentation](https://apisix.apache.org/docs/apisix/plugins/ai-proxy/)
- [Apache APISIX GitHub repository](https://github.com/apache/apisix)
- [Apache APISIX documentation](https://apisix.apache.org/docs/apisix/)

## Buzz & Reception

The ASF project has a large user base and plugin ecosystem; Geekflare's independent review confirms fallbacks, token limits and semantic cache. No hands-on test was run here.
