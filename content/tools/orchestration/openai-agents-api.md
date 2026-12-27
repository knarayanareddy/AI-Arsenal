---
id: openai-agents-api
name: OpenAI Agents API
type: tool
job:
  - orchestration
  - deployment
description: "OpenAI-managed agent runtime that runs a hosted Codex harness with durable sessions, tools, MCP and selectable execution environments"
url: "https://developers.openai.com/api/docs/guides/agents-api/overview"
cost_model: usage-based
pricing_detail: "Model usage bills at the selected model's API rates; built-in tools and OpenAI-hosted sandboxes use standard tool and container rates; no separate platform fee is listed."
tags:
  - agents
  - orchestration
  - cloud
  - stateful
  - mcp
  - tool-use
maturity: beta
stack:
  - python
  - typescript
free_tier: false
free_tier_limits: null
self_hostable: false
open_source: false
source_url: "https://openai.com/index/introducing-the-agents-api/"
docs_url: "https://developers.openai.com/api/docs/guides/agents-api/overview"
github_url: null
alternatives:
  - openai-agents-python
  - agency-swarm
  - langgraph-tool
integrates_with:
  - openai-agents-python
  - mcp-toolbox
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: watching
verdict_rationale: "Managed Codex harness with durable sessions and hosted sandboxes removes runtime work for long-running agents; the API is beta, OpenAI-hosted and billed across model, tool and sandbox meters."
status: active
phase: orchestration
audience:
  - prototype
  - production
best_when:
  - "An application needs long-running agents where OpenAI manages sessions, context compaction and recovery while your code supplies tools and environments"
  - "You want OpenAI-hosted sandboxes, MCP connections and event streaming without operating an agent harness yourself"
avoid_when:
  - "You need a generally available API with stable schemas; the Agents API is in public beta"
  - "The agent must run entirely on your own orchestration infrastructure or outside OpenAI's managed harness"
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: OpenAI Agents API docs, launch post and pricing; public beta 2026-09-10, model/tool/container billing. Independent: Harness the Agents analysis (2026-09-10; https://harnesstheagents.com/en/insights/openai-agents-api) covers beta scope, billing meters and spend limits. No hands-on run."
buzz_sources: []
---

## Overview

The OpenAI Agents API is a managed runtime for agents built on the Codex harness. Instead of running the agent loop in your own process, your application creates an agent and a session, sends tasks and receives events while OpenAI manages session state, orchestration, context compaction and recovery. The agent can call your function tools, connect to MCP servers and run inside an OpenAI-hosted Linux sandbox or an environment you provide.

## Why It's in the Arsenal

The catalogue already has the open-source Agents SDK, where the agent loop runs inside the application. The Agents API is a different product: the harness is hosted and the application manages only tools, environments and product integration. It is an important reference for the split between self-hosted agent runtimes and managed agent runtimes, and for the new billing mix of model tokens, tools and sandbox container time. It is also a public beta, so teams should treat its API as moving.

## Key Features

- OpenAI-managed Codex harness with durable sessions across multiple turns.
- Managed orchestration, context compaction and crash recovery.
- Application-supplied function tools and MCP server connections.
- OpenAI-hosted sandboxes or self-hosted Docker and cloud execution environments.
- Event streaming, webhooks and session controls including deletion of sessions and artifacts.
- Scoped API keys with agent-session and model-response permissions.

## Architecture / How It Works

Your application creates an agent configuration and a session, then sends a task. The hosted harness runs the model and tool loop and sends tool calls to the configured environment; the environment executes code, edits files and returns results. When an environment is `openai_hosted`, OpenAI provisions a Linux sandbox with a chosen package and network policy. Your server handles function tools and can stream events or receive webhooks. Sessions persist state so follow-up turns continue the same work, and deleting a session requests cleanup of its sandbox and artifacts.

## Getting Started

Create an OpenAI Platform project and API key with the agent read/write and responses write scopes. Start with `environment.type` set to none and a simple function tool to verify the session loop before adding a sandbox. Use the quickstart SDK samples to create an agent and session, stream events and send a follow-up turn. Delete test sessions when finished, and check the pricing page for model, tool and container rates before scaling.

## Use Cases

1. A cloud agent runs multi-step coding or file-editing tasks in an OpenAI-hosted sandbox and returns artifacts to the user.
2. A support product keeps a session open for days while a person and an agent work through a ticket with tools.
3. A research agent connects to MCP servers and uses a self-hosted execution environment for private data.
4. An internal platform offers long-running background agents without building its own compaction and recovery layer.

## Strengths

- Removes harness maintenance: sessions, compaction, orchestration and recovery are managed by OpenAI.
- Flexible execution environments range from no environment to hosted sandboxes and self-managed compute.
- Streaming, webhooks, MCP connections and scoped keys fit application integration.
- The same harness that powers Codex is available through an API.

## Limitations / When NOT to Use

- The API is in public beta and can change before general availability.
- It is tied to OpenAI's platform and model pricing; it is not a portable or self-hosted harness.
- Costs come from model tokens, built-in tools and sandbox container time, which can grow with long-running sessions.
- The separate Agents SDK overlaps in purpose; choosing between managed sessions and in-app orchestration needs an explicit architecture decision.

## Integration Patterns

Use the API for long-running sessions where the application handles events and function tools asynchronously. Put private code execution in a self-hosted environment connected over the supported runtime interface, and keep secrets in your own tool handlers rather than in prompts. Stream progress into your product UI and persist session IDs with your own user records. Clean up sessions and artifacts with explicit deletion calls to control storage and privacy exposure.

## Resources

- [Agents API overview](https://developers.openai.com/api/docs/guides/agents-api/overview)
- [Architecture](https://developers.openai.com/api/docs/guides/agents-api/architecture)
- [Quickstart](https://developers.openai.com/api/docs/guides/agents-api/quickstart)
- [Pricing](https://developers.openai.com/api/docs/pricing)
- [Launch announcement](https://openai.com/index/introducing-the-agents-api/)

## Buzz & Reception

Independent analysis: [Harness the Agents](https://harnesstheagents.com/en/insights/openai-agents-api) (2026-09-10). Features, beta status and billing facts come from OpenAI's documentation and launch post read on that date; no session was created and no tool or sandbox billing was measured.

---
*Last reviewed: 2026-12-26 by @repo-maintainer*
