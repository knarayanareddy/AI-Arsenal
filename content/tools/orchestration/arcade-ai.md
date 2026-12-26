---
id: arcade-ai
name: Arcade
type: tool
job:
  - orchestration
  - security-and-guardrails
description: Actions runtime that handles user OAuth and policy checks so AI agents can call thousands of app tools safely
url: https://arcade.dev
cost_model: freemium
pricing_detail: 'Free: 2,000 tool calls/mo on Arcade Cloud; Team $25/mo platform fee plus $0.01 per tool call; Enterprise custom with self-host options.'
tags:
  - agents
  - security
  - mcp
  - tool-use
maturity: production
stack:
  - python
  - typescript
free_tier: true
free_tier_limits: Free plan includes 2,000 tool calls per month on Arcade Cloud with community support; no credit card required.
self_hostable: true
open_source: false
source_url: null
docs_url: https://docs.arcade.dev
github_url: null
alternatives:
  - composio
  - scalekit
  - pipedream-connect
integrates_with:
  - langchain-tool
  - openai-agents-python
  - pydantic-ai-tool
  - mastra-tool
added_date: '2026-12-25'
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: Good fit when agents need per-user authorization for SaaS actions; call-based pricing and OAuth setup favor teams that already know their tool mix.
status: active
phase: orchestration
audience:
  - production
  - prototype
best_when:
  - Your agent must act inside each user's own Gmail, Drive, Slack or CRM account with that user's consent and policy limits.
  - You want an MCP-compatible tool runtime that adds OAuth, per-action authorization and audit logs without building an auth service.
avoid_when:
  - Your agent only calls internal APIs with service credentials, because Arcade's per-user OAuth and tool catalog add setup you do not need.
  - You need a fully open-source runtime with no commercial platform dependency, since Arcade's hosted service and enterprise features are proprietary.
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: docs.arcade.dev and arcade.dev/pricing (Free 2,000 calls, Team $25 + $0.01/call, Enterprise). Independent: DBotMaker review (https://dbotmaker.io/review/arcade-dev) scores 8.9/10 for per-action authorization and audit logs; notes per-call fee at high volume. No hands-on run."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

Arcade is an actions runtime for AI agents. It stores and refreshes user OAuth tokens, enforces authorization policies on each action and executes tool calls against a catalog of agent-optimized integrations. Agents reach it through Python and TypeScript SDKs, framework integrations or an MCP gateway, and teams can run Arcade Cloud or self-host with Helm.

## Why It's in the Arsenal

Making an agent read a document is easy compared with making it send an email or update a record as the right user under the right policy. Arcade concentrates token custody and action authorization in one runtime so each agent does not reimplement OAuth and permission checks.

## Key Features

- Hosted OAuth flows with token storage, refresh and per-user identity.
- Per-action authorization and policy enforcement at runtime.
- Catalog of more than 7,500 agent-optimized tools across common SaaS apps.
- MCP gateways, custom tool/MCP server SDK and framework integrations.
- Audit logs and centralized agent governance.

## Architecture / How It Works

An agent calls a tool through Arcade with a user identifier and tool name. Arcade resolves the user source, checks that tokens exist or starts an OAuth flow, evaluates authorization policy and then calls the third-party API with the stored credential. Tool definitions specify schemas and scopes, while the runtime handles retries, secrets and audit records. MCP clients can connect through generated gateways that expose selected tools.

## Getting Started

Create an Arcade project, configure the OAuth provider for the apps you need and register or select tools. Call them through an SDK from your agent framework, or connect an MCP client to a gateway endpoint. Use the free cloud tier for a prototype and review Helm deployment requirements before moving sensitive production actions to self-hosted infrastructure.

## Use Cases

- A sales assistant that reads and updates records in a CRM under each representative's account.
- An operations bot that sends email or creates tickets only after checking the user's role and consent.
- A multi-framework agent platform that wants one tool and authorization layer across LangChain, OpenAI Agents and Mastra agents.

## Strengths

- Per-user token custody and authorization are first-class, not bolted onto tool wrappers.
- Broad integration catalog reduces the number of custom OAuth apps to build.
- Works with several agent frameworks and MCP clients rather than locking one runtime.
- Self-host path with Helm exists for organizations that need it.

## Limitations / When NOT to Use

Arcade is an action layer, not an agent planner or model gateway. Its hosted core is proprietary, and the self-hosted route is an enterprise option rather than a free community server. Pricing adds a per-tool-call fee after the free allowance, so high-frequency internal calls can cost more than direct API integrations. Every provider app has its own OAuth scopes and review requirements, and catalog quality varies by integration. Actions still fail when third-party APIs change, so retries and audit review remain necessary.

## Integration Patterns

- Connect Arcade tools to LangChain, OpenAI Agents SDK or Mastra while keeping planning in the framework.
- Use an MCP gateway to expose a narrow tool set to Claude or another MCP client without embedding SDK code.
- Map internal user IDs to Arcade user sources and log action outcomes beside agent traces.
- Split tools into user-scoped SaaS actions and service-account internal actions, using Arcade only for the former.

## Resources

- [Arcade documentation](https://docs.arcade.dev)
- [Arcade pricing](https://www.arcade.dev/pricing)
- [Arcade home](https://arcade.dev)

## Buzz & Reception

Arcade documents an enterprise actions runtime with OAuth, governance and MCP support. Pricing was read from the official pricing page on 2026-12-25. No independent penetration test or production case study was verified for this entry.
