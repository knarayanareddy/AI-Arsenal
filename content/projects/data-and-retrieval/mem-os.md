---
id: mem-os
name: MemOS
version_tracked: null
artifact_type: framework
category: rag
subcategory: advanced-rag
description: Memory operating system for LLM and AI agents that unifies long-term memory storage, retrieval, management, and multimodal memory
github_url: https://github.com/MemTensor/MemOS
license: Apache-2.0
primary_language: Python
org_or_maintainer: MemTensor
tags:
  - agents
  - memory
  - retrieval
  - stateful
  - multimodal
maturity: beta
cost_model: open-source
github_stars: 12721
github_stars_last_30d: 15
trending_score: 31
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
  - Memory operating system that stores, retrieves, and manages knowledge-base, multimodal, and tool memory for agents
best_for:
  - You want one memory core for long-term facts, knowledge-base content, multimodal items, and tool memory rather than separate stores
  - You need a self-hosted memory service with Neo4j and Qdrant or a hosted cloud API and plugin path
  - You want a Memory Viewer and plugin integrations for agent harnesses while keeping the core inspectable
avoid_if:
  - You need a lightweight embedded store with no graph or vector database; self-hosting MemOS requires Neo4j and Qdrant
  - You cannot allow memory data or model calls to leave your environment and do not want to operate the self-hosted stack
  - You need a stable API with a long support record; MemOS 2.0 is a fast-moving research-origin product
upstream_dependencies: []
downstream_consumers: []
alternatives:
  - hindsight
  - supermemory
  - claude-mem
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: |-
  Verified against official GitHub repository/docs and independent FDEInterviews explainer on MemOS (https://fdeinterviews.com/papers/memos, 2025-07-01) on 2026-12-25; no hands-on run.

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

MemOS is a memory operating system for LLMs and AI agents, now presented as MemOS 2.0 Stardust. Its README describes unifying store, retrieve, and manage operations for long-term memory across knowledge bases, multimodal content, and tool memory, with context-aware personalization and enterprise-oriented features. It can be used as a hosted cloud API, self-hosted with its own stack, or through plugins for agent harnesses such as DeepSeek Harness and OpenClaw.

## Why it's in the Arsenal

- It treats memory as a managed subsystem with unified operations across text, multimodal, and tool memory instead of a single vector table.
- The self-hosted path with Neo4j and Qdrant shows a concrete graph-plus-vector memory architecture.
- Plugin integrations and a Memory Viewer make the memory state visible to developers using agent harnesses.

## Architecture

MemOS stores memories as cubes or structured records and combines graph and vector stores for retrieval. A self-hosted deployment requires Neo4j and Qdrant, starts a memory service, and then creates cubes, adds memories, and searches them through the service API; a Docker Compose path is documented. The hosted cloud API is an alternative, and plugins attach the same core to supported agent harnesses, with a local Memory Viewer for inspection. Retrieval combines multiple memory types and supports automatic recall and background capture in the plugin path.

## Ecosystem Position

MemOS overlaps Hindsight and Supermemory as agent memory platforms, but its distinguishing design is an operating-system framing with memory cubes and mixed graph/vector infrastructure. Compared with a standalone vector database, it adds memory lifecycle operations, multimodal memory, and agent plugins; compared with a coding-agent plugin such as claude-mem, it is broader and heavier to operate. It is not a general RAG pipeline, and teams should compare operational complexity and query quality on their own data.

## Getting Started

For the hosted path, create an API key and use the cloud API; for self-hosting, clone the repository, start Neo4j and Qdrant, run the documented service setup, and create a cube before adding and searching memories. Plugins for supported agents are installed through their own plugin commands. The README links performance notes, cloud quickstart, and self-host instructions; begin with a small cube and inspect retrieved memories in the viewer.

## Key Use Cases

1. **Personalized assistant memory**: store user facts, preferences, and past interactions and retrieve context-aware results per user.
2. **Knowledge-base plus tool memory**: keep documents and tool observations in one memory service with graph-style relationships.
3. **Agent harness plugin**: add recall and background capture to a supported harness without building a custom memory client.

## Strengths

- Unified memory operations across text, multimodal, and tool memory.
- Self-hosted graph-plus-vector architecture with a cloud alternative and Memory Viewer.
- Apache-2.0 codebase with active development and agent plugin integrations.

## Limitations

- Self-hosting requires Neo4j and Qdrant plus service configuration, which is significant operational overhead compared with an embedded library.
- The hosted cloud API sends memory data to a vendor, while the self-hosted path requires securing two databases and the service; choose deliberately for sensitive data.
- MemOS 2.0 is young and fast-moving, and README performance claims are self-reported; no installation or retrieval evaluation was performed here.

## Relation to the Arsenal

MemOS belongs in the data-and-retrieval phase beside Hindsight, Supermemory, and claude-mem. Read it when the design question involves mixed graph/vector memory or a managed memory service, not when you only need a vector index or a simple conversation buffer. It complements evaluation entries because memory quality needs task-level tests.

## Resources

- [GitHub repository](https://github.com/MemTensor/MemOS)
- [MemOS README and quickstart](https://github.com/MemTensor/MemOS#-quick-start)
- [MemOS self-host instructions](https://github.com/MemTensor/MemOS#-self-host-the-memos-service)
