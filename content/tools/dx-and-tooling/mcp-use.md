---
id: mcp-use
name: mcp-use
type: tool
job:
  - prototyping
  - orchestration
description: TypeScript framework for building, testing and shipping MCP servers, clients and agent connectors
url: https://manufact.com/mcp-use
cost_model: open-source
pricing_detail: MIT-licensed open-source framework; free to install and self-host. Model and hosting costs are separate.
tags:
  - mcp
  - tool-use
  - agents
maturity: production
stack:
  - typescript
free_tier: true
free_tier_limits: MIT open-source framework is free to self-host; model provider and hosting costs remain separate.
self_hostable: true
open_source: true
source_url: https://github.com/mcp-use/mcp-use
docs_url: https://docs.mcp-use.com
github_url: https://github.com/mcp-use/mcp-use
alternatives:
  - mcp-toolbox
  - mcp-context-forge
  - chrome-devtools-mcp
integrates_with:
  - openai-agents-python
  - langchain-tool
  - claude-code
added_date: '2026-12-25'
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: Useful TypeScript developer kit when you are building MCP servers or agent connectors; the MCP ecosystem itself is still changing quickly.
status: active
phase: dx-and-tooling
audience:
  - prototype
  - production
best_when:
  - You are building an MCP server or a TypeScript agent that needs to connect to several MCP servers with typed tool schemas.
  - You want a testable framework for MCP servers, clients and connectors instead of hand-writing JSON-RPC glue for each client.
avoid_when:
  - Your stack is Python-only and you do not want a Node.js runtime in the toolchain, because mcp-use is a TypeScript framework.
  - You need a fully managed hosted MCP gateway, since this is a developer library and local runtime rather than a governance service.
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against mcp-use.com, docs.mcp-use.com and github.com/mcp-use/mcp-use. MIT; 11,111 stars; pushed 2026-12-23; TypeScript/Python framework for MCP servers, clients and connectors; project now part of Manufact. Independent: Victor Motricala hands-on test of v2.12.3 (2026-11-10; https://www.victormotricala.it/ai/mcp-use). No hands-on test here."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

mcp-use is a TypeScript framework for working with the Model Context Protocol. It covers building and testing MCP servers, connecting agents to MCP servers as clients, and shipping connectors for agent environments. The project is MIT licensed and distributed through npm alongside documentation and examples.

## Why It's in the Arsenal

MCP servers are simple in concept but clients differ in transports, auth and tool schema handling. A typed framework reduces the boilerplate needed to expose tools and test them against agents, which helps teams prototype connectors without writing protocol code from scratch.

## Key Features

- TypeScript APIs for defining MCP servers, tools and resources.
- MCP client support for agents and applications.
- Local testing and development workflow with examples and docs.
- Connector patterns for agent environments such as ChatGPT plugins and Claude connectors.
- MIT license and npm package distribution.

## Architecture / How It Works

The framework wraps the MCP protocol with TypeScript abstractions for tool registration, schema validation and transport handling. A server built with mcp-use declares tools and starts a transport that compatible clients can connect to over stdio or HTTP-based MCP transports. Client helpers connect an agent runtime to one or more servers, discover tools and call them with typed inputs. The framework stays inside your process; deployment and auth remain your responsibility.

## Getting Started

Install the package from npm in a TypeScript project, define a server and register tools with typed input schemas, then run it locally with an MCP client such as Claude Desktop or a provided test harness. Use the docs examples to connect a client agent to the server and verify tool discovery before adding authentication or remote deployment.

## Use Cases

- Exposing internal TypeScript services as MCP tools for coding agents and desktop clients.
- Building a multi-server agent that aggregates tools from several MCP providers.
- Prototyping a ChatGPT plugin or Claude connector with shared schema definitions.

## Strengths

- TypeScript-first API fits Node.js and frontend-adjacent teams.
- Covers both server and client sides, so the same framework can test both ends.
- MIT licensing and simple npm installation keep adoption reversible.
- Documentation targets practical connector patterns rather than only protocol theory.

## Limitations / When NOT to Use

The framework is TypeScript-first and documentation centers on TypeScript; a Python SDK exists, but Python and Go teams may still prefer native SDKs. MCP itself is evolving, so transport details and client capabilities can change, and a framework version upgrade may require adapter changes. It is a library, not a gateway: authentication, rate limiting, tenant isolation and production observability still need separate components. If you only need to consume a single hosted MCP server, direct client setup may be simpler than adding another dependency.

## Integration Patterns

- Export internal service operations as typed MCP tools and connect them to Claude Code or Cursor during development.
- Use mcp-use client helpers to compose tools from several MCP servers inside a TypeScript agent.
- Place a gateway such as agentgateway or MCP Context Forge in front of mcp-use servers when you need shared auth and policy.
- Add unit tests around tool input schemas and error responses before exposing servers to agents.

## Resources

- [mcp-use documentation](https://docs.mcp-use.com)
- [GitHub repository](https://github.com/mcp-use/mcp-use)
- [Project site (Manufact)](https://manufact.com/mcp-use)

## Buzz & Reception

mcp-use is MIT licensed and documented as a TypeScript/Python framework for MCP servers, clients and connectors. Victor Motricala tested v2.12.3 in November 2026 and called the generated server from three clients. No independent benchmark or adoption survey was performed; verify compatibility with your target MCP clients.
