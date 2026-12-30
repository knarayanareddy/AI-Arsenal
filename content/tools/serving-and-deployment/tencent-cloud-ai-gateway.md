---
id: tencent-cloud-ai-gateway
name: Tencent Cloud AI Gateway
type: tool
job:
  - production-serving
  - deployment
description: "Tencent Cloud's managed gateway for model routing, MCP tool access and governance across LLM and agent traffic"
url: https://www.tencentcloud.com/products/cngw
cost_model: usage-based
pricing_detail: "Instance specification 1 lists $1.27/hour or $457.10/month; add-on quotas and AI Credits are billed separately, with AI Credits in a three-month open beta."
tags: [inference, routing, mcp, agents, observability, security, cloud, new-arrival]
maturity: production
stack: [polyglot]
free_tier: false
free_tier_limits: "No free gateway instance is listed; AI Credits advanced features are free during a three-month open beta, and gateway capacity is paid."
self_hostable: false
open_source: false
source_url: null
docs_url: https://www.tencentcloud.com/document/product/1310/81821
github_url: null
alternatives:
  - agentgateway
  - cloudflare-ai-gateway
  - higress-ai-gateway
integrates_with: []
added_date: '2026-12-28'
last_reviewed: '2026-12-28'
added_by: repo-maintainer
reviewed_by: null
verdict: solid-choice
verdict_rationale: "Fits teams already on Tencent Cloud that need one managed ingress for models, MCP tools and agent traffic; it is not a low-cost or self-hosted option."
status: active
phase: serving-and-deployment
audience:
  - production
best_when:
  - "Your organisation already uses Tencent Cloud and wants model, MCP and API traffic governed through one managed gateway with consumer-level quotas."
  - "You need to expose existing REST or gRPC services to agents through protocol conversion without building an MCP wrapper service yourself."
avoid_when:
  - "You want a free tier, a self-hosted gateway or a small monthly bill; Tencent Cloud lists paid instance specifications starting in the hundreds of dollars per month."
  - "Your workloads run primarily outside Tencent Cloud and you need a provider-neutral control plane with one policy layer over several clouds."
buzz_sources: []
enrichment_status: draft
enrichment_notes: "Verified 2026-12-28; links rechecked 2026-12-29: tencentcloud.com/products/cngw product page (old /products/aigw link now 404s), AI Gateway overview, billing overview, instance pricing and 3.9.9 billing-change notice. Billing doc says instance version 3.9.9 releases mid-December 2026; pricing starts at $1.27/hour. No hands-on test."
---

## Overview

Tencent Cloud AI Gateway is a managed traffic ingress and governance service for enterprise LLM and agent workloads. It sits in front of Tencent Hunyuan, open-source models and third-party commercial model APIs, and exposes model APIs plus MCP tool access through one control plane. Tencent Cloud's billing documentation says instance version 3.9.9 arrived in mid-December 2026 and changed charging from resource-specification billing to feature-dimension billing.

For platform teams, the product is less a model proxy and more an extension of the cloud-native API gateway pattern: authenticate callers, route or convert protocols, enforce quotas and rate limits, and keep logs, metrics and cost data in one place. The English documentation describes protocol conversion between MCP, OpenAI-style APIs and business protocols such as HTTP and gRPC.

## Why It's in the Arsenal

The catalogue has many self-hosted gateways and a few cloud gateways, but few vendor-managed options aimed at enterprises that need MCP and model governance under an existing cloud account. Tencent Cloud AI Gateway fills that gap for teams that need a managed ingress with consumer groups, quota management, protocol conversion and multi-provider model routing rather than another Rust binary to operate.

The 3.9.9 billing change is the window event that makes the entry timely: Tencent Cloud moved to feature-based charging, with optional add-on quotas and AI Credits for advanced features. That makes cost planning more granular than a fixed node specification, and it gives a clear reason to review the product in December 2026.

## Key Features

- Managed model gateway over Tencent Hunyuan, open-source models and third-party model services.
- MCP gateway functions for managing MCP servers, tools and protocol conversion from existing HTTP or gRPC services.
- Consumer and consumer-group based permission management, quotas and rate limiting.
- Traffic policies for routing, fallback, circuit breaking and degradation.
- Security controls spanning authentication, access control, sensitive-data masking and replay protection.
- End-to-end observability with latency, token consumption, cost metrics, logs and alarms.
- 11 instance specifications with base quotas plus separately purchased quota add-ons.
- Feature-dimension billing from instance version 3.9.9, including AI Credits for advanced features.

