---
id: otari
name: Otari
version_tracked: null
artifact_type: platform
category: llms
subcategory: inference-engines
description: Self-hosted AI gateway that routes one endpoint to 40+ providers with virtual keys, budgets, and usage tracking
github_url: https://github.com/mozilla-ai/otari
license: Apache-2.0
primary_language: Python
org_or_maintainer: Mozilla AI
tags:
  - llm
  - routing
  - self-hosted
  - monitoring
maturity: beta
cost_model: open-source
github_stars: 1151
github_stars_last_30d: 4
trending_score: 30
last_commit: "2026-12-28"
docs_url: https://otari.ai
demo_url: null
paper_url: null
paper_id: null
phase: inference-engine
domain:
  - general-purpose
relation_to_stack:
  - deploy-as-is
  - build-on-top
health_signals:
  - actively-maintained
  - org-backed
  - community-driven
ecosystem_role:
  - Self-hosted LLM gateway that authenticates callers, resolves provider keys, enforces budgets before dispatch, and records usage
best_for:
  - You want one endpoint in front of 40+ model providers while keeping the gateway, database, and provider keys on your own infrastructure
  - You need virtual keys and budget enforcement before requests are dispatched, plus usage records afterward
  - You want a Mozilla AI-maintained gateway that uses any-llm for provider calls and is easy to start with Docker
avoid_if:
  - You need a multi-tenant enterprise gateway with advanced SSO and policy hierarchies; Otari is an early self-hosted project
  - You cannot operate a database and a gateway service, or you need a managed global edge
  - You want provider SDK features not exposed through any-llm; check provider coverage before assuming feature parity
upstream_dependencies: []
downstream_consumers: []
alternatives:
  - agentgateway
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: |-
  Verified against official GitHub repository/docs and Hacker News discussion https://news.ycombinator.com/item?id=48810528 (2026-07-06; 20 points, 1 comments) on 2026-12-25; no hands-on run.

  Promoted to reviewed on 2026-12-26; batch report: docs/reports/draft-promotion-2026-12-26-projects-tools.md
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

Otari is a self-hosted AI gateway from Mozilla AI. The README describes it as sitting between applications and model providers: it authenticates requests, resolves provider credentials, enforces budgets before dispatch, and records usage afterward, while provider calls go through `any-llm`. It promises one endpoint for 40+ providers, virtual keys, budgets, and usage tracking, with a dashboard and a Docker path.

## Why it's in the Arsenal

- It gives teams a concrete self-hosted gateway option with budget enforcement before a request is sent, not only after-the-fact billing.
- The gateway uses `any-llm`, which is itself a useful adapter layer for provider calls.
- Mozilla AI backing, Apache-2.0 licensing, a documented CLI setup, and Docker packaging make it easy to evaluate.

## Architecture

Otari runs an API service and dashboard in front of a database and provider credentials. A caller authenticates with a virtual key; the gateway resolves the target provider credentials, applies budget and routing rules before dispatch, sends the request through `any-llm`, and records usage afterward. Configuration includes a master key, provider credentials, pricing, client keys, routes, and tools; the README notes that provider copies of attached files are disabled until configured. The stack can be started with Docker or the CLI `otari setup`, which walks through connecting coding tools.

## Ecosystem Position

Otari overlaps Agentgateway on LLM routing and budgets, but it is Python-based, self-hosted, and explicitly centered on owning the gateway and provider keys rather than agent-to-agent protocol proxying. Compared with a hosted LLM router, it keeps data and credentials inside your deployment; compared with a library wrapper, it adds virtual keys, pre-dispatch budget checks, and usage records. It is not an MCP or A2A gateway, and its provider feature coverage depends on any-llm.

## Getting Started

Run the Docker command with a persistent data volume or use Homebrew to install the CLI and `otari setup`, then configure a master key, provider credentials, pricing, and a client key in `config.yml` or environment variables. Send a test request through the local endpoint, check usage in the dashboard, and confirm budget enforcement with a small limit before connecting real applications.

## Key Use Cases

1. **Provider-agnostic application endpoint**: point apps at one local endpoint and switch model providers without changing client code.
2. **Team budget controls**: issue virtual keys per project or developer and enforce limits before requests are sent.
3. **Self-hosted coding-agent routing**: use `otari setup` to connect coding tools to approved provider keys while keeping usage visible.

## Strengths

- Budget enforcement before dispatch plus after-the-fact usage records.
- Self-hosted deployment with database, provider keys, and virtual keys under user control.
- Mozilla AI-backed Apache-2.0 project with Docker and CLI setup paths.

## Limitations

- It is an early project with just over a thousand stars, so feature parity, provider edge cases, and API stability are still evolving.
- Provider-specific capabilities depend on any-llm and may lag direct SDKs; advanced multimodal, tool, or streaming features need verification for each provider.
- Operating the gateway, database, and credentials adds security and uptime work, and misconfigured network exposure or logging can leak prompts or keys. No deployment was run for this entry.

## Relation to the Arsenal

Otari belongs in the inference-engine phase as a self-hosted LLM gateway, beside Agentgateway and other routing tools. Read it when the question is how to centralize provider access, budgets, and usage on your own infrastructure, not when choosing a model or an agent framework. It complements observability and security entries.

## Resources

- [GitHub repository](https://github.com/mozilla-ai/otari)
- [Otari website](https://otari.ai)
- [Mozilla AI launch blog](https://blog.mozilla.ai/otari-own-your-ai-stack/)
