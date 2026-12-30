---
id: funes
name: funes
version_tracked: "v1.15.0"
artifact_type: tool
category: rag
subcategory: advanced-rag
description: "Durable, searchable memory for coding agents that indexes past sessions into a portable Hugging Face dataset"
github_url: "https://github.com/huggingface/funes"
license: Apache-2.0
primary_language: Rust
org_or_maintainer: "Hugging Face"
tags: [agents, memory, mcp, retrieval, huggingface]
maturity: beta
cost_model: open-source
github_stars: 1795
trending_score: 0
last_commit: "2026-12-25"
docs_url: "https://github.com/huggingface/funes/blob/main/docs/README.md"
demo_url: null
paper_url: null
paper_id: null
phase: data-and-retrieval
domain: [language, general-purpose]
relation_to_stack: [deploy-as-is, build-on-top]
health_signals: [actively-maintained, org-backed]
ecosystem_role:
  - "Cross-agent session memory that combines local hybrid retrieval with a publishable Hugging Face dataset for sharing decisions and rationale"
best_for:
  - "You switch between Claude Code, Codex and other coding agents and want one memory of past decisions, dead ends and rationale across all of them."
  - "You want to publish or consume agent memory as a private or public Hugging Face dataset without adopting a hosted memory service."
avoid_if:
  - "You need a knowledge base for documents rather than coding-agent sessions, or require isolation between several tenants inside one memory."
  - "You cannot allow session transcripts to leave the machine in any form, even through an optional publish command that redacts credentials."
alternatives: [mempalace, memvid]
integrates_with: []
upstream_dependencies: []
downstream_consumers: []
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Fetched repo/README and ungh metadata on 2026-12-28: created 2026-06-18; 1,795 stars; pushed 2026-12-25; Apache-2.0; Rust; v1.15.0 released 2026-12-09 with trajectory export and guideline recall. README documents local pipeline and Hub datasets. No install or recall run."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

funes is a durable memory layer for AI coding agents. It indexes past sessions from Claude Code, Codex and other integrations into a local searchable store, then exposes recall, get and MCP tools so an agent can recover earlier decisions and rationale during a new task. The memory is also a Hugging Face dataset: a user can publish a private or public copy, and another machine, teammate or agent can recall from it without installing the source agent.

## Why it's in the Arsenal

Coding agents lose useful context when a session ends or when work moves to a different tool. funes treats session history as a first-class retrieval problem: it normalises transcripts, keeps the full turns, and supports both local search and dataset-backed sharing. The project is a useful counterpoint to vendor-locked agent memory because the same memory survives an agent switch and can be owned as a Hub artifact. Hugging Face released v1.15.0 on 2026-12-09 with trajectory export and guideline recall, and the repository reached 1,795 stars by 2026-12-28.

## Architecture

funes is a Rust CLI and MCP server built around a deterministic indexing pipeline. Each integration converts an agent's transcripts into a shared turns format; funes parses those turns and blocks, chunks them, writes them to a local Lance dataset, and embeds them with a pinned local embedding model. Recall fuses vector search with BM25 and reranks the candidate pool with a cross-encoder. A memory records the embedding model it uses, and funes refuses to push vectors from a different model into the same memory, so changing the embedding model requires rebuilding from the retained raw text. `funes add` wires indexing and recall into a supported agent, including hooks at session boundaries; `funes recall` returns ranked passages, `funes get` reassembles a cited turn, `funes ask` borrows a coding agent for a grounded answer, and `funes push` publishes chunks to a dataset repository. Publishing passes a credential-redaction gate and holds back content it cannot redact. Subagent transcripts are indexed as well.

## Ecosystem Position

funes overlaps with local memory projects such as [MemPalace](../agent-systems/mempalace.md) and [Memvid](../agent-systems/memvid.md), but it is narrower and more portable: its corpus is past coding-agent sessions, not arbitrary documents or a general assistant memory graph, and the published unit is a Hugging Face dataset. Compared with hosted memory APIs, funes does not require an account or a service for local recall and does not bundle a generative model; reasoning stays with whichever agent or model the user chooses. It complements MCP clients by exposing memory through MCP while keeping the indexing format open to new agent integrations.

## Getting Started

Linux and macOS install through the Hub-hosted script, then add an agent integration:

```bash
curl -fsSL "https://huggingface.co/buckets/huggingface/funes/resolve/install.sh?src=readme" | sh
funes add claude   # use the integration id for your agent
funes status
funes recall "why did we choose this embedding model"
```

On Windows, the README provides a PowerShell installer. A memory can be bound to a Hub dataset and recalled on its own:

```bash
funes push <user-or-org>/funes-memory
funes recall "why is funes append-only" --memory huggingface/funes-memory
```

Run `funes --help` or read `docs/README.md` for the full command set and integration options.

## Key Use Cases

1. **Carry decisions across agent switches**: start work in Claude Code, continue in Codex later, and let recall surface the earlier tradeoffs with the source session attached.
2. **Share a team memory**: publish a team memory to a private Hugging Face dataset so another machine or teammate can recall the same design history.
3. **Recover context after a break**: ask why a module has a particular shape and get ranked passages from previous sessions rather than guessing from the current repository.
4. **Build a custom agent integration**: emit turns in the funes JSONL format from an unsupported agent and reuse the existing indexing and hybrid retrieval pipeline.

## Strengths

- Keeps the raw turns and supports full-session reassembly, so recall results can be checked against the original context.
- Uses hybrid vector, BM25 and cross-encoder retrieval with pinned local embedding models instead of a single opaque API.
- Works across agent products through a shared turns format and supports both CLI and MCP access.
- Lets users publish memory as a Hugging Face dataset with private-by-default repository creation and a credential-redaction gate.
- Has an explicit telemetry opt-out and documents the anonymous install identifier used for Hub requests.

## Limitations

funes is designed for coding-agent transcripts, not for arbitrary enterprise documents, and a single memory cannot mix vectors from different embedding models without a rebuild. Publishing is powerful but sensitive: the redaction gate is a guard, not a guarantee that a transcript contains no proprietary details, so users must review what leaves the machine. The CLI carries an anonymous install ID by default unless telemetry is disabled. The project is young and fast-moving, and its README does not provide an independent recall benchmark against other memory tools. Local indexing also consumes disk and depends on downloaded embedding and reranker models. I verified the repository, README and release metadata without running the installer or a recall query.

## Relation to the Arsenal

funes is a memory-layer complement to coding agents such as [T3 Code](../agent-systems/t3-code.md) and [opencode](../agent-systems/opencode.md), and a dataset-sharing alternative to [MemPalace](../agent-systems/mempalace.md) and [Memvid](../agent-systems/memvid.md). It also connects to MCP entries because `funes mcp` exposes memory to generic clients, and to evaluation work because `funes ask` can ground an answer in cited past sessions. Teams comparing memory systems should ask whether they need document retrieval, cross-agent session recall or publishable team memory; funes is strongest on the second and third.

## Resources

- [GitHub repository](https://github.com/huggingface/funes)
- [Documentation index](https://github.com/huggingface/funes/blob/main/docs/README.md)
- [Integration catalogue](https://github.com/huggingface/funes-integrations#readme)
- [Public example memory](https://huggingface.co/datasets/huggingface/funes-memory)
- [Releases](https://github.com/huggingface/funes/releases)
