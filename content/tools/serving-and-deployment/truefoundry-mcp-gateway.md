---
id: "truefoundry-mcp-gateway"
name: "TrueFoundry MCP Gateway"
type: "tool"
job: ["deployment","production-serving","security-and-guardrails"]
description: "Managed or self-hosted enterprise MCP gateway with IdP federation, per-server RBAC and audit logging"
url: "https://www.truefoundry.com/mcp-gateway"
cost_model: "freemium"
pricing_detail: "Free plan for up to 3 users (10K requests and tool calls per user/month; 5 MCP servers); Pro $25/user/month with unlimited seats, governance and SSO; Enterprise annual contract custom."
tags: ["mcp","routing","cloud","security"]
maturity: "production"
stack: ["polyglot"]
free_tier: true
free_tier_limits: "Free plan covers up to 3 users with 10K requests and tool calls per user per month and up to 5 MCP servers."
self_hostable: true
open_source: false
source_url: null
docs_url: "https://docs.truefoundry.com"
github_url: null
alternatives: ["mcp-context-forge","litellm","portkey","ai-gateway"]
integrates_with: ["litellm","portkey","openai-agents-python"]
added_date: "2026-12-25"
last_reviewed: "2026-12-25"
added_by: "repo-maintainer"
reviewed_by: null
verdict: "solid-choice"
verdict_rationale: "Fits enterprises that need MCP and LLM governance in one control plane; teams without identity and RBAC requirements can use a lighter gateway."
status: "active"
phase: "serving-and-deployment"
audience: ["production"]
best_when: ["You must connect agents to internal and external MCP servers with Okta or Azure AD federation, per-server RBAC and audit records.","Your platform already routes LLM traffic through TrueFoundry and you want MCP tool access governed by the same control plane."]
avoid_when: ["You want a small free self-hosted gateway with no commercial control plane, because advanced governance and air-gapped deployment sit in the enterprise offering.","Your agents only need one or two public MCP servers and no SSO integration, where the identity and registry setup costs more than direct config."]
version_tracked: null
enrichment_status: "draft"
enrichment_notes: "Verified against TrueFoundry docs/pricing and independent MCP Gateway review (https://mcp-gateway.org/gateways/truefoundry-mcp-gateway, reviewed 2026-11-11). IdP federation, RBAC, discovery, audit, air-gapped; Free up to 3 users/10K requests per user per month/5 MCP servers; Pro $25/user/mo; Enterprise custom. No hands-on test."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

TrueFoundry MCP Gateway is part of TrueFoundry's AI gateway and control-plane product. It gives agents a single governed route to MCP servers, handling discovery, identity federation, authorization and traceability. The product supports prebuilt and custom servers and can run as a managed service or inside an enterprise network boundary.

## Why It's in the Arsenal

MCP makes tool connection easy, but enterprises still need to know which server a team may call, whose identity is behind the call and what was invoked. TrueFoundry puts that policy layer next to its LLM gateway instead of asking each agent framework to implement it.

## Key Features

- Registry and discovery for approved MCP servers and their tools.
- Okta, Azure AD or generic identity-provider federation with OAuth 2.0 flows.
- Per-server RBAC and centralized access policies.
- Request tracing and audit logs for compliance review.
- Air-gapped and VPC deployment options on enterprise plans.

## Architecture / How It Works

Agents authenticate to the gateway rather than to each backend server. The gateway maps the caller through the configured identity provider, evaluates role and server policies, then proxies the MCP request while recording trace and audit data. It also exposes an orchestration layer for multi-step tool workflows and shares routing infrastructure with the AI Gateway for model calls.

## Getting Started

Start with the free developer sandbox from the MCP Gateway page, register a prebuilt or custom server and connect an agent through the issued endpoint. For production, define an identity provider, roles and server allow-lists, then choose managed, VPC or air-gapped deployment. Confirm current plan limits and connector setup in the documentation.

## Use Cases

- Governing access to internal MCP servers that read production databases or issue tickets.
- Centralizing SSO and audit evidence when several business units build agents against the same tools.
- Running an air-gapped tool gateway for regulated workloads that cannot reach a public SaaS endpoint.

## Strengths

- Combines MCP policy with an existing AI gateway rather than creating another isolated control plane.
- Identity federation and per-server RBAC address the access-management gap common in raw MCP deployments.
- Audit and tracing give security teams evidence for each tool call.
- Enterprise deployment choices include VPC and air-gapped operation.

## Limitations / When NOT to Use

The product is proprietary and priced as a commercial platform, with advanced deployment and governance features negotiated at the enterprise level. Adopting it means operating or paying for a control plane and configuring an identity provider and role model before the first agent call. The published pricing is split between a sandbox and per-user Pro plan, so call volume and seat growth need cost modeling. It does not replace agent frameworks, tool implementation or the need to review the MCP servers themselves for unsafe behavior.

## Integration Patterns

- Register internal MCP servers in the gateway and issue role-scoped endpoint URLs to agent runtimes.
- Pair MCP routing with the same identity provider and RBAC groups used for model access.
- Send audit events to a SIEM and correlate tool calls with agent traces from LangSmith or another tracing tool.
- Use air-gapped deployment when tool calls touch data that cannot leave the network.

## Resources

- [MCP Gateway product page](https://www.truefoundry.com/mcp-gateway)
- [TrueFoundry documentation](https://docs.truefoundry.com)
- [TrueFoundry pricing](https://www.truefoundry.com/pricing)
- [TrueFoundry home](https://www.truefoundry.com)

## Buzz & Reception


MCP Gateway's 2026-11-11 review ranked TrueFoundry fifth of 15, citing strong all-round governance and outbound credential choices, with audit export and self-hosting on Enterprise. TrueFoundry's docs and pricing remain the official source; no hands-on test was run for this entry.

