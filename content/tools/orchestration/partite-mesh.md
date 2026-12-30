---
id: partite-mesh
name: Partite Mesh
type: tool
job:
  - orchestration
  - deployment
description: "Open-source Go engine and managed platform that run multi-agent graphs behind an API with memory, MCP tools, versioning and traces"
url: "https://www.partite.ai/"
cost_model: open-source
pricing_detail: "Apache-2.0 engine and self-hosting free; hosted service adds governance, evaluation and debugging; hosted pricing not published on site."
tags:
  - agents
  - orchestration
  - mcp
  - self-hosted
  - graphs
maturity: beta
stack:
  - go
free_tier: true
free_tier_limits: "Self-hosted engine is free under Apache-2.0; the hosted service provides a free UI to build, test and debug meshes; paid hosted pricing is not published."
self_hostable: true
open_source: true
source_url: "https://github.com/partite-ai/mesh"
docs_url: "https://docs.partite.ai/"
github_url: "https://github.com/partite-ai/mesh"
alternatives:
  - langgraph-tool
  - mastra-tool
  - temporal
integrates_with: []
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
verdict: watching
verdict_rationale: "Coherent open-source engine with typed agent messages, versioned canaries and self-hosting, but the project is very new, hosted pricing is unpublished, and hosted evals are not in the OSS engine."
status: active
phase: orchestration
audience:
  - prototype
  - production
best_when:
  - "A product team wants to call agent features from an existing application through an API and have routing, memory, MCP tools and traces handled by one runtime."
  - "You want an Apache-2.0 Go engine that can run self-hosted or in the hosted service, with GraphQL, Terraform and CLI configuration as code."
avoid_when:
  - "You need a mature agent platform with a large integration ecosystem and published hosted pricing; Partite Mesh is beta and very new."
  - "You only need a simple single-agent SDK, or you require the hosted evaluation and governance features to be available in the open-source engine."
version_tracked: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: partite.ai, docs.partite.ai, GitHub README/LICENSE/API metadata (Apache-2.0, Go, 21 stars, created 2026-12-02, pushed 2026-12-24), HN 50824680 (Show HN, 2026-12-09). No build or hosted run."
corresponding_project_entry: null
buzz_sources:
  - source: hackernews
    url: "https://news.ycombinator.com/item?id=50824680"
    date: "2026-12-09"
    description: "Show HN launch for Partite Mesh on 2026-12-09; 3 points at fetch time."
---

## Overview

Partite Mesh is an open-source engine for running AI agents as a service that an application calls over an API. A developer defines a graph of agents, the tools each agent may use and how agents pass typed messages to one another. The app sends a request through the Conversation API, AG-UI, MCP or a webhook; the mesh coordinates models, tools, memory, human tasks and traces.

The project appeared on Hacker News as a Show HN on 2026-12-09. Its GitHub repository was created on 2026-12-02, is Apache-2.0 licensed and written in Go, and was pushed on 2026-12-24. The company also offers a hosted service that adds governance, evaluation and debugging on top of the same engine.

## Why It's in the Arsenal

Most agent frameworks ask developers to embed orchestration code inside the product. Partite takes the service-mesh approach: small agents with narrow prompts and tools exchange typed messages, while the engine handles durable requests, model routing, memory, MCP tools and versioned traffic. That separation matches teams that want the application to own the product experience while a runtime owns agent execution.

The self-hosting option and configuration-as-code path make it worth watching beside LangGraph and Mastra, even though the project is early.

## Key Features

- Agent graphs with typed messages and JSON Schema inputs and outputs; each agent has its own tools and model routing.
- Durable background requests, polling, streaming events and a notification channel for long-running work.
- Model routing across Anthropic, OpenAI, Gemini, Bedrock, Fireworks, Cerebras and OpenAI-compatible endpoints.
- A memory store that saves conversation turns, extracts facts and merges them into long-term observations scoped by user or tag.
- MCP tools, an MCP tunnel for private servers, WebAssembly "particles" for sandboxed tools and reusable skills.
- Human-in-the-loop questions and forms, plus grounding checks that require an agent to cite a tool result for marked fields.
- Versioned agent configurations, canary traffic routes, traces and hosted evaluations; configuration as code through Terraform, CLI or GraphQL.

## Architecture / How It Works

