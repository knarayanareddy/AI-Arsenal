---
id: gascity
name: Gas City
version_tracked: "v1.5.3"
artifact_type: platform
category: agents
subcategory: multi-agent
description: "Open-source platform that runs formula-driven teams of coding agents on repositories with dependency gates, beads and a live dashboard"
github_url: "https://github.com/gastownhall/gascity"
license: MIT
primary_language: Go
org_or_maintainer: "Gas City, Inc."
tags: [agents, orchestration, code-gen, planning, tool-use, self-hosted]
maturity: beta
cost_model: open-source
github_stars: 1731
trending_score: 0
last_commit: "2026-12-28"
docs_url: "https://docs.gascity.com"
demo_url: null
paper_url: null
paper_id: null
phase: agent-system
domain: [language, general-purpose]
relation_to_stack: [deploy-as-is, build-on-top, fork-and-adapt]
health_signals: [actively-maintained, org-backed, community-driven]
ecosystem_role:
  - "Formula-driven orchestration platform that turns repositories into rigs and runs parallel coding agents with dependency, review and crash-recovery semantics"
best_for:
  - "You want teams of coding agents to work on real repositories through plans that break work into tasks, fan out in parallel and gate each step on review."
  - "You need long-running agent workflows that survive session exits and crashes, with a dashboard and schedules instead of a single terminal loop."
avoid_if:
  - "You only need one coding agent in one terminal; Gas City adds cities, rigs, formulas, beads and background services for multi-agent work."
  - "Your environment cannot run Homebrew on macOS or Linux, or cannot give agents a persistent background service and Dolt-backed store."
alternatives: [openclaw, eigent, hive]
integrates_with: []
upstream_dependencies: []
downstream_consumers: []
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Fetched repo/README and ungh metadata on 2026-12-28: created 2026-02-22; 1,731 stars; pushed 2026-12-28; MIT; Go; v1.5.2 released 2026-12-10 and v1.5.3 on 2026-12-16. README documents Homebrew quickstart, formulas and dependencies. No city run."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

Gas City is an open-source orchestration platform for teams of coding agents working on software repositories. A user hands it a job; Gas City breaks that job into beads, runs ready beads on agents in parallel, gates each step on dependencies and review, retries failures and tracks the run in a local dashboard. It is stewarded by Gas City, Inc. and released v1.5.2 and v1.5.3 inside the review window, with 1,731 stars as of 2026-12-28.

## Why it's in the Arsenal

Running one coding agent is a loop; running a team of agents reliably needs a workflow engine. Gas City makes orchestration primitives explicit: cities hold configuration, rigs point at repositories, formulas describe work graphs, and beads track claimable units in a versioned Dolt store. That architecture targets the failure modes that appear when several agents edit, review and retry in parallel, including lost sessions and unclear dependencies. It is a useful reference for teams moving from ad hoc parallel terminals to reproducible agent workflows.

## Architecture

The `gc` CLI installs with its dependencies and starts a city under a background supervisor service. A city is a directory containing configuration and uses a default provider such as Claude Code, Codex or Gemini; a rig registers a repository for work. Formulas are graphs of beads: the orchestrator fans ready beads out to agents, waits on dependencies and review gates, retries failures and records state in Dolt-backed beads so work survives crashes and terminal exits. Orders run formulas on a schedule or in response to events, and packs package agents, formulas and orders for reuse across cities. Execution is not tied to one runtime: the README lists coding agents including Claude Code, Codex and Gemini and runtimes including tmux, subprocess, ACP and Kubernetes. A local dashboard at port 8372 shows runs, agents and beads, while `gc bd show` and related commands expose state from the CLI.

## Ecosystem Position

Gas City is a workflow layer above coding agents rather than another coding model or editor. It overlaps with [OpenClaw](./openclaw.md) and [Eigent](./eigent.md) in the broader multi-agent space, but its focus is software delivery: repositories, formulas, review gates and a versioned bead store. Compared with a single coding-agent client such as [T3 Code](./t3-code.md), Gas City adds parallelism, scheduling and crash recovery around whatever CLI an operator already uses. Unlike a general workflow tool, it assumes coding agents, Git repositories and code-review steps as core objects.

## Getting Started

On macOS or Linux with Homebrew and a logged-in coding-agent CLI:

```bash
brew install gascity
gc version
# If Oh My Zsh aliases gc to git commit, run: unalias gc

# Copy your Git identity into Dolt before initialising a city
[ -n "$(dolt config --global --get user.name)" ]  || dolt config --global --add user.name  "$(git config --global user.name)"
[ -n "$(dolt config --global --get user.email)" ] || dolt config --global --add user.email "$(git config --global user.email)"

gc init ~/my-city --template gascity --default-provider claude
mkdir -p ~/hello-world && cd ~/hello-world
git init && git commit --allow-empty -m "initial commit"
cd ~/my-city
gc rig add ~/hello-world
gc sling hello-world/claude "Create hello.sh that prints hello world and commit it" --on mol-do-work
```

`gc sling` prints a local dashboard link for the run. The documentation covers tutorials, formulas and the `build-basic` workflow that plans, reviews, implements in parallel and opens a PR.

## Key Use Cases

1. **Software factory from a plan**: use a formula such as `build-basic` to break a feature into plan, implementation and review beads and let several coding agents work in parallel.
2. **Scheduled maintenance**: run formulas on orders so dependency updates, triage or review jobs recur without a person starting each session.
3. **Crash-tolerant agent work**: keep task state in beads so a lost terminal, agent crash or restarted service does not erase progress.
4. **Package a team workflow**: build a pack containing agents, formulas and orders, then reuse it across repositories or cities.

## Strengths

- Treats work as a graph of beads with explicit dependencies, review gates and retries instead of relying on one long agent conversation.
- Persists run state in a versioned Dolt store, which supports recovery after crashes and history inspection.
- Supports multiple coding agents and execution backends, including tmux, subprocess, ACP and Kubernetes.
- Provides orders for scheduled or event-triggered work and packs for reusable team workflows.
- Is open source under MIT with an active release cadence and a local dashboard.

## Limitations

Gas City adds a significant vocabulary and operating model: cities, rigs, formulas, beads, orders, packs and a supervisor service must all be understood before a first workflow is reliable. The quickstart needs Homebrew, a logged-in coding agent CLI, Dolt author configuration and a few minutes of city setup; `gc init` output and `gc status` can look unfinished during that window. Docs note that the supervisor runs in the background, so cleanup and upgrades need attention on shared machines. The repository does not provide independent studies of multi-agent quality or cost on real codebases, and orchestration can amplify a bad formula or weak review gate across many parallel agents. I verified the README, repository metadata and release history without installing Gas City or running a formula.

## Relation to the Arsenal

Gas City sits with [OpenClaw](./openclaw.md), [Eigent](./eigent.md) and [Hive](./hive.md) as a multi-agent platform, but its differentiator is the software-factory workflow built around coding agents and repositories. It can use coding agents such as [T3 Code](./t3-code.md) or terminal CLIs as workers, while keeping planning and review in formulas. Teams already using a workflow orchestrator should compare Gas City's bead and formula semantics with generic DAG tools before standardising on a second control plane.

## Resources

- [GitHub repository](https://github.com/gastownhall/gascity)
- [Gas City documentation](https://docs.gascity.com)
- [Getting started](https://docs.gascity.com/getting-started/quickstart)
- [Releases](https://github.com/gastownhall/gascity/releases)
- [README](https://github.com/gastownhall/gascity/blob/main/README.md)
