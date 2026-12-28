---
id: claude-context
name: Claude Context
version_tracked: null
artifact_type: tool
category: rag
subcategory: advanced-rag
description: "MCP semantic code-search plugin that indexes a codebase with AST chunks and hybrid BM25-plus-vector retrieval"
github_url: "https://github.com/zilliztech/claude-context"
license: MIT
primary_language: TypeScript
org_or_maintainer: Zilliz
tags: [retrieval, code-gen, mcp, embeddings]
maturity: beta
cost_model: open-source
github_stars: 12801
github_stars_last_30d: 4
trending_score: 30
last_commit: "2026-11-24"
docs_url: null
demo_url: null
paper_url: null
paper_id: null
phase: data-and-retrieval
domain: [language]
relation_to_stack: [build-on-top, deploy-as-is]
health_signals: [org-backed, actively-maintained, community-driven]
ecosystem_role:
  - "Code-indexing MCP server that gives coding agents hybrid semantic search over a repository stored in Milvus or Zilliz Cloud"
best_for:
  - "You use Claude Code, Cursor, VS Code or another MCP client and want semantic search across a large codebase without pasting files into context"
  - "You need incremental re-indexing of changed files and AST-based code chunking rather than line-window splitting"
  - "Your team can provide an embedding provider and a Milvus or Zilliz Cloud vector database"
avoid_if:
  - "You need exact symbol navigation and compiler-grade references; this is hybrid semantic search, not a language server"
  - "You cannot use an external embedding API or run a vector database and embedding model"
  - "You need a plug-and-play zero-config index; Claude Context requires cloud or self-hosted Milvus credentials and configuration"
upstream_dependencies: []
downstream_consumers: []
alternatives: [code-graph-rag, semble]
integrates_with: [claude-code]
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against zilliztech/claude-context README and metadata (12,797 stars; push 2026-11-24). Independent: ReviewRamble MCP review (https://www.reviewramble.com/mcp-tools/claude-context); confirms AST chunking, Milvus index and MCP tools; no hands-on run."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

Claude Context is an MCP plugin that adds semantic code search to Claude Code and other AI coding agents. It indexes an entire repository and retrieves relevant code for a question such as "find functions that handle user authentication". The repository is a monorepo containing a core indexing engine, a VS Code extension and an MCP server package.

## Why it's in the Arsenal

Coding agents often burn context on whole files or grep output because they lack a semantic index. Claude Context is a focused implementation of code retrieval: AST-aware chunking, hybrid BM25 and dense vector search, incremental updates and MCP delivery. It is worth cataloguing for teams comparing code search approaches, especially where a Milvus or Zilliz vector backend is already available.

## Architecture

The monorepo has three main packages. `@zilliz/claude-context-core` is the indexing engine with embedding-provider and vector-database adapters; a VS Code extension exposes semantic code search in the editor; and `@zilliz/claude-context-mcp` provides the MCP server. The core uses AST-based code splitting with an automatic fallback to a LangChain character-based splitter, and supports file extensions, ignore patterns and embedding-model configuration.

Indexing is incremental: Merkle trees let the indexer re-index only changed files instead of rebuilding the full corpus. Retrieval combines BM25 full-text matching with dense vector search, and the README lists support for TypeScript, JavaScript, Python, Java, C++, C#, Go, Rust, PHP, Ruby, Swift, Kotlin, Scala and Markdown. Embedding providers include OpenAI, VoyageAI, Ollama and Gemini; vector storage uses Milvus or Zilliz Cloud. The MCP configuration works with Claude Code, Cursor, Void, Windsurf, VS Code MCP extensions and Cherry Studio.

## Ecosystem Position

Claude Context competes with Code-Graph-RAG and Semble, and overlaps with repository-indexing MCP servers. Compared with Code-Graph-RAG, which builds a code graph for querying and editing monorepos, Claude Context focuses on hybrid search over AST chunks and editor/MCP integration. Compared with Semble, it is more tied to Milvus or Zilliz Cloud and adds an incremental Merkle-tree index. It is not a language server, a code review agent or a full RAG chat platform. It supplies retrieval context to another agent rather than running the reasoning loop itself.

## Getting Started

The README's MCP setup requires a Zilliz Cloud or Milvus endpoint and an embedding API key such as OpenAI's. Configure the MCP server in the client with the `@zilliz/claude-context-mcp` package and point it at the vector database and embedding provider. The VS Code extension is an alternative for editor-only use, and the core package can be imported directly from TypeScript.

```bash
# Example MCP server invocation from the README:
npx -y @zilliz/claude-context-mcp@latest
# Set the embedding provider API key, vector database address and token in MCP env/config.
```

Start with a single repository, confirm ignore patterns and chunking, then measure retrieval relevance before rolling the index out to a large monorepo.

## Key Use Cases

1. **Large-repository question answering**: let a coding agent retrieve relevant functions and sections across millions of lines without reading every file.
2. **Editor-integrated search**: use the VS Code extension for semantic code search outside an agent chat.
3. **Multi-agent context service**: share an indexed codebase across MCP clients through one Milvus or Zilliz Cloud collection.

## Strengths

- Hybrid BM25 plus dense-vector retrieval gives both lexical and semantic matches.
- AST-based chunking and incremental Merkle-tree indexing are better suited to code than naive character windows.
- Supports many languages, several embedding providers and both Milvus and Zilliz Cloud.
- Available as an MCP server, VS Code extension and importable core package.

## Limitations

- Requires an embedding provider and Milvus or Zilliz Cloud; there is no fully local zero-dependency mode without configuring a model and database.
- Semantic retrieval can return plausible but wrong code and misses exact symbol relationships; pair it with grep or a language server for refactors.
- Index freshness depends on re-indexing changed files and embedding new chunks; a stale index silently degrades answers.
- MCP clients must be configured for each editor or agent, and startup timeouts or environment variables can block tool startup.
- No independent retrieval benchmark was verified for this entry; the repository focuses on setup and integration documentation.

## Relation to the Arsenal

Claude Context belongs in data-and-retrieval near Code-Graph-RAG and Semble. It is a retrieval backend for coding agents such as Claude Code rather than an agent runtime. Pair it with the Milvus and embedding-tool entries in the tools catalog, and with evaluation entries when measuring code retrieval quality against exact search baselines.

## Resources

- [GitHub repository and README](https://github.com/zilliztech/claude-context)
- [Zilliz Cloud](https://zilliz.com/cloud)
- [Milvus](https://milvus.io)
