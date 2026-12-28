---
id: memmachine
name: MemMachine
version_tracked: null
artifact_type: platform
category: rag
subcategory: platforms
description: "Open-source long-term memory layer for agents with working, episodic and profile memory over graph and SQL storage"
github_url: "https://github.com/MemMachine/MemMachine"
license: Apache-2.0
primary_language: Python
org_or_maintainer: MemMachine
tags: [memory, retrieval, stateful, self-hosted]
maturity: beta
cost_model: open-source
github_stars: 3103
github_stars_last_30d: 1
trending_score: 30
last_commit: "2026-12-28"
docs_url: "https://docs.memmachine.ai"
demo_url: null
paper_url: null
paper_id: null
phase: data-and-retrieval
domain: [language]
relation_to_stack: [deploy-as-is, build-on-top]
health_signals: [org-backed, community-driven, actively-maintained]
ecosystem_role:
  - "Memory service that separates conversational episodes from user-profile facts and exposes them through SDKs, REST and MCP"
best_for:
  - "You need a long-term memory service that stores conversational episodes separately from stable user-profile facts"
  - "You want Python, TypeScript, REST and MCP interfaces to the same memory layer from different agents or applications"
  - "You can run a server with Neo4j for episodic memory and SQL for profile data"
avoid_if:
  - "You want an embedded library with no server or graph database; MemMachine is a service with persistence dependencies"
  - "You cannot operate Neo4j and SQL alongside the memory server"
  - "You need a fully managed platform with an uptime guarantee; the open-source project is self-hosted"
upstream_dependencies: []
downstream_consumers: []
alternatives: [mem-os, hindsight, supermemory]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against MemMachine/MemMachine README, docs and metadata (3,102 stars; push 2026-12-24). Independent: AI Memory Benchmark (https://aimemorybenchmark.com/systems/memmachine) indexes published scores and labels them self-reported or competitor-reported; no hands-on run."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

MemMachine is an open-source long-term memory layer for AI agents and LLM applications. It helps an application store and recall information from past sessions across three memory types: short-term working memory, long-term episodic memory and profile memory for user facts. It is LLM-agnostic and exposes the same memory through a Python SDK, TypeScript SDK, REST API and MCP server.

## Why it's in the Arsenal

Memory services differ in what they treat as durable truth. MemMachine makes a clear split between conversational episodes and stable profile facts and backs them with different storage engines. That is a useful reference for agent architects deciding how to model memory, and its multi-language and MCP interfaces make it practical to compare with file-native and vector-first alternatives.

## Architecture

The README describes a three-part memory model. Working memory is short-term; episodic memory holds long-term conversational context; profile memory stores user facts. An application reaches MemMachine through an API layer using the Python SDK, TypeScript SDK, REST API or MCP server. MemMachine processes interactions, extracts and stores episodic and profile memory, then persists episodic memory in a graph database (Neo4j) and profile facts in SQL.

This split gives the query layer two different shapes: graph traversal over related episodic memories and direct lookup of a user's profile facts. The project is Python and Apache-2.0, supports any LLM provider including OpenAI, Anthropic, Bedrock and Ollama according to the README, and can run locally, in Docker or through the managed MemMachine Platform. The client package is `memmachine-client`, and a running server is required before an application can use the SDKs.

## Ecosystem Position

MemMachine competes with memory systems such as MemOS, Hindsight and Supermemory. Compared with MemOS, which presents a self-evolving memory operating system with cross-task skill reuse, MemMachine separates episodes and profile facts with a graph-plus-SQL backend and offers multiple SDKs. Compared with Hindsight's observation and mental-model approach, MemMachine's contract is simpler: episodic conversational memory plus user profile memory. Compared with Supermemory's memory API, MemMachine is more explicit about graph storage for episodic content. It is not a full agent framework or a RAG platform; it supplies persistence and recall to those systems.

## Getting Started

The README provides a five-minute path: start a MemMachine server locally with Docker or use the managed console, install the client package, then instantiate the client with the server URL and project or user scope. The documentation covers the quickstart, configuration and API reference. Begin with a test user and a short conversation before loading production data.

```bash
pip install memmachine-client
# A running MemMachine server is required:
# https://docs.memmachine.ai/getting_started/quickstart
```

## Key Use Cases

1. **Personalized assistant**: keep a user's stable preferences in profile memory while storing past conversations as episodic memories.
2. **Multi-client agent memory**: share one MemMachine server across a Python agent, a TypeScript app and an MCP-compatible client.
3. **Session continuity**: recall earlier episodes when a user returns, instead of replaying entire chat transcripts into the prompt.

## Strengths

- Clear separation of working, episodic and profile memory with different storage engines for graph and relational data.
- Multiple SDKs, REST and MCP interfaces cover Python, TypeScript and agent-client integrations.
- LLM-agnostic and self-hostable or available as a managed service.
- Apache-2.0 license and active development (push on 2026-12-24).

## Limitations

- The service depends on Neo4j and SQL, so operating it is heavier than an embedded memory file or SQLite library.
- Memory extraction and retrieval quality depend on the configured LLM and on how the application scopes users, projects and sessions.
- Graph database latency and backup requirements matter at scale; operators need a persistence and recovery plan.
- The managed platform and self-hosted release can differ in features; verify which interfaces and models are available in each.
- No independent benchmark or production case study was verified for this entry.

## Relation to the Arsenal

MemMachine belongs in data-and-retrieval near MemOS, Hindsight and Supermemory. It is a backend memory service for agent systems and RAG applications. Pair it with observability entries when tracking memory writes, and with privacy-governance guidance because profile and episodic memories often contain personal data.

## Resources

- [Documentation](https://docs.memmachine.ai)
- [Quickstart](https://docs.memmachine.ai/getting_started/quickstart)
- [API reference](https://docs.memmachine.ai/api_reference)
- [GitHub repository](https://github.com/MemMachine/MemMachine)
