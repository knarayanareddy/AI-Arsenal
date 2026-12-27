---
id: orca
name: Orca
type: tool
job:
  - orchestration
description: Agent IDE (ADE) for running fleets of coding agents in parallel worktrees, with Orca Bots, remote servers and iOS/Android companions
url: https://github.com/stablyai/orca
cost_model: open-source
pricing_detail: Free and open source (MIT); agents run on your own subscriptions/API keys
tags:
  - agents
  - orchestration
  - code-gen
maturity: beta
stack:
  - typescript
free_tier: true
free_tier_limits: Fully free; you pay only for the underlying agent subscriptions you already have
self_hostable: true
open_source: true
source_url: https://github.com/stablyai/orca
docs_url: https://orca.dev/
github_url: https://github.com/stablyai/orca
alternatives: []
integrates_with: []
added_date: '2026-07-08'
last_reviewed: '2026-12-27'
added_by: maintainer
reviewed_by: ai-assisted
phase: dx-and-tooling
audience:
  - prototype
  - production
best_when:
  - You already run multiple coding agents in parallel via ad-hoc terminal tabs and manual worktrees — Orca makes the fleet a first-class object with per-agent worktrees, unified status tracking, and mobile monitoring/steering
  - You use different agents for different strengths (Codex for review, Claude Code for implementation) and want them side-by-side on the same repo without branch collisions
avoid_when:
  - You run one agent on one task at a time — a desktop orchestrator adds a layer without payoff
  - You want a pure browser-based or hosted service — Orca's core is a desktop app (remote servers, SSH hosts, cloud VMs and a CLI exist, but it is not a hosted multi-tenant scheduler)
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Refreshed 2026-12-27: verified stablyai/orca live (215.2k stars, last push 2026-12-26, MIT) and orca.dev. Product now adds Orca Bots, iOS/Android companions, remote servers and a CLI; free and open source. Source-based check; no hands-on run."
verdict: watching
verdict_rationale: Real mechanism (worktree isolation per agent, fleet tracking, Bots and remote servers) for a growing workflow, but launched in 2026 and still fast-moving in a crowded category
status: active
buzz_sources:
  - source: github-trending
    url: https://github.com/trending?since=weekly
    date: '2026-12-27'
    description: 215,154 stars on GitHub as of 2026-12-27 (GitHub API)
---

> **TL;DR:** Open-source desktop app (macOS/Windows/Linux) for running a fleet of coding agents — Codex, Claude Code, OpenCode, Pi — in parallel, each isolated in its own git worktree, tracked in one dashboard, with a mobile companion for monitoring and steering. MIT; agents run on your own subscriptions. Best when parallel-agent work is already your workflow; skip if you run one agent at a time.

## Overview

Orca positions itself as an "ADE" (agent development environment): a desktop application that launches and manages multiple coding agents concurrently against the same repository. Each agent gets its own git worktree, so parallel runs cannot clobber each other's changes; a unified view tracks every agent's status, and iOS/Android companion apps notify you when agents finish and let you send follow-ups remotely. The 2026 product has expanded to Orca Bots that take work from chat, email or a schedule, remote Orca servers and SSH hosts, cloud VMs, and a CLI so agents can drive the environment.

## Why It's in the Arsenal

Parallel multi-agent coding is shifting from power-user trick to default workflow, and the limiting factor is coordination overhead: manual worktree juggling, lost track of which terminal holds which task. Orca's mechanism is worktree-per-agent isolation plus centralized fleet state — it removes the git-collision and attention-fragmentation costs that cap how many agents one engineer can usefully run. It's also harness-neutral: it orchestrates the agents you already pay for rather than replacing them.

## Key Features

- Runs Claude Code, Codex, OpenCode, Grok, Gemini, Cursor, Copilot, Pi and other agent CLIs side by side, each in an isolated git worktree
- Unified dashboard of all running agents and their task states
- iOS and Android companions for notifications, monitoring and steering agents away from the desk
- Orca Bots that take work from chat, email or a schedule; remote servers, SSH hosts and cloud VMs; CLI and plugins
- Bring-your-own-subscription: no proxying of model access

## Architecture / How It Works

A cross-platform desktop app that shells out to the installed agent CLIs. For each task it creates a dedicated git worktree and launches the chosen agent inside it; agent lifecycle and output are tracked centrally, and completed work lands as normal branches for review and merge. Isolation is at the worktree level — agents share the machine but not the working tree. Remote Orca servers, SSH hosts and cloud VMs move execution off the laptop, and a CLI exposes the same workspace operations to agents.

## Getting Started

```bash
# Download the desktop app for macOS/Windows/Linux:
#   https://onorca.dev/download
# Prerequisite: the agent CLIs you want to orchestrate
# (codex, claude, opencode, ...) installed and logged in.
```

## Use Cases

1. **Scenario**: fan out three independent bug fixes to three agents in parallel worktrees, review each branch as it completes
2. **Scenario**: kick off a long refactor before leaving, get a mobile notification when the agent finishes, and send a follow-up instruction from your phone

## Strengths

- Worktree-per-agent isolation solves the actual failure mode of parallel agents (working-tree collisions), not just the UI problem
- Agent-agnostic and MIT-licensed in a category where most fleet orchestrators are proprietary SaaS (215,154 stars as of 2026-12-27)

## Limitations / When NOT to Use

- Desktop-first — remote servers, SSH hosts, cloud VMs, a CLI and scheduled Bots exist, but there is no hosted multi-tenant service
- Launched in 2026 (repository created 2026-03) in a fast-consolidating category; expect churn in features and conventions

## Integration Patterns

- Layer on top of your existing agents unchanged — Orca manages processes and worktrees, your agents keep their own configs and skills
- Combine with cross-model review (e.g. [Codex Plugin for Claude Code](./codex-plugin-cc.md)): implement in parallel with one agent family, review with another

## Resources

- [GitHub](https://github.com/stablyai/orca)
- [Documentation](https://onorca.dev)

## Buzz & Reception

215,154 stars on GitHub as of 2026-12-27 (verified via the GitHub API; last push 2026-12-26), about nine months after the repository's creation — part of a visible 2026 wave of parallel-agent orchestration tooling ("agent fleet" desktop apps) gaining rapid adoption.
