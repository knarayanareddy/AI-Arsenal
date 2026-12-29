---
id: agent-memory
name: agent-memory
version_tracked: null
artifact_type: tool
category: rag
subcategory: advanced-rag
description: "Local long-term memory runtime for coding agents using Markdown files, SQLite ranking and background consolidation"
github_url: "https://github.com/tigerless-labs/agent-memory"
license: MIT
primary_language: Python
org_or_maintainer: "Tigerless Labs"
tags: [agents, memory, local, mcp, retrieval, stateful]
maturity: beta
cost_model: open-source
github_stars: 3070
trending_score: 0
last_commit: "2026-12-16"
docs_url: "https://tigerless.ai/labs/agent-memory"
demo_url: null
paper_url: null
paper_id: null
phase: data-and-retrieval
domain: [general-purpose, language]
relation_to_stack: [deploy-as-is, build-on-top]
health_signals: [actively-maintained, org-backed, community-driven]
ecosystem_role:
  - "Markdown-first agent memory layer that ranks a readable file store locally and returns file paths before loading full memories"
best_for:
  - "You run coding agents such as Claude Code, Codex CLI or Hermes and want one shared memory store that a person can read and edit as Markdown."
  - "You need local recall without sending every query to an embedding API or running a separate memory database."
avoid_if:
  - "You want a managed memory service with a polished cloud console and no local files to manage."
  - "You need high-scale concurrent writes from a large fleet of agents; this is a single-store, filesystem-first runtime."
upstream_dependencies: []
downstream_consumers: []
alternatives: [basic-memory, claude-mem, openviking, hindsight]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: GitHub README/LICENSE, tigerless.ai page, PR #147 (2026-12-23), MakerRelay snapshot (+89 stars in 7 days; 3.1K) and ungh metadata (3,070 stars; created 2026-09-01; pushed 2026-12-16). MIT/Python. Author-run benchmark; no PyPI release; no hands-on run."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

agent-memory is a long-term memory runtime from Tigerless Labs for coding and personal agents. Every memory is a Markdown file in a single store, and a local SQLite index ranks files so the agent can open only the evidence it needs. Recall returns a one-line abstract, path, anchor and score before the agent requests an outline, full file or raw source messages. During the review window, PR #147 merged on 2026-12-23 to add bounded historical evidence to context reads, and the project continued to draw attention on trend trackers.

## Why it's in the Arsenal

Most agent-memory products hide their contents behind an API or a vector index. agent-memory takes the opposite position: the files are the source of truth, the index is rebuildable, and the read path uses no model or network. That makes it relevant to teams that want portable, auditable memory without giving up ranking. Its separate Manage pass and source-evidence reads also address two common gaps: when memories are consolidated and how a remembered claim can be traced back to what was actually said.

## Architecture

The store lives in a directory such as `~/agent-memory-store`, with `MEMORY.md`, Markdown notes, frontmatter links and raw source traces. SQLite FTS5 provides BM25 recall; an optional FastEmbed/ONNX vector index can be fused with BM25 through reciprocal rank fusion. Three read tracks cover session-start injection, ranked recall and direct filesystem access. Write jobs capture the full transcript at session boundaries before a reasoner distils it, while a sleep-time Manage layer consolidates and supersedes entries under authority tiers. `mem recall`, `mem read --level`, `mem context` and `mem trace` expose the progressive read model; `mem-mcp` and `mem-hook` connect it to agent clients.

## Ecosystem Position

agent-memory overlaps with [Basic Memory](./basic-memory.md), [claude-mem](./claude-mem.md), [OpenViking](./openviking.md) and [Hindsight](./hindsight.md), but it is built around ranked recall over a filesystem. Compared with Basic Memory, it adds a sleep-time consolidation layer, evidence reads and as-of recall; compared with claude-mem, it avoids a proprietary context-compression backend and keeps plain files central. Compared with vector-first memory systems, it trades raw retrieval scale for inspectability and offline reads. It is not a hosted service and does not include an LLM client, so its judgment comes from the host agent's own CLI.

## Getting Started

The README requires Python 3.12 or newer and `uv`; there is no PyPI release yet, so install from a checkout and put the generated binaries on `PATH`:

```bash
git clone https://github.com/tigerless-labs/agent-memory.git
cd agent-memory
uv sync --all-packages
export PATH="$PWD/.venv/bin:$PATH"
mem init
mem record --type decision --field project=agent-memory \
  --abstract "Markdown files are the single source of truth" \
  --body "Indexes are rebuildable caches."
mem --json recall "source of truth"
rm -rf ~/agent-memory-store/.index && mem rebuild
```

The last two commands show the intended operational test: recall returns a file path, and deleting the index followed by `mem rebuild` reconstructs ranking without losing memories. Set `AGENT_MEMORY_STORE` in every agent environment only when moving the default store.

## Key Use Cases

1. **Cross-agent coding memory**: let Claude Code, Codex CLI and Hermes read and write the same decisions, preferences and project facts from one shared directory.
2. **Evidence-backed incident memory**: keep raw messages behind distilled notes so an operator can trace why a decision was recorded and what was said at the time.
3. **Offline or privacy-sensitive personal agents**: rank and open memories without embedding calls or network access, with vector recall only if explicitly enabled.

## Strengths

- Markdown files remain readable, greppable and versionable; a test enforces that deleting the index loses no knowledge.
- Progressive recall returns paths and anchors first, so the agent controls how much context it loads.
- Writes are captured at session boundaries and a separate consolidation pass runs on its own schedule; deletion arrives as a proposal rather than an automatic action.
- The store works across several host agents, and as-of recall preserves superseded memories.

## Limitations

The project has no PyPI package and needs Python 3.12 plus `uv`, so installation is more involved than a pip install. The write path copies the full session transcript into the store and uses the host agent's model in the background, which carries cost and privacy consequences that operators must configure. Evidence reads can send cited messages to a review model when enabled. The README's LongMemEval-S result uses a bounded haystack of 12 sessions and a single host setup, so it is a write-strategy study rather than a full benchmark comparison. No independent reproduction was identified as of 2026-12-28.

## Relation to the Arsenal

agent-memory sits in the data-and-retrieval phase beside [Basic Memory](./basic-memory.md), [claude-mem](./claude-mem.md), [OpenViking](./openviking.md), [Hindsight](./hindsight.md) and [Supermemory](./supermemory.md). Choose it when inspectable local files and path-first recall matter; choose a vector-first or hosted memory layer when recall at large corpus scale and a managed service are the priority. It complements coding-agent harnesses and MCP clients rather than replacing the model or orchestration layer.

## Resources

- [GitHub repository](https://github.com/tigerless-labs/agent-memory)
- [Tigerless Labs project page](https://tigerless.ai/labs/agent-memory)
- [PR #147: bounded historical evidence in memory context](https://github.com/tigerless-labs/agent-memory/pull/147)
- [MIT license](https://github.com/tigerless-labs/agent-memory/blob/main/LICENSE)
