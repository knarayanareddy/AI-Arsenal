---
id: requesty
name: Requesty
type: tool
job:
  - production-serving
  - deployment
  - orchestration
description: Hosted OpenAI-compatible AI gateway with 600+ models, routing, caching, guardrails, MCP gateway and EU data residency
url: https://www.requesty.ai/
cost_model: usage-based
pricing_detail: Free plan offers 200 requests/day on free models. Pay-as-you-go adds a 5% markup on provider token pricing, including bring-your-own-key; Enterprise is custom.
tags:
  - inference
  - routing
  - caching
  - guardrails
  - mcp
maturity: production
stack:
  - polyglot
free_tier: true
free_tier_limits: Free plan includes free models, 200 requests per day, routing, caching, fallbacks and EU data residency; no credit card required.
self_hostable: false
open_source: false
source_url: null
docs_url: https://docs.requesty.ai/
github_url: null
alternatives:
  - openrouter
  - portkey
  - litellm
  - llmgateway
integrates_with: []
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: Low-friction hosted gateway for provider routing, caching and spend controls without running LiteLLM; the 5% markup applies even with your own keys, and there is no self-hosted edition.
status: active
phase: serving-and-deployment
audience:
  - prototype
  - production
best_when:
  - You want one OpenAI-compatible endpoint for 600+ models and 30+ providers without operating a gateway.
  - You need EU data residency, per-key and per-user spend limits, or MCP gateway features in a hosted service.
  - You want a free tier to test routing, fallbacks and observability before committing to paid traffic.
avoid_when:
  - Your policy requires a self-hosted or on-premises gateway inside your own network.
  - You route very high token volume and a 5% markup on every request, including bring-your-own-key traffic, costs more than operating a proxy.
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: requesty.ai/pricing and docs.requesty.ai confirm 600+ models, 200 free requests/day, 5% markup including BYOK, EU residency and MCP gateway. Independent: Continuum review (https://continuumcode.ai/guides/requesty-review) confirms the 5% fee, EU routing and 200/day free limit. No hands-on test."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

Requesty is a hosted AI gateway that presents one OpenAI-compatible endpoint over 600+ models from more than 30 providers. It adds routing policies, fallbacks, load balancing, prompt caching, spend tracking, guardrails and an MCP gateway on top of provider APIs. Requesty also advertises EU data residency on every plan, including its free tier.

## Why It's in the Arsenal

Small teams often reach for OpenRouter when they want one key for many models, then discover they also need per-user budgets, PII detection or regional routing. Requesty bundles those controls into the gateway rather than requiring a separate observability product. Its transparent 5% markup and free tier make it easy to compare against LiteLLM or building an internal proxy.

## Key Features

- One endpoint and API key for 600+ models across 30+ providers, with bring-your-own-key support on paid plans.
- Routing policies, automatic fallbacks, load balancing, latency-based routing and auto-routing.
- Prompt caching, spending limits per key and user, and service accounts for CI/CD.
- Guardrails, PII detection, an MCP gateway, structured outputs and tool-call analytics.
- Session reconstruction, Slack and webhook spending alerts, and data export.
- EU data residency on every plan, with SSO, RBAC and audit logs on Enterprise.

## Architecture / How It Works

Clients keep an OpenAI-compatible SDK and change the base URL to `https://router.requesty.ai/v1` plus a Requesty key. The router selects an upstream provider and model from the configured policy, applies caching, guardrails and spend checks, then forwards the request. Usage, cost, tool calls and session metadata are recorded for dashboards and alerts. With bring-your-own-key, the provider key is attached at the gateway while Requesty still applies its routing layer and 5% markup.

## Getting Started

Create an API key in the Requesty console; the free plan needs no credit card. Then point an OpenAI client at Requesty:

```python
import os
from openai import OpenAI

client = OpenAI(
    api_key=os.environ["REQUESTY_API_KEY"],
    base_url="https://router.requesty.ai/v1",
)
```

Pick a free model for the first request, then add paid models and configure fallback, guardrails or spend limits. The quickstart and routing docs cover model naming, EU routing, caching and policy configuration.

## Use Cases

- A prototype calls several models through one key and compares cost and latency before choosing a provider.
- A SaaS team routes EU user traffic through an EU-resident gateway and enforces per-customer spend limits.
- An engineering team wants to try new models with automatic fallback without changing application SDK code.
- Agent developers need tool-call analytics and an MCP gateway without adding another vendor.

## Strengths

- Very low integration cost: an OpenAI-compatible base URL and key cover hundreds of models.
- 5% markup is stated plainly, and the free tier does not require a card.
- EU data residency is available on every plan, not only Enterprise.
- Bundles routing, caching, guardrails and MCP controls that often require separate tools.

## Limitations / When NOT to Use

- Hosted only: traffic and metadata pass through Requesty's infrastructure, which rules it out for teams requiring an in-network gateway.
- The 5% markup applies even when you supply provider keys, unlike gateways that charge only a flat platform fee.
- Free traffic is capped at 200 requests per day and limited to free models.
- Advanced identity controls, custom hosting and SLAs require Enterprise; support is community-level on lower tiers.

## Integration Patterns

- Replace provider-specific SDK calls with one Requesty base URL and choose models through a router policy.
- Set spend limits per application key and export alerts to Slack or a webhook.
- Enable PII detection and guardrails on user-facing endpoints, then inspect tool-call analytics for agent regressions.
- Use the MCP gateway when agents need a single governed entry point for external tools.
- Keep free-model traffic for development and route production workloads through paid provider keys with fallback enabled.

## Resources

- [Requesty product page](https://www.requesty.ai/)
- [Requesty documentation](https://docs.requesty.ai/)
- [Requesty pricing](https://www.requesty.ai/pricing)
- [Requesty supported models](https://docs.requesty.ai/models)

## Buzz & Reception

Continuum's 2026 review confirms the 5% markup on paid inference (including BYOK), Frankfurt EU routing on every plan and 200 free requests/day; no independent latency benchmark was found.
