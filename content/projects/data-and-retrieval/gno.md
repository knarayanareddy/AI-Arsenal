---
id: gno
name: GNO
version_tracked: "v2.24.0"
artifact_type: platform
category: rag
subcategory: advanced-rag
description: "Local knowledge engine indexing files and code with hybrid BM25 and vector search, cited answers and MCP access"
github_url: "https://github.com/gmickel/gno"
license: MIT
primary_language: TypeScript
org_or_maintainer: "Gordon Mickel"
tags: [rag, retrieval, local, mcp, agents, embeddings]
maturity: beta
cost_model: open-source
github_stars: 120
trending_score: 0
last_commit: "2026-12-26"
docs_url: "https://gno.sh/docs"
demo_url: null
paper_url: null
paper_id: null
phase: data-and-retrieval
domain: [language, general-purpose]
relation_to_stack: [deploy-as-is, build-on-top]
health_signals: [actively-maintained, community-driven]
ecosystem_role:
  - "Local knowledge engine that combines one SQLite-backed index, explainable hybrid retrieval and bounded evidence capsules for agents"
best_for:
  - "You keep notes, PDFs, Office files and code in folders and want one local index that a CLI, browser and coding agent can all query."
  - "You need an agent answer to carry a bounded evidence bundle with line spans, hashes and explicit coverage gaps."
avoid_if:
  - "You need a multi-user server with role-based access control and concurrent remote clients; GNO is designed around a local resident core."
  - "You want a minimal search wrapper with no model setup; GNO's semantic and verification features require extra local model or index configuration."
upstream_dependencies: []
downstream_consumers: []
alternatives: [basic-memory, pageindex, claude-context, ragflow]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: GitHub README/docs, gno.sh docs, releases v2.21.0-v2.24.0 (2026-12-15 to 2026-12-26), ungh metadata (120 stars; created 2025-12-16; pushed 2026-12-26). Verified MIT and TypeScript/Bun. Project-run benchmarks; no hands-on test."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

GNO is a local knowledge engine built by Gordon Mickel around one SQLite-backed index for folders of Markdown, source code, PDFs, Office files and portable mail, calendar or transcript exports. It exposes keyword search, vector search and hybrid retrieval through a CLI, web workspace, REST API, TypeScript SDK, MCP server and headless daemon. Beyond ordinary RAG, it compiles evidence into bounded Context Capsules with exact line spans, content hashes and a list of what was not found. The project shipped five tagged releases between 2026-12-15 and 2026-12-26.

## Why it's in the Arsenal

Local knowledge tools usually choose between a readable filesystem and an opaque retrieval stack. GNO makes the index local and inspectable while adding stronger evidence controls: one retrieval core serves every surface, hybrid results can explain their rank, and verified answers can withhold a draft when support is incomplete. That makes it a useful reference for teams designing agent memory and citation pipelines on a single machine, and its December release cadence makes the implementation worth tracking.

## Architecture

GNO runs as a Bun and TypeScript package over SQLite, FTS5 and sqlite-vec, with optional local model inference through llama.cpp. A canonical mirror normalizes line endings, Unicode and line numbers so citations remain stable across source formats; converters and structure-aware chunkers feed a store, embedding and rerank port layer. Search combines BM25, vector candidates, reciprocal rank fusion and a cross-encoder reranker; `gno query --explain` exposes the scoring stages. `gno serve` and `gno daemon` share one resident core that owns the watcher, scheduler, jobs, MCP endpoint and writer coordination. Context Capsules compile a goal-specific evidence bundle under one token budget, and the egress policy applies `local_only`, `lan` or `remote` boundaries per collection.

## Ecosystem Position

GNO overlaps with [Basic Memory](./basic-memory.md), [PageIndex](./pageindex.md), [Claude Context](./claude-context.md) and [RAGFlow](./ragflow.md). Compared with Basic Memory, it covers more file formats and adds hybrid ranking, capsules and verification, while Basic Memory is a simpler Markdown memory service. Compared with PageIndex, GNO does not rely on model-guided document trees at query time; its default retrieval is BM25 plus optional embeddings over local chunks. Compared with RAGFlow, GNO is single-user and local-first rather than a multi-tenant platform. It complements local model runtimes and coding agents that consume MCP or CLI tools.

## Getting Started

The README requires Bun 1.4.1 or newer, and macOS vector search needs Homebrew SQLite. Install globally, activate a folder, and connect an agent:

```bash
bun install -g @gmickel/gno
gno setup ~/notes --name notes
gno skill install --target claude --scope user
gno agents install --target claude
gno agents verify --target claude
gno search "DEC-0054"
gno vsearch "retry failed jobs with backoff"
gno query "JWT refresh token rotation" --explain
```

`gno setup` waits for BM25 to return an actual corpus-derived hit before reporting success, and semantic embedding runs as a separate step. Add collections with `gno collection add`, record collection purpose with `gno context add`, then use `gno context build` and `gno context verify` when an agent needs a re-checkable evidence bundle.

## Key Use Cases

1. **Local second brain**: index mixed notes, code and PDFs in place and query them from the terminal, browser workspace or an MCP client.
2. **Auditable agent research**: compile a Context Capsule for a decision, hand the bounded evidence to an agent, and re-verify the hashes later when sources change.
3. **Private coding-agent memory**: let Claude Code or another MCP client search project documents and prior session notes without uploading the corpus to a hosted service.

## Strengths

- Six interfaces share one retrieval core, so CLI, web, SDK, API, MCP and daemon results do not drift apart.
- Context Capsules include line ranges, content hashes, coverage gaps and one token budget; verified Ask abstains when a draft is not fully supported.
- Per-collection egress policy makes local, LAN and remote processing an explicit choice.
- The repository includes the benchmark corpora and limitations alongside its published context-reduction numbers.

## Limitations

GNO is a single-user local system with 120 stars at review time, not a clustered multi-tenant service. It requires Bun and a separate embedding pass for semantic search, and macOS vector search depends on a Homebrew SQLite build. The feature set is broad, so setup and troubleshooting cover more moving parts than a plain CLI search tool. The README reports a Context Capsule benchmark of 48 paired tasks with 100% task accuracy retained and roughly 49% fewer retrieval calls, but these are project-run measurements with the harness committed to the repository; no independent reproduction was identified as of 2026-12-28.

## Relation to the Arsenal

GNO belongs in the data-and-retrieval phase beside [Basic Memory](./basic-memory.md), [PageIndex](./pageindex.md), [Claude Context](./claude-context.md), [RAGFlow](./ragflow.md) and [claude-mem](./claude-mem.md). Choose GNO when local multi-format search, explainable ranking and hash-verifiable evidence matter together. Choose Basic Memory for the smallest Markdown memory workflow, or RAGFlow when a team needs a shared server UI. GNO's capsule and egress ideas are also useful references for teams building their own agent retrieval layer.

## Resources

- [GitHub repository](https://github.com/gmickel/gno)
- [GNO documentation](https://gno.sh/docs)
- [Architecture guide](https://gno.sh/docs/architecture)
- [Release v2.24.0](https://github.com/gmickel/gno/releases/tag/v2.24.0)
- [MIT license](https://github.com/gmickel/gno/blob/main/LICENSE)
