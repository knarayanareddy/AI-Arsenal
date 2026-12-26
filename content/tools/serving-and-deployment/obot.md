---
id: obot
name: Obot
type: tool
job:
  - deployment
  - orchestration
  - security-and-guardrails
description: Open-source platform for governing MCP servers, LLM access, skills and device activity across AI clients
url: https://obot.ai
cost_model: freemium
pricing_detail: MIT self-hosted Community edition is free; hosted Obot Cloud and Enterprise editions are paid, with terms not published in the docs reviewed.
tags:
  - mcp
  - routing
  - security
maturity: production
stack:
  - go
free_tier: true
free_tier_limits: Community edition is free to self-host under MIT; hosted Obot Cloud and Enterprise plans are paid.
self_hostable: true
open_source: true
source_url: https://github.com/obot-platform/obot
docs_url: https://docs.obot.ai
github_url: https://github.com/obot-platform/obot
alternatives:
  - mcp-context-forge
  - toolhive
  - truefoundry-mcp-gateway
integrates_with:
  - claude-code
  - openai-codex-cli
  - cursor
  - mcp-context-forge
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
reviewed_by: null
verdict: solid-choice
verdict_rationale: Useful when one team must govern MCP servers, LLM routes and client devices together; smaller setups may find the platform overhead unnecessary.
status: active
phase: serving-and-deployment
audience:
  - production
best_when:
  - You need a central inventory of approved MCP servers, curated virtual MCP endpoints and shared credentials for several AI clients.
  - Different teams use different clients and model providers, and you want one self-hosted control plane rather than per-tool configuration.
avoid_when:
  - You only need a lightweight local MCP proxy for one developer, because Obot adds a server, database and admin surface to operate.
  - You cannot self-host or buy an enterprise agreement and need only the free tier at large user counts, since paid cloud and enterprise features cover the broader rollout.
version_tracked: null
enrichment_status: reviewed
enrichment_notes: |-
  Verified against docs.obot.ai and independent MCP Gateway ranking (https://mcp-gateway.org/gateways/obot, reviewed 2026-11-11). GitHub live check 2026-12-25: 1,309 stars, last commit 2026-12-23, MIT. MCP/LLM gateway, vMCPs, registries, skills, device management, audit; no hands-on test.

  Promoted to reviewed on 2026-12-26; batch report: docs/reports/draft-promotion-2026-12-26-projects-tools.md
corresponding_project_entry: null
buzz_sources: []
---

## Overview

Obot is an open-source management platform for an organization's AI ecosystem. It connects clients to approved models and tools, distributes MCP servers and skills, hosts MCP servers, manages credentials and records activity across hosted services and user devices. The docs describe both an MCP gateway and an LLM gateway around a catalog of approved resources.

## Why It's in the Arsenal

As teams add Claude Code, Codex, Cursor and internal agents, the hard problem shifts from connecting one client to controlling which tools and models each person can reach. Obot addresses that governance layer while staying client- and provider-neutral.

## Key Features

- MCP Gateway with virtual MCP servers built from catalog entries and shared as one connection URL.
- LLM Gateway for routing model access through shared credentials.
- Registries and skills for distributing approved MCP servers and agent skills.
- Device management through Sentry for laptops and developer machines.
- Access control, audit records and support for hosted or remote custom MCP servers.

## Architecture / How It Works

Obot runs as a control plane with a database and proxies for MCP and model traffic. Administrators select servers from a catalog, choose tools, and publish a virtual MCP server that clients connect to. The gateway enforces user and group access, injects credentials and logs requests. A local Docker deployment is available for evaluation; the docs also cover production reference architectures and enterprise SSO.

## Getting Started

Evaluate locally with the documented Docker install, open the admin interface and create a vMCP from a catalog server. Share the generated endpoint with a supported client such as Claude Code, Codex, Cursor or VS Code. For production, review the deployment overview for database, TLS, identity provider and backup requirements before migrating users.

## Use Cases

- Publishing a curated internal MCP endpoint that exposes only approved tools to every coding agent in a company.
- Managing model provider keys centrally while letting teams use their preferred AI client.
- Auditing which MCP tools and devices were used across engineering groups.

## Strengths

- Treats MCP servers, LLM access, skills and devices as one governance surface rather than separate point tools.
- Client-neutral design fits mixed Claude, Codex, Cursor and VS Code environments.
- Self-hosting with an MIT license keeps tool definitions and activity records inside the organization.
- Virtual MCP servers provide a practical way to compose approved tools without exposing every backend.

## Limitations / When NOT to Use

Obot is a platform with a server, database, identity configuration and upgrades, so the operational cost is much higher than a single-binary proxy. The documentation at review time was on the v0.30.x line, which indicates a fast-moving product surface. Advanced organization controls and hosted convenience sit behind the cloud or enterprise offerings, and device management requires installing an agent on user machines. It governs traffic that passes through it; local client features and unmanaged tools remain outside its visibility.

## Integration Patterns

- Use vMCP endpoints as the only MCP configuration shipped to developer machines, with profiles per role.
- Put Obot in front of internal MCP servers that talk to databases or ticketing systems so credentials never land in client configs.
- Route supported model traffic through the LLM gateway to centralize provider keys and quotas.
- Export audit activity to a SIEM and pair device inventory with endpoint management tooling.

## Resources

- [Obot documentation](https://docs.obot.ai)
- [GitHub repository](https://github.com/obot-platform/obot)
- [Product site](https://obot.ai)

## Buzz & Reception


MCP Gateway's 2026-11-11 review ranked Obot second of 15 gateways, with strong authentication, credential handling, policy and audit, and partial observability. Obot's docs and repository remain the official source; no hands-on test was run for this entry.

