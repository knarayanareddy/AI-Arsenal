---
id: mcp-python-sdk
name: MCP Python SDK
version_tracked: null
artifact_type: library
category: agents
subcategory: libraries
description: "Official Python SDK for building Model Context Protocol servers and clients, with tools, resources, prompts and auth helpers"
github_url: "https://github.com/modelcontextprotocol/python-sdk"
license: MIT
primary_language: Python
org_or_maintainer: "Model Context Protocol project"
tags: [mcp, agents, tool-use, structured-output]
maturity: production
cost_model: open-source
github_stars: 25303
github_stars_last_30d: 45
trending_score: 34
last_commit: "2026-12-23"
docs_url: "https://py.sdk.modelcontextprotocol.io/"
demo_url: null
paper_url: null
paper_id: null
phase: framework
domain: [language, general-purpose]
relation_to_stack: [build-on-top]
health_signals: [actively-maintained, org-backed, community-driven]
ecosystem_role:
  - "Reference Python implementation of MCP for servers and clients, maintained by the protocol project"
best_for:
  - "You want the reference Python implementation of MCP, including server primitives, OAuth client helpers and in-memory test support."
  - "Your service must expose tools, resources and prompts to any MCP host without depending on a higher-level framework's opinions."
avoid_if:
  - "You want decorators, auto-generated schemas and a higher-level server framework; FastMCP builds on MCP concepts with those conveniences."
  - "Your runtime is TypeScript or Go; use the official SDK for that language instead of bridging through Python."
upstream_dependencies: []
downstream_consumers: []
alternatives: [fastmcp, mcp-typescript-sdk, mcp-go-sdk]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: README/LICENSE (25,258 stars, pushed 2026-12-23, MIT, Python). Independent: Aditya Sharma guide (https://adityaarsharma.com/how-to-build-an-mcp-server-in-python) confirms SDK 2.4.1 behavior over stdio and HTTP. No MCP server or host run tested."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

The MCP Python SDK is the official Python implementation of the Model Context Protocol. It provides both sides of the connection: servers expose tools, resources and prompts to an LLM host, and clients connect to MCP servers with protocol-managed sessions. The package includes a command-line tool for developing and running servers, plus helpers for OAuth, OpenTelemetry tracing and testing.

## Why it's in the Arsenal

MCP has become the common plug between agents and external tools, but most application teams do not want to implement JSON-RPC framing or capability negotiation themselves. The Python SDK is the reference implementation that hosts and frameworks build against. It earns a catalog entry as the lower-level option beside FastMCP, and as the compatibility baseline for servers that must work across different MCP clients.

## Architecture

Servers are built by registering tools, resources and prompts with a server object; the SDK handles the MCP handshake, message routing and capability advertisement. Clients use matching session objects to connect over supported transports and call those capabilities. OAuth helpers manage access-token retrieval, storage and refresh for remote servers. Production-oriented features include authorization hooks, OpenTelemetry tracing and multi-worker deployment documented in the SDK guides. The extension surface includes MCP Apps for interactive UI and Skills for packaged instructions, and a testing helper lets a server be called from pytest in memory without spawning a subprocess or binding a port. The `mcp[cli]` extra adds `mcp dev`, `mcp run` and `mcp install` commands.

## Ecosystem Position

This SDK overlaps with FastMCP, which started as the higher-level API and was incorporated into the official Python SDK in 2024 before continuing as an independently maintained framework. The official SDK is the protocol reference; FastMCP adds generated schemas, Apps and gateway features. It competes with nothing in the protocol layer, but it is an alternative to the TypeScript and Go official SDKs for Python projects. The relationship to mcp-agent and other agent frameworks is complementary: they often consume the SDK to talk to servers rather than replacing it.

## Getting Started

```bash
uv add "mcp[cli]"
# or: pip install "mcp[cli]"
# The cli extra installs: mcp dev, mcp run and mcp install
```

The README shows a minimal server in roughly fifteen lines and a client in about ten. Start by calling the server from pytest in memory, then add remote transport and OAuth only after the tool contract is stable.

## Key Use Cases

1. **Expose an internal service as tools**: wrap domain operations in an MCP server so any compatible host can list and call them with validated arguments.
2. **Build an MCP client with OAuth**: connect an application to a remote server and let the SDK retrieve, store and refresh access tokens.
3. **Protocol integration testing**: call a server in memory from pytest to test tool schemas and error paths without port or subprocess management.

## Strengths

- It is the reference Python implementation, so behaviour tracks the protocol specification closely.
- The `cli` extra supplies local development and installation commands that shorten the server debugging loop.
- OAuth, OpenTelemetry and in-memory testing treat production concerns as part of the SDK rather than add-ons.
- Extensions such as MCP Apps and Skills let servers opt into newer protocol features without changing the core transport.

## Limitations

- The low-level API asks application authors to choose transports, validation and deployment structure themselves, which is more work than a decorator-first framework.
- The SDK has moved through incompatible major versions, and the README links a v1 upgrade guide because existing servers need migration effort.
- Advanced features can depend on the MCP host supporting the same extension or spec revision, so compatibility must be tested per host.
- This review fetched the docs and README but did not run a server against a real host; latency and host-specific behaviour remain unverified here.

## Relation to the Arsenal

MCP Python SDK is a library-phase entry in the framework vertical, paired with the MCP TypeScript SDK and MCP Go SDK. Use it when direct control of the protocol matters, or when a host implementation needs the reference behaviour. For application-level ergonomics such as generated schemas, Apps and gateways, see FastMCP in this folder; for client-side tool execution, see the agent frameworks that integrate MCP.

## Resources

- [GitHub repository](https://github.com/modelcontextprotocol/python-sdk)
- [MCP Python SDK documentation](https://py.sdk.modelcontextprotocol.io/)
- [MCP specification](https://modelcontextprotocol.io)