An application calls a mesh through the Conversation API, AG-UI, MCP, a webhook or a schedule. The engine routes the request to a graph of agents. Each agent has a prompt, a tool set, a model from a model set and a message schema; handoffs carry typed messages, so a change to one agent does not silently break the others. Background requests run durably and can stream or wait for completion. Memory writes store turns and extracted facts, then recall them by user or tag with separate token budgets for history and memory.

The engine can run self-hosted as a Go server on port 8080, with data in SQLite databases under `~/.partite`. In cloud-configured mode it reads mesh definitions from the hosted UI but keeps conversations and runtime data on the operator's server; in local mode it uses the CLI, Terraform or GraphQL and has no UI. MCP servers can be reached directly or through a tunnel relay for private services. Traces stay on the server unless trace upload is explicitly enabled. The hosted service layers on governance, evaluation, debugging and multi-tenant operations that are not part of the open-source engine.

## Getting Started

The repository requires Go 1.27 or later, Homebrew, or Docker. For a local self-hosted server with no cloud connection:

```bash
CONFIGURATION_MODE=local go run ./cmd/server
# or, after installing with Homebrew:
brew install partite-ai/tap/mesh
CONFIGURATION_MODE=local partite-mesh
```

A Docker image is published at `ghcr.io/partite-ai/mesh:beta`. The server listens on port 8080 and keeps data in SQLite under `~/.partite`. Authentication is disabled unless `REQUIRE_AUTH=true`; set it before exposing the server to another machine. Start with the getting-started guide on `docs.partite.ai`, define one agent and one typed tool, then add a second agent and a canary route.

## Use Cases

1. **Embedded support agent**: a SaaS product calls a mesh from its backend and streams answers while the engine handles model routing and memory for each user.
2. **Private tool access**: an agent reaches an internal MCP server through the MCP tunnel without opening inbound ports.
3. **Canary rollout**: a team versions an agent configuration, sends a small share of conversations to a candidate model and compares traces and eval scores before promotion.
4. **Human approval step**: an agent asks a question or shows a form through the application UI and waits for the answer before continuing.

## Strengths

- The service boundary keeps agent logic out of product code and lets the application call the mesh over HTTP regardless of its language.
- Typed messages, grounding checks and isolated agent tools make failure modes more local than in a single large agent prompt.
- Apache-2.0 licensing and a real self-hosting path avoid lock-in; the hosted UI can still build meshes for a self-hosted engine.
- Versioning, canary routes, traces and configuration as code treat agent changes as deployable software changes.

## Limitations / When NOT to Use

- The project is very new: 21 stars, created on 2026-12-02, and in beta. Independent production evidence is not available yet.
- Hosted pricing is not published on the site, and the hosted evaluation, governance and debugging features are proprietary; the open-source engine does not include the full hosted feature set.
- Local self-hosted mode has no UI, so operators must use the CLI, Terraform or GraphQL; exposing the server requires enabling `REQUIRE_AUTH` manually.
- Self-hosting brings SQLite state, model credentials, MCP tunnels and upgrades under the operator's responsibility.
- It asks for Go 1.27 or later, which may be ahead of some production build images.

## Integration Patterns

Call the mesh from the application through the Conversation API or AG-UI, and keep business logic in the application while tools expose the needed data and actions. Use narrow agents with typed messages and JSON Schema outputs, and connect private internal services through the MCP tunnel rather than opening firewall ports. Version every agent change, test it against recorded conversations and eval suites in the hosted service, then canary a small share of traffic before promotion.

Run the self-hosted engine close to its SQLite volume, enable authentication before external exposure, and decide deliberately whether traces are uploaded to the hosted viewer. For sensitive data, use grounding checks and per-user memory scopes rather than a shared tag.

## Resources

- [Partite](https://www.partite.ai/)
- [Documentation](https://docs.partite.ai/)
- [GitHub repository](https://github.com/partite-ai/mesh)
- [Self-hosting guide](https://docs.partite.ai/self-hosting/)
- [Getting started](https://docs.partite.ai/getting-started/)
- [Show HN thread, 2026-12-09](https://news.ycombinator.com/item?id=50824680)

## Buzz & Reception

Partite Mesh received a Show HN post on 2026-12-09 with 3 points at fetch time. The repository showed 21 stars, Go as the primary language, and a last push on 2026-12-24 when checked on 2026-12-28. The entry uses the product site, documentation, repository and launch thread; no independent production review or hands-on run was found.

---
*Last reviewed: 2026-12-28 by @repo-maintainer*
