---
id: "this-week"
title: "This Week in AI Arsenal"
entry_type: "trend"
kind: "weekly-snapshot"
status: "draft"
as_of: "2026-12-15"
window:
  start: "2026-12-08"
  end: "2026-12-15"
signals_used:
  - github-stars-velocity
  - github-stars-total
  - github-activity
sources:
  - source: "github"
    url: "https://github.com/trending"
    last_checked: "2026-12-15"
    notes: "GitHub Trending is the primary star-velocity signal."
ranked_entries:
  - rank: 1
    entry_id: "anomalyco-opencode"
    entry_type: "project"
    why_here: "Trending score 55/100 from GitHub star velocity, recency, and buzz sources."
    score_snapshot: 55
  - rank: 2
    entry_id: "deepseek-harness"
    entry_type: "project"
    why_here: "Trending score 55/100 from GitHub star velocity, recency, and buzz sources."
    score_snapshot: 55
  - rank: 3
    entry_id: "ecc"
    entry_type: "project"
    why_here: "Trending score 55/100 from GitHub star velocity, recency, and buzz sources."
    score_snapshot: 55
  - rank: 4
    entry_id: "firecrawl"
    entry_type: "project"
    why_here: "Trending score 55/100 from GitHub star velocity, recency, and buzz sources."
    score_snapshot: 55
  - rank: 5
    entry_id: "hermes-agent"
    entry_type: "project"
    why_here: "Trending score 55/100 from GitHub star velocity, recency, and buzz sources."
    score_snapshot: 55
  - rank: 6
    entry_id: "openmontage"
    entry_type: "project"
    why_here: "Trending score 55/100 from GitHub star velocity, recency, and buzz sources."
    score_snapshot: 55
  - rank: 7
    entry_id: "ponytail"
    entry_type: "project"
    why_here: "Trending score 55/100 from GitHub star velocity, recency, and buzz sources."
    score_snapshot: 55
  - rank: 8
    entry_id: "caveman"
    entry_type: "project"
    why_here: "Trending score 50/100 from GitHub star velocity, recency, and buzz sources."
    score_snapshot: 50
  - rank: 9
    entry_id: "praisonai"
    entry_type: "project"
    why_here: "Trending score 43/100 from GitHub star velocity, recency, and buzz sources."
    score_snapshot: 43
  - rank: 10
    entry_id: "comfy-org-comfyui"
    entry_type: "project"
    why_here: "Trending score 41/100 from GitHub star velocity, recency, and buzz sources."
    score_snapshot: 41
last_reviewed: "2026-12-15"
added_date: "2026-12-15"
added_by: "maintainer"
enrichment_status: "draft"
tags:
  - trending
---

## Overview

This weekly draft summarizes notable project movement and ecosystem signals for maintainer review.

## What this snapshot covers

Top projects by trending score (GitHub star velocity, recency, and buzz sources) over the trailing 7-day window (2026-12-08 → 2026-12-15).

## Method (signals + caveats)

Trending scores are computed by `scripts/calculate-trending.js` from structured project metadata. Star velocity is noisy and community buzz is anecdotal; scores are only as good as source metadata and must be human-verified before publishing.

## Ranked entries (with why)

1. [opencode](content/projects/agent-systems/anomalyco-opencode) — MIT-licensed terminal coding agent in TypeScript that edits files, runs shell commands, and exposes a client/server session protocol
2. [DeepSeek Harness](content/projects/agent-systems/deepseek-harness) — DeepSeek's open agent harness (dsh): every component — model adapter, tool registry, agent loop — is a replaceable plugin on the Cordis framework
3. [ECC](content/projects/agent-systems/ecc) — MIT-licensed harness layer installing 68 agents, 286 skills, hooks, memory and AgentShield scanning into Claude Code, Codex and others
4. [Firecrawl](content/projects/data-and-retrieval/firecrawl) — Web data API with search, scrape, crawl and map endpoints, AGPL-licensed and also sold as a hosted service
5. [Hermes Agent](content/projects/agent-systems/hermes-agent) — Nous Research's self-improving personal agent with a TUI, messaging gateway, skill authoring and seven terminal backends
6. [OpenMontage](content/projects/agent-systems/openmontage) — AGPL-3.0 agentic video production system driving twelve pipelines, 100+ tools and Remotion composition from a coding assistant
7. [ponytail](content/projects/frameworks/ponytail) — An agent skill that pushes agents toward the laziest sufficient solution, with a benchmarked code-volume reduction writeup
8. [caveman](content/projects/frameworks/caveman) — A prompt-shrinking skill and proxy that rewrites agent output into clipped caveman grammar to cut billed tokens
9. [PraisonAI](content/projects/frameworks/praisonai) — Python multi-agent framework for building autonomous agents with built-in memory, RAG, and tool support across many LLM providers, configured in code or YAML
10. [ComfyUI](content/projects/frameworks/comfy-org-comfyui) — GPL-3.0 node-graph engine for diffusion and video models where a saved workflow is a JSON graph other tools can replay

## Notable changes to watch

- Re-run `pnpm run update:trending` and `node scripts/draft-trending.js` before publishing; verify external buzz sources.

## How to use this (links into the Arsenal)

Link the weekly draft from monthly digests and launch posts once reviewed. Pair with the [Hall of Fame](./hall-of-fame.md) for evergreen context.

## Sources

- [GitHub Trending](https://github.com/trending) (last_checked: 2026-12-15)
