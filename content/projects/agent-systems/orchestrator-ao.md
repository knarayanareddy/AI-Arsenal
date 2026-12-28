---
id: orchestrator-ao
name: Orchestrator
version_tracked: null
artifact_type: platform
category: agents
subcategory: multi-agent
description: Local desktop workspace that runs fleets of coding agents with isolated branches, worktrees, review, and CI feedback
github_url: https://github.com/OrchestratorInc/agent-orchestrator
license: Apache-2.0
primary_language: TypeScript
org_or_maintainer: Orchestrator
tags:
  - agents
  - code-gen
  - orchestration
  - tool-use
  - stateful
maturity: beta
cost_model: open-source
github_stars: 16272
github_stars_last_30d: 76
trending_score: 36
last_commit: "2026-12-28"
docs_url: https://docs.orchestrator.inc
demo_url: null
paper_url: null
paper_id: null
phase: agent-system
domain:
  - general-purpose
  - language
relation_to_stack:
  - deploy-as-is
health_signals:
  - actively-maintained
  - org-backed
  - community-driven
ecosystem_role:
  - Desktop fleet supervisor that gives each coding-agent task its own branch, worktree, and CI/review loop
best_for:
  - You run several coding agents in parallel and need branches, worktrees, PRs, and CI failures attached to the right task instead of colliding in one checkout
  - You want a local desktop board that shows which worker is waiting, which PR failed, and which agent is fixing the latest failure
  - You want to keep using Claude Code, Codex, and other agent CLIs while adding supervision and merge discipline around them
avoid_if:
  - You work on one task at a time in a single repository; creating worktrees and a fleet board adds overhead without a coordination payoff
  - Your organization requires a server-hosted control plane with central audit and no local desktop application
  - You need a fully autonomous merge bot with no human review; Orchestrator still expects people to supervise branches, reviews, and CI
upstream_dependencies: []
downstream_consumers: []
alternatives:
  - t3-code
  - claw-orchestrator
integrates_with: []
corresponding_tool_entry: null
enrichment_status: 'reviewed'
enrichment_notes: "Reviewed 2026-12-26. Official: OrchestratorInc/agent-orchestrator README and docs; local worktree fleet and CI/review routing confirmed (repo redirects from Untrivial-ai). Independent: Andriy Andrunevchyn hands-on test of 11 orchestrators (https://www.soft-innovation.ch/blog/16) notes better UI, pre-1.0 status and a workspace/project session limit. No hands-on run here."
added_date: '2026-12-25'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

Orchestrator is a local desktop workspace for planning and supervising fleets of coding agents. Each task gets its own agent, branch, and git worktree, and the UI follows the work from conversation and terminal output through changed files, browser preview, pull request, CI, and review. The README positions it against the failure mode where several agents edit one checkout and nobody can tell which branch is winning.

## Why it's in the Arsenal

- It makes parallel coding-agent work tractable by giving every worker an isolated worktree and a single board for session state, CI, and review.
- It layers supervision onto existing agent CLIs, so teams can keep their preferred models and harnesses instead of adopting another agent runtime.
- The CI-failure-to-right-agent loop is a concrete coordination pattern that other multi-agent coding setups often leave manual.

## Architecture

The desktop app manages repositories, worker sessions, and branches from a local control process. A task creates a worktree and starts the selected coding agent with that workspace; the session keeps its terminal, changed files, browser preview, and review state attached to the task. A coordinator watches PR and CI status, routes a failure back to the owning worker, and surfaces waiting sessions on a Kanban-style board. Mobile, cloud-agent, and remote-host options extend the same session model beyond the local desktop.

## Ecosystem Position

Orchestrator overlaps T3 Code and Claw Orchestrator as a supervisor for multiple coding agents, but it is organized around parallel task fleets and isolated worktrees rather than a single cross-device thread or a unified API runtime. Compared with a plain coding CLI, it adds branch isolation, CI feedback, and a portfolio view; compared with a hosted coding platform, it keeps the desktop workspace and local repositories under the user's control. It is not an autonomous merge authority and still relies on human review.

## Getting Started

Install the desktop app on macOS with `brew install --cask agent-orchestrator` (Windows and mobile paths are documented in the README), add a repository, and create a worker session with an agent, model, and interface. Give the worker a task, let it work in its own branch and worktree, then follow the PR and CI state on the board. Remote-host and cloud-agent setup require additional credentials and network configuration.

## Key Use Cases

1. **Parallel feature work**: split a backlog into independent tasks and let separate coding agents work in isolated worktrees while a single board tracks branches and reviews.
2. **CI repair loop**: when a worker's PR fails, the failure is routed back to that session so the agent can fix it without changing another task's checkout.
3. **Team oversight**: a reviewer follows several agent sessions, changed files, and browser previews from one window instead of switching terminals.

## Strengths

- Isolated worktrees prevent the cross-task branch collisions that make parallel coding agents painful.
- One board connects tasks, agents, branches, PRs, CI, and review status.
- Supports existing agent CLIs and keeps local repositories and credentials on the desktop.

## Limitations

- Running many agents in parallel multiplies token spend, CI load, and merge conflicts; the app coordinates sessions but does not decide which tasks are worth parallelizing.
- Local worktrees and agent processes consume disk and compute, and remote or cloud modes require separate credential and network hardening.
- The project is young and fast-moving, with a large surface across desktop, mobile, and cloud; expect interface changes and validate agent compatibility against the exact CLI versions in use.

## Relation to the Arsenal

Orchestrator belongs in the agent-systems phase with T3 Code and Claw Orchestrator. Read it when the problem is supervising a fleet of coding agents, not when evaluating an individual coding model or a single agent CLI. Its worktree-per-task design pairs well with agent-skill and MCP tooling in the catalog.

## Resources

- [GitHub repository](https://github.com/OrchestratorInc/agent-orchestrator)
- [Orchestrator documentation](https://docs.orchestrator.inc)
- [Orchestrator website](https://orchestrator.inc)
