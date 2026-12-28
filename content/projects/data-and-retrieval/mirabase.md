---
id: mirabase
name: Mirabase
version_tracked: null
artifact_type: platform
category: rag
subcategory: platforms
description: "Open-source context system that compiles versioned files, searchable knowledge and agent memory into cited, token-budgeted context packs"
github_url: "https://github.com/mirabase/mirabase"
license: Apache-2.0
primary_language: TypeScript
org_or_maintainer: Mirabase
tags: [rag, memory, retrieval, mcp, self-hosted]
maturity: beta
cost_model: open-source
github_stars: 1945
github_stars_last_30d: 280
trending_score: 52
last_commit: "2026-12-28"
docs_url: "https://mirabase.io/developers"
demo_url: null
paper_url: null
paper_id: null
phase: data-and-retrieval
domain: [language]
relation_to_stack: [deploy-as-is, build-on-top]
health_signals: [org-backed, community-driven, actively-maintained]
ecosystem_role:
  - "Context compiler that turns a versioned file space, knowledge index and long-term memory into one cited context pack per task"
best_for:
  - "Several agents such as Claude Code and Codex need to read and write one shared Space tied to versioned project files"
  - "You want retrieved context returned as one cited, token-budgeted pack instead of separate file, search and memory calls"
  - "You need self-hosted source with an API-compatible hosted option for evaluation or team deployment"
avoid_if:
  - "You only need a static vector index over documents; Mirabase adds versioned files, background memory extraction and a compiler layer"
  - "You cannot run a server with an LLM connection for background memory extraction and embeddings"
  - "You need a large mature ecosystem or independent benchmark evidence; this is a small, very new project"
upstream_dependencies: []
downstream_consumers: []
alternatives: [openviking, mem-os]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against mirabase/mirabase README, developer docs and metadata (1,665 stars; push 2026-12-26). Independent: Dirty Static profile (https://dirtystatic.com/articles/mirabase-acts-as-dropbox-for-agent-context); notes pre-release API and project-reported LoCoMo results; no hands-on run."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

Mirabase is an open-source context system for AI agents built around one idea: files in, context out. It keeps a versioned file system, a searchable knowledge base and long-term memory on the same data, then uses a Context Compiler to return one cited context pack per task within a token budget. Claude Code, Codex and other MCP clients read and write the same Space.

## Why it's in the Arsenal

Agents usually see a project through three disconnected stores: files on disk, a vector index and a memory service. When a file changes, the other two can go stale without anyone noticing. Mirabase ties all three layers to one versioned source and returns a single cited pack. That is a useful design pattern for agent context engineering, and it is concrete enough to compare against file-native memory and RAG platforms in the catalog.

## Architecture

A Space builds three connected layers from the same source data: versioned files, indexed knowledge and long-term memory. The Context Compiler reads across all three and returns one context pack per task with citations and a token budget. When a file changes, the next agent can inspect the diff and current version, then call `POST /v2/retrieval/context` for cited passages. With a language model connected, Mirabase extracts memories in the background, links each memory to a source version and sentence, and updates it when the file changes.

The engine is written primarily in TypeScript and published under Apache-2.0. It exposes an HTTP API and MCP integration, and it can be self-hosted or used through Mirabase Cloud, which the README says runs the same engine and API at mirabase.io. The documentation distinguishes the open-source engine from the hosted service, and includes editions, comparison and FAQ pages. This matters for deployment: the API boundary is shared, but the cloud path moves operation and data residency to the hosted service.

## Ecosystem Position

Mirabase competes with file-native memory systems and context layers such as OpenViking and MemOS. Compared with OpenViking, which exposes a virtual filesystem plus vector index and summaries, Mirabase combines a versioned real-file layer with a single compiler output and background memory extraction. Compared with MemOS, which focuses on a self-evolving memory OS, Mirabase centers on task context assembly across files, knowledge and memory. Compared with a plain RAG platform such as RAGFlow, it is smaller and agent-context-oriented rather than document-chat-oriented. It is not an agent runtime or a general vector database.

## Getting Started

The developer docs at mirabase.io/developers cover self-hosting and the API, while the README explains the Space model and the context endpoint. Start a local instance, create a Space from a small folder, connect one MCP client and request a context pack for a task. Only connect a language model for background memory extraction after verifying what data the instance is allowed to send.

```bash
# Self-host per the developer docs, then connect an MCP client such as Claude Code or Codex.
# Context request endpoint:
# POST /v2/retrieval/context
```

## Key Use Cases

1. **Shared code and project context**: give several agents one versioned Space so a changed file is visible to the next agent immediately.
2. **Token-budgeted handoff**: return a cited pack for the current task instead of loading whole files and separate memory search results into the prompt.
3. **Reviewed memory growth**: let background extraction propose memories linked to source sentences, then inspect and edit the underlying files.

## Strengths

- Single data model for files, knowledge and memory reduces drift between separate stores.
- Context Compiler returns a cited, token-budgeted pack, which fits agent handoffs and task scopes.
- Self-hosted engine and hosted service share the same API, lowering migration work.
- Versioned files and sentence-level memory links make sources inspectable.

## Limitations

- Very new and small: 1,665 stars and active development since late 2026, with no independent production evidence found.
- Background memory extraction requires an LLM connection, which adds cost, latency and data-flow considerations.
- The token-budgeted pack can omit context; teams must tune budgets and inspect citations for critical tasks.
- Running a self-hosted server with storage, embeddings and MCP connections is more work than a static file index.
- The hosted cloud option is a separate service; verify pricing, retention and data location before using it for sensitive files.

## Relation to the Arsenal

Mirabase belongs in data-and-retrieval near OpenViking and MemOS. It complements agent systems that need shared context across Claude Code, Codex or other MCP clients. Use it as a reference for cited context compilation and version-aware memory; pair it with observability entries when tracking what context an agent actually received.

## Resources

- [Developer documentation](https://mirabase.io/developers)
- [What is Mirabase](https://mirabase.io/what-is-mirabase)
- [GitHub repository](https://github.com/mirabase/mirabase)
