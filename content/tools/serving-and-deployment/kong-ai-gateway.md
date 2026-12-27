---
id: kong-ai-gateway
name: Kong AI Gateway
type: tool
job:
  - production-serving
  - deployment
  - orchestration
description: Konnect-managed gateway for LLM, MCP and A2A traffic with policy, token metering and self-hosted data planes
url: https://konghq.com/products/kong-ai-gateway
cost_model: paid
pricing_detail: AI Management Plus starts at $25/month plus usage with a 30-day free trial; Enterprise is custom. Self-hosted data planes and dedicated cloud gateways are priced separately.
tags:
  - inference
  - routing
  - guardrails
  - monitoring
  - mcp
maturity: production
stack:
  - polyglot
free_tier: false
free_tier_limits: null
self_hostable: true
open_source: false
source_url: null
docs_url: https://developer.konghq.com/ai-gateway/
github_url: null
alternatives:
  - litellm
  - portkey
  - bifrost
  - agentgateway
integrates_with: []
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: Fits organizations already standardizing APIs on Kong Konnect that need LLM, MCP and A2A governance in one control plane; it is commercial and Konnect-managed.
status: active
phase: serving-and-deployment
audience:
  - production
best_when:
  - You already use Kong Konnect or Kong Gateway and want central provider keys, token budgets and audit logs across LLM, MCP and A2A traffic.
  - You need data planes in your own network while a vendor hosts the control plane, analytics and policy configuration.
  - Multiple teams need scoped model access and token quotas without each team holding provider credentials.
avoid_when:
  - You need a fully self-contained open-source gateway with no control-plane subscription, or cannot send configuration and telemetry to a vendor.
  - Your only requirement is simple provider fallback and you will not use API lifecycle, MCP registry or consumer-group features.
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: developer.konghq.com/ai-gateway and Kong pricing. Independent: Corpoagents analysis (https://corpoagents.com/en/articles/kong-ai-gateway-mcp) finds Kong AI Gateway suits existing Kong estates and that semantic caching and the MCP proxy are Enterprise-only; data planes run on-prem or dedicated cloud. No hands-on test."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

Kong AI Gateway is the AI-traffic product inside Kong's commercial Konnect platform. It puts LLM model traffic, Model Context Protocol servers and agent-to-agent calls behind one control plane, while Kong Gateway data planes execute the requests. The current 2.x release uses an entity model for providers, models, consumers and MCP servers instead of the older plugin-only AI Proxy setup.

## Why It's in the Arsenal

Teams that already operate Kong for API management often need a second layer for model credentials, token quotas and prompt-level policies. This product adds those controls without replacing the existing gateway. It is also one of the few gateways that treats MCP and A2A as first-class traffic types alongside OpenAI-compatible chat requests.

## Key Features

- AI Model, Model Provider, Auth Strategy and Consumer Group entities for scoped access and budgets.
- Load balancing, failover and streaming across OpenAI, Anthropic, Azure AI, Bedrock, Gemini and other providers.
- AI policies for semantic caching, prompt compression, PII sanitization, prompt-injection checks, rate limiting and audit logging.
- MCP server hosting and governance, plus A2A routing and call telemetry.
- Token, latency and cost metrics through Konnect dashboards, OpenTelemetry spans and metrics exporters.
- Proxy support for AI command-line tools such as Claude Code, Codex CLI and Qwen Code CLI.

## Architecture / How It Works

Konnect holds configuration and the AI control plane. A Kong data plane in the customer's network, Kubernetes cluster or Dedicated Cloud Gateway connects to it, receives policy and entity updates, and proxies requests to model providers. The 2.x architecture replaces AI Proxy plugin configuration with AI Model and Model Provider records, then attaches AI Policies that inspect request bodies and response streams. Because the data plane sees prompts, it can enforce token limits, redact sensitive fields and record model, token and latency metrics centrally.

## Getting Started

Create a Konnect account and an AI Gateway, then run the official quickstart script with a Konnect access token:

```bash
curl -Ls https://get.konghq.com/ai | bash -s -- -k $KONNECT_TOKEN
```

The script creates a control plane and starts a local Docker data plane. Add a model provider and model, then send an OpenAI-compatible request through the gateway route. Production teams can instead install the data plane on Kubernetes or connect a Dedicated Cloud Gateway; the documentation lists install and migration steps for 2.x.

## Use Cases

- A platform team gives several product teams one AI endpoint with team-scoped token quotas and shared provider credentials.
- An enterprise exposes internal APIs as MCP tools and records every agent tool call for audit.
- A developer-experience team proxies coding agents through a governed route without changing each agent's provider configuration.
- Finance and platform teams need model spend attribution by consumer group and model.

## Strengths

- Reuses Kong's API-management operating model, including decK and kongctl workflows, rather than asking platform teams to run a separate AI gateway stack.
- Covers LLM, MCP and A2A protocols under one policy engine and one credential store.
- Supports self-hosted data planes while retaining a managed control plane and prebuilt AI telemetry.
- Provider-compatible routes reduce application changes when moving a workload behind the gateway.

## Limitations / When NOT to Use

- The AI Gateway product is commercial and depends on Konnect for management; the AI Management Plus plan starts at $25/month plus usage, and several advanced AI plugins are paid.
- Teams outside the Kong ecosystem may find the entity, policy and control-plane model heavier than a single-binary proxy.
- AI Gateway 2.x differs from the plugin-centric 1.x model, so existing AI Proxy deployments need a migration.
- The gateway does not host models. Capacity, rate limits and provider terms still come from each model provider.

## Integration Patterns

- Put one gateway route in front of provider calls and let applications use provider-qualified model names.
- Attach consumer groups to teams or API keys, then enforce per-group token budgets and model allowlists.
- Register internal APIs as MCP server entities so agents discover and call tools through the gateway.
- Export OpenTelemetry spans to an existing observability stack and reconcile gateway token metrics with provider invoices.
- Keep provider credentials in the gateway's credential store and rotate them without changing application environments.

## Resources

- [Kong AI Gateway product page](https://konghq.com/products/kong-ai-gateway)
- [AI Gateway documentation](https://developer.konghq.com/ai-gateway/)
- [Kong pricing](https://konghq.com/pricing)
- [AI Gateway 2.x concepts](https://developer.konghq.com/ai-gateway/ai-gateway-v2-concepts/)

## Buzz & Reception

Kong's product page cites enterprise adoption and startup credits; Corpoagents' independent analysis compares the Enterprise-only AI plugins with the open-source gateway ([Corpoagents](https://corpoagents.com/en/articles/kong-ai-gateway-mcp)). No hands-on test was run here.
