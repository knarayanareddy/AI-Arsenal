---
id: paperclip
name: Paperclip
version_tracked: null
artifact_type: platform
category: agents
subcategory: platforms
description: "Open-source control plane that organizes AI agents into roles, tasks, budgets, approvals and heartbeats"
github_url: "https://github.com/paperclipai/paperclip"
license: MIT
primary_language: TypeScript
org_or_maintainer: paperclipai
tags: [agents, orchestration, stateful, planning]
maturity: beta
cost_model: open-source
github_stars: 124990
github_stars_last_30d: 576
trending_score: 70
last_commit: "2026-12-28"
docs_url: "https://docs.paperclip.ing"
demo_url: null
paper_url: null
paper_id: null
phase: agent-system
domain: [general-purpose]
relation_to_stack: [deploy-as-is, build-on-top]
health_signals: [org-backed, community-driven, actively-maintained]
ecosystem_role:
  - "Agent-management control plane with org charts, task threads, budgets and heartbeat runs for heterogeneous external agents"
best_for:
  - "You already run several coding or personal agents and need shared goals, task ownership, budgets and approval stages rather than another agent runtime"
  - "You want to manage agents from different providers or harnesses in one organization with role-based permissions and an audit trail"
  - "You need agents to wake on schedules or follow-ups and keep their work tied to projects and cost limits"
avoid_if:
  - "You are building a single-agent application and need an SDK for the agent loop; Paperclip does not define how agents reason or call tools"
  - "You want a lightweight prompt manager or workflow editor without a server, database and organization model to operate"
  - "You need a hosted service with an uptime commitment; this repository is the self-hosted control plane"
upstream_dependencies: []
downstream_consumers: []
alternatives: [omnigent, orchestrator-ao]
integrates_with: [openclaw]
corresponding_tool_entry: null
enrichment_status: 'reviewed'
enrichment_notes: "Reviewed 2026-12-26. Official: paperclipai/paperclip README and docs.paperclip.ing; org chart, budgets, approvals and heartbeats confirmed (MIT, 124k+ stars, push 2026-12-26). Independent: LanceTek pilot (https://lancetek.com/journal/paperclip-ai-orchestration-platform) confirms controls and budget/recovery caveats. No hands-on install."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

Paperclip is a Node.js server and React dashboard that manages a team of AI agents as an organization. Agents keep their own models, prompts and runtimes, while Paperclip records roles, reporting lines, projects, goals, tasks, budgets, approvals and run history in one place. The README describes the split directly: if OpenClaw is an employee, Paperclip is the company around it.

## Why it's in the Arsenal

Most agent tooling answers "how does one agent think?" Paperclip answers the operational question beside it: "which agent is allowed to do this work, under which goal, with how much budget, and who approved the result?" That layer becomes the bottleneck when a team runs several coding agents, personal assistants or HTTP bots at once. It is worth cataloguing as an agent-system because the coordination state is durable and shared, not a prompt pattern or a single harness feature.

## Architecture

The system is a full server with an explicit set of subsystems rather than a wrapper around one model API. Identity and access support a trusted local mode and an authenticated mode, with human roles, agent API keys, short-lived run JWTs and company memberships. Work is modelled as issues with parent links, blocker dependencies, atomic checkout and execution locks, comments, documents, attachments, labels and inbox state. Agents declare roles, titles, reporting lines, permissions and budgets, and adapters connect external runtimes such as Claude Code, Codex, Cursor, Gemini, Copilot, Antigravity and OpenClaw.

Execution runs through a database-backed heartbeat queue. A wakeup coalesces pending work, checks budget limits, resolves a workspace, injects secrets and loads skills before calling the adapter. Each run records logs, usage and session state; bounded recovery handles supported failures and escalates the rest to a person. Workspaces, plugins, routines, activity events, cost records and company portability sit around the same control-plane database, so delegation and review can refer to one task identity.

## Ecosystem Position

Paperclip competes less with agent frameworks than with informal combinations of issue trackers, cron jobs, shell scripts and shared API keys. Compared with OpenClaw, which is the agent a user talks to and runs locally, Paperclip is the management layer above one or many agents and can route work to OpenClaw as an HTTP or webhook adapter. Compared with Omnigent and Agent Orchestrator, which focus on running and supervising agent executions, Paperclip adds an organization graph, budgets, governance stages and multi-company isolation. It is not an agent framework, prompt manager or generic workflow builder, and it integrates with harnesses instead of replacing them.

## Getting Started

The README provides two non-interactive entry points: `npx paperclipai@latest test-drive` for a local trial and `npx paperclipai@latest onboard --yes` for setup. Review the deployment mode before connecting real repositories: the trusted local mode is convenient on a workstation, while the authenticated mode, agent API keys and short-lived run JWTs matter once the server is reachable by other people or over a network.

```bash
npx paperclipai@latest test-drive
# For a configured installation:
npx paperclipai@latest onboard --yes
```

Create an organization, add a goal, define an agent with an adapter, and give it a task with explicit budget and approval limits. The documentation at docs.paperclip.ing covers adapters, workspaces, plugins and governance stages.

## Key Use Cases

1. **Multi-agent software team**: assign research, implementation and review to separate coding agents while keeping a single task thread, blocker graph and approval record.
2. **Bounded autonomous operations**: add budgets and pause thresholds per company, project or agent so an always-on routine stops at a configured spend.
3. **Mixed-provider experimentation**: swap models or harnesses behind the same role and compare cost and run history without rebuilding the surrounding task process.

## Strengths

- Durable heartbeat queue with budget checks, workspace resolution and run records makes agent wakeups auditable.
- Adapter-based design lets each agent keep its native harness and prompts instead of rewriting them into one framework.
- Organization, goal, task, permission and spend models are first-class data, which supports delegation and review across many agents.
- Supports multiple organizations in one deployment with separate tasks, permissions and activity histories.

## Limitations

- Operators must run a Node.js server, React UI and database; this is more infrastructure than a CLI harness or a single-user assistant.
- Paperclip does not supply agent reasoning, tool execution or model quality. A weak adapter or model still produces weak work.
- Cost figures depend on spend reported back by adapters, so budgets are only as complete as the integration.
- The project is changing quickly and has a very large star count relative to its age. Pin versions, read the security notes for the authenticated mode and test adapter upgrades before production use.
- Trusted local mode assumes the machine and network boundary are safe; exposing that mode without authentication would expose agent credentials and task data.

## Relation to the Arsenal

Paperclip sits in the agent-systems phase beside OpenClaw, Omnigent and Agent Orchestrator. Use it when the missing piece is organizational state around agents rather than another agent loop. Pair it with coding agents and local harnesses from the tools vertical, and with observability entries that track the traces and spend those agents emit. Release notes and the product roadmap may move quickly, so treat the README as the current contract.

## Resources

- [Documentation](https://docs.paperclip.ing)
- [Website](https://paperclip.ing)
- [GitHub repository](https://github.com/paperclipai/paperclip)
- [License](https://github.com/paperclipai/paperclip/blob/master/LICENSE)
