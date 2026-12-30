---
id: knowledge-compiler
name: Knowledge Compiler
version_tracked: "v1.4.7"
artifact_type: tool
category: rag
subcategory: advanced-rag
description: "Local-first compiler that turns decks, PDFs and agent sessions into an OKF Markdown vault with graph search and portable skills"
github_url: "https://github.com/GoogleCloudPlatform/knowledge-compiler"
license: Apache-2.0
primary_language: Python
org_or_maintainer: "Google Cloud Platform"
tags: [agents, memory, rag, retrieval, local, mcp]
maturity: beta
cost_model: open-source
github_stars: 1116
trending_score: 0
last_commit: "2026-12-28"
docs_url: "https://googlecloudplatform.github.io/knowledge-compiler/"
demo_url: "https://googlecloudplatform.github.io/knowledge-compiler/demo.html"
paper_url: null
paper_id: null
phase: data-and-retrieval
domain: [language, general-purpose]
relation_to_stack: [deploy-as-is, build-on-top]
health_signals: [actively-maintained, org-backed, community-driven]
ecosystem_role:
  - "Local OKF v0.3 knowledge compiler that turns documents and coding-agent sessions into a linked Markdown memory with BM25 graph search"
best_for:
  - "You want a coding agent to remember project context across sessions using plain local Markdown files instead of a hosted knowledge base."
  - "You need to compile PDFs, decks, Office files and session notes into a portable, linkable vault that several agent clients can read."
avoid_if:
  - "You need a managed multi-tenant knowledge service with server-side access control; Knowledge Compiler is local-first and portable by design."
  - "Your team cannot standardise on OKF v0.3 Markdown conventions or needs a heavy vector database as the primary retrieval index."
alternatives: [mempalace, graphify]
integrates_with: []
upstream_dependencies: []
downstream_consumers: []
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Fetched repo/README and ungh metadata on 2026-12-28: created 2026-11-04; 1,116 stars; pushed 2026-12-28; Apache-2.0; Python. Releases v1.4.5 (2026-12-18), v1.4.6 (2026-12-22), v1.4.7 (2026-12-27). No CLI run."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

Knowledge Compiler is an open-source tool from Google Cloud Platform that builds a local, inspectable memory for coding agents. It extracts slides, PDFs, Office documents, web pages and working-session notes into plain Markdown, organises them under the Open Knowledge Format (OKF v0.3), and gives agents a compact index plus linked notes they can follow on demand. It ships portable skills for Antigravity, Gemini CLI, Claude Code, Cursor, Copilot, Codex, OpenCode, Hermes and OpenClaw, an optional MCP server and a WebGL graph viewer.

## Why it's in the Arsenal

Agent memory usually means a vector index or a hosted store that is difficult to inspect and tied to one client. Knowledge Compiler takes a document-compiler approach: preserve structure as Markdown, keep the root index small, and let agents traverse links instead of stuffing context windows. That is useful for teams that want portable memory, auditable sources and a format that Git, Obsidian and GitHub can render. The project is active inside the review window: v1.4.5 shipped 2026-12-18, v1.4.6 on 2026-12-22 and v1.4.7 on 2026-12-27, with 1,116 stars by 2026-12-28.

## Architecture

The system stores a vault in four layers: raw extracted sources, a validated OKF wiki of linked Markdown concepts, a small root `index.md` that agents scan first, and generated indexes or reports. It implements OKF v0.3 with v0.2 compatibility, preserving Markdown tables, inline Mermaid, footnotes, verification timestamps and deprecation chains (`status: deprecated` plus `superseded_by`). The Python CLI includes `vault-init`, `vault-extract`, `vault-lint`, `vault-query`, `vault-correct` and `vault-graph`: extraction is SHA-256 cached, BM25 ranking works without a SQLite index, and the graph workbench runs a 2D/3D viewer on `127.0.0.1:8765` with a standalone HTML export. Ten portable `SKILL.md` workflows wrap ingest, distill, query, lint and write-safe operations for agent clients; an optional MCP server can run locally over stdio or on Cloud Run with a storage backend. The README reports a two-layer evaluation harness and a live Gemini ablation with 82.8% fact recall versus 54.3% raw-only and 100% valid citations on its starter vault.

## Ecosystem Position

