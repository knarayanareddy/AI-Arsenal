---
id: mcp-go-sdk
name: MCP Go SDK
version_tracked: null
artifact_type: library
category: agents
subcategory: libraries
description: "Official Go SDK for MCP clients, servers, transports, OAuth helpers and Skills extension support"
github_url: "https://github.com/modelcontextprotocol/go-sdk"
license: Apache-2.0
primary_language: Go
org_or_maintainer: "Model Context Protocol project"
tags: [mcp, agents, tool-use, structured-output]
maturity: beta
cost_model: open-source
github_stars: 5519
github_stars_last_30d: 10
trending_score: 31
last_commit: "2026-12-28"
docs_url: "https://pkg.go.dev/github.com/modelcontextprotocol/go-sdk"
demo_url: null
paper_url: null
paper_id: null
phase: framework
domain: [language, general-purpose]
relation_to_stack: [build-on-top]
health_signals: [actively-maintained, org-backed, community-driven]
ecosystem_role:
  - "Official Go implementation of MCP, with separate packages for protocol, custom transports, OAuth and the Skills extension"
best_for:
  - "Your agent or service is written in Go and needs typed MCP client and server packages that follow Go package conventions."
  - "You need custom JSON-RPC transports or OAuth resource-metadata support without adding a sidecar in another language."
avoid_if:
  - "You need higher-level schema generation and interactive Apps shipped as a framework; FastMCP and its Python ecosystem cover more of that surface."
  - "You need a feature that the Go SDK has not implemented yet; check its SDK-to-spec compatibility table before committing a service to Go."
upstream_dependencies: []
downstream_consumers: []
alternatives: [mcp-python-sdk, mcp-typescript-sdk, fastmcp]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: README/LICENSE (5,509 stars, pushed 2026-12-22, Go; MIT-to-Apache-2.0 transition). Independent: Jeff Hooton guide (https://hooton.codes/blog/building-mcp-servers-in-go) confirms official SDK with Google, stdio/SSE/HTTP transports and verbose functional options. No Go build run."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

The MCP Go SDK is the official Go implementation of the Model Context Protocol. It is arranged as importable Go packages rather than a single monolithic client. The primary `mcp` package builds clients and servers; lower-level packages expose JSON-RPC transports, OAuth primitives and the Skills extension. A version-compatibility table in the repository maps SDK releases to the MCP specification versions they support.

## Why it's in the Arsenal

Go is a common language for agent gateways, backend services and infrastructure controllers, all of which may need to expose or call MCP capabilities. A Python-only MCP story forces those services into sidecars or custom HTTP bridges. The Go SDK provides the official package boundary, making it a natural framework-phase peer to the Python and TypeScript SDK entries.

## Architecture

The README lists five importable package areas. `mcp` contains the main APIs for constructing and using MCP clients and servers. `jsonrpc` is for implementers who need a custom transport. `auth` supplies OAuth primitives, and `oauthex` adds protocol extensions such as Protected Resource Metadata. `extensions/skills` provides opt-in support for Skills discovery, directory browsing and content verification. The repository states that it endeavours to implement the full MCP specification and keeps feature documentation mapped to those packages. Each SDK version lists the latest supported specification and every specification revision it can speak, which matters when a host and server are released on different schedules.

## Ecosystem Position

The Go SDK overlaps with the official Python and TypeScript SDKs, but it is designed around Go's package and interface style rather than a cross-language wrapper. FastMCP is a higher-level Python framework and has no equivalent Go framework in this catalog, so Go teams needing decorators and generated schemas usually pair this SDK with their own application structure. It is complementary to agent frameworks such as Eino: Eino organises model and tool workflows, while the Go SDK handles the MCP wire boundary to external servers or hosts.

## Getting Started

```bash
go get github.com/modelcontextprotocol/go-sdk@latest
```

Import the `mcp` package for client or server construction and read the repository's `docs/` directory for feature guides and examples. Begin with a stdio server and an in-memory client call in tests, then add OAuth or the Skills extension when the basic capability list works with your host.

## Key Use Cases

1. **Go MCP server**: expose internal platform operations as tools so desktop agents and other hosts can list and call them.
2. **Gateway or orchestrator client**: connect a Go service to one or more remote MCP servers with a typed client instead of hand-coded JSON-RPC requests.
3. **OAuth-protected resource**: use the `auth` and `oauthex` packages to publish resource metadata and enforce token requirements on a remote MCP endpoint.
4. **Skill discovery**: opt into the Skills extension to browse and verify packaged instructions without building a separate registry.

## Strengths

- The package split keeps protocol logic, custom transports and OAuth helpers independently importable.
- Official status gives Go teams the same protocol direction as the Python and TypeScript implementations.
- The published compatibility table makes specification support explicit rather than implied by release date.
- Skills extension support is available as an opt-in package instead of changing the core API.

## Limitations

- The SDK is Go-only, and frameworks built on top of it are less numerous than in the Python MCP ecosystem.
- Not every specification feature or extension is equally mature in every official SDK; the compatibility table and package docs must be checked for the host feature you need.
- MCP is still changing quickly, and Go module upgrades may require coordinated changes when both client and server are in the same repository.
- The LICENSE file describes an ongoing transition from MIT to Apache-2.0 for new contributions; verify the applicable license before redistributing.
- This review did not compile or run a Go client or server against a real MCP host.

## Relation to the Arsenal

MCP Go SDK is a library-phase entry alongside MCP Python SDK and MCP TypeScript SDK. Use it where the calling service is written in Go; pair it with Eino when a Go agent framework is also needed. For the higher-level Python path with generated schemas and Apps, see FastMCP in this folder; for protocol-level details, the Python and TypeScript entries cover the sibling implementations.

## Resources

- [GitHub repository](https://github.com/modelcontextprotocol/go-sdk)
- [Go package documentation](https://pkg.go.dev/github.com/modelcontextprotocol/go-sdk)
- [Client and server feature docs](https://github.com/modelcontextprotocol/go-sdk/tree/main/docs)
