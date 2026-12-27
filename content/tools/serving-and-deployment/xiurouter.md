---
id: xiurouter
name: XiuAI
type: tool
job:
  - production-serving
  - prototyping
description: Hosted multi-model API service with OpenAI, Anthropic, and Gemini protocol routes plus scoped keys and usage records
url: https://xiu.ai/
cost_model: usage-based
pricing_detail: Usage-based; input, output, cache-read, and cache-write rates are published per 1M tokens on the live pricing page
tags:
  - llm
  - routing
  - inference
maturity: production
stack:
  - polyglot
free_tier: false
self_hostable: false
open_source: false
source_url: null
docs_url: https://docs.xiu.ai/router/
github_url: null
alternatives:
  - openrouter
  - litellm
  - portkey
integrates_with: []
added_date: '2026-08-28'
last_reviewed: '2026-12-27'
added_by: MuduiClaw
reviewed_by: ai-assisted
verdict: watching
verdict_rationale: The live service is usable, but independent usage evidence and longer-term reliability history are not yet represented here
status: active
phase: serving-and-deployment
audience:
  - prototype
  - production
best_when:
  - You need one hosted service for clients that use OpenAI Chat Completions, OpenAI Responses, Anthropic Messages, or Gemini GenerateContent
  - You want API keys limited by model, budget, and expiration, with request-level usage and cost records
avoid_when:
  - You require a self-hosted or open-source gateway
  - You require every listed model to support every protocol without validating the target combination
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Refreshed 2026-12-27: xiu.ai, /pricing and docs.xiu.ai/router checked live; product now branded XiuAI (XiuLab Inc), site URL moved to xiu.ai, four protocol routes and scoped keys confirmed. Source-based check; no hands-on run."
buzz_sources: []
---

## Overview

XiuAI (formerly presented as XiuRouter) is a hosted model API service operated
by XiuLab Inc. The product site now uses the XiuAI brand at `xiu.ai`; the
console still lives at `router.xiu.ai`. It exposes OpenAI Chat Completions,
OpenAI Responses, Anthropic Messages, and Gemini GenerateContent routes for
applications, agents, and developer tools.

## Why It's in the Arsenal

XiuAI belongs in the serving and deployment layer because it gives
developers protocol-specific routes to multiple model providers without
requiring them to run a gateway. It is especially relevant when an application
mixes OpenAI-style clients with software that expects Anthropic or Gemini
request formats.

## Key Features

- OpenAI Chat Completions and Responses routes
- Anthropic Messages and Gemini GenerateContent routes
- API keys scoped by model, budget, and expiration
- Public model and pricing catalog, request playground, and usage records

## Architecture / How It Works

Clients use the base URL that matches their protocol, authenticate with a
XiuAI API key, and explicitly select the target model and service group.
The service forwards the request through that selected route and records model,
token, status, latency, and cost details for later review. It does not
automatically switch providers when the selected route fails. Model
availability, pricing, and protocol support can change, so the target model and
route should be verified with a small request before a production rollout.

## Getting Started

```bash
curl https://router-api.xiu.ai/v1/models \
  -H "Authorization: Bearer $XIUROUTER_API_KEY"
```

Use `https://router-api.xiu.ai/v1` for OpenAI-style clients. Anthropic Messages
and Gemini GenerateContent clients use the API root and append their native
request paths; follow the current documentation for each client.

## Use Cases

1. **Multi-protocol agents**: connect coding agents and developer tools that use
   different model API formats through one hosted service.
2. **Controlled application access**: issue keys with model, budget, and expiry
   limits, then audit requests in usage records.
3. **Protocol migration testing**: compare an existing Chat Completions client
   with a Responses, Messages, or GenerateContent integration.

## Strengths

- Supports four commonly used API routes instead of exposing only an
  OpenAI-compatible chat endpoint
- Combines scoped credentials, live pricing, request testing, and usage records
  in one console

## Limitations / When NOT to Use

- It is a hosted, closed-source service and cannot be self-hosted
- It does not provide automatic provider fallback; clients that require
  failover must implement and validate that behavior themselves
- A listed model or route does not guarantee that every model and service group
  supports every protocol
- Prices and availability are dynamic and should be read from the live catalog
  rather than copied into long-lived configuration

## Integration Patterns

- Start with a scoped key and a small request against the exact model and
  protocol combination the client will use.
- Preserve provider-specific request behavior instead of assuming that changing
  only the base URL makes all protocol features interchangeable.
- Compare with `openrouter`, `litellm`, and `portkey` when choosing between a
  hosted model service, a self-hosted proxy, and a broader gateway platform.

## Resources

- [Official Site](https://xiu.ai/)
- [Documentation](https://docs.xiu.ai/router/)
- [Pricing](https://xiu.ai/pricing)
- [Console](https://router.xiu.ai/)

## Buzz & Reception

Independent production reports have not yet been added to this entry.

---
*Last reviewed: 2026-12-27 by @MuduiClaw*
