---
id: ai-iam
name: AI IAM
version_tracked: "v0.2.0"
artifact_type: platform
category: tooling
subcategory: platforms
description: "Self-hosted identity, RBAC and gateway governance for humans and AI agents, with token exchange and an auditable MCP gateway"
github_url: "https://github.com/huizhi-ai/AI-IAM"
license: MIT
primary_language: Java
org_or_maintainer: "HuiZhi AI Lab"
tags: [agents, security, mcp, self-hosted, guardrails]
maturity: beta
cost_model: open-source
github_stars: 1188
trending_score: 0
last_commit: "2026-12-23"
docs_url: "https://github.com/huizhi-ai/AI-IAM"
demo_url: null
paper_url: null
paper_id: null
phase: agent-system
domain: [general-purpose]
relation_to_stack: [deploy-as-is, build-on-top]
health_signals: [actively-maintained, org-backed, community-driven, experimental]
ecosystem_role:
  - "Self-hosted multi-tenant IAM and MCP governance layer that gives humans and autonomous agents audience-scoped credentials and auditable tool calls"
best_for:
  - "You connect several agents, MCP tool servers and LLM routes and need one place to issue least-privilege credentials and audit tool calls."
  - "You want to exchange a human login for a down-scoped agent or MCP token instead of copying user sessions or shared API keys into agents."
avoid_if:
  - "You need a simple single-team API-key proxy; AI-IAM adds tenants, RBAC, PostgreSQL, APISIX and an admin console."
  - "You need a hosted identity provider or only non-MCP agent frameworks; AI-IAM is self-hosted and its connectors are still early."
alternatives: [portkey-gateway, agentgateway, litellm]
integrates_with: []
upstream_dependencies: []
downstream_consumers: []
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Fetched repo/README and ungh metadata on 2026-12-28: created 2026-12-16; 1,188 stars; pushed 2026-12-23; MIT; Java; v0.2.0 released 2026-12-16. README documents architecture, token exchange and PoC setup. No deployment run."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

AI IAM is a self-hosted identity and access-management platform built for both people and autonomous AI agents. It provides multi-tenant RBAC, an OAuth 2.0 authorization-code-with-PKCE center, audience-scoped machine keys and an MCP gateway that filters tool lists by scope and records calls. The project is aimed at teams whose agents have outgrown shared API keys and personal session tokens, and it was open-sourced on 2026-12-16, reaching 1,188 stars by 2026-12-28.

## Why it's in the Arsenal

Agent stacks often authenticate with a static provider key or reuse a user's portal session across model and tool calls. That gives an agent more authority than its task needs and leaves little audit trail linking an action to a person. AI IAM makes the agent a first-class principal with a delegator, constrains its scopes and forces token exchange at the boundary between human, model and MCP gateways. It is relevant to teams building multi-agent platforms, MCP tool servers and enterprise agent governance, and it fills an identity layer that ordinary LLM gateways do not cover.

## Architecture

AI IAM is a Java 17 and Spring Boot 3.5 service backed by PostgreSQL with Flyway migrations and RS256 JWKS signing. The admin console is Vue 3, while Apache APISIX sits at the edge with a `forward-auth` call to the IAM core for JWT and scope checks. The model is built around token audience: a `portal` token is valid only for the admin console; `ai` and `mcp` are separate audiences, and a portal token is rejected at the AI and MCP edges. A user exchanges a portal session at `POST /api/v1/auth/token/exchange` for a down-scoped AI or MCP token, with requested scopes intersected against live RBAC. Autonomous agents receive first-class agent records with an optional `userId` delegator and single-audience `sk_live_...` keys stored as SHA-256 hashes. The bundled `mcp-gateway` implements MCP Streamable HTTP and HTTP+SSE, filters `tools/list` by caller scopes and writes tool-call audit records; optional DingTalk and Fxiaoke connectors sync organization data.

## Ecosystem Position

