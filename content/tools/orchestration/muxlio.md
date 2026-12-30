---
id: muxlio
name: Muxlio
type: tool
job:
  - orchestration
description: "Apache-2.0 durable workflow coordinator that compiles assistant-authored plans and runs coding agents alongside shell checks"
url: "https://github.com/Muxlio/muxlio"
cost_model: open-source
pricing_detail: "Apache-2.0; free self-hosted; runs on your own machine or server and uses your existing agent CLI and model subscriptions."
tags:
  - agents
  - orchestration
  - stateful
  - self-hosted
  - code-gen
  - local
maturity: beta
stack:
  - go
  - typescript
free_tier: true
free_tier_limits: "Free and open source; self-host on your own machine or server; bring your existing agent CLI and model keys; Homebrew install for macOS and Linux."
self_hostable: true
open_source: true
source_url: "https://github.com/Muxlio/muxlio"
docs_url: "https://muxlio.github.io/muxlio/"
github_url: "https://github.com/Muxlio/muxlio"
alternatives:
  - temporal
  - restate
  - dbos
integrates_with: []
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
verdict: watching
verdict_rationale: "Durable plan-and-run model and official recipes are promising, but the project is young, has a small community, and needs operators to run a coordinator and workers."
status: active
phase: orchestration
audience:
  - prototype
  - production
best_when:
  - "You want an assistant to author a multi-step plan once, then let a durable coordinator run agent and shell steps with checks and retries after the chat is closed."
  - "A batch of feature or refactor tasks needs local commits, test gates and resumable runs on a workstation or server you control."
avoid_when:
  - "The task is a one-off answer or a short interactive edit; a direct agent session is simpler than compiling a workflow and running a service."
  - "Your team will not manage worker isolation, agent credentials and local state, or needs a vendor-hosted control plane with an SLA."
version_tracked: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: muxlio.github.io/muxlio, GitHub README/LICENSE (Apache-2.0, Go, 19 stars, pushed 2026-12-19), HN 50940719 (2026-12-17, 8 points) and 50843112 (2026-12-10). No install or workflow run."
corresponding_project_entry: null
buzz_sources:
  - source: hackernews
    url: "https://news.ycombinator.com/item?id=50940719"
    date: "2026-12-17"
    description: "Hacker News post for Muxlio durable orchestration; 8 points on 2026-12-17."
---

## Overview

Muxlio is a self-hosted durable workflow coordinator for work that mixes coding-agent CLIs with shell commands. A person or assistant describes the steps, inputs, success checks and outputs as a workflow; Muxlio compiles it into an immutable plan and runs that plan on a long-running coordinator. Runs keep their state, attempts, logs and artifacts after the authoring chat disconnects.

The project appeared on Hacker News on 2026-12-10 and again on 2026-12-17, and its repository was pushed on 2026-12-19. It is early, with 19 stars, but the design is specific: a Go coordinator stores run state in SQLite and dispatches steps to workers through adapters for Claude Code, Codex, Cursor, Kiro and shell commands.

## Why It's in the Arsenal

Coding agents are good at short interactive turns, but long batches need durable state, verification and recovery. Muxlio imports the durable-execution pattern into that workflow: author a plan, validate it, run it on a separate coordinator and keep the run observable after the chat ends. Unlike Temporal or Restate, it is purpose-built for coding-agent CLIs and repository checks, with a bundled UI and MCP listener.

It is a useful early entry for teams exploring agent work that spans hours or overnight, where tests and local commits must gate progress.

## Key Features

- Workflows are authored in TypeScript, JSON or repository templates and compiled into a Plan IR JSON document with a content digest.
- A Go coordinator schedules steps, stores state in SQLite, and serves an HTTP API plus bundled UI on port 7600.
- Workers claim steps and run adapters for native agent CLIs, ACP, A2A, shell `command` and custom binaries in an authorised workspace.
- MCP integration exposes template, plan-check, preflight and start-run tools; a separate Streamable HTTP MCP listener uses port 7602 by default.
- The bundled implement-features recipe runs implement, review, test, fix and local-commit steps, pausing after ten unsuccessful checks.
- A Docker sandbox walkthrough runs dependent features against a private clone with several agent CLIs and a shell worker.

## Architecture / How It Works

