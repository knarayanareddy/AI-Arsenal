---
id: everos
name: EverOS
version_tracked: null
artifact_type: framework
category: rag
subcategory: platforms
description: "Local-first Markdown memory layer for AI agents, with user profiles, episodes, skills and rebuildable SQLite/LanceDB indexes"
github_url: "https://github.com/EverMind-AI/EverOS"
license: Apache-2.0
primary_language: Python
org_or_maintainer: EverMind AI
tags: [memory, retrieval, agents, self-hosted, local]
maturity: beta
cost_model: open-source
github_stars: 14222
github_stars_last_30d: 13
trending_score: 31
last_commit: "2026-12-28"
docs_url: "https://docs.evermind.ai"
demo_url: null
paper_url: null
paper_id: null
phase: data-and-retrieval
domain: [language, multimodal]
relation_to_stack: [deploy-as-is, build-on-top]
health_signals: [org-backed, community-driven, actively-maintained]
ecosystem_role:
  - "File-native shared memory workspace that keeps agent memory in Markdown and rebuilds search indexes from it"
best_for:
  - "You want agents such as Claude Code, Codex or OpenClaw to share durable memory stored as inspectable Markdown files"
  - "You need local-first deployment with embedded SQLite and LanceDB and no Postgres, Redis or Qdrant server"
  - "You want user profiles, episodic memories, reusable skills and shared knowledge separated but linked to the same source files"
avoid_if:
  - "You need a managed high-availability memory service with an SLA; local EverOS is a single-user or small-team workspace"
  - "You cannot give the memory extraction step access to an LLM API key or run a local OpenAI-compatible model"
  - "You expect memory to be free of storage and backup work; plain Markdown files still need versioning, permissions and disk management"
upstream_dependencies: []
downstream_consumers: []
alternatives: [openviking, hindsight, mem-os]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against EverMind-AI/EverOS README, docs and metadata (14,209 stars; push 2026-12-25). Independent: AI Memory Benchmark (https://aimemorybenchmark.com/systems/everos); benchmark scores are self-reported and one LoCoMo run was disputed; no hands-on run."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

EverOS is a shared, local-first memory layer for AI agents. It keeps durable memory as real Markdown files under `~/.everos/`, with separate areas for a user profile, daily episode memories, reusable agent skills and shared knowledge. Derived search state lives in SQLite and a rebuildable LanceDB index, so the files remain the source of truth.

## Why it's in the Arsenal

Agent memory is usually trapped in a vector store or a database schema that users cannot read or diff. EverOS takes the opposite position: memory should be plain files an operator can inspect in an editor, version with Git and back up directly. It also separates user preferences, episodic memories and reusable `SKILL.md` files, which is a useful data model for multi-agent workspaces where several tools need the same context.

## Architecture

The storage layout in the README places user data under `users/` with a `user.md` profile and dated episode files, agent skills under `agents/skills/<skill>/SKILL.md`, shared knowledge under `knowledge/`, and derived state under `.index/`. SQLite holds runtime state and a LanceDB index is rebuildable with `everos cascade rebuild` without losing that runtime state. Memory is scoped by `user_id`, `app_id` and `project_id`, and the HTTP API exposes endpoints such as `/api/v2/memory/add`, `/api/v2/memory/flush` and `/api/v2/memory/search`.

EverOS connects to agents through native plugins for Claude Code, Codex, OpenClaw, DeepSeek Harness, Hermes and others, a stdio MCP server, or an OAuth cloud MCP endpoint. Local usage requires Python 3.12+ and one LLM API key (OpenRouter by default, with OpenAI-compatible providers or Ollama supported). The project also handles images, PDFs, audio and Office documents, and describes voiceprint and edge-device reference stacks for shared hardware. For comparison, the README sets EverOS against OpenViking's virtual filesystem, Hindsight's PostgreSQL storage and Mem0's vector-database approach.

## Ecosystem Position

EverOS competes with OpenViking, Hindsight and MemOS-style memory systems. Compared with OpenViking, which exposes a virtual `viking://` filesystem with vector indexing, EverOS uses ordinary Markdown files and embedded indexes. Compared with Hindsight, which relies on PostgreSQL, EverOS is designed for zero-infrastructure local mode. Compared with Mem0, which is a drop-in memory API commonly backed by a vector database, EverOS keeps the human-readable file as the primary artifact. It is not an agent runtime or a general RAG engine; other applications call its API, MCP server or plugins for memory operations.

## Getting Started

For local use, install the package, initialize the workspace, add an API key under the `[llm]` section of `~/.everos/everos.toml`, and start the server on port 8000. The README also provides one-command plugins for major agents and a cloud MCP endpoint. Start with a scratch workspace and one test conversation before pointing several agents at the same memory directory.

```bash
pip install everos && everos init
everos server start
```

## Key Use Cases

1. **Cross-agent continuity**: let a coding agent in one IDE and a personal agent in a chat app recall the same user preferences and prior decisions.
2. **Auditable personal memory**: keep memory in Markdown files that can be reviewed, edited, versioned and backed up without a dedicated database.
3. **Edge or shared-device memory**: use the local-first layout with multimodal inputs and device-oriented reference stacks for environments that cannot depend on a remote memory service.

## Strengths

- Human-readable Markdown files as source of truth make memory transparent and portable.
- Embedded SQLite and LanceDB remove external database dependencies in local mode.
- Separate storage for user profiles, episodes, skills and shared knowledge supports different memory lifetimes.
- Many first-party plugins and an MCP option reduce integration work across agents.

## Limitations

- Memory extraction and background updates need an LLM API key; without one, only raw storage and search remain useful.
- The project reports strong LoCoMo, LongMemEval, EverMemBench and SubtleMemory scores, but these are project-run benchmarks; no independent reproduction was verified.
- Local mode is not a multi-tenant service. File permissions, backups and concurrent access need operator care.
- Cloud MCP mode sends memory operations to a remote endpoint, which changes the privacy and data-residency profile.
- Search latency varies by mode: the README reports a 0.27 s median for hybrid local search versus about 6.7 s for agentic search, so deep retrieval is not free.

## Relation to the Arsenal

EverOS sits in data-and-retrieval beside OpenViking, Hindsight and MemOS. It is closest to a file-native memory backend for agent systems, and pairs naturally with coding agents and orchestration tools that need persistent user or project context. Use it as a reference when comparing database-backed memory with inspectable file workflows.

## Resources

- [Documentation](https://docs.evermind.ai)
- [MCP setup guide](https://github.com/EverMind-AI/EverOS/blob/main/docs/mcp.md)
- [How memory works](https://github.com/EverMind-AI/EverOS/blob/main/docs/how-memory-works.md)
- [GitHub repository](https://github.com/EverMind-AI/EverOS)
