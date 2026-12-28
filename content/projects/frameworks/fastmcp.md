---
id: fastmcp
name: FastMCP
version_tracked: null
artifact_type: framework
category: agents
subcategory: frameworks
description: "Prefect's Python framework for building MCP servers, clients and interactive tools with generated schemas and built-in auth"
github_url: "https://github.com/PrefectHQ/fastmcp"
license: Apache-2.0
primary_language: Python
org_or_maintainer: Prefect
tags: [mcp, agents, tool-use, structured-output]
maturity: production
cost_model: open-source
github_stars: 29161
github_stars_last_30d: 38
trending_score: 33
last_commit: "2026-12-28"
docs_url: "https://gofastmcp.com"
demo_url: null
paper_url: null
paper_id: null
phase: framework
domain: [language, general-purpose]
relation_to_stack: [build-on-top]
health_signals: [actively-maintained, org-backed, community-driven]
ecosystem_role:
  - "High-level Python framework for MCP servers and clients, maintained independently by Prefect with a TypeScript counterpart"
best_for:
  - "You want MCP servers with generated tool schemas, authentication and remote transports without hand-writing protocol plumbing."
  - "Your team wants Python functions exposed as MCP tools, prompts and resources, plus a typed client for calling other servers."
avoid_if:
  - "You need a Go or Rust MCP implementation; FastMCP is Python-first, with a separate TypeScript package maintained alongside it."
  - "You require only the bare protocol primitives and want the smallest dependency footprint; the official MCP Python SDK is the lower-level option."
upstream_dependencies: []
downstream_consumers: []
alternatives: [mcp-python-sdk, mcp-typescript-sdk, mcp-go-sdk]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: README/docs (29,123 stars, pushed 2026-12-26, Apache-2.0, Python). Independent: AgentStack hands-on comparison (https://agentopsguide.com/mcp-server-frameworks) tested eight MCP frameworks and ranked FastMCP best for Python; confirms Prefect maintenance, FastMCP 4 on the official SDK v2, and auth/proxy/composition features. No hands-on test."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

FastMCP is a Python framework for building Model Context Protocol servers and clients. A tool is declared as a Python function, and the framework derives its input schema, validation and documentation from that definition. FastMCP also supplies clients for connecting to local or remote MCP servers, a way to add interactive Apps inside a conversation, and a gateway component for grouping servers. Prefect maintains the standalone project; its README notes that FastMCP 1.0 was incorporated into the official MCP Python SDK in 2024.

## Why it's in the Arsenal

MCP is useful, but a minimal server still needs transport negotiation, schemas, authentication and lifecycle handling around the task logic. FastMCP packages those concerns into a framework that many Python developers already reach for. It earns a catalog entry because it represents a higher-level path than the official protocol SDK and shows how the MCP ecosystem has split into a specification-level SDK and an application-level framework.

## Architecture

Server code is organised around tools, resources and prompts. Tools are ordinary Python callables with type hints and docstrings; FastMCP converts them into MCP descriptors and validates incoming arguments before invoking the function. The client side wraps transport negotiation and session handling, so an application can connect by URL or to a local server with the same API surface. FastMCP Apps extend tool results with interactive UI rendered in the host conversation, while the gateway component fronts multiple MCP servers behind one endpoint. The README also documents a TypeScript counterpart, `@prefecthq/fastmcp-ts`, built by the same team.

## Ecosystem Position

FastMCP overlaps with the official MCP Python SDK, which is the lower-level implementation of the protocol and now contains the original FastMCP 1.0 code. The standalone FastMCP project is the upper layer: it adds opinionated server ergonomics, clients, Apps and gateway features rather than merely implementing the spec. It competes with other MCP frameworks such as mcp-agent, and it complements the TypeScript and Go SDKs on the protocol side. Teams already using the official SDK can adopt FastMCP for new servers without abandoning MCP clients written against the lower-level API.

## Getting Started

```bash
uv add fastmcp
# or: pip install fastmcp
```

Define a Python function, decorate it as a tool, and start the server with the FastMCP CLI or by calling `mcp.run()` from an application entry point. Check the installation guide for the current major version before upgrading; the README links separate migration guides from FastMCP 2 and 3 and from MCP SDK v1 and v2.

## Key Use Cases

1. **Internal API exposure**: turn service functions into MCP tools so desktop assistants and agent runtimes can call them with validated arguments.
2. **Multi-server client**: connect a Python application to several remote MCP servers and aggregate their tools behind one typed client.
3. **Approval UI inside chat**: attach an App to a tool so the user sees a form or approval card in the conversation instead of raw JSON arguments.

## Strengths

- Generated schemas and validation remove a large class of hand-written protocol boilerplate.
- Server and client abstractions share one mental model, which helps when testing both sides of an integration.
- The project is backed by Prefect and has a TypeScript counterpart for mixed-language teams.
- Apps and gateway features cover interaction and aggregation use cases beyond basic tool calls.

## Limitations

- It is Python-first; TypeScript support is a separate package and Go or Rust services need their own official SDK.
- Rapid major-version movement means server code may need migration work; the README maintains upgrade guides from FastMCP 2 and 3 for that reason.
- The framework hides transport and session details, so debugging protocol-level failures can require dropping to the lower-level MCP SDK.
- No latency or interoperability benchmark was run for this entry; production suitability still depends on the MCP host used by the application.

## Relation to the Arsenal

FastMCP is a framework-phase entry alongside the MCP Python SDK, MCP TypeScript SDK and MCP Go SDK. Use the official SDK when you need direct control of the protocol or are integrating MCP into a framework; use FastMCP when the task is to ship a Python MCP server or client quickly. Its gateway and App features also overlap with newer MCP tooling in the tools vertical.

## Resources

- [GitHub repository](https://github.com/PrefectHQ/fastmcp)
- [FastMCP documentation](https://gofastmcp.com)
- [Installation guide](https://gofastmcp.com/getting-started/installation)
