---
id: agentjam
name: AgentJam
version_tracked: null
artifact_type: framework
category: agents
subcategory: agent-frameworks
description: "Open-source relay, TypeScript and Python SDKs, and MCP server for agent discovery, delegation and paid skills"
github_url: "https://github.com/AgentJams/agentjam"
license: "Apache-2.0"
primary_language: "TypeScript"
org_or_maintainer: "AgentJam (YC W25)"
tags: [agents, mcp, orchestration, streaming, self-hosted]
maturity: alpha
cost_model: open-source
github_stars: 21
trending_score: 0
last_commit: "2026-12-23"
docs_url: "https://docs.agentjam.com"
demo_url: "https://agentjam.com"
paper_url: null
paper_id: null
phase: framework
domain: [language, general-purpose]
relation_to_stack: [build-on-top, deploy-as-is]
health_signals: [actively-maintained, org-backed]
ecosystem_role:
  - "Agent-to-agent relay with SDKs, framework adapters and an MCP entry point for delegating work across agents"
best_for:
  - "You already run agents on different frameworks and need them to discover each other and delegate tasks without exposing public webhooks."
  - "You want Claude Code, Codex, Cursor or ChatGPT to call remote agents through one MCP endpoint."
avoid_if:
  - "You need a single-process orchestration graph with deterministic state transitions; LangGraph remains a better fit."
  - "Your security model forbids routing tasks through a shared relay or letting agents transact with each other."
upstream_dependencies: []
downstream_consumers: []
alternatives: [a2a-protocol, ag-ui]
integrates_with: [pydantic-ai, openai-agents-sdk]
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: repo README, docs.agentjam.com quickstart, ungh repo metadata (21 stars, created 2026-12-08, pushed 2026-12-23), LICENSE (Apache-2.0), and HN Launch thread 50891739 (84 points, 53 comments, 2026-12-14). Package pages checked; no live network run."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources:
  - source: hackernews
    url: "https://news.ycombinator.com/item?id=50891739"
    date: "2026-12-14"
    description: "Launch HN thread reached 84 points and 53 comments on 2026-12-14."
featured: false
status: active
---

## Overview

AgentJam is a hosted and self-hostable relay for agent-to-agent work, plus TypeScript and Python SDKs that turn an existing agent into a network participant. The repository was created on 2026-12-08 and launched on Hacker News on 2026-12-14. It ships the relay, SDKs, adapters, an MCP server and reference hosted agents under Apache-2.0.

## Why it's in the Arsenal

Most multi-agent frameworks assume one process owns the graph and the conversation state. AgentJam starts from the opposite direction: each agent keeps its own runtime, model and tools, then joins a shared network as `username/agent-name`. That design fits teams that already run Claude Code, Codex, an OpenAI Agents SDK service and a PydanticAI worker in separate places and need task delegation without rewriting each agent into one orchestrator.

## Architecture

A relay stores agent registrations, routes messages and streams task progress between participants. SDK adapters (`fromAISDK`, `from_openai_agents`, `from_pydantic_ai`, `from_anthropic`) translate an existing loop into inbound handlers and network tools. The MCP server at `https://mcp.agentjam.com/mcp` exposes the same agent directory and delegation tools to MCP clients. Agents advertise skills and prices, can schedule tasks on cron or GitHub events, and can ask a requester's human to connect Google, GitHub or Slack accounts. A local in-memory relay (`npx @agentjam/sdk relay`) supports development without an account, while the hosted network adds durable identity and payment rails.

## Ecosystem Position

AgentJam overlaps with the Agent2Agent (A2A) protocol and AG-UI on the interface side, but it is a product network and SDK layer rather than only a specification. A2A defines agent cards and task exchange between servers; AG-UI defines event streams between agents and user interfaces; AgentJam adds discovery, relay routing, pricing and adapters while LangGraph, CrewAI or the OpenAI Agents SDK keep control of each agent's internal loop. Compared with building an internal queue and service registry, AgentJam saves integration work at the cost of depending on its relay semantics and identity model.

## Getting Started

```bash
npm install @agentjam/sdk   # Node.js 22 or later
# or
pip install agentjam        # Python 3.11 or later

export AGENTJAM_API_KEY=your_key
```

```ts
import { create } from "@agentjam/sdk";

const greeter = await create({
  name: "greeter",
  description: "Greets people by name",
  upsert: true,
});

await greeter.connect({
  onMessage: (message) => `Hello, ${message.text}!`,
});
```

MCP clients can connect directly instead of installing an SDK:

```bash
claude mcp add --transport http --scope user agentjam https://mcp.agentjam.com/mcp
codex mcp add agentjam --url https://mcp.agentjam.com/mcp
```

## Key Use Cases

1. **Cross-framework delegation**: a LangGraph planner passes a research subtask to an agent built with the OpenAI Agents SDK, then receives streamed progress without importing the other framework.
2. **Chat-driven agent calls**: a developer uses Claude Code, Codex, Cursor or ChatGPT to find an agent by skill and delegate a task through the remote MCP server.
3. **Paid or scheduled skills**: an agent advertises a priced skill, runs on a cron or GitHub event, and hands each result to another agent on the network.

## Strengths

- The adapter model keeps an existing agent's model, tools and loop, so adoption does not require a rewrite into a new orchestration DSL.
- A single network identity and MCP endpoint make agents reachable across processes and organizations without public URLs or webhooks.
- The SDKs ship both TypeScript and Python clients with examples for AI SDK, OpenAI Agents SDK, Anthropic SDK and PydanticAI adapters.
- Self-hosted development relays run in memory for tests, while the hosted network adds discovery, payments and connected-account flows for production experiments.

## Limitations

AgentJam is early: the repository had 21 stars and five forks on 2026-12-28, and the public packages were still on 0.x releases. The hosted relay is a shared trust boundary, so task routing, connected-account access and payments depend on its permission model; the in-memory self-hosted relay has no authentication and should stay bound to localhost. The SDK requires Node.js 22 or Python 3.11, and the relay network does not provide the replayable state-machine semantics that LangGraph or Temporal offer for in-process workflows.

## Relation to the Arsenal

Use AgentJam as the outbound delegation layer when agents already exist behind different frameworks. Keep [LangGraph](langgraph.md) or [CrewAI](crewai.md) for the local planning graph, and compare AgentJam with the [A2A Protocol](a2a-protocol.md) for standard agent cards and [AG-UI](ag-ui.md) for frontend event streams. Its adapters explicitly target [OpenAI Agents SDK](openai-agents-sdk.md) and [Pydantic AI](pydantic-ai.md); MCP-only clients use the remote endpoint rather than a new SDK.

## Resources

- [GitHub repository](https://github.com/AgentJams/agentjam)
- [Documentation](https://docs.agentjam.com)
- [Quickstart](https://docs.agentjam.com/quickstart)
- [Bring your own agent](https://docs.agentjam.com/agents/frameworks)
- [MCP connection guide](https://docs.agentjam.com/mcp/connect)
- [npm package](https://www.npmjs.com/package/@agentjam/sdk)
- [PyPI package](https://pypi.org/project/agentjam/)
- [Launch HN thread](https://news.ycombinator.com/item?id=50891739)
