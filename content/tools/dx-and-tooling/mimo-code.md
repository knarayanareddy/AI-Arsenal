---
id: mimo-code
name: MiMo Code
type: tool
job:
  - prototyping
description: "Xiaomi's MIT-licensed terminal coding agent fork of OpenCode with persistent memory, subagents, and goal loops"
url: "https://mimo.xiaomi.com/coder"
cost_model: open-source
pricing_detail: "MIT-licensed CLI runs locally; model inference is billed by your chosen provider or runs on a self-hosted OpenAI-compatible endpoint."
tags:
  - code-gen
  - agents
  - mcp
  - tool-use
  - local
free_tier: true
free_tier_limits: "MIT-licensed CLI is free to install and run locally; Xiaomi-hosted model calls and third-party provider usage are billed separately."
maturity: beta
stack:
  - typescript
self_hostable: true
open_source: true
source_url: "https://github.com/XiaomiMiMo/MiMo-Code"
docs_url: "https://github.com/XiaomiMiMo/MiMo-Code"
github_url: "https://github.com/XiaomiMiMo/MiMo-Code"
alternatives:
  - opencode
  - claude-code
  - openai-codex-cli
integrates_with: []
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: "Adds persistent memory, checkpointed context, subagents, and goal judging to the OpenCode base; it is young and some self-improvement features remain experimental."
status: active
phase: dx-and-tooling
audience:
  - prototype
  - production
best_when:
  - "You want an OpenCode-compatible terminal agent that keeps project memory and task state across sessions."
  - "You need subagents, a goal stop condition, and JavaScript workflows for long autonomous tasks."
  - "You want to connect Xiaomi MiMo, Codex OAuth, or any OpenAI-compatible provider in one TUI."
avoid_when:
  - "You rely on macOS Terminal.app, which the README says is unsupported and shows rendering problems."
  - "You need a stable long-term interface with minimal churn, because MiMo Code is a young fork with fast-moving experimental features."
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against github.com/XiaomiMiMo/MiMo-Code and mimo.xiaomi.com/coder. MIT; 13,800 stars; pushed 2026-12-26; OpenCode fork with SQLite FTS5 memory, workflows. Independent: Asep Alazhari hands-on review (https://asepalazhari.com/blog/xiaomi-mimo-code-review); Xiaomi benchmark claims are self-reported. No hands-on test."
corresponding_project_entry: null
---

## Overview

MiMo Code is Xiaomi's terminal-native coding agent, built as a fork of OpenCode. It keeps OpenCode's provider layer, language servers, MCP support, and TUI, then adds persistent project memory, automatic checkpoints, subagent orchestration, goal-driven stop conditions, and self-improvement skills. The project is MIT licensed, with a separate use-restrictions file and hosted-service terms.

## Why It's in the Arsenal

Most terminal agents forget the project between sessions and rely on the model to decide when a task is finished. MiMo Code addresses both: SQLite FTS5 search stores `MEMORY.md`, checkpoints, notes, and task progress, and a `/goal` command uses an independent judge to test whether a stopping condition is actually met. The JavaScript workflow engine also allows deterministic multi-agent sequences with bounded retries. These are concrete mechanisms worth studying even if a team stays on OpenCode or Claude Code.

## Key Features

- Build and Plan primary agents, plus on-demand subagents with background execution and cancellation.
- Persistent memory in SQLite FTS5 with project memory, session checkpoints, scratch notes, and task progress.
- Context reconstruction and per-model compaction budgets, including `/context-limit` for earlier compaction.
- `/goal` stop-condition judging, Compose Mode, and JavaScript workflows such as deep-research, fact-check, and research-experiment.
- Built-in skills, MCP support, LSP integration, voice input, and `/dream` and `/distill` self-improvement commands.

## Architecture / How It Works

MiMo Code inherits OpenCode's TypeScript client and provider adapter layer, then adds a memory subsystem that writes structured state to SQLite and injects a budgeted summary when a session resumes. A checkpoint writer subagent maintains snapshots as the context window fills; reconstruction rebuilds the prompt from the latest checkpoint, project memory, and task progress. Workflows run JavaScript in a sandboxed runtime with deterministic phases and retries, while the primary agent can spawn subagents that share session context. Custom OpenAI-compatible providers are configured in JSON/JSONC with a base URL, API key, and model ID.

## Getting Started

Install with the one-line script for macOS or Linux, then run `mimo` in a project:

```bash
curl -fsSL https://mimo.xiaomi.com/install | bash
mimo
```

Log in with Xiaomi MiMo OAuth, Codex OAuth, or a provider API key, or configure a custom OpenAI-compatible endpoint. On Windows use the PowerShell installer. If the TUI misrenders in Terminal.app, switch to iTerm2 or the VS Code integrated terminal.

## Use Cases

- Resuming a multi-day refactor without re-explaining architecture, using project memory and task progress.
- Running a long research or verification workflow as a fixed JavaScript pipeline with bounded retries.
- Setting a goal such as all tests passing on a branch and letting the judge check completion before the agent stops.
- Connecting an internal OpenAI-compatible gateway and working inside a large monorepo with LSP tools.

## Strengths

- Persistent memory and checkpoint reconstruction are built into the agent rather than bolted on through prompt files.
- The goal judge reduces premature stops, a common failure in long autonomous runs.
- JavaScript workflows make repeatable multi-agent pipelines inspectable and reusable.
- The OpenCode lineage brings a mature provider, MCP, and LSP base with little setup friction.

## Limitations / When NOT to Use

The project was created in June 2026 and is a fork with fast-moving features; schemas, commands, and experimental modes can change. Terminal.app is explicitly unsupported, and voice input needs `sox` plus a MiMo login on most paths. Use is subject to Xiaomi's use restrictions and hosted-service terms, which are separate from the MIT licence. Memory and self-improvement features depend on model behaviour and can store stale project knowledge if not curated. README claims about cache hit rates and model performance are first-party and unverified here.

## Integration Patterns

- Keep `MEMORY.md` and repository agent instructions aligned so persistent memory does not contradict current conventions.
- Run the `deep-research` or `fact-check` workflow when outputs need citations and adversarial checks.
- Register an internal provider through the JSON schema and pin a default model per project.
- Use `/dream` periodically to consolidate session lessons, then review the memory diff before committing it.

## Resources

- [MiMo Code GitHub repository](https://github.com/XiaomiMiMo/MiMo-Code)
- [MiMo Code website](https://mimo.xiaomi.com/coder)
- [OpenCode upstream project](https://github.com/anomalyco/opencode)

## Buzz & Reception

The MiMo Code repository showed 13,800 stars and a push on 2026-12-26 (ungh.cc snapshot). Asep Alazhari's independent hands-on review (https://asepalazhari.com/blog/xiaomi-mimo-code-review) tested MiMo Code as an OpenCode fork.
