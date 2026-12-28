---
id: code-graph-rag
name: Code-Graph-RAG
version_tracked: null
artifact_type: framework
category: rag
subcategory: advanced-rag
description: Multi-language codebase knowledge-graph RAG with deterministic graph queries, semantic search, AST-safe refactoring, and MCP access
github_url: https://github.com/vitali87/code-graph-rag
license: MIT
primary_language: Python
org_or_maintainer: vitali87
tags:
  - rag
  - retrieval
  - code-gen
  - graphs
  - mcp
maturity: beta
cost_model: open-source
github_stars: 5493
github_stars_last_30d: 1
trending_score: 30
last_commit: "2026-12-28"
docs_url: null
demo_url: null
paper_url: null
paper_id: null
phase: data-and-retrieval
domain:
  - language
  - general-purpose
relation_to_stack:
  - deploy-as-is
  - build-on-top
health_signals:
  - actively-maintained
  - community-driven
ecosystem_role:
  - Codebase knowledge graph that combines Tree-sitter parsing, compiler frontends, and runtime traces for graph, semantic, and refactoring queries
best_for:
  - You need an agent to query a mixed-language monorepo by structure, call relationships, or semantic intent rather than grepping files
  - You want deterministic graph queries and AST-safe refactoring exposed through a CLI, Python SDK, and MCP server
  - You prefer an embedded graph database with no separate server for code understanding
avoid_if:
  - Your codebase is a single small file set where a simple grep or compiler tooling is faster than building a graph
  - You need guaranteed parser coverage for an unsupported language or a complex build system with no runtime traces
  - You cannot run a Python/Rust toolchain or expose a local MCP server to your agent
upstream_dependencies: []
downstream_consumers: []
alternatives:
  - xerj
  - openkb
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: |-
  Verified against official GitHub repository/docs and independent hands-on code-graph-rag working note (https://www.betagento.com/ai/2026/10/26/index-source-code-with-code-graph-rag, 2026-10-26) on 2026-12-25; no hands-on run.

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

Code-Graph-RAG parses a multi-language codebase with Tree-sitter, augmented by compiler-grade frontends and runtime traces where available, and builds a knowledge graph of its structure in an embedded graph database that needs no server. It exposes deterministic graph queries, semantic search, and AST-safe refactoring through a CLI, Python SDK, and MCP, and works across a monorepo of mixed languages under one unified graph schema.

## Why it's in the Arsenal

- It treats code understanding as a graph and retrieval problem rather than a pure text-chunk search problem.
- The same graph supports structural queries, semantic search, and refactoring, which are usually separate tools.
- An embedded graph database and MCP server make it usable in an agent workflow without operating a separate graph service.

## Architecture

The indexing pipeline parses repository files with Tree-sitter and optional compiler-grade frontends, extracts definitions, calls, imports, and dependencies, and writes them into an embedded graph database under a unified multi-language schema. Runtime traces can enrich the graph when available. Query paths include deterministic graph traversal, semantic search over code, and AST-safe refactoring; the Rust engine now indexes Go by default and supports a JS/TS preview, and the project documents self-hosted ArcadeDB and gRPC integration for larger setups. The CLI, SDK, and MCP server all read the same graph.

## Ecosystem Position

Code-Graph-RAG overlaps XERJ and OpenKB as local retrieval for agents, but it is specialized for source code structure and refactoring rather than general search or document wikis. Compared with a vector code search tool, it adds graph relationships and deterministic queries; compared with an IDE language server, it provides a persistent multi-language graph and MCP interface for agents. It is not a full static analyzer or a replacement for tests, and language coverage varies.

## Getting Started

Install with `uv` or `pipx` as documented, start a repository index with `cgr start --update-graph`, then query the graph or launch the MCP server. The README links the Python SDK, MCP tools, supported languages, and Rust engine notes; begin with one repository, inspect the graph, and run a refactor test in a branch before trusting edits.

## Key Use Cases

1. **Monorepo navigation**: ask for callers, definitions, and dependency paths across mixed languages in one graph query.
2. **Agent code refactoring**: expose AST-safe transforms through MCP so an agent can rename or move symbols with test verification.
3. **Code search by intent**: combine semantic search with structural graph filters to find the right implementation.

## Strengths

- Unified multi-language graph with structural, semantic, and refactoring operations.
- Embedded database and MCP server reduce infrastructure overhead.
- Active MIT project with a Python SDK, CLI, Rust engine work, and documented language support.

## Limitations

- Graph quality depends on parser and frontend coverage; dynamic languages, generated code, build macros, and unsupported languages can produce incomplete or misleading edges.
- AST-safe refactoring still needs tests and review, and runtime traces may require instrumentation; the embedded database can become large on big monorepos.
- The project is fast-moving, with Rust engine and language-preview changes; pin a version and validate indexing on your repository, and note that no indexing run was performed for this entry.

## Relation to the Arsenal

Code-Graph-RAG belongs in the data-and-retrieval phase as code-oriented graph RAG beside XERJ and OpenKB. Read it when an agent needs structural understanding of a codebase rather than generic document search. It complements agent coding tools and evaluation entries by making code context explicit and queryable.

## Resources

- [GitHub repository](https://github.com/vitali87/code-graph-rag)
- [Code-Graph-RAG usage and MCP docs](https://github.com/vitali87/code-graph-rag#what-it-does)
- [Issue tracker and release notes](https://github.com/vitali87/code-graph-rag/releases)