AI IAM overlaps with gateways such as [Portkey Gateway](./portkey-gateway.md), Agent Router/Envoy AI Gateway and agentgateway, but it does not route model traffic itself. Those gateways sit in the request path for routing, quotas, caching and failover; AI IAM supplies the identity, delegation and scope model they can call before a request reaches an LLM or MCP server. Compared with embedding checks in every tool server, a central IAM reduces policy drift but becomes a critical dependency that must be deployed with high availability. LiteLLM is a closer complement for model spend and provider routing than a replacement for AI IAM's tenant and agent-delegation model.

## Getting Started

The README's local path requires Docker, Java 17+ and Node.js 20+:

```bash
git clone https://github.com/huizhi-ai/AI-IAM.git
cd AI-IAM
make dev-api      # starts PostgreSQL and the IAM API on :8010
make seed         # optional demo tenant and applications
make dev-web      # Vue 3 admin console on :8011
make dev-mcp      # sample MCP gateway on :8092
```

To verify cross-audience token rejection, `sk_live_...` key enforcement and live MCP tool calls in one run, use `make poc`. The full integration suite runs with `make verify` against PostgreSQL 15 and Flyway.

## Key Use Cases

1. **Delegate user work to an agent**: exchange a human portal session for an AI or MCP token whose scopes match the task, and keep the delegating user ID on every action.
2. **Govern MCP tool servers**: route MCP clients through the bundled gateway so `tools/list` returns only tools the caller's scopes allow and tool calls are audited.
3. **Issue machine credentials safely**: give scripts or agents single-audience `sk_live_...` keys that cannot be replayed against the admin portal or the other gateway audience.
4. **Model organization permissions**: attach tenant, organization-unit and application roles so agent access follows the same directory used for employees.

## Strengths

- Makes audience isolation explicit: a portal token does not work on AI or MCP edges without an exchange step.
- Treats agents as principals with delegator attribution, scope caps and hashed single-audience keys rather than shared service accounts.
- Ships an MCP gateway that filters tool discovery and records tool-call audit data instead of only checking a JWT at the edge.
- Integrates with Apache APISIX forward-auth, giving existing gateways a standard place to ask for authorization.
- Includes a full APISIX, LiteLLM and MCP proof-of-concept plus automated test targets, which makes the security model testable.

## Limitations

AI IAM is a 12-day-old v0.2.0 project with no independent security audit or production case study in the repository, so its IAM and MCP gateway should be treated as early infrastructure. The stack is operationally heavy: PostgreSQL, Java 17, Spring Boot, Vue, APISIX and a separate MCP gateway must be deployed and monitored, and losing the IAM service can block model and tool calls. Organization connectors currently centre on DingTalk and Fxiaoke, which may not fit other enterprises. Scope and tenant invariants need review before exposing the admin console or MCP gateway to untrusted networks, and the README's quick start leaves production TLS, backups and HA to the operator. I verified the repository, README and metadata without running the PoC or reviewing the Java code.

## Relation to the Arsenal

AI IAM sits beside agent gateways such as [Portkey Gateway](./portkey-gateway.md) and MCP infrastructure projects in the catalog: gateways decide where a request goes, while AI IAM decides who may make it and with which scopes. It is also a natural companion to agent systems that call MCP servers, including [OpenClaw](./openclaw.md) and [T3 Code](./t3-code.md), when those systems need centrally managed credentials instead of per-user keys. Teams without compliance or multi-tenant requirements can start with simpler gateway keys and add this layer when delegation and auditability become necessary.

## Resources

- [GitHub repository](https://github.com/huizhi-ai/AI-IAM)
- [README](https://github.com/huizhi-ai/AI-IAM/blob/main/README.md)
- [Gateway audiences and seeded scopes](https://github.com/huizhi-ai/AI-IAM/blob/main/README.md#gateway-audiences--seeded-scopes)
- [Releases](https://github.com/huizhi-ai/AI-IAM/releases)
- [HuiZhi AI Lab](https://github.com/huizhi-ai)
