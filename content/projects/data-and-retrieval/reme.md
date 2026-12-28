---
id: reme
name: ReMe
version_tracked: null
artifact_type: framework
category: rag
subcategory: frameworks
description: "Local-first memory kit for AI agents that stores evolving knowledge as Markdown with rebuildable indexes and a proactive runtime"
github_url: "https://github.com/agentscope-ai/ReMe"
license: Apache-2.0
primary_language: Python
org_or_maintainer: agentscope-ai
tags: [memory, retrieval, agents, self-hosted, local]
maturity: beta
cost_model: open-source
github_stars: 3968
github_stars_last_30d: 8
trending_score: 31
last_commit: "2026-12-28"
docs_url: "https://reme.agentscope.io"
demo_url: null
paper_url: null
paper_id: null
phase: data-and-retrieval
domain: [language, multimodal]
relation_to_stack: [deploy-as-is, build-on-top]
health_signals: [org-backed, research-origin, actively-maintained, community-driven]
ecosystem_role:
  - "File-native agent memory service that combines Markdown storage, hybrid search, auto-memory and scheduled proactive runs"
best_for:
  - "You want agents such as QwenPaw, DeepSeek Harness or Hermes to share editable Markdown memory with wikilinks"
  - "You need a memory service exposed through CLI, HTTP, MCP and Python APIs while keeping durable files under user control"
  - "You want scheduled or event-driven memory maintenance and delegated tasks through a proactive runtime"
avoid_if:
  - "You need a managed multi-tenant memory service with an SLA; ReMe is a local-first project you operate"
  - "You cannot provide LLM and optional embedding credentials for auto-memory, auto-resource and proactive refresh"
  - "You expect memory search to work without any indexing or file layout planning"
upstream_dependencies: []
downstream_consumers: []
alternatives: [openviking, mem-os, hindsight]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: 'Reviewed 2026-12-26 against official README/site (Apache-2.0; 3,960 stars; push 2026-12-26). Independent: Agent Memory Atlas analysis (https://neoneye.github.io/agent-memory-atlas/systems/reme) confirms Markdown files with frontmatter and wikilinks, BM25 with optional vector search, and local-first service design. No hands-on run.'
added_date: "2026-12-26"
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

ReMe is a local-first, self-evolving personal knowledge base and memory kit for AI agents. It turns conversations and resources into readable Markdown with frontmatter and wikilinks; agents such as QwenPaw and DeepSeek Harness can share the same workspace to retrieve, maintain and evolve knowledge. A Proactive Runtime schedules work from events or cron expressions, delegates execution to an agent runtime such as Codex, and records results and reminders.

## Why it's in the Arsenal

ReMe combines three things that are often separate products: file-native memory, hybrid retrieval and scheduled memory maintenance. Its explicit "memory as file, file as memory" stance makes the durable state inspectable, while the proactive runtime shows how an agent can do background work on that memory. It is a useful reference for teams that want long-term agent memory without making a proprietary database the only copy.

## Architecture

Durable memory is stored as Markdown with frontmatter and wikilinks. Users and agents can inspect, edit, move, sync and back up the files, while indexes and generated metadata remain rebuildable. Recall combines BM25 with optional embeddings and wikilink expansion, giving keyword, vector and entity-tag paths over the same content. The project organizes memory into daily notes and longer-term knowledge so sources remain linked while facts, preferences, procedures and relationships are refined over time.

The README exposes memory through native agent integrations, `SKILL.md`, a CLI, HTTP, MCP and Python APIs. One workspace can be shared across personal assistants, coding agents and other runtimes; Hermes and OpenClaw have dedicated integration plugins. A Docker path and a local service path are documented, with a service HTTP port such as 8181 in the example. The Proactive Runtime adds event- or cron-triggered tasks, delegation to an execution runtime and write-back of results and reminders. Optional embedding components are configured separately from the base memory store.

## Ecosystem Position

ReMe competes with memory projects such as OpenViking, MemOS and Hindsight. Compared with OpenViking, which stores resources and summaries in a virtual filesystem plus index, ReMe keeps ordinary Markdown as durable memory and adds wikilink structure and a scheduled runtime. Compared with MemOS, which emphasizes a self-evolving memory operating system and cross-task skill reuse, ReMe presents a lighter memory kit with explicit file semantics and integrations. Compared with Hindsight's database-backed observations, ReMe's primary artifact is editable text. It is not an agent harness itself; it provides memory and scheduled maintenance to agents.

## Getting Started

Follow the project documentation for installation with Docker or a local service. In the example in the README, the service starts with a workspace directory and port; configure LLM credentials and optional embedding components only when auto-memory, auto-resource or proactive refresh are enabled. Connect one agent first and inspect the Markdown files it produces before sharing the workspace.

```bash
# Example from the README:
reme start workspace_dir=/tmp/reme-demo service.port=8181
```

## Key Use Cases

1. **Shared agent memory**: let a coding agent and a personal assistant recall the same project facts through one Markdown workspace.
2. **Scheduled memory consolidation**: run auto-memory or proactive refresh on a timer so daily notes are distilled into longer-term knowledge.
3. **Delegated background work**: trigger a task from an event or cron schedule, have an agent runtime execute it and record the result in the workspace.

## Strengths

- Durable memory is plain Markdown with wikilinks, making it portable and editable.
- Combines BM25, optional embeddings and wikilink/tag paths in one hybrid recall layer.
- Multiple integration surfaces, including MCP, CLI and HTTP, fit different agent runtimes.
- Proactive Runtime extends memory from passive storage to scheduled maintenance and delegation.

## Limitations

- LLM credentials are required for auto-memory, auto-resource, auto-dream and proactive refresh; without them, the system is mostly storage and search.
- Index and metadata consistency must be managed when files are edited outside ReMe, and embedding components add configuration.
- Scheduled tasks can take actions or call agent runtimes; operators need to review permissions, limits and logs.
- The project is fast-moving, with multiple memory generations and recent research changes; older guides may refer to earlier APIs.
- No independent reproduction of its benchmark or research claims was verified for this entry.

## Relation to the Arsenal

ReMe belongs in data-and-retrieval near OpenViking, MemOS and Hindsight. It is a memory layer for agent systems such as QwenPaw and DeepSeek Harness, and a useful study in proactive, file-native memory maintenance. Pair it with observability entries when scheduled memory work calls external agent runtimes.

## Resources

- [Documentation](https://reme.agentscope.io)
- [GitHub repository](https://github.com/agentscope-ai/ReMe)