## Architecture / How It Works

Clients call the gateway as a single ingress instead of holding credentials for each model vendor or internal service. The gateway authenticates the consumer, applies access policies and quotas, then routes model requests to a chosen model service or converts REST/gRPC calls into MCP tools for agent use. Tencent Cloud documents multi-model routing policies, fallback chains, token- and request-level rate limits, and a consumer-group model for separating teams or business lines.

The control plane handles instance provisioning, quota definitions and key management; the data plane handles traffic, telemetry and policy enforcement. Billing is split across gateway instance specifications (QPS, connections and base quota), additional quota purchases and AI Credits for advanced capabilities such as content security and semantic caching. Because AI Credits are a separate account-level pool shared across LLM, MCP and agent gateway features, cost attribution depends on setting request metadata and quotas correctly.

## Getting Started

The docs describe a console-led setup rather than a single install command. The practical sequence is:

```text
1. Buy an AI Gateway instance and choose a specification by QPS and connection count.
2. Add model services and provider keys, or register MCP services and tools.
3. Create consumers or consumer groups, then attach quotas, rate limits and routing policies.
4. Issue a consumer credential and send model or MCP traffic through the gateway.
5. Connect logs, metrics and AI Credits to your cost and alerting workflow.
```

Before production, check the current feature matrix in the console or with a Tencent Cloud account team. The English release-notes page fetched on 2026-12-28 stopped at August 2026, while the billing notice confirms the 3.9.9 change; verify which advanced features are enabled in your region and version.

## Use Cases

1. **Enterprise model access governance**: a platform team gives several business units one gateway with separate consumer groups, model permissions and monthly token quotas.
2. **Legacy API enablement for agents**: an organisation wraps existing internal REST services as MCP tools through the gateway's protocol conversion instead of writing a custom adapter per service.
3. **Multi-provider routing with failover**: an application sends traffic to a primary model service and falls back to a secondary provider when the primary returns errors or exceeds a latency threshold.
4. **Centralised AI cost and audit reporting**: finance and platform teams reconcile model usage, token consumption and AI Credits from one set of logs and metrics.

## Strengths

The product meets enterprises where their existing cloud operations already live: account-level billing, consumer groups, quotas and observability are native parts of the design. Protocol conversion is a concrete differentiator because many internal services expose REST or gRPC, not MCP. The feature-dimension billing introduced with 3.9.9 also lets buyers pay for extra quota or advanced features instead of stepping up an entire instance specification for one exhausted limit.

## Limitations / When NOT to Use

The gateway is a paid managed service with no free instance, and the published specification 1 list price is $457.10 per month or $1.27 per hour. That makes it a poor fit for small teams or side projects. The documentation also has a freshness gap: the English release-notes page fetched on 2026-12-28 listed updates only through August 2026, while the billing page described the mid-December 3.9.9 release. Buyers should confirm feature availability and regional support directly. The product is tied to Tencent Cloud's account, IAM and network model, so it adds vendor gravity for multi-cloud teams. AI Credits are in an open beta with free use for three months, which means advanced-feature costs are not yet stable. This review checked documentation only; no instance was purchased or tested.

## Integration Patterns

Existing applications can send OpenAI-style model requests through the gateway after configuring a consumer credential and a model route; the product also exposes MCP endpoints for agent frameworks. Use consumer groups to map teams or applications to quotas and routing policies, and attach request metadata where you need per-user cost attribution. For agent workloads, register the MCP service once and let the gateway perform protocol conversion for internal REST or gRPC systems. Pair the gateway with your cloud observability stack through its metrics and logs, and keep AI Credits in the budget review because they are pooled at account level across gateway types.

## Resources

- [Tencent Cloud Cloud Native Intelligent Gateway product page](https://www.tencentcloud.com/products/cngw)
- [AI Gateway overview](https://www.tencentcloud.com/document/product/1310/81821)
- [Billing overview](https://www.tencentcloud.com/document/product/1310/86361)
- [Instance pricing](https://www.tencentcloud.com/document/product/1310/86362)
- [3.9.9 billing change description](https://www.tencentcloud.com/document/product/1310/86366)
- [Release notes](https://www.tencentcloud.com/document/product/1310/81731)

## Buzz & Reception

No independent Hacker News or community launch thread was identified for this version in the window. The entry is grounded in Tencent Cloud's official product, pricing and billing pages; the 3.9.9 billing notice is the dated source for the December 2026 update.

---
*Last reviewed: 2026-12-28 by repo-maintainer*
