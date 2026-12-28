---
id: "this-week"
title: "This Week in AI Arsenal"
entry_type: "trend"
kind: "weekly-snapshot"
status: "draft"
as_of: "2026-12-28"
window:
  start: "2026-12-21"
  end: "2026-12-28"
signals_used:
  - github-stars-velocity
  - github-stars-total
  - github-activity
sources:
  - source: "github"
    url: "https://github.com/trending"
    last_checked: "2026-12-28"
    notes: "GitHub Trending is the primary star-velocity signal."
ranked_entries:
  - rank: 1
    entry_id: "artex"
    entry_type: "project"
    why_here: "Trending score 70/100 from GitHub star velocity, recency, and buzz sources."
    score_snapshot: 70
  - rank: 2
    entry_id: "basalt"
    entry_type: "project"
    why_here: "Trending score 70/100 from GitHub star velocity, recency, and buzz sources."
    score_snapshot: 70
  - rank: 3
    entry_id: "context-mode"
    entry_type: "project"
    why_here: "Trending score 70/100 from GitHub star velocity, recency, and buzz sources."
    score_snapshot: 70
  - rank: 4
    entry_id: "decepticon"
    entry_type: "project"
    why_here: "Trending score 70/100 from GitHub star velocity, recency, and buzz sources."
    score_snapshot: 70
  - rank: 5
    entry_id: "feynman"
    entry_type: "project"
    why_here: "Trending score 70/100 from GitHub star velocity, recency, and buzz sources."
    score_snapshot: 70
  - rank: 6
    entry_id: "freefall"
    entry_type: "project"
    why_here: "Trending score 70/100 from GitHub star velocity, recency, and buzz sources."
    score_snapshot: 70
  - rank: 7
    entry_id: "future-agi"
    entry_type: "project"
    why_here: "Trending score 70/100 from GitHub star velocity, recency, and buzz sources."
    score_snapshot: 70
  - rank: 8
    entry_id: "future-agi-omega"
    entry_type: "project"
    why_here: "Trending score 70/100 from GitHub star velocity, recency, and buzz sources."
    score_snapshot: 70
  - rank: 9
    entry_id: "harness2"
    entry_type: "project"
    why_here: "Trending score 70/100 from GitHub star velocity, recency, and buzz sources."
    score_snapshot: 70
  - rank: 10
    entry_id: "noca"
    entry_type: "project"
    why_here: "Trending score 70/100 from GitHub star velocity, recency, and buzz sources."
    score_snapshot: 70
last_reviewed: "2026-12-28"
added_date: "2026-12-28"
added_by: "maintainer"
enrichment_status: "draft"
tags:
  - trending
---

## Overview

This weekly draft summarizes notable project movement and ecosystem signals for maintainer review.

## What this snapshot covers

Top projects by trending score (GitHub star velocity, recency, and buzz sources) over the trailing 7-day window (2026-12-21 → 2026-12-28).

## Method (signals + caveats)

Trending scores are computed by `scripts/calculate-trending.js` from structured project metadata. Star velocity is noisy and community buzz is anecdotal; scores are only as good as source metadata and must be human-verified before publishing.

## Ranked entries (with why)

1. [ARTEX](content/projects/agent-systems/artex) — Self-hosted multi-agent penetration-testing platform that binds every finding to assets and captured HTTP evidence
2. [Basalt](content/projects/inference-engines/basalt) — Local LLM inference engine for NVIDIA Blackwell GPUs with MoE expert offloading and OpenAI/Anthropic-compatible APIs
3. [Context Mode](content/projects/frameworks/context-mode) — Local plugin for coding agents that keeps large tool output out of the context window and reduces transcript size
4. [Decepticon](content/projects/agent-systems/decepticon) — Open-source autonomous red-team agent with a CLI, Docker Compose stack, Python SDK, and optional attack-chain knowledge graph
5. [Feynman](content/projects/agent-systems/feynman) — Open-source terminal research agent for planned investigations, literature reviews, paper audits, and citation checks
6. [Freefall](content/projects/agent-systems/freefall) — Open-source voice and screen agent for desktop that streams audio and display context and can act through a fast decision model
7. [Future AGI](content/projects/benchmarks-and-evals/future-agi) — Open-source platform for tracing, evaluating, simulating, and improving AI agents with datasets, gateway, and guardrails
8. [Omega](content/projects/agent-systems/future-agi-omega) — TypeScript framework for long-running, proactive agent teams with persistent memory, sessions, and self-improvement loops
9. [Harness²](content/projects/frameworks/harness2) — Research framework for recursive agent harnessing that optimizes prompts, tools, memory, and orchestration while keeping model weights fixed
10. [NVIDIA Open Computer Agent (NOCA)](content/projects/agent-systems/noca) — NVIDIA tool for running computer-use agent experiments across isolated desktops, browsers, and terminals with recorded actions

## Notable changes to watch

- Re-run `pnpm run update:trending` and `node scripts/draft-trending.js` before publishing; verify external buzz sources.

## How to use this (links into the Arsenal)

Link the weekly draft from monthly digests and launch posts once reviewed. Pair with the [Hall of Fame](./hall-of-fame.md) for evergreen context.

## Sources

- [GitHub Trending](https://github.com/trending) (last_checked: 2026-12-28)
