---
id: mcp-typescript-sdk
name: MCP TypeScript SDK
version_tracked: null
artifact_type: library
category: agents
subcategory: libraries
description: "Official TypeScript SDK for MCP servers and clients, with split v2 packages, Standard Schema validation and middleware adapters"
github_url: "https://github.com/modelcontextprotocol/typescript-sdk"
license: Apache-2.0
primary_language: TypeScript
org_or_maintainer: "Model Context Protocol project"
tags: [mcp, agents, tool-use, structured-output]
maturity: production
cost_model: open-source
github_stars: 14017
github_stars_last_30d: 23
trending_score: 32
last_commit: "2026-12-28"
docs_url: "https://ts.sdk.modelcontextprotocol.io/v2/"
demo_url: null
paper_url: null
paper_id: null
phase: framework
domain: [language, general-purpose]
relation_to_stack: [build-on-top]
health_signals: [actively-maintained, org-backed, community-driven]
ecosystem_role:
  - "Official TypeScript implementation of MCP, split into server and client packages for Node.js, Bun and Deno"
best_for:
  - "You are building an MCP server or client in Node.js, Bun or Deno and want the official v2 packages with middleware for common HTTP frameworks."
  - "You need schema validation with Zod, Valibot, ArkType or another Standard Schema library and an explicit separation between server and client packages."
avoid_if:
  - "Your project is Python or Go; use the official SDK for that language instead of wrapping a Node service."
  - "You maintain a v1 server on @modelcontextprotocol/sdk and cannot migrate yet; v1 lives on a separate branch with time-limited fixes rather than the v2 main line."
upstream_dependencies: []
downstream_consumers: []
alternatives: [mcp-python-sdk, mcp-go-sdk, fastmcp]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: README/LICENSE (13,994 stars, pushed 2026-12-24, TypeScript). Independent: CodeWithMarish v2 guide (https://codewithmarish.com/post/mcp-server-typescript-sdk-v2) confirms split server/client packages, Zod 4 and registerTool/serveStdio APIs. No server run tested."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

The MCP TypeScript SDK is the official TypeScript implementation of the Model Context Protocol. The main branch now carries version 2, split into separate server and client packages and aligned with the 2026-07-28 MCP specification. It targets Node.js, Bun and Deno, and includes optional middleware packages that adapt MCP transport handling to common HTTP frameworks.

## Why it's in the Arsenal

TypeScript is a common runtime for web backends, developer tools and desktop shells that need to host MCP servers or call remote ones. The official SDK defines how JavaScript and TypeScript projects should implement that boundary. It is worth cataloguing because its v2 package split and pull toward Standard Schema validation mark a concrete change in how MCP integrations are built, beyond the Python SDK that many teams already know.

## Architecture

The repository is a monorepo that publishes `@modelcontextprotocol/server` for building servers and `@modelcontextprotocol/client` for building clients. Tool and prompt schemas use Standard Schema, so applications can bring Zod v4, Valibot, ArkType or another compatible validator instead of a single SDK-specific schema layer. Small middleware packages adapt the Node HTTP transport to frameworks: `@modelcontextprotocol/node` wraps `IncomingMessage` and `ServerResponse`, while Express and Fastify helpers add app defaults and Host-header validation. The client packages include transports, high-level helpers and OAuth helpers. README states that v1.x, published as `@modelcontextprotocol/sdk`, continues on the `v1.x` branch and receives bug and security fixes for at least six months after the v2 release on 2026-07-27.

## Ecosystem Position

This SDK overlaps with the MCP Python SDK and MCP Go SDK as the official implementation for its language, and with FastMCP's TypeScript package as a higher-level alternative. FastMCP's TypeScript counterpart packages the same protocol ideas with a framework-oriented API, while the official SDK aims to track the specification and leave application structure to the caller. Middleware packages deliberately stay thin, so they compete with bespoke transport glue rather than full web frameworks. The main split is not MCP versus other protocols; it is which official SDK matches the service's runtime.

## Getting Started

```bash
npm install @modelcontextprotocol/server @modelcontextprotocol/client
# v1 projects still on @modelcontextprotocol/sdk should follow the linked v2 migration guide
```

Start from the v2 examples in `examples/` and choose a server transport before adding OAuth or middleware. If you are upgrading an existing server, run the v1-to-v2 migration guide and check every imported symbol, because v1 and v2 use different package names.

## Key Use Cases

1. **Web backend MCP server**: expose product APIs as MCP tools from an Express or Fastify service using the thin middleware for Host validation and transport wiring.
2. **Bun or Deno automation client**: connect a command-line or edge tool to remote MCP servers with OAuth and typed client helpers.
3. **Schema-driven tool design**: reuse an existing Zod or Valibot schema as the source of truth for MCP tool arguments instead of authoring JSON Schema separately.

## Strengths

- Separate server and client packages keep each side's API surface smaller than the combined v1 package.
- Standard Schema support lets teams keep the validation library already used by their application.
- Middleware adapters cover common Node HTTP setups without turning the SDK into a web framework.
- The project is official, actively released and explicit about its v1 support window.

## Limitations

- The v1-to-v2 migration is a breaking package rename; projects with large MCP surfaces need dedicated upgrade time, and v1 fixes are time-limited.
- Version 2 implements the 2026-07-28 MCP specification, so older hosts or clients may not negotiate every feature until they catch up.
- The SDK is TypeScript-only; non-JavaScript services need the Python, Go or another SDK.
- The LICENSE file describes an ongoing relicensing transition from MIT to Apache-2.0 for new contributions; redistributors should read the exact terms.
- This review did not execute a server or client in any of the supported JavaScript runtimes.

## Relation to the Arsenal

MCP TypeScript SDK is a library-phase entry in the framework vertical, alongside MCP Python SDK and MCP Go SDK. Use it when the service is written in TypeScript or JavaScript and needs the official protocol implementation. For a more framework-like TypeScript layer, FastMCP's counterpart is the closest comparison; for the protocol itself, the Python and Go entries describe the same boundary from other runtimes.

## Resources

- [GitHub repository](https://github.com/modelcontextprotocol/typescript-sdk)
- [MCP TypeScript SDK v2 documentation](https://ts.sdk.modelcontextprotocol.io/v2/)
- [v1 migration guide](https://ts.sdk.modelcontextprotocol.io/v2/migration/upgrade-to-v2)
