---
id: "this-week"
title: "This Week in AI Arsenal"
entry_type: "trend"
kind: "weekly-snapshot"
status: "draft"
as_of: "2026-12-21"
window:
  start: "2026-12-14"
  end: "2026-12-21"
signals_used:
  - github-stars-velocity
  - github-stars-total
  - github-activity
sources:
  - source: "github"
    url: "https://github.com/trending"
    last_checked: "2026-12-21"
    notes: "GitHub Trending is the primary star-velocity signal."
ranked_entries:
  - rank: 1
    entry_id: "anomalyco-opencode"
    entry_type: "project"
    why_here: "Trending score 55/100 from GitHub star velocity, recency, and buzz sources."
    score_snapshot: 55
  - rank: 2
    entry_id: "browser-use"
    entry_type: "project"
    why_here: "Trending score 55/100 from GitHub star velocity, recency, and buzz sources."
    score_snapshot: 55
  - rank: 3
    entry_id: "caveman"
    entry_type: "project"
    why_here: "Trending score 55/100 from GitHub star velocity, recency, and buzz sources."
    score_snapshot: 55
  - rank: 4
    entry_id: "cjpais-handy"
    entry_type: "project"
    why_here: "Trending score 55/100 from GitHub star velocity, recency, and buzz sources."
    score_snapshot: 55
  - rank: 5
    entry_id: "comfy-org-comfyui"
    entry_type: "project"
    why_here: "Trending score 55/100 from GitHub star velocity, recency, and buzz sources."
    score_snapshot: 55
  - rank: 6
    entry_id: "cua"
    entry_type: "project"
    why_here: "Trending score 55/100 from GitHub star velocity, recency, and buzz sources."
    score_snapshot: 55
  - rank: 7
    entry_id: "d4vinci-scrapling"
    entry_type: "project"
    why_here: "Trending score 55/100 from GitHub star velocity, recency, and buzz sources."
    score_snapshot: 55
  - rank: 8
    entry_id: "deepseek-harness"
    entry_type: "project"
    why_here: "Trending score 55/100 from GitHub star velocity, recency, and buzz sources."
    score_snapshot: 55
  - rank: 9
    entry_id: "dify"
    entry_type: "project"
    why_here: "Trending score 55/100 from GitHub star velocity, recency, and buzz sources."
    score_snapshot: 55
  - rank: 10
    entry_id: "ecc"
    entry_type: "project"
    why_here: "Trending score 55/100 from GitHub star velocity, recency, and buzz sources."
    score_snapshot: 55
last_reviewed: "2026-12-21"
added_date: "2026-12-21"
added_by: "maintainer"
enrichment_status: "draft"
tags:
  - trending
---

## Overview

This weekly draft summarizes notable project movement and ecosystem signals for maintainer review.

## What this snapshot covers

Top projects by trending score (GitHub star velocity, recency, and buzz sources) over the trailing 7-day window (2026-12-14 → 2026-12-21).

## Method (signals + caveats)

Trending scores are computed by `scripts/calculate-trending.js` from structured project metadata. Star velocity is noisy and community buzz is anecdotal; scores are only as good as source metadata and must be human-verified before publishing.

## Ranked entries (with why)

1. [opencode](content/projects/agent-systems/anomalyco-opencode) — MIT-licensed terminal coding agent in TypeScript that edits files, runs shell commands, and exposes a client/server session protocol
2. [Browser Use](content/projects/agent-systems/browser-use) — Open-source browser agent that drives Chrome for LLM, available as a Python library, a CLI, or hosted cloud browsers
3. [caveman](content/projects/frameworks/caveman) — A prompt-shrinking skill and proxy that rewrites agent output into clipped caveman grammar to cut billed tokens
4. [Handy](content/projects/inference-engines/cjpais-handy) — MIT-licensed Rust desktop app for fully offline Whisper-family speech-to-text, built as a Tauri v2 native client
5. [ComfyUI](content/projects/frameworks/comfy-org-comfyui) — GPL-3.0 node-graph engine for diffusion and video models where a saved workflow is a JSON graph other tools can replay
6. [Cua](content/projects/agent-systems/cua) — Open drivers, virtual-machine fleets, and benchmarks for computer-use agents across macOS, Windows, and Linux
7. [Scrapling](content/projects/data-and-retrieval/d4vinci-scrapling) — BSD-3-Clause adaptive scraping framework that detects blocking, escalates to a stealth browser, and re-locates selectors when markup shifts
8. [DeepSeek Harness](content/projects/agent-systems/deepseek-harness) — DeepSeek's open agent harness (dsh): every component — model adapter, tool registry, agent loop — is a replaceable plugin on the Cordis framework
9. [Dify](content/projects/frameworks/dify) — Self-hosted LLM app platform — visual workflow canvas, RAG pipeline, sandboxed agents, model routing and observability behind one API
10. [ECC](content/projects/agent-systems/ecc) — MIT-licensed harness layer installing 68 agents, 286 skills, hooks, memory and AgentShield scanning into Claude Code, Codex and others

## Notable changes to watch

- Re-run `pnpm run update:trending` and `node scripts/draft-trending.js` before publishing; verify external buzz sources.

## How to use this (links into the Arsenal)

Link the weekly draft from monthly digests and launch posts once reviewed. Pair with the [Hall of Fame](./hall-of-fame.md) for evergreen context.

## Sources

- [GitHub Trending](https://github.com/trending) (last_checked: 2026-12-21)