A workflow describes steps and checks; compilation produces immutable plan bytes. A run is one execution of that plan with inputs, persisted state, attempts, logs and artifacts, and it always executes the exact bytes that were submitted. The coordinator schedules work and records state in SQLite. Workers claim steps and launch adapters in an authorised workspace, which may be the local host, a remote host or a container. The built-in adapters include native agent CLIs, ACP, A2A and shell commands.

MCP tools let an assistant author and validate a plan, run a preflight against the intended workspace and inputs, then start the run. The UI at `http://127.0.0.1:7600/` follows the execution graph, live logs and artifacts; an operator can inspect failed or paused runs and reconcile uncertain external effects before retrying. The service must keep running on the execution host even when the authoring chat is closed.

## Getting Started

Install with Homebrew on macOS or Linux, then initialise a workspace for the authoring client and start the service:

```bash
brew tap Muxlio/muxlio https://github.com/Muxlio/muxlio
brew install Muxlio/muxlio/muxlio
muxlio version
muxlio init --client kiro --scope project
muxlio service start
```

Run `muxlio integrations doctor` to verify the stdio MCP connection. Review `~/.muxlio/config.json` before the first run: a fresh init enables the default bundled executors, including agent tools, commands, workspace writes and network access. Restrict `capabilities` and the per-executor `executors` policies to what the workflow needs, then restart the service. Follow a run in the dashboard or ask the assistant for status.

## Use Cases

1. **Overnight feature batch**: a developer queues a list of small features, each implemented by an agent, reviewed, tested and committed locally for morning review.
2. **Repository maintenance**: a workflow runs an agent to update dependencies or docs, executes build and tests, and retries a fix until checks pass.
3. **Mixed agent and shell pipeline**: an agent writes a script and a shell step runs it, with a later agent inspecting the output.
4. **Remote worker execution**: the coordinator runs on a server while a worker with the repository and agent CLIs claims steps and returns results.

## Strengths

- The immutable plan digest and persisted run state make it clear what was executed and what happened after a failure.
- Durable execution, test gates, retries and local commits turn a long agent batch into an inspectable workflow instead of a single chat turn.
- The coordinator is self-hosted and Apache-2.0, with adapters for several coding-agent CLIs and a real working recipe.
- MCP authoring in addition to the TypeScript SDK lets the assistant build the plan in the same session where the work starts.

## Limitations / When NOT to Use

- The project is young: 19 stars, an active but small single-project community, and no long production track record.
- The coordinator, workers and SQLite state must stay running on the execution host. Losing that host loses the service even though the chat can disconnect.
- Fresh `muxlio init` enables agent tools, command execution, workspace writes and network access by default; an operator must restrict executor policies before running untrusted workflows.
- TypeScript workflows need Node.js 22.15 or later, while JSON Plan IR authoring and execution can run without Node.
- There is no managed control plane or SLA; security, backups, upgrades and worker isolation remain the operator's responsibility.

## Integration Patterns

Use Muxlio for batch work that benefits from a plan and verification gate, and keep routine interactive edits in a normal agent session. Author workflows from a template or the TypeScript SDK, require a successful preflight before submitting a run, and keep the worker's filesystem and credentials scoped to the repository it serves. Put a local commit near the end of the recipe and leave push or merge to a person.

For remote execution, run the coordinator on a trusted host and place the worker on the machine that holds the repository and authenticated agent CLIs. Use the Docker sandbox worker for changes that need stronger isolation, and inspect the execution graph and artifacts before retrying a failed step that may have produced an external effect.

## Resources

- [Muxlio documentation](https://muxlio.github.io/muxlio/)
- [GitHub repository](https://github.com/Muxlio/muxlio)
- [Setup and service guide](https://muxlio.github.io/muxlio/service/)
- [MCP integration guide](https://muxlio.github.io/muxlio/mcp/)
- [Implement-features recipe](https://github.com/Muxlio/muxlio/tree/main/recipes/implement-features)
- [Hacker News post, 2026-12-17](https://news.ycombinator.com/item?id=50940719)

## Buzz & Reception

Muxlio received two Hacker News posts in the window: 2026-12-10 with 6 points and 2026-12-17 with 8 points. The project's documentation and repository describe the architecture and install path in detail, and the repository showed 19 stars and a push on 2026-12-19 when checked on 2026-12-28. No independent review or hands-on run was found; the entry uses the project's docs, README and public launches.

---
*Last reviewed: 2026-12-28 by @repo-maintainer*
