---
id: claude-mem
name: claude-mem
version_tracked: null
artifact_type: library
category: rag
subcategory: libraries
description: Coding-agent memory plugin that records sessions, compresses them, and recalls relevant context in later sessions
github_url: https://github.com/thedotmack/claude-mem
license: Apache-2.0
primary_language: TypeScript
org_or_maintainer: thedotmack
tags:
  - agents
  - memory
  - local
  - stateful
  - code-gen
maturity: beta
cost_model: open-source
github_stars: 124434
github_stars_last_30d: 308
trending_score: 55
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
  - Cross-session memory layer for coding agents that captures work, compresses it, and injects relevant history into later sessions
best_for:
  - You use Claude Code, Codex, or another coding agent and want session context to survive between conversations and restarts
  - You need a local-first memory runtime with setup, a browser configuration flow, and integrations across coding-agent harnesses
  - You want to inspect what an agent did in previous sessions and feed selected history back into the current task
avoid_if:
  - Your tasks are isolated and short-lived, where storing and compressing session history adds cost and privacy surface with little benefit
  - You cannot allow a plugin to capture prompts, tool calls, and repository context in a persistent store
  - You need a managed multi-user memory service with enterprise access controls; this is a local developer-oriented plugin
upstream_dependencies: []
downstream_consumers: []
alternatives:
  - hindsight
  - mem-os
  - supermemory
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: |-
  Verified against official GitHub repository/docs and independent claude-mem review (https://geekflare.com/open-source/claude-mem, 2026-12-20) on 2026-12-25; no hands-on run.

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

claude-mem is a memory plugin for coding agents that records what an agent does, compresses those records, and feeds relevant context into later sessions. The README describes a local runtime installed with a CLI setup flow and integrations that work with Claude Code, Codex, and other agents, including any MCP client. Its value proposition is continuity: an agent should not need the user to re-explain repository conventions and recent work every session.

## Why it's in the Arsenal

- Session memory is a real gap in terminal coding agents, and claude-mem targets it with a dedicated capture-compress-recall loop.
- It is agent-agnostic enough to work across multiple harnesses and MCP clients rather than being locked to one IDE.
- A local runtime and inspectable memory fit teams that want context continuity without moving source code to a hosted memory service by default.

## Architecture

The plugin installs hooks or an MCP bridge that capture session events, prompts, and tool activity from supported agents. Those records are compressed and stored in a local memory backend, then retrieved when a later session starts or when the agent queries memory. The README documents a browser-based setup flow for choosing agents, integrations, a model, and analytics preferences, plus a "My Work" view of what agents did and what waits on the user. Because the system is a plugin around an agent, its capture surface depends on the host hooks it supports.

## Ecosystem Position

claude-mem overlaps Hindsight, MemOS, and Supermemory as agent memory, but it is specialized for coding-agent sessions and local developer workflows rather than general application memory APIs. Compared with a generic RAG store, it captures procedural session history and feeds it back into a coding loop; compared with built-in chat history, it compresses and retrieves across sessions and clients. It is not a full observability platform, and it does not replace version control or project documentation.

## Getting Started

Run the installer through the documented `npx claude-mem install` flow, choose the agents and integrations to enable, and select a model and analytics options in the browser setup. Verify that memory is captured for a short session, then start a new session and ask the agent about the prior work. The README links best practices, architecture, and configuration docs; begin with one repository.

## Key Use Cases

1. **Cross-session coding continuity**: resume a long refactor and let the agent recall prior decisions, failed attempts, and open questions.
2. **Multi-agent handoff**: capture a Claude Code session and make the relevant context available to Codex or another configured agent.
3. **Work review**: inspect what agents did and what user actions are waiting without reading every terminal transcript.

## Strengths

- Purpose-built for coding-agent session continuity with capture, compression, and recall.
- Works across multiple agent harnesses and MCP clients with a local runtime option.
- Active project with a large public user base and documented configuration and architecture.

## Limitations

- Persistent capture of prompts, tool output, and repository context creates a privacy and secret-retention risk; scope hooks, exclude sensitive paths, and review what is stored.
- Compression is lossy: a summary can omit the exact error or decision an agent needs later, so keep raw logs or version control as the source of truth for critical facts.
- The plugin depends on host hooks and model calls, and the project moves quickly; no installation or recall quality test was run here, so README claims such as installation scale should be treated as reported behavior.

## Relation to the Arsenal

claude-mem belongs in the data-and-retrieval phase as coding-agent memory infrastructure. Read it alongside Hindsight, MemOS, and Supermemory for broader memory APIs, and alongside coding-agent entries for the host harnesses it plugs into. It addresses memory continuity, not observability or security policy.

## Resources

- [GitHub repository](https://github.com/thedotmack/claude-mem)
- [npm package](https://www.npmjs.com/package/claude-mem)
- [Architecture and configuration docs](https://github.com/thedotmack/claude-mem/tree/main/docs)
