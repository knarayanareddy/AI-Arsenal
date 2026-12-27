---
id: dropstone-3
name: Dropstone 3
type: tool
job:
  - orchestration
  - prototyping
description: Collaborative AI coding agent and workspace by Blankline with persistent memory across chat, CLI and dashboard
url: https://www.dropstone.io/
cost_model: freemium
pricing_detail: "Free tier with limited monthly usage; Lite $5/mo, Pro $15/mo, Max from $75/mo; Enterprise custom"
tags:
  - orchestration
  - agents
maturity: beta
stack:
  - typescript
free_tier: true
free_tier_limits: "Free plan: limited monthly usage and up to 5 image/file uploads per day"
self_hostable: false
open_source: false
source_url: null
docs_url: null
github_url: null
alternatives: []
integrates_with: []
added_date: '2026-06-14'
last_reviewed: '2026-12-27'
added_by: maintainer
reviewed_by: ai-assisted
phase: dx-and-tooling
audience:
  - prototype
best_when:
  - Your team wants a shared AI coding workspace with persistent memory across chat, CLI and dashboard so context survives sessions
  - You want a free tier to test a multi-model coding agent (Dropstone Fast/Pro/Heavy) before paying for higher usage
avoid_when:
  - You need an open-source or self-hostable coding environment — Dropstone is closed-source and hosted
  - Your team already has an established IDE/CI workflow and only needs a single-agent CLI — a full workspace adds little
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Refreshed 2026-12-27: verified dropstone.io live (by Blankline); pricing page lists Free, Lite $5/mo, Pro $15/mo, Max $75/mo, Enterprise. Product now centers a CLI and cross-surface memory. Source-based check; no hands-on run."
verdict: watching
verdict_rationale: Commercial AI coding workspace with persistent memory and multi-agent CLI; promising, but young and changing fast
status: active
buzz_sources:
  - source: newsletter
    url: https://toolradar.com/featured/techpresso
    date: '2026-06-14'
    description: Featured in Techpresso as an orchestration tool
---

## Overview

Dropstone 3 is a closed-source, freemium AI coding workspace from Blankline (Chennai, India). Version 3 launched in February 2026 with "Share Chat" — a link that lets humans and agents share one workspace, context and memory in real time. The current product positions itself as an AI coding agent with persistent memory across Chat, the CLI, dashboard and remote MCP tools, with model slots branded Dropstone Fast, Pro and Heavy. Pricing runs from a free tier with limited monthly usage through Lite, Pro and Max to Enterprise, and the desktop app and CLI are available for Windows, macOS and Linux.

## Why It's in the Arsenal

Most coding tools are single-player: one developer, one conversation, one machine. Dropstone's bet is that the workspace itself should hold the team's memory and context, so a colleague, a client or a second agent can join a shared session and continue the work. That is a different shape from an IDE plugin, and it is why the entry belongs in the orchestration set. The caveats are equally real: the product is closed, young, and its pricing and model lineup changed several times during 2026, so it suits evaluation and short projects rather than a long-lived platform commitment.

## Key Features

- Shared workspaces with persistent memory across Chat, CLI and dashboard
- Multiplayer "Share Chat" links for humans and agents in one session
- Multiple model tiers (Fast, Pro, Heavy) that can be swapped without changing keys or configs
- Web search inside the agent, subagents and Remote MCP tool connections
- Free tier plus Lite, Pro, Max and Enterprise plans

## Architecture / How It Works

Dropstone runs as a hosted service with desktop, CLI and dashboard clients. The agent executes code and tool calls against a project workspace, and a shared memory/context layer stores project knowledge so later sessions and collaborators reuse it. Remote MCP connects external tools to the agent, while the CLI exposes the same agent loop outside the app. Because the core and the hosted service are proprietary, the model implementation, storage and limits are controlled by Blankline rather than the user.

## Getting Started

Create a free account or download the CLI/desktop app from dropstone.io. The free tier includes limited monthly usage and caps on image/file uploads; paid tiers unlock more usage.

```text
https://www.dropstone.io/
https://www.dropstone.io/pricing
```

## Use Cases

1. **Shared project context**: start a workspace for an early-stage project so the agent remembers requirements and decisions across chat and CLI sessions.
2. **Collaborative debugging**: share a workspace link so a teammate or client can join the same AI context and live preview.
3. **Low-cost trial**: use the free tier to test whether a multi-model coding agent fits before committing to a paid plan.
4. **Remote tool use**: connect internal tools through Remote MCP while keeping the agent in one workflow.

## Strengths

- Persistent cross-surface memory directly addresses the context loss that plagues single-player coding agents.
- Multiplayer Share Chat is an unusual capability in this category and fits client-facing or pair-programming work.
- Free entry tier plus several low-cost paid plans make evaluation cheap.
- CLI, dashboard and remote MCP support give more than one surface for the same workspace.

## Limitations / When NOT to Use

- Closed-source and hosted: code, data and memory stay inside the vendor's workspace and cannot be self-hosted.
- The product is young and fast-moving; pricing, model names and packaging changed several times in 2026, so pin expectations and check the pricing page before committing.
- The free tier is capped (limited monthly usage, 5 images/file uploads per day), and team collaboration has historically sat in higher-priced tiers.
- Depending on Dropstone means depending on one vendor's availability, pricing and roadmap for core development work.

## Integration Patterns

Dropstone aims to be the environment rather than a component in one: it centralizes chat, CLI, memory and agent execution inside its own workspace, so it competes with an existing IDE/CI workflow rather than plugging into it. Use it where the primary need is shared context across people and agents, and keep exportable copies of code and prompts because there is no self-hosted escape hatch. Teams that need an open-source agent should compare with `cline`; teams that need a local Linux agent with MCP should compare with `goose`.

## Resources

- [Dropstone](https://www.dropstone.io/)
- [Pricing](https://www.dropstone.io/pricing)
- [Downloads](https://www.dropstone.io/downloads)

## Buzz & Reception

- Launched v3 on Product Hunt in February 2026 with 204 upvotes and featured in Techpresso; pricing moved to Free, Lite $5/mo, Pro $15/mo and Max from $75/mo by the end of 2026.
- Reviews note the ambitious multiplayer/context pitch alongside thin documentation and a fast-changing product.

---

_Last reviewed: 2026-12-27 by @maintainer; verified via the official site and pricing page._
