---
id: xerj
name: XERJ
version_tracked: null
artifact_type: tool
category: rag
subcategory: libraries
description: AI-native search engine and MCP server in a single Rust binary with a facts model for querying local data
github_url: https://github.com/xerj-org/xerj
license: Apache-2.0
primary_language: Rust
org_or_maintainer: xerj-org
tags:
  - agents
  - retrieval
  - mcp
  - local
  - structured-output
maturity: beta
cost_model: open-source
github_stars: 28042
github_stars_last_30d: 44
trending_score: 34
last_commit: "2026-12-28"
docs_url: null
demo_url: null
paper_url: null
paper_id: null
phase: data-and-retrieval
domain:
  - general-purpose
  - language
relation_to_stack:
  - deploy-as-is
  - build-on-top
health_signals:
  - actively-maintained
  - community-driven
ecosystem_role:
  - Single-binary AI search engine that indexes local folders and serves full-text, structured, and facts-program queries to agents
best_for:
  - You want an agent to search a local folder of documents or code through one Rust binary and an MCP interface
  - You need a facts model that turns a natural-language question into a small program over facts you provide rather than only vector similarity
  - You prefer a self-contained binary with signed releases and no external vector database
avoid_if:
  - You need a distributed search engine over billions of documents; XERJ targets local or single-node agent search
  - You want a standard BM25-only search with no model bundle; XERJ includes a query model and a specific facts workflow
  - You cannot verify signed binaries or run a model locally, or your policy forbids adding a search service
upstream_dependencies: []
downstream_consumers: []
alternatives:
  - code-graph-rag
  - openkb
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: |-
  Verified against official GitHub repository/docs and independent XERJ review (https://andrew.ooo/posts/xerj-review-elasticsearch-compatible-search-for-ai-agents, 2026-10-16) on 2026-12-25; no hands-on run.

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

XERJ is an AI-native search engine distributed as one Rust binary. The README describes indexing a folder, searching it with full-text and structured queries, and serving agents through an MCP server; its current release model bundle, XERJ Query-1.5, turns a question into a small program over facts the user has written. The project emphasizes a self-contained search engine for AI rather than an external vector database plus scraper stack.

## Why it's in the Arsenal

- It packages local indexing, full-text and structured search, a facts API, and an MCP server in one binary.
- The facts-driven query model is a distinct retrieval design: instead of nearest-neighbor chunks, it composes a program over user-supplied facts.
- Signed release binaries and a single Rust artifact simplify deployment for agents that need search on their own machine.

## Architecture

XERJ indexes a folder into searchable data, exposing full-text and structured query paths plus a `/_facts` API and a query model that maps a question to a program over those facts. An MCP server lets agents call the engine, and the release bundle contains the model and engine together. The README documents manual installation, signed binary verification, indexing and search commands, and query prompt behavior. The engine can be pointed at a variety of local folders, but the quality of answers depends on the indexed content and the facts the user has written or extracted.

## Ecosystem Position

XERJ overlaps Code-Graph-RAG and OpenKB as local retrieval for agents, but it is a general search engine over folders rather than a code-specific graph or a document-to-wiki compiler. Compared with a vector database, it offers full-text, structured, and facts-program queries in one binary; compared with a hosted search API, it keeps data local. It is not a document parser for every format and does not replace a knowledge-management workflow.

## Getting Started

Download a signed release binary or build from source, verify the binary, and run the documented index command against a folder. Search it, then connect an MCP client to expose the engine to an agent. The README covers the query model, facts API, and manual install; start with a small folder and compare full-text and facts-program results.

## Key Use Cases

1. **Local document search for agents**: index a directory of notes and let an agent query it through MCP.
2. **Facts-backed question answering**: write structured facts and use the query model to compose a retrieval program for a question.
3. **Research corpus exploration**: search a project's docs and code without moving them into a hosted service.

## Strengths

- Single Rust binary with local indexing, multiple query modes, and an MCP server.
- Facts-program query model offers a different retrieval shape from vector search.
- Signed releases and a self-contained deployment path.

## Limitations

- The query model and search engine are young and fast-moving; query quality and facts-program correctness need verification on your own folder, and no index was built here.
- The release model bundle adds download size and model-specific behavior; results can vary with the model version and the facts you provide.
- Indexing and running an MCP server expand the local access surface; restrict which folders are indexed and review MCP exposure before connecting untrusted agents.

## Relation to the Arsenal

XERJ belongs in the data-and-retrieval phase as a local search engine for agents beside Code-Graph-RAG and OpenKB. Read it when the problem is giving an agent queryable access to a local corpus without a vector database, not when choosing a hosted search API. It complements MCP and local-model entries.

## Resources

- [GitHub repository](https://github.com/xerj-org/xerj)
- [XERJ releases](https://github.com/xerj-org/xerj/releases)
- [README index and search guide](https://github.com/xerj-org/xerj#install-by-hand)
