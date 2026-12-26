---
id: honcho
name: Honcho
type: tool
job:
  - memory-management
  - orchestration
description: "Open-source memory layer that models users, agents and sessions through background reasoning and a context API"
url: "https://honcho.dev/"
cost_model: freemium
pricing_detail: "Cloud: $5 free credit at signup, $5/month more with a card; $2 per 1M tokens ingested, unlimited reads, reasoning $0.001-$0.50 per query. AGPL-3.0 self-hosted edition."
tags:
  - memory
  - agents
  - stateful
  - self-hosted
  - cloud
maturity: production
stack:
  - python
  - typescript
free_tier: true
free_tier_limits: "$5 free credit at signup; accounts with a payment method receive $5 more each month. Ingestion is $2 per million tokens, reads are unlimited and reasoning ranges from $0.001 to $0.50 per query."
self_hostable: true
open_source: true
source_url: "https://github.com/plastic-labs/honcho"
docs_url: "https://docs.honcho.dev/"
github_url: "https://github.com/plastic-labs/honcho"
alternatives:
  - mem0
  - zep
  - letta
  - memori
integrates_with:
  - openai-agents-python
  - langchain-tool
  - mcp-toolbox
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: "Peer-centric reasoning and one context call fit persistent user memory; AGPL licensing, variable reasoning cost and unverified benchmarks make self-hosting and evaluation necessary."
status: active
phase: orchestration
audience:
  - production
best_when:
  - "An agent must remember a user across sessions, tools and machines and retrieve synthesised context rather than raw message matches"
  - "A team wants an open-source memory server that can start on Honcho Cloud and move to a self-hosted deployment"
avoid_when:
  - "Your organization cannot accept AGPL-3.0 obligations in a self-hosted deployment or wants a permissively licensed library"
  - "You need deterministic, auditable memory retrieval where an LLM-derived representation cannot be tolerated"
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: honcho.dev pricing/quickstart and plastic-labs/honcho repo (AGPL-3.0). Independent: Techsy re-scored benchmarks (https://techsy.io/en/blog/honcho-memory-review), reproducing LongMemEval S 452/500 and a 6.3-point LoCoMo lead over Haiku. No hands-on run."
buzz_sources: []
---

## Overview

Honcho is a memory layer for agents that models users, agents, groups and sessions as peers. Instead of storing only message vectors and retrieving nearest chunks, it runs background reasoning over conversations to build representations of each peer. A calling agent asks for context with a single API call and receives a summary plus synthesised facts about the user. Honcho offers Python and TypeScript SDKs, an MCP server, plugins for coding agents and both a managed cloud and an AGPL-3.0 open-source server.

## Why It's in the Arsenal

Memory tools in this catalogue largely split into vector stores with conversation extraction and full agent platforms that include memory. Honcho is a focused memory service with an explicit peer model: it treats users and agents as entities whose state changes over time. That is useful for products where the same user spans many sessions and tools. It is also a good example of a memory vendor adding a reasoning model and reasoning-based pricing, which changes both quality and cost assumptions.

## Key Features

- Peers, workspaces and sessions that model users, agents and groups over time.
- Background reasoning that derives user representations and conclusions from messages.
- Python and TypeScript SDKs, plus a CLI and MCP server.
- Plugins for coding agents such as Claude Code, Codex and Cursor that share one memory workspace.
- Honcho Cloud with usage pricing and a self-hosted server for local or private deployments.

## Architecture / How It Works

Applications create a workspace and peers, then ingest messages or events into sessions. Honcho stores the raw history and runs background reasoning jobs that update peer representations. When the agent calls the context endpoint, Honcho selects and synthesises relevant conclusions and recent messages into a compact context payload. The reasoning depth is selectable per request, from cheap minimal conclusions to deeper asynchronous synthesis. Self-hosted deployments run the FastAPI server with Postgres and a model provider, while Honcho Cloud manages the infrastructure and reasoning model.

## Getting Started

Create an API key on Honcho Cloud or start the self-hosted stack with the CLI and Docker. Define a user peer and an assistant peer, ingest a few real conversation turns, then query context to see what Honcho infers. Compare the retrieved representation with the raw messages before wiring it into an agent's system prompt. Account for the $5 signup credit and per-query reasoning prices when estimating cost.

## Use Cases

1. A coding assistant remembers a developer's preferences and project decisions across sessions and different agent tools.
2. A customer-support bot carries user context from chat into email and back without repeating onboarding questions.
3. A multi-agent product gives each agent a view of the shared user while keeping peer-specific representations.
4. A personal assistant consolidates memory across several MCP-compatible clients through one MCP server.

## Strengths

- The peer model fits multi-user, multi-agent products better than a flat conversation store.
- Background reasoning produces compact conclusions instead of injecting large message histories.
- One workspace can be shared across coding agents, SDKs and MCP clients.
- The open-source server provides a self-hosted path for local or private data.

## Limitations / When NOT to Use

- The self-hosted codebase is AGPL-3.0, which imposes copyleft obligations that some organisations cannot accept.
- Reasoning-based retrieval introduces variable cost, latency and non-determinism; the vendor notes deeper reasoning runs asynchronously.
- The published benchmark numbers are vendor-reported and were not independently reproduced here.
- Managed-cloud pricing charges for ingested tokens and reasoning queries separately, so volume needs monitoring.

## Integration Patterns

Use one workspace per product or team and peer IDs that match your existing user and agent identifiers. Ingest complete conversation turns rather than only final answers so reasoning has enough evidence. Choose reasoning depth per call: minimal for low-risk chat, deeper synthesis for onboarding or personalisation. On self-hosted deployments, put the server behind your identity provider and connect it to a dedicated Postgres instance.

## Resources

- [Honcho](https://honcho.dev/)
- [Documentation](https://docs.honcho.dev/)
- [Quickstart](https://honcho.dev/docs/v3/documentation/introduction/quickstart)
- [GitHub repository](https://github.com/plastic-labs/honcho)

## Buzz & Reception

Honcho's site reports 90.4% on LongMem S and 89.9% on LoCoMo for its Neuromancer reasoning model and about 200 ms context retrieval; these are vendor figures read on 2026-12-26 and were not independently verified. No named third-party review was identified on that date.

---
*Last reviewed: 2026-12-26 by @repo-maintainer*
