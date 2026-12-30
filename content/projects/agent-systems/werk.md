---
id: werk
name: n8n Werk
version_tracked: "v0.1.103"
artifact_type: platform
category: agents
subcategory: coding-agents
description: "Open-source agent workspace and coding harness from n8n for threads, autonomous bots, visual prototypes and worktree-based reviews"
github_url: "https://github.com/n8n-io/werk"
license: Apache-2.0
primary_language: TypeScript
org_or_maintainer: "n8n GmbH"
tags: [agents, code-gen, orchestration, mcp, memory]
maturity: beta
cost_model: open-source
github_stars: 905
trending_score: 0
last_commit: "2026-12-28"
docs_url: null
demo_url: null
paper_url: null
paper_id: null
phase: agent-system
domain: [language, general-purpose]
relation_to_stack: [deploy-as-is, fork-and-adapt]
health_signals: [actively-maintained, org-backed, community-driven]
ecosystem_role:
  - "Desktop agent workspace with a built-in harness, visual threads, worktree isolation and scheduled bots for teams"
best_for:
  - "Your team wants a shared desktop workspace where people and multiple coding agents work in threads on the same repositories."
  - "You need recurring work handed to autonomous bots while keeping review-oriented walkthroughs and worktree management."
avoid_if:
  - "You need a hosted team service or central admin controls; Werk says it has no hosted or team version yet."
  - "Your environment is Windows-first or requires stable releases; Windows support is experimental and the project ships frequent 0.1.x builds."
alternatives: [t3-code, anomalyco-opencode, openclaw]
integrates_with: []
upstream_dependencies: []
downstream_consumers: []
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Fetched repo/README and ungh metadata on 2026-12-28: created 2026-12-10; 905 stars; pushed 2026-12-28; Apache-2.0; TypeScript; v0.1.103 released 2026-12-25. README covers harness, bots, memory and telemetry. No app run."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

n8n Werk is a desktop workspace for running coding agents and handing repeatable work to autonomous bots. It started as an internal tool at n8n and is now open source under Apache-2.0, with threads organised around git worktrees, visual artefacts rendered inside the conversation, a built-in harness, model-provider access and integrations through MCP. The repository was created on 2026-12-10 and had already reached 905 stars and release 0.1.103 by 2026-12-28.

## Why it's in the Arsenal

Werk represents the "agent development environment" branch of coding-agent tooling: instead of another terminal wrapper, it makes threads, worktrees, bots, tasks and review artefacts first-class objects in a desktop application. That matters for teams moving from one developer prompting one agent to several people coordinating agents and scheduled automation on the same repositories. Its built-in harness and model routing also make it a useful comparison point for projects such as T3 Code and opencode that put more of the experience in an editor or CLI.

## Architecture

Werk is a TypeScript desktop application with a local agent harness and a worktree-centric workspace model. Each thread or subthread attaches to a git worktree, so parallel agents can edit separate branches without sharing a working directory. The harness sends requests to Anthropic plans or APIs, OpenAI plans or APIs, Gemini, local models or a provider catalogue, and it supports MCP servers and reusable skills. Long threads are observed and compressed for context, while a separate long-term memory store keeps preferences and project conventions searchable across sessions. Bots run on triggers or routines and can talk to other bots or threads, and tasks integrate with Linear, Notion and Todoist. The application also generates clickable prototypes, diagrams and architecture maps in the thread, with comment anchors that let a user attach feedback directly to the artefact.

## Ecosystem Position

Werk overlaps with [T3 Code](./t3-code.md) and [opencode](./anomalyco-opencode.md) on the coding surface, but its centre of gravity is a collaborative desktop workspace rather than a single-user terminal or editor loop. [OpenClaw](./openclaw.md) is closer in its focus on autonomous agents and messaging, yet Werk keeps people in threaded review sessions and visual artefacts while adding bots for recurring work. Compared with hosted agent workspaces, Werk runs locally with the user's own provider plans and has no hosted or team edition yet; that makes it an adopt-and-extend option for teams willing to run the desktop client themselves.

## Getting Started

macOS and Linux installers are the primary paths; Windows support is labelled experimental.

```bash
# macOS: download and drag n8n Werk into Applications
# https://github.com/n8n-io/werk/releases/latest/download/n8n-Werk-mac.dmg

# Linux x86_64 installer
curl -fsSL https://raw.githubusercontent.com/n8n-io/werk/main/scripts/install-linux.sh | sh
```

After installation, connect a model provider, import existing agent sessions or start a thread, and add MCP servers or tasks as needed. Linux installations can add an AppArmor profile; the README includes the manual command for direct AppImage users. Telemetry can be disabled in settings or with `N8N_WERK_TELEMETRY=0`, `DO_NOT_TRACK=1` or `TELEMETRY_DISABLED=1`.

## Key Use Cases

1. **Coordinate humans and agents on one repository**: create a thread per feature, split work into worktrees, and let reviewers comment directly on generated diagrams or prototypes while an agent updates them.
2. **Automate recurring engineering chores**: give scheduled bots routine tasks such as issue triage, branch checks or status summaries, then review their output in threads alongside human work.
3. **Run parallel coding sessions without branch collisions**: use worktree-backed threads and subthreads so each agent has an isolated checkout and a visible ownership boundary.
4. **Keep long-running project context**: compress long threads and store project conventions in long-term memory so a new session can recover decisions without replaying the entire transcript.

## Strengths

- Makes git worktrees, subthreads and review artefacts visible parts of the workspace rather than hidden conventions.
- Combines an agent harness, model routing, MCP tools, tasks and autonomous bots in one desktop client.
- Runs against existing subscription plans as well as API keys and local models, lowering the switch cost for users of Claude or ChatGPT plans.
- Adds visual prototypes and diagrams to the conversation, giving reviewers something concrete to annotate.
- Is open source under Apache-2.0 with an org-backed maintainer and a documented telemetry opt-out.

## Limitations

The README's performance claims, including comparisons with Claude Code, Codex and Antigravity on Terminal Bench 4.1 and a top position on Hugging Face Harness Bench, are self-reported and were not independently reproduced for this entry. Windows support is explicitly experimental, and the 0.1.103 release shows a fast-moving interface with frequent updates. There is no hosted or team service, so sharing and access control depend on the local environment, and usage telemetry is on by default unless disabled. The project is ten days old and has no long-term compatibility record; I verified the README and repository metadata without installing the app or running its benchmarks.

## Relation to the Arsenal

Werk is a desktop ADE counterpart to [T3 Code](./t3-code.md), which focuses on a focused coding client, and to [opencode](./anomalyco-opencode.md), which is a terminal-first coding agent. Its autonomous bots and memory layer overlap conceptually with [OpenClaw](./openclaw.md), but Werk stays centred on human-reviewed engineering threads. Teams that already use MCP servers or task trackers should evaluate Werk's integrations alongside their existing agent clients rather than expecting it to replace the underlying model provider.

## Resources

- [GitHub repository](https://github.com/n8n-io/werk)
- [README](https://github.com/n8n-io/werk/blob/main/README.md)
- [Releases](https://github.com/n8n-io/werk/releases)
- [Discord community](https://discord.gg/n8n)
