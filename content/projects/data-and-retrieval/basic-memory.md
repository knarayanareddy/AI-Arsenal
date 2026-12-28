---
id: basic-memory
name: Basic Memory
version_tracked: null
artifact_type: tool
category: rag
subcategory: libraries
description: Local-first Markdown knowledge base and MCP server that lets AI assistants remember and edit notes users can read
github_url: https://github.com/basicmachines-co/basic-memory
license: AGPL-3.0
primary_language: Python
org_or_maintainer: Basic Machines
tags:
  - agents
  - memory
  - mcp
  - local
  - stateful
maturity: beta
cost_model: open-source
github_stars: 5132
github_stars_last_30d: 39
trending_score: 33
last_commit: "2026-12-28"
docs_url: null
demo_url: null
paper_url: null
paper_id: null
phase: data-and-retrieval
domain:
  - general-purpose
relation_to_stack:
  - deploy-as-is
  - build-on-top
health_signals:
  - actively-maintained
  - org-backed
  - community-driven
ecosystem_role:
  - Markdown-backed memory service where humans and assistants read, search, and write the same notes through MCP
best_for:
  - You want an AI assistant to remember project facts in plain Markdown files that a person can read, edit, and version-control
  - You need an MCP memory backend for Claude, Codex, Cursor, or ChatGPT that uses local files rather than a proprietary database
  - You want team members and agents to share a knowledge workspace where edits are visible in real time or synchronized
avoid_if:
  - You need a high-throughput vector database over millions of chunks; this is a Markdown knowledge base with search, not a large-scale retrieval engine
  - You cannot use AGPL-3.0 software or need to keep all data out of a cloud sync path while using Teams
  - You want a fully managed memory service with no local files or MCP server to configure
upstream_dependencies: []
downstream_consumers: []
alternatives:
  - claude-mem
  - openviking
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: |-
  Verified against official GitHub repository/docs and independent Basic Memory MCP review (https://sharedbrain.fyi/articles/review-basic-memory-mcp, 2026-12-10) on 2026-12-25; no hands-on run.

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

Basic Memory is a local-first knowledge base and MCP memory layer where notes are stored as Markdown files that both users and assistants can read and edit. The README positions it for Claude, Codex, Cursor, ChatGPT, and any MCP-capable client, with a Python package, a CLI, and a cloud or Teams option. The core idea is ownership: memory lives in files people can inspect and keep rather than in an opaque service database.

## Why it's in the Arsenal

- It makes agent memory human-readable and portable by using Markdown files as the storage format.
- An MCP server plus CLI gives assistants a standard way to search, create, and update notes without a proprietary backend.
- The cloud and Teams offerings show a path from single-user local memory to shared knowledge, while the local path remains viable.

## Architecture

Basic Memory stores notes and observations in Markdown files on disk; a Python service and MCP server index and expose them to assistants for search, read, and write operations. The local package installs with `pip install basic-memory` or runs through `uvx basic-memory mcp` for MCP clients, and agent packages or shared skills wrap the CLI. A cloud workspace and Teams feature add synchronized access across users. Because files are the source of truth, agents edit the same artifacts a person can open in an editor; concurrent writes and sync conflicts are therefore part of the operating model.

## Ecosystem Position

Basic Memory overlaps claude-mem and OpenViking as agent memory, but it is deliberately file-native: compared with a vector-backed memory API, it trades scale and specialized retrieval for human-readable, versionable notes. Compared with a wiki or note-taking app, it adds MCP search and write access for agents. It is not a full RAG engine for large document collections, and its cloud/Teams tier is a separate deployment from the local AGPL-3.0 package.

## Getting Started

Install the local package with `pip install basic-memory`, or add the MCP server to a client with `uvx basic-memory mcp`; agent integrations are also available through `npx skills add`. Point it at a notes directory, create a few notes, and ask an assistant to search and update them. The README documents local versus cloud setup and shared skills; start local and inspect the Markdown files before enabling sync.

## Key Use Cases

1. **Project memory in files**: let an assistant record architecture decisions and preferences in Markdown notes the team can review in git.
2. **Local MCP memory**: connect Claude, Codex, or Cursor to a notes directory through an MCP server with no external database.
3. **Shared team workspace**: use the cloud or Teams option when several people and agents need synchronized notes.

## Strengths

- Human-readable Markdown storage that remains under the user's control.
- MCP server, CLI, and agent-skill packaging cover many clients.
- Optional cloud and Teams path for shared knowledge without forcing local users into it.

## Limitations

- Markdown files and local search are not a substitute for a large vector index; retrieval quality and scale are limited by the note structure and indexing approach.
- The local package is AGPL-3.0, while cloud and Teams features are paid and data leaves local storage; teams must check licence and residency requirements.
- Agents writing to shared notes can create contradictory facts or overwrite content; backups, version control, and review workflows are needed, and no installation was tested here.

## Relation to the Arsenal

Basic Memory belongs in the data-and-retrieval phase as a file-backed memory and knowledge layer beside claude-mem and OpenViking. Read it when the priority is transparent, editable memory for coding or project assistants, not high-throughput retrieval. It complements documentation and knowledge-base practices in the catalog.

## Resources

- [GitHub repository](https://github.com/basicmachines-co/basic-memory)
- [Basic Memory website](https://basicmemory.com)
- [MCP and local setup notes](https://github.com/basicmachines-co/basic-memory#get-started)