Knowledge Compiler is closer to a Markdown knowledge compiler than to a vector database or an agent framework. Compared with [MemPalace](../agent-systems/mempalace.md) and Graphify, it emphasises a standardised OKF v0.3 vault, document extraction and cross-agent skills, while those projects approach memory graphs or codebase knowledge from different angles. It can sit beside RAG systems in the catalog: RAG retrieves chunks from a corpus, while Knowledge Compiler gives an agent a curated, linked wiki with explicit provenance and supersession. Its optional MCP server means it can complement an MCP client rather than force that client to adopt one vendor's memory format.

## Getting Started

The fastest install is the Antigravity plugin; other agent clients use a shared skills command:

```bash
agy plugin install https://github.com/GoogleCloudPlatform/knowledge-compiler
# Cursor, Copilot, Codex or OpenCode:
npx skills add GoogleCloudPlatform/knowledge-compiler -g
# Claude Code:
npx skills add GoogleCloudPlatform/knowledge-compiler -g -a claude-code
```

For the standalone CLI and starter vault:

```bash
git clone https://github.com/GoogleCloudPlatform/knowledge-compiler.git
cd knowledge-compiler
python3 -m pip install -e ".[extract]"
vault-lint examples/starter-vault --strict
vault-query "BigQuery partition pruning" --vault examples/starter-vault
vault-graph examples/starter-vault
```

Create a private vault with `vault-init --target ~/KnowledgeVault`, add documents with `vault-extract`, then run `kc-install-plugin` to link detected agent skill directories.

## Key Use Cases

1. **Persistent project memory for coding agents**: compile architecture decks, PDFs and session notes so a fresh agent session can query decisions and prior findings without re-uploading source files.
2. **Cross-agent shared knowledge**: keep one local vault readable from Claude Code, Codex, Cursor and Gemini CLI through portable skills and generated indexes.
3. **Source-preserving research notes**: retain raw extracts and footnote citations while updating current conclusions and marking superseded notes instead of overwriting history.
4. **Offline knowledge exploration**: browse a project wiki as a 2D/3D graph and query it with BM25 without a cloud account or API key.

## Strengths

- Uses plain local Markdown and a published format (OKF v0.3), so the memory remains readable, diffable and portable across tools.
- Keeps the agent-facing root index around 500 tokens and follows links on demand instead of injecting the whole corpus.
- Ships skills for many coding-agent clients plus standalone CLI tools, CI checks and an optional MCP server.
- Preserves provenance, verification freshness and deprecation links, which is more auditable than a flat vector store.
- Includes a starter vault, reproducible evaluation harness and a WebGL graph viewer for inspection.

## Limitations

Knowledge Compiler is a fast-moving beta with frequent 1.4.x releases, and its benchmark numbers are reported by the project rather than independently reproduced. The OKF v0.3 format and its reserved metadata rules are still evolving, so a vault may need lint or migration work when the format changes; v1.4.6 itself added a reserved-metadata guard and sanitisation parity work. Large document sets and the 3D graph viewer can be heavier than a simple search file, while the Cloud Run MCP option introduces cloud credentials and a server to operate. Local-first storage does not provide tenant isolation, and session distillation must be reviewed before sharing a vault. I verified the repository, README and release metadata without installing the plugin or running an evaluation.

## Relation to the Arsenal

Knowledge Compiler joins the memory and knowledge projects [MemPalace](../agent-systems/mempalace.md) and Graphify, and gives MCP-capable agents a local knowledge source alongside memory tools such as [funes](./funes.md). It relates to RAG entries in the catalog as a structured alternative for curated project knowledge, and to coding agents such as [T3 Code](../agent-systems/t3-code.md) and [opencode](../agent-systems/opencode.md) as a shared memory substrate. Teams already using a vector database should test whether OKF Markdown plus BM25 covers their corpus before adding another retrieval service.

## Resources

- [GitHub repository](https://github.com/GoogleCloudPlatform/knowledge-compiler)
- [Documentation site](https://googlecloudplatform.github.io/knowledge-compiler/)
- [Live demo](https://googlecloudplatform.github.io/knowledge-compiler/demo.html)
- [README](https://github.com/GoogleCloudPlatform/knowledge-compiler/blob/main/README.md)
- [Releases](https://github.com/GoogleCloudPlatform/knowledge-compiler/releases)
