---
id: "docker-mcp-gateway"
name: "Docker MCP Gateway"
type: "tool"
job: ["deployment","production-serving"]
description: "Docker CLI and proxy that runs MCP servers in isolated containers with shared credentials and profiles"
url: "https://docs.docker.com/ai/mcp-catalog-and-toolkit/mcp-gateway/"
cost_model: "open-source"
pricing_detail: "Open-source gateway and CLI are free; the Docker AI Governance gateway is an invite-only commercial offering."
tags: ["mcp","docker","routing","local"]
maturity: "production"
stack: ["go"]
free_tier: true
free_tier_limits: "Open-source gateway and Docker MCP Toolkit are free to use locally; Docker AI Governance is invite-only."
self_hostable: true
open_source: true
source_url: "https://github.com/docker/mcp-gateway"
docs_url: "https://docs.docker.com/ai/mcp-catalog-and-toolkit/mcp-gateway/"
github_url: "https://github.com/docker/mcp-gateway"
alternatives: ["toolhive","mcp-context-forge","mcp-toolbox"]
integrates_with: ["claude-code","cursor","mcp-toolbox"]
added_date: "2026-12-25"
last_reviewed: "2026-12-25"
added_by: "repo-maintainer"
reviewed_by: null
verdict: "recommended"
verdict_rationale: "Good default for Docker users who want MCP servers isolated as containers with central credentials, profiles and lifecycle control."
status: "archived"
phase: "serving-and-deployment"
audience: ["prototype","production"]
best_when: ["Your team already runs Docker Desktop or the Docker daemon and wants MCP servers started on demand as constrained containers.","You need per-project profiles that expose different tool sets and credentials to different AI clients without editing each client configuration by hand."]
avoid_when: ["You need a multi-tenant hosted gateway with no local Docker dependency, because this gateway is built around the Docker runtime and local profiles.","You cannot grant access to the Docker socket or manage container images on developer machines, since container lifecycle is the isolation boundary."]
version_tracked: null
enrichment_status: "draft"
enrichment_notes: "Verified against Docker docs and independent Geekflare review (https://geekflare.com/open-source/docker-mcp-gateway, updated 2026-12-15). GitHub live check 2026-12-25: public archive, 1,673 stars, last commit 2026-11-19, MIT. Container isolation, profiles, credential injection, OAuth, logging; no hands-on test."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

Docker MCP Gateway is part of Docker's MCP Catalog and Toolkit. It acts as a local proxy between MCP clients and containerized MCP servers: it starts the right container for a tool call, injects required credentials, applies restrictions and forwards the request. The open-source gateway is aimed at developer machines and teams already using Docker.

## Why It's in the Arsenal

Running MCP servers directly on a laptop leaves dependency, update and permission management to each user. Docker's gateway turns servers into images with a common lifecycle and profile model, which fits teams that already treat containers as the unit of packaging.

## Key Features

- Runs each MCP server in an isolated Docker container with restricted privileges, network access and resources.
- Central proxy for server configuration, credentials, routing and access control.
- Profiles select which servers and tools a client sees.
- OAuth support and secrets handling through Docker Desktop tooling.
- Built-in logging and call tracing for tool invocations.

## Architecture / How It Works

The gateway runs as a CLI plugin or background service that speaks to MCP clients. When a client calls a tool, the gateway resolves the owning server from the active profile, starts its container if needed, injects credentials, applies container security limits and forwards the JSON-RPC request. Servers run as sibling containers rather than processes on the host, so lifecycle, logging and image updates stay under Docker control.

## Getting Started

Enable the MCP Toolkit in Docker Desktop, or install the docker-mcp CLI plugin binary and confirm it with `docker mcp --help`. Add or select MCP servers, create a profile and connect your client to the gateway endpoint. If you use a remote client or CI, review the profile and credential setup in the official docs first.

## Use Cases

- Giving Claude Code, Cursor or another MCP client a curated tool set for a repository without globally installing servers.
- Isolating third-party MCP servers that need credentials for databases or SaaS APIs on a developer workstation.
- Standardizing MCP server versions across a team through Docker images and shared profiles.

## Strengths

- Container isolation gives a clear permission and dependency boundary that plain process launch lacks.
- Credentials are centralized instead of scattered across multiple client config files.
- Profiles make it practical to give different agents different tool subsets.
- Built on Docker images, so existing image signing and inventory practices can apply.

## Limitations / When NOT to Use

The gateway depends on a running Docker daemon or Docker Desktop and trades some latency and disk space for container isolation. It is a local-first design, not a hosted multi-tenant gateway, and organization-wide governance is gated behind Docker AI Governance rather than the open-source edition. Every server image becomes part of your supply chain, so running arbitrary community images without review defeats the isolation model. Clients that cannot use the supported MCP transports or profiles will need a different gateway.

## Integration Patterns

- Wrap approved MCP servers as containers in a custom catalog and distribute profiles to developer machines.
- Use per-project profiles that expose read-only tools to coding agents and a broader set to maintainers.
- Combine with the Docker MCP Catalog for discovery, then pin image digests for repeatable environments.
- Forward gateway logs to the team's observability pipeline when tool calls touch sensitive systems.

## Resources

- [Docker MCP Gateway documentation](https://docs.docker.com/ai/mcp-catalog-and-toolkit/mcp-gateway/)
- [GitHub repository](https://github.com/docker/mcp-gateway)
- [Docker MCP Catalog and Toolkit](https://docs.docker.com/ai/mcp-catalog-and-toolkit/)

## Buzz & Reception


Geekflare's review (updated 2026-12-15) found Docker MCP Gateway gives each MCP server a container boundary with secret blocking, while per-user access and audit require Docker's commercial gateway. The GitHub repository is a public archive as of 2026-12-25, last updated 2026-11-19; check maintenance status before adopting.

