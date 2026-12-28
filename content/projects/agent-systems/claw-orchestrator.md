---
id: claw-orchestrator
name: Claw Orchestrator
version_tracked: null
artifact_type: framework
category: agents
subcategory: multi-agent
description: Unified runtime that runs coding-agent CLIs and remote agents as persistent sessions behind one API with shared checks and cost logs
github_url: https://github.com/Enderfga/claw-orchestrator
license: MIT
primary_language: TypeScript
org_or_maintainer: Enderfga
tags:
  - agents
  - orchestration
  - mcp
  - stateful
  - routing
maturity: beta
cost_model: open-source
github_stars: 680
github_stars_last_30d: 1
trending_score: 29
last_commit: "2026-12-27"
docs_url: null
demo_url: null
paper_url: null
paper_id: null
phase: agent-system
domain:
  - general-purpose
  - reasoning
relation_to_stack:
  - build-on-top
  - deploy-as-is
health_signals:
  - actively-maintained
  - community-driven
ecosystem_role:
  - Multi-engine coding-agent runtime that exposes CLI agents and ACP/A2A peers as API sessions with shared completion checks
best_for:
  - You want Claude Code, Codex, Cursor, OpenCode, ACP agents, and remote A2A agents behind one API and one task lifecycle
  - You need cross-engine handoff when one agent or provider hits a usage limit, without restarting the whole task
  - You want each run to pass checks the agent did not write and to record model, token, cost, and CLI version per turn
avoid_if:
  - You need a mature, widely adopted runtime with a long support history; this project is young and moving quickly
  - Your task only needs one agent CLI in one terminal and no shared API or cross-engine handoff
  - You cannot give the orchestrator access to multiple agent CLI credentials and remote agent endpoints
upstream_dependencies: []
downstream_consumers: []
alternatives:
  - orchestrator-ao
  - t3-code
  - agensh
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: 'Reviewed 2026-12-26. Official: README, npm package and commits feed (679 stars; MIT; push 2026-12-26). Independent: Conduid static scan checked the repo and confirmed 4 of 5 checks pass, with one shell-exec call in src/kernel/exec.ts:93 (https://conduid.com/servers/claw-orchestrator). No run performed.'
added_date: '2026-12-25'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

Claw Orchestrator is a unified runtime for coding-agent CLIs and remote agents. It runs Claude Code, Codex, Antigravity, Grok Build, Cursor, OpenCode, ACP-compatible agents, and A2A agents as persistent sessions behind one API. The README emphasizes cross-engine collaboration inside one task, headless runs, independent completion checks, and per-turn records of model, tokens, cost, and CLI version.

## Why it's in the Arsenal

- It addresses multi-engine reality: teams often have several agent CLIs, and this project gives them a shared session API instead of separate scripts.
- The completion rule is notable: a run counts as done only when checks the agent did not write pass, which reduces self-graded success.
- Cost and version logging per turn makes multi-provider agent runs more auditable than ad hoc terminal sessions.

## Architecture

The runtime wraps each agent engine as a persistent session and exposes operations through an API, CLI, MCP server, and ACP agent surface. Agents can hand work to another engine, and a session can move to a different engine when a usage limit is reached. A task runner executes headless from start to finish and records each turn with its model, token count, spend, and CLI version. The verification gate runs external checks before marking a run complete, while cross-engine councils, session handoff, and spend caps are documented as orchestration features.

## Ecosystem Position

Claw Orchestrator overlaps Orchestrator and T3 Code as a coding-agent supervisor, but it emphasizes a headless API and cross-engine session handoff rather than a desktop board or cross-device thread. It also differs from Agensh: Agensh studies many self-organized workers on benchmark tasks, while Claw Orchestrator focuses on running heterogeneous coding-agent engines as persistent, verifiable sessions. It complements tracing and evaluation tools because every turn already carries model and spend metadata.

## Getting Started

Install globally with `npm install -g @enderfga/claw-orchestrator`, then configure the agent CLIs and credentials it should drive. Start a headless task from the CLI, inspect each engine's session and logs, and add the external check command that defines completion. The README links the documentation, changelog, and citation; begin with one engine and one check before enabling multi-engine fan-out.

## Key Use Cases

1. **Mixed-engine tasks**: let one model plan while another coding engine implements, with the session passing context between them.
2. **Usage-limit continuity**: continue a long task on another engine when the first provider hits its cap, preserving session state.
3. **Auditable headless runs**: execute an agent task in CI or a server and require independent checks plus a per-turn cost log before completion.

## Strengths

- One API over many agent engines, including ACP and A2A integrations.
- Independent completion checks and per-turn cost, token, and version logging.
- Headless operation plus MCP and ACP surfaces make it embeddable in larger systems.

## Limitations

- The project is early relative to its ambition; a 679-star repository with a large feature list should be treated as moving and tested on a small workflow first.
- Driving several CLIs means handling several credential sets, permission modes, and rate limits; the orchestrator does not normalize provider safety behavior.
- Cross-engine handoff can create subtle state loss when a tool call or working tree is only partially understood by the next engine, so verify environment and file state at handoff boundaries.

## Relation to the Arsenal

Claw Orchestrator belongs in the agent-systems phase with Orchestrator, T3 Code, and Agensh. Read it for headless multi-engine sessions and independent completion gates; it pairs naturally with MCP server entries and agent evaluation tooling in the rest of the catalog.

## Resources

- [GitHub repository](https://github.com/Enderfga/claw-orchestrator)
- [npm package](https://www.npmjs.com/package/@enderfga/claw-orchestrator)
- [Agent Client Protocol](https://agentclientprotocol.com)
