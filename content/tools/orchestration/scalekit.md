---
id: "scalekit"
name: "Scalekit AgentKit"
type: "tool"
job: ["orchestration","security-and-guardrails"]
description: "Hosted OAuth and tool-calling layer that lets agents act on per-user SaaS accounts through SDKs or MCP"
url: "https://www.scalekit.com"
cost_model: "freemium"
pricing_detail: "Free: 10k tool calls and 10k trigger events/mo, then auto-upgrades to Growth $99/mo; Growth $99/mo (100k calls); Scale $699/mo; Enterprise self-hosted custom."
tags: ["security","mcp","agents","tool-use"]
maturity: "production"
stack: ["python","typescript"]
free_tier: true
free_tier_limits: "Free plan includes 10,000 tool calls and 10,000 trigger events per month; crossing either threshold auto-upgrades the workspace to Growth at $99/mo."
self_hostable: true
open_source: false
source_url: null
docs_url: "https://docs.scalekit.com"
github_url: null
alternatives: ["composio","arcade-ai","pipedream-connect"]
integrates_with: ["openai-agents-python","langchain-tool","composio"]
added_date: "2026-12-25"
last_reviewed: "2026-12-25"
added_by: "repo-maintainer"
reviewed_by: null
verdict: "solid-choice"
verdict_rationale: "Good fit for agents that must act as each end user across OAuth-protected apps; the automatic free-to-paid upgrade needs billing monitoring."
status: "active"
phase: "orchestration"
audience: ["production","prototype"]
best_when: ["Each user must authorize their own Gmail, Salesforce or project-management account before an agent can read or write data on their behalf.","You want OAuth token storage, refresh and tool execution handled by a hosted connector layer while keeping your own agent framework."]
avoid_when: ["Your tools are internal services with service-account credentials, because user-scoped OAuth and connector setup adds work without a benefit.","A surprise $99/mo upgrade after exceeding free limits is unacceptable for a prototype, since the free plan auto-upgrades rather than blocking traffic."]
version_tracked: null
enrichment_status: "draft"
enrichment_notes: "Verified against docs.scalekit.com and independent UnboxedAI hands-on review (https://unboxedai.tech/articles/scalekit-review, 2026-12-05). Hosted OAuth flow, token storage/refresh, SDK/REST/virtual MCP, connectors; Free; Growth $99/mo; Scale $699/mo; Enterprise self-hosted. No hands-on test here."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

Scalekit AgentKit is an authentication and action layer for AI agents. For each end user it runs a hosted OAuth consent flow, stores and refreshes the resulting tokens, and makes tool calls on the user's behalf through Python or Node.js SDKs, a REST API or a virtual MCP server. It is aimed at products where an agent must act inside a customer's own SaaS accounts.

## Why It's in the Arsenal

User-scoped OAuth is where many agent prototypes stop being demos: tokens expire, consent differs per user and tool calls need to be attributed correctly. AgentKit packages that connector plumbing so the agent team can focus on planning and responses.

## Key Features

- Hosted OAuth pages per connector and per user identifier.
- Encrypted token storage and refresh without exposing credentials to the agent.
- Python and Node.js SDKs, REST API and a virtual MCP server endpoint.
- Catalog of prebuilt connectors and tools across common SaaS apps.
- Trigger events and webhook-style flows for reacting to external changes.

## Architecture / How It Works

The application requests an authorization link for a connector and user identifier. After the user consents, Scalekit holds the access and refresh tokens and associates them with that identity. When the agent calls a tool, the SDK or MCP endpoint sends the user context to Scalekit, which executes the provider request with a valid token and returns the result. Your agent keeps its own planning loop; Scalekit owns the connector auth and call path.

## Getting Started

Create a Scalekit environment, choose a connector and call the SDK method that returns an authorization link for a user. Handle the callback, then invoke tools with that identifier. For MCP clients, configure the virtual MCP server endpoint. The docs publish a quickstart for Python, Node.js and cURL; read the current pricing rules on usage limits before testing with production accounts.

## Use Cases

- A support agent that reads a customer's tickets from their own project tool after per-user OAuth consent.
- An internal assistant that acts on each employee's calendar or email without sharing a single service account.
- An MCP-compatible client that needs user-scoped access to SaaS apps through one connector layer.

## Strengths

- Removes the need to build per-provider OAuth flows, token refresh jobs and consent storage for every app.
- Keeps the agent framework independent through SDK, REST and MCP entry points.
- Per-user identity makes tool calls auditable to a real account rather than a shared bot.
- Straightforward upgrade path from a free prototype to volume and enterprise plans.

## Limitations / When NOT to Use

Scalekit is an auth and action layer, not an agent framework or planner. Its core hosted service is proprietary, and self-hosting is reserved for Enterprise, so teams with strict data-residency needs must negotiate that tier. Free-plan usage automatically converts to a $99/month Growth plan when either tool calls or trigger events pass 10,000, which can surprise an unpriced experiment. Connector coverage is broad but not universal, and custom apps still need their own OAuth configuration.

## Integration Patterns

- Attach the tool-call layer to OpenAI Agents SDK, LangChain or a custom loop while keeping agent state in your own system.
- Expose the virtual MCP endpoint to Claude or another MCP client when you do not want to embed SDK code.
- Map identifiers to your own user IDs and log both the user and connector action for support and audit.
- Set spending alerts and free-tier usage alarms before opening a prototype to more than a few users.

## Resources

- [Scalekit AgentKit documentation](https://docs.scalekit.com)
- [Scalekit pricing](https://scalekit.com/pricing)
- [Scalekit home](https://www.scalekit.com)

## Buzz & Reception


UnboxedAI tested Scalekit AgentKit on 2026-11-30, creating a virtual MCP server with three read-only GitHub tools in about two minutes on the free plan. Scalekit's docs and pricing remain the official source; no hands-on test was run for this entry.

