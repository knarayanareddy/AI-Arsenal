---
id: microsoft-mcp-gateway
name: Microsoft MCP Gateway
version_tracked: null
artifact_type: platform
category: tooling
subcategory: platforms
description: Kubernetes-oriented MCP reverse proxy and control plane for stateless request routing, authorization, and server lifecycle management
github_url: https://github.com/microsoft/mcp-gateway
license: MIT
primary_language: Other
org_or_maintainer: Microsoft
tags:
  - mcp
  - agents
  - kubernetes
  - security
  - routing
maturity: beta
cost_model: open-source
github_stars: 950
github_stars_last_30d: 2
trending_score: 30
last_commit: "2026-12-23"
docs_url: null
demo_url: null
paper_url: null
paper_id: null
phase: framework
domain:
  - general-purpose
relation_to_stack:
  - deploy-as-is
  - build-on-top
health_signals:
  - actively-maintained
  - org-backed
ecosystem_role:
  - Kubernetes control and data plane for managing MCP server instances and routing each request to a ready server
best_for:
  - You run MCP servers on Kubernetes and need a control plane to deploy, update, delete, and route requests across replicas
  - You want stateless request routing with authentication and authorization in front of MCP servers
  - You are building a shared MCP platform for multiple agents and need per-request dispatch and server lifecycle APIs
avoid_if:
  - You have legacy MCP clients; this version requires MCP 2026-07-28 clients and does not provide legacy initialization or protocol downgrade
  - You want a lightweight local stdio proxy for a single server; Docker MCP Gateway or a simple bridge is much smaller
  - You cannot run Docker Desktop, Kubernetes, or .NET 8 build tooling for local development
upstream_dependencies: []
downstream_consumers: []
alternatives:
  - docker-mcp-gateway
  - agentgateway
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: GitHub repo/README (948 stars, last commit 2026-12-22, MIT, Csharp/.NET). Independent: Permit comparison (https://www.permit.io/blog/open-source-mcp-gateways-compared-2026) confirms Kubernetes routing and Entra ID app roles, but notes per-tool-call policy beyond them is not documented. Requires MCP 2026-07-28; no deployment run."
added_date: '2026-12-25'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

Microsoft MCP Gateway is a reverse proxy and management layer for Model Context Protocol servers. It targets scalable, stateless request routing, authorization, and lifecycle management of MCP servers in Kubernetes environments. The README flags a breaking change: this version requires MCP `2026-07-28` clients and adapters and does not provide legacy initialization, transport sessions, or protocol downgrade.

## Why it's in the Arsenal

- It treats MCP infrastructure as a control plane and data plane problem, which fits teams running many MCP servers behind shared endpoints.
- Stateless routing and authorization are practical requirements when agents should not connect directly to every server instance.
- It is a Microsoft-maintained reference for MCP on Kubernetes, including a documented breaking protocol change and migration guide.

## Architecture

The control plane exposes REST APIs to deploy, update, and delete MCP server instances, while the data plane routes each MCP request to a ready server instance and enforces authentication and authorization. The repository includes .NET 8 services, Kubernetes deployment assets, sample servers, and a local Docker registry workflow for development. Agents and sessions are supported as a preview, and tool registration and dynamic routing let servers be added without static client rewrites. Because the gateway is stateless at the request layer, it avoids transport-session pinning but requires clients that speak the current protocol revision.

## Ecosystem Position

Microsoft MCP Gateway overlaps Docker MCP Gateway and Agentgateway as MCP infrastructure, but it targets Kubernetes and a stateless control/data-plane split instead of local Docker catalog management or agent-to-LLM proxying. Compared with a local stdio bridge, it adds lifecycle APIs and centralized authorization. It is not a lightweight developer tool, and it explicitly does not support legacy protocol sessions, so clients must be current.

## Getting Started

Follow the local deployment guide: install .NET 8 SDK and Docker Desktop or Kubernetes, start a local registry, build and push a sample server, then deploy the gateway with the documented manifests or Azure one-click path. Verify the client speaks MCP `2026-07-28` before connecting, and read the migration guide for breaking changes.

## Key Use Cases

1. **Shared MCP platform**: route multiple agents to managed MCP server replicas with centralized authorization.
2. **Kubernetes MCP lifecycle**: deploy and update MCP servers through control-plane APIs instead of editing every client config.
3. **Tool registration experiments**: test dynamic tool routing and agent/session preview features in a controlled cluster.

## Strengths

- Clear control-plane and data-plane separation with stateless request routing.
- Microsoft-backed MIT-licensed implementation with Kubernetes and Azure deployment paths.
- Explicit protocol-version migration guidance rather than silent legacy support.

## Limitations

- The breaking MCP `2026-07-28` requirement excludes legacy clients and servers, and no downgrade path exists in this version; upgrading is a fleet-wide client change.
- Local setup needs .NET 8, Docker Desktop, and Kubernetes, which is much heavier than a local MCP bridge; production hardening also depends on cluster networking and authorization configuration.
- It is an early project with less than a thousand stars, and no deployment was run for this entry; validate the preview agent/session features and security model before production use.

## Relation to the Arsenal

Microsoft MCP Gateway belongs in the frameworks phase as production MCP infrastructure beside Docker MCP Gateway and Agentgateway. Read it when MCP servers must be managed on Kubernetes with a shared authorization and routing layer, not when a single developer needs one local server.

## Resources

- [GitHub repository](https://github.com/microsoft/mcp-gateway)
- [MCP protocol 2026-07-28 migration guide](https://github.com/microsoft/mcp-gateway/blob/main/docs/mcp-2026-07-28.md)
- [Model Context Protocol](https://modelcontextprotocol.io/introduction)
