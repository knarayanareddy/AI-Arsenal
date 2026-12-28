---
id: cloudflare-agents
name: Cloudflare Agents
version_tracked: null
artifact_type: framework
category: agents
subcategory: agent-frameworks
description: "TypeScript framework for stateful agents on Cloudflare Durable Objects with chat, MCP, scheduling and workflows"
github_url: "https://github.com/cloudflare/agents"
license: MIT
primary_language: TypeScript
org_or_maintainer: Cloudflare
tags: [agents, serverless, edge, stateful, mcp, streaming, cloud]
maturity: beta
cost_model: open-source
github_stars: 6345
github_stars_last_30d: 18
trending_score: 31
last_commit: "2026-12-28"
docs_url: "https://developers.cloudflare.com/agents/"
demo_url: null
paper_url: null
paper_id: null
phase: framework
domain: [general-purpose]
relation_to_stack: [build-on-top, deploy-as-is]
health_signals: [actively-maintained, org-backed, community-driven]
ecosystem_role:
  - "Edge-native TypeScript agent framework built on Durable Objects, with per-agent state, scheduling and MCP support"
best_for:
  - "You want one stateful agent per user, session or room that hibernates when idle and wakes on demand without managing servers."
  - "Your agent should combine Durable Objects, Workers, WebSockets, MCP and durable workflows under one deployment model."
avoid_if:
  - "You need a provider-neutral framework that runs on Kubernetes, a laptop or another cloud; Cloudflare Agents depends on Workers and Durable Objects."
  - "You only need a stateless inference call; the Durable Object lifecycle and storage model add more than a simple chat proxy requires."
upstream_dependencies: []
downstream_consumers: []
alternatives: [mastra, vercel-ai-sdk, openai-agents-sdk]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: GitHub (6,327 stars, pushed 2026-12-25, MIT), README and Cloudflare docs: Durable Objects, RPC, scheduling, WebSockets, MCP, workflows. Independent: Agentic Weekly review (https://theagenticweekly.com/tools/cloudflare-agents) notes durable state and frequent breaking changes. No Worker deploy run."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

Cloudflare Agents is a TypeScript framework for running AI agents on Cloudflare's edge. Each agent is a persistent, stateful execution environment backed by a Durable Object, with its own storage, lifecycle and real-time connection. Agents hibernate while idle and wake on demand. The package bundles chat, scheduling, MCP client/server support, workflows and React hooks so an application can run many small agents without provisioning a server per session.

## Why it's in the Arsenal

Most agent frameworks assume a long-running process or a container per service. Cloudflare's model is different: one agent instance per user or room, backed by an object that holds state and sleeps when unused. That makes the project a useful reference for agent architectures that need per-session isolation and edge latency. It also shows how MCP, WebSockets and durable workflows fit together inside a serverless runtime.

## Architecture

The unit of deployment is a Durable Object: an agent class gets persistent SQLite-backed state, RPC methods exposed with callables, and WebSocket connections that survive restarts. A parent agent can create sub-agents as facets, and chat-capable sub-agents can run as tools that stream their own timelines. The framework supplies scheduling for one-time, recurring and cron tasks; an AI chat layer with resumable streaming and server or client tool execution; MCP support as both server and client; Workflows with human-in-the-loop approvals; and a browser-agent package. Code Mode lets a model emit executable TypeScript that runs in an isolated Worker with a virtual filesystem instead of issuing each tool call separately. Frontend packages expose React hooks such as `useAgent`, `useAgentChat` and `useVoiceAgent`, plus a vanilla `AgentClient`.

## Ecosystem Position

Cloudflare Agents competes with Mastra and Vercel AI SDK at the TypeScript agent-building layer, but its runtime is Cloudflare-specific rather than portable. Mastra offers a broader Node.js agent stack and deploy targets; Vercel AI SDK focuses on model calls and UI streaming across providers. Cloudflare Agents complements those kinds of tooling by owning state, sockets and scheduling on Durable Objects. It is also not a replacement for MCP SDKs: it can act as an MCP server or client and interoperates with external MCP servers.

## Getting Started

```bash
npm create cloudflare@latest -- --template cloudflare/agents-starter
# or add to an existing project:
npm install agents
```

The starter template generates a Worker project with an example agent. Deploy with Wrangler and read the Cloudflare Agents documentation for Durable Object bindings, migrations and local development behaviour.

## Key Use Cases

1. **Per-user assistant**: keep conversation memory and user preferences inside one Durable Object per account so each session has isolated state and storage.
2. **Realtime chat product**: connect React components with `useAgentChat` while the agent streams tool calls and resumable responses over WebSockets.
3. **Scheduled or approval-gated jobs**: let an agent schedule follow-ups and pause inside a Workflow until a human approves an action.
4. **Code Mode tool runner**: have the model generate TypeScript for multi-step work and execute it in a sandboxed Worker instead of exposing many small tools.

## Strengths

- Persistent state, storage and hibernation are provided by the runtime rather than assembled from external databases.
- MCP works in both directions, so an agent can consume external tools and expose its own tools to other hosts.
- The SDK covers chat, WebSockets, scheduling, voice and workflows with matching React hooks.
- Code Mode and sandboxed Workers offer a controlled execution surface for model-generated code.

## Limitations

- The framework is tied to Cloudflare Workers and Durable Objects; moving to another cloud or an on-premises environment requires a different runtime.
- The Workers runtime is not a complete Node.js environment, so packages that rely on native modules or unrestricted filesystem access may not run unchanged.
- Durable Object storage, migrations and hibernation behaviour need operational understanding; per-agent billing and limits remain platform concerns.
- The package set is broad and still changing; this entry did not run a Worker or test the voice, browser-agent or code-mode packages.

## Relation to the Arsenal

Cloudflare Agents is a framework-phase alternative to Mastra and Vercel AI SDK when the target runtime is Cloudflare. Use it alongside MCP Python, TypeScript or Go SDK entries when an agent needs external tools, and alongside AG-UI when a separate frontend needs a standard event stream. It is not a replacement for provider SDKs such as OpenAI or Anthropic clients; those can still supply model calls.

## Resources

- [GitHub repository](https://github.com/cloudflare/agents)
- [Cloudflare Agents documentation](https://developers.cloudflare.com/agents/)
- [Agents starter template](https://github.com/cloudflare/agents-starter)
