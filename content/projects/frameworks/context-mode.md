---
id: context-mode
name: Context Mode
version_tracked: null
artifact_type: tool
category: tooling
subcategory: tools
description: Local plugin for coding agents that keeps large tool output out of the context window and reduces transcript size
github_url: https://github.com/mksglu/context-mode
license: Elastic-2.0
primary_language: TypeScript
org_or_maintainer: mksglu
tags:
  - agents
  - local
  - tool-use
  - memory
maturity: beta
cost_model: freemium
github_stars: 44999
github_stars_last_30d: 531
trending_score: 70
last_commit: "2026-12-28"
docs_url: https://contextmode.ai/docs/how-saving-works
demo_url: null
paper_url: null
paper_id: null
phase: framework
domain:
  - general-purpose
relation_to_stack:
  - deploy-as-is
  - build-on-top
health_signals:
  - actively-maintained
  - community-driven
ecosystem_role:
  - Agent plugin that intercepts bulky tool output and keeps a compact summary or reference in the model context
best_for:
  - Your coding agent loses context after long build, test, or package-manager output and you want to keep only a compact summary in the window
  - You want a local plugin across supported coding agents while keeping usage data on your machine
  - You are measuring context savings from tool-output compression and want benchmark examples with before/after byte counts
avoid_if:
  - You need an OSI-approved open-source licence; Context Mode is source-available under Elastic License 2.0 and its hosted Gateway is a separate paid service
  - You cannot trust a plugin hook that intercepts tool output; review the source and install only in environments where that access is acceptable
  - You need the full raw output in the model context for a task where every line matters; compression can drop relevant details
upstream_dependencies: []
downstream_consumers: []
alternatives: []
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: GitHub (44,468 stars, push 2026-12-25, Elastic-2.0) and docs. Independent: Developers Codex audit (https://developerscodex.com/context-mode-mcp) audited v2.2.16, reproduced benchmark; notes own-test cost +15.5%, sandbox and licence caveats. No plugin install run."
added_date: '2026-12-25'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

Context Mode is a local plugin for coding agents that keeps bulky tool output out of the agent's context window. The README says it supports eleven coding agents, keeps usage data on the machine, and is free forever as a plugin; a separate hosted Context Mode Gateway offers conversation recall and shared memory under its own subscription. The repository publishes benchmark examples showing large reductions in bytes written into the context window for package-install and build commands.

## Why it's in the Arsenal

- Context-window pressure from verbose tool output is a common failure mode in coding agents, and this project targets it directly.
- The local plugin model leaves command execution on the developer machine and does not require sending all session data to a cloud service.
- Its benchmark examples give concrete before/after byte counts, which is more useful than a generic claim of context savings.

## Architecture

The plugin installs hooks into a supported coding agent and intercepts tool results before they are added to the model context. Instead of injecting a full package-manager or test log, it stores or summarizes the output and returns a compact view or reference that the agent can query later. The README lists install commands for each agent, a trust step for plugin hooks, and benchmark cases such as `pnpm install` and `npm install`, with browser or sandbox fixtures to reproduce measurements. The Gateway is a separate hosted account and configuration path, not part of the local plugin's data flow unless enabled.

## Ecosystem Position

Context Mode overlaps context-compression tips, log-summarization patterns, and agent memory tools, but it is a plugin that operates at the tool-output boundary rather than a model or an agent framework. Compared with a hosted observability platform, it keeps the plugin local; compared with Gateway Recall, the local plugin addresses single-run context bloat while the hosted service addresses cross-session memory. It is not a replacement for a trace store or for careful prompt design, and its Elastic licence separates it from permissively licensed peers.

## Getting Started

Install through the agent-specific command in the README (many agents use the Context Mode CLI), trust the plugin hooks when prompted, and run a command whose output is normally large. Compare the context-window transcript before and after installation; remove or update the plugin through the documented commands. Check the README's adoption and benchmark sections for the exact supported agents and measured cases.

## Key Use Cases

1. **Long build or install logs**: keep only a compact result and a recoverable pointer in context while the full output remains available.
2. **Multi-agent sessions**: reduce transcript growth for agents that run many shell commands per task.
3. **Local privacy-sensitive work**: capture context savings without routing session usage through a hosted analytics account.

## Strengths

- Directly targets a measurable cost and reliability problem: context tokens consumed by tool output.
- Local plugin with published before/after byte counts and multiple agent integrations.
- Clear separation between the free local plugin and the optional hosted Gateway.

## Limitations

- The plugin is under Elastic License 2.0, which is source-available but not OSI open source, and the hosted Gateway has a separate paid account; teams with strict licence policies should review terms before use.
- Compression can drop information an agent needs for debugging; verify that the compact summary preserves error locations and exit codes, and keep a way to retrieve the raw output.
- The README's benchmark numbers are self-reported on selected commands, and no plugin installation or measurement was performed here; plugin hooks also require trusting the package with tool output.

## Relation to the Arsenal

Context Mode belongs in the frameworks phase as agent tooling for context management. Read it alongside context-engineering and observability entries, and compare it with memory platforms that act across sessions rather than within a single tool result. It is a focused plugin, not an agent runtime or a model.

## Resources

- [GitHub repository](https://github.com/mksglu/context-mode)
- [How savings work](https://contextmode.ai/docs/how-saving-works)
- [npm package](https://www.npmjs.com/package/@context-mode/cli)
