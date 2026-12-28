---
id: mcp-memory-service
name: MCP Memory Service
version_tracked: null
artifact_type: service
category: rag
subcategory: platforms
description: Self-hosted persistent memory service for AI agents with REST API, MCP, OAuth, CLI, and a dashboard
github_url: https://github.com/doobidoo/mcp-memory-service
license: Apache-2.0
primary_language: Python
org_or_maintainer: doobidoo
tags:
  - agents
  - memory
  - mcp
  - self-hosted
  - retrieval
maturity: beta
cost_model: open-source
github_stars: 2243
github_stars_last_30d: 5
trending_score: 30
last_commit: "2026-12-28"
docs_url: https://mcpmemory.services/
demo_url: null
paper_url: null
paper_id: null
phase: data-and-retrieval
domain:
  - general-purpose
relation_to_stack:
  - deploy-as-is
  - build-on-top
health_signals:
  - actively-maintained
  - community-driven
ecosystem_role:
  - Self-hosted memory backend exposing one store over MCP, REST, OAuth, CLI, and dashboard interfaces
best_for:
  - You need a shared memory backend for several agent tools and frameworks, reachable through MCP and a local REST API
  - You want to self-host persistent memory with SQLite or Docker and no per-call cloud dependency
  - You want causal knowledge-graph memories and a dashboard to inspect what agents stored
avoid_if:
  - You need a managed service with a support contract; this is a community-maintained self-hosted project
  - You cannot operate a service, OAuth configuration, and database backups
  - You need massive multi-tenant scale; the project targets agent pipeline memory rather than a distributed warehouse
upstream_dependencies: []
downstream_consumers: []
alternatives:
  - basic-memory
  - hindsight
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: |-
  Verified against official GitHub repository/docs and independent security and data-flow review of mcp-memory-service (https://greenlitbooks.com/field-notes/is-mcp-memory-service-safe, 2026-09-25) on 2026-12-25; no hands-on run.

  Promoted to reviewed on 2026-12-26; batch report: docs/reports/draft-promotion-2026-12-26-projects-tools.md
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

MCP Memory Service is a self-hosted persistent memory backend for AI agents. The README describes one service with a REST API, MCP transport, OAuth, CLI, and dashboard, so different tools and frameworks can store decisions and share causal knowledge graphs through one memory layer. It publishes PyPI packages and Docker images, works with coding agents and agent SDKs, and claims millisecond retrieval without cloud API costs.

## Why it's in the Arsenal

- It covers the operational form many teams need for agent memory: a self-hosted service with multiple interfaces rather than a library embedded in one app.
- REST plus MCP plus OAuth lets a memory store serve both coding agents and custom applications.
- A local SQLite install path provides a low-friction starting point without a cloud account.

## Architecture

The service exposes memory operations over HTTP and MCP while persisting records in SQLite or a Docker-backed deployment. Agents can store decisions, retrieve context, and share causal knowledge-graph information; a CLI and dashboard provide administration and inspection, and OAuth protects endpoints when the service is shared. It integrates directly with MCP-capable coding tools and through REST with frameworks such as LangGraph and CrewAI. The architecture is a single memory service in front of local persistence, so backup, network exposure, and authentication are the main operational concerns.

## Ecosystem Position

MCP Memory Service overlaps Basic Memory and Hindsight as agent memory, but it is a service-first design with REST, MCP, OAuth, and a dashboard rather than a Markdown-first local tool or a research-oriented learning memory API. Compared with a plain vector database, it adds memory semantics and agent-facing interfaces; compared with a hosted memory platform, it keeps storage self-hosted. It is not a general document RAG stack, and teams must evaluate retrieval quality on their own memory patterns.

## Getting Started

Install the SQLite package with `pip install "mcp-memory-service[sqlite]"` for a local service, or use the Docker image and documentation for a shared deployment. Connect an MCP client such as Claude Code, Codex, or Cursor and store a test decision, then retrieve it through both the agent and the REST API. Configure OAuth and backups before exposing the service beyond localhost.

## Key Use Cases

1. **Shared code-agent memory**: let several coding agents store architectural decisions and retrieve them across sessions through MCP.
2. **Framework memory API**: call the REST API from LangGraph, CrewAI, or a custom pipeline that cannot use MCP directly.
3. **Inspectable memory dashboard**: review what agents stored and clean up stale or conflicting memories.

## Strengths

- Multiple access interfaces (MCP, REST, OAuth, CLI, dashboard) over one self-hosted store.
- SQLite quick start plus Docker packaging for shared deployments.
- Apache-2.0 project with integrations across coding agents and agent frameworks.

## Limitations

- Self-hosting means operating authentication, backups, upgrades, and network exposure; an exposed memory service can leak sensitive decisions if OAuth and access controls are misconfigured.
- The README's retrieval-speed claims are self-reported and depend on database size and hardware; no benchmark or deployment was run for this entry.
- It is community-maintained with a smaller user base than the largest memory platforms, so check release cadence, issue backlog, and compatibility with your agent client before relying on it.

## Relation to the Arsenal

MCP Memory Service belongs in the data-and-retrieval phase as self-hosted memory infrastructure beside Basic Memory and Hindsight. Read it when the requirement is one memory service shared by agents and applications, not when choosing a vector index or a coding-agent-only plugin. It complements security and observability entries because the service itself needs protection and monitoring.

## Resources

- [GitHub repository](https://github.com/doobidoo/mcp-memory-service)
- [Documentation site](https://mcpmemory.services/)
- [PyPI package](https://pypi.org/project/mcp-memory-service/)
