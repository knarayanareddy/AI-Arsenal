---
id: supermemory
name: Supermemory
version_tracked: null
artifact_type: platform
category: rag
subcategory: advanced-rag
description: Memory and context engine with user profiles, connectors, and search modes, offered as a hosted API and open-source stack
github_url: https://github.com/supermemoryai/supermemory
license: MIT
primary_language: TypeScript
org_or_maintainer: Supermemory
tags:
  - agents
  - memory
  - retrieval
  - embeddings
  - cloud
  - self-hosted
maturity: beta
cost_model: open-source
github_stars: 32340
github_stars_last_30d: 21
trending_score: 32
last_commit: "2026-12-28"
docs_url: null
demo_url: null
paper_url: null
paper_id: null
phase: data-and-retrieval
domain:
  - general-purpose
relation_to_stack:
  - build-on-top
  - deploy-as-is
health_signals:
  - actively-maintained
  - org-backed
  - community-driven
ecosystem_role:
  - Memory and context engine that combines stored user memory, search modes, profiles, and connectors behind an API and SDKs
best_for:
  - You want a drop-in memory and context API with TypeScript and Python SDKs, plugins, and an MCP option for assistant products
  - You need user profiles and configurable search modes alongside long-term memory rather than a bare vector store
  - You are evaluating hosted memory versus running a local or self-hosted instance from the open repository
avoid_if:
  - You need a small embedded library with no service dependency; this is a full platform with API, database, and connector surfaces
  - You require data to stay on infrastructure you control and cannot self-host; the hosted service is the default in many quickstarts
  - You depend on legacy v3 or v4 API routes or containerTag; the README says those shut down on December 31, 2026
upstream_dependencies: []
downstream_consumers: []
alternatives:
  - hindsight
  - mem-os
  - claude-mem
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: 'Reviewed 2026-12-26 against official README/docs and independent AI Demos test (https://aidemos.com/tools/supermemory), which confirms scoped hosted memory and inconsistent retrieval and forget behaviour. Repo metadata: 32,319 stars, MIT, last commit 2026-12-25; benchmark figures remain self-reported.'
added_date: '2026-12-25'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

Supermemory is a memory and context engine for AI applications. The README positions it as the memory layer behind assistants, with an API, TypeScript and Python SDKs, plugins, MCP support, user profiles, configurable search modes, and connectors. The company publishes memory-benchmark claims on LongMemEval, LoCoMo, and ConvoMem, and the repository supports both a hosted path and local or self-hosted setup.

## Why it's in the Arsenal

- It offers a product-oriented memory layer with profiles, search modes, and connectors rather than only a storage primitive.
- SDKs in two language ecosystems plus plugins and MCP make it easy to compare with building memory in-house.
- The open repository and local command let teams inspect the engine while the hosted service remains an adoption option.

## Architecture

Supermemory stores memory through an API and SDK layer; clients can add, search, and retrieve memory, and user profiles summarize preferences and facts. Search modes choose different retrieval behavior, while connectors bring external sources into the same store. The README documents `npm install supermemory` and `pip install supermemory`, plugins for assistants, an MCP path, and `npx supermemory local` for local use. Legacy `/v3` and `/v4` routes and `containerTag` are scheduled for shutdown on December 31, 2026, with a migration command provided.

## Ecosystem Position

Supermemory overlaps Hindsight and MemOS as a memory platform, but it emphasizes user profiles, connectors, and multiple search modes for product memory rather than only agent-experience learning. Compared with a vector database, it provides higher-level memory APIs and identity profiles; compared with claude-mem, it is API-first and works across application types rather than coding-agent sessions. It is not a complete RAG framework, and self-hosting versus hosting is a separate deployment choice.

## Getting Started

Install the SDK with `npm install supermemory` or `pip install supermemory`, create an API key for the hosted service, or try local mode with `npx supermemory local`. Add a memory, query it through the chosen search mode, and inspect the user profile endpoints. If upgrading an older integration, run the migration command before the December 31, 2026 legacy-route shutdown.

## Key Use Cases

1. **Assistant user memory**: store preferences and facts about a user and retrieve them across conversations with a profile.
2. **Connector-backed context**: pull external documents or application data into one memory store and search across them.
3. **Coding or agent plugins**: connect a memory layer to supported agent clients through plugins or MCP.

## Strengths

- Multiple SDKs, plugins, MCP, profiles, connectors, and search modes in one memory product.
- Open repository supports local or self-hosted evaluation alongside the hosted API.
- Published migration path and explicit legacy-route shutdown date reduce surprise.

## Limitations

- The memory benchmark claims in the README are company-reported and were not reproduced here; different chunking, models, and evaluation harnesses can change recall results.
- The legacy v3/v4 routes and containerTag are removed after December 31, 2026, so older integrations need migration; API churn is a real operational cost.
- Self-hosting and connectors bring storage, privacy, and access-control responsibilities; the hosted path sends data to Supermemory, so teams must choose deliberately and verify the self-host feature set.

## Relation to the Arsenal

Supermemory belongs in the data-and-retrieval phase as a memory and context platform beside Hindsight, MemOS, and claude-mem. Read it when the question is how an application should store and retrieve user or agent memory, not when choosing a vector index alone. Pair it with evaluation entries to measure memory quality on your own tasks.

## Resources

- [GitHub repository](https://github.com/supermemoryai/supermemory)
- [SDK and integration docs](https://supermemory.ai/docs)
- [Local mode and quickstart](https://github.com/supermemoryai/supermemory#quickstart)
