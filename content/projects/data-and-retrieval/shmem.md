---
id: shmem
name: shmem
version_tracked: "v0.3.59"
artifact_type: tool
category: rag
subcategory: advanced-rag
description: "Local-first long-term memory for coding agents that stores sessions in SQLite and answers with cited sources"
github_url: "https://github.com/second-moment-ai/shmem"
license: "Apache-2.0"
primary_language: "Go"
org_or_maintainer: "Second Moment"
tags: [agents, memory, local, mcp, retrieval, code-gen]
maturity: beta
cost_model: open-source
github_stars: 42
trending_score: 0
last_commit: "2026-12-28"
docs_url: "https://shmem.secondmoment.ai/docs/"
demo_url: "https://shmem.secondmoment.ai/"
paper_url: null
paper_id: null
phase: data-and-retrieval
domain: [language, general-purpose]
relation_to_stack: [deploy-as-is, build-on-top]
health_signals: [actively-maintained, org-backed]
ecosystem_role:
  - "Single-binary memory service that captures coding-agent sessions and retrieves cited decisions across sessions"
best_for:
  - "You use Claude Code, Codex, Antigravity or OpenCode and want past decisions searchable from a new session on your machine."
  - "You want a local SQLite store with shell and MCP access, without a vector database or hosted account."
avoid_if:
  - "You need an end-user memory API for a multi-tenant application rather than developer-session memory."
  - "You cannot run a Go binary or SQLite/cgo build, or your policy forbids reading local coding-agent session files."
upstream_dependencies: []
downstream_consumers: []
alternatives: [mem0, letta, honcho]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: repo README, LICENSE (Apache-2.0), release v0.3.59 (2026-12-23), ungh metadata (42 stars, created 2026-09-28, pushed 2026-12-28), docs links, and HN story 50826505 (9 points, 2026-12-09). Benchmark scores are vendor-reported on the docs page; no install or benchmark run."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources:
  - source: hackernews
    url: "https://news.ycombinator.com/item?id=50826505"
    date: "2026-12-09"
    description: "Show HN thread reached 9 points on 2026-12-09."
featured: false
status: active
---

## Overview

shmem is long-term memory for developers and coding agents, packaged as a Go single binary with a local SQLite database. It imports existing sessions from Claude Code, Codex, Antigravity and OpenCode, captures new sessions through hooks, and answers questions about past work with citations to what was said. It was shown on Hacker News on 2026-12-09 and released v0.3.59 on 2026-12-23.

## Why it's in the Arsenal

Coding agents start each session without the decisions that were made in earlier ones, so developers repeatedly re-explain context that already exists in local transcripts. shmem turns those transcripts into a searchable project memory and provides a shell command, a browser dashboard and an MCP server. Its local-first design is the main distinction: one SQLite file, an in-process embedding model and no vector database or hosted account are required for the basic workflow.

## Architecture

The installer places `shmem` and `shmem-mcp`, discovers supported coding agents, adds hooks that save each session, imports existing history and selects an answer model from an API key, local Ollama or a signed-in Claude Code or Codex session. Retrieval fuses SQLite FTS5/BM25 keyword search, recency and a small in-process embedding model; an LLM is used only to compose the final answer. `shmem query` returns matching facts without an LLM, while `shmem ask` synthesizes an answer with dated source citations. Imported history is tagged by repository or workspace, scoped mode (`SHMEM_SCOPED=1`) defers capture until `shmem init` runs in a project, and optional `shmem login` enables cross-machine or team sharing.

## Ecosystem Position

shmem targets developer-session memory for terminal coding agents, where [Mem0](../../tools/orchestration/mem0.md) provides a general agent memory API, [Letta](../../tools/orchestration/letta.md) is a stateful agent runtime, [Honcho](../../tools/orchestration/honcho.md) models users and sessions through background reasoning, and [Graphiti](./graphiti.md) builds a temporal knowledge graph. Those systems are alternatives when an application needs a memory service with its own agent state or graph model; shmem complements them rather than replacing a general memory API. shmem's boundary is narrower: capture local coding-agent sessions and make them searchable and citable with one binary and a SQLite database.

## Getting Started

On macOS, Linux or WSL:

```bash
curl -fsSL https://shmem.secondmoment.ai/docs/install.sh | sh
shmem ask "what was I working on last week?"
shmem query --since 7d "migration"
shmem dashboard --open
```

The installer runs `shmem install`, which wires up every supported agent it finds and imports existing sessions. To capture only selected projects, install with scoped mode:

```bash
curl -fsSL https://shmem.secondmoment.ai/docs/install.sh | SHMEM_SCOPED=1 sh
shmem init
```

From source, the repository needs Go and a C compiler because SQLite is linked through cgo; `make install` builds the binaries.

## Key Use Cases

1. **Resume a previous decision**: ask why an API switched from sessions to JWTs and receive an answer with dated citations to the original sessions.
2. **Project-scoped recall**: keep each repository's imported history in its own project so questions can be limited to that codebase.
3. **MCP access for desktop clients**: run `shmem-mcp` so Claude Desktop, Cursor or another MCP client can query the same local memory without shell access.

## Strengths

- Local mode needs no account, vector database or server process; memory lives in one SQLite database.
- Answers cite dated session sources, and `shmem query` exposes matching facts without paying for an LLM answer.
- The same memory is available from the CLI, dashboard and MCP server, with optional sync for multiple machines or teammates.
- Release archives include checksums and attestations, and scoped mode lets users defer capture until a project is initialized.

## Limitations

The default installer reads and imports existing coding-agent sessions and wires hooks into supported tools; scoped mode is necessary when that default is undesirable. `shmem ask` depends on a configured answer model, which may be a paid API or a signed-in Claude Code or Codex session, while `shmem query` avoids that cost. The README reports LongMemEval long-haystack scores of 99.2% with Claude Fable 5.2 and 92.0% with Claude Haiku 5.5 as of 2026-12-21, but these are vendor-reported and were not independently reproduced here. Multi-machine and team sharing require `shmem login`, and the project had 42 stars on 2026-12-28.

## Relation to the Arsenal

Use shmem as a local coding-agent memory layer alongside [Mem0](../../tools/orchestration/mem0.md), [Letta](../../tools/orchestration/letta.md), [Honcho](../../tools/orchestration/honcho.md) or [Graphiti](./graphiti.md) when the requirement is session recall rather than a full agent runtime or graph database. It pairs naturally with coding-agent harnesses and MCP clients, and its FTS5 plus recency plus small-embedding retrieval is a useful concrete example of a local-first hybrid search design.

## Resources

- [GitHub repository](https://github.com/second-moment-ai/shmem)
- [shmem website](https://shmem.secondmoment.ai/)
- [Documentation](https://shmem.secondmoment.ai/docs/)
- [Quickstart](https://shmem.secondmoment.ai/docs/get-started/)
- [Benchmarks](https://shmem.secondmoment.ai/docs/latest/benchmarks/)
- [Show HN thread](https://news.ycombinator.com/item?id=50826505)
