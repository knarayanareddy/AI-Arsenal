---
id: ruflo
name: Ruflo
version_tracked: null
artifact_type: framework
category: agents
subcategory: frameworks
description: "Open-source agent meta-harness that adds swarm coordination, memory, hooks and MCP tools to Claude Code and Codex"
github_url: "https://github.com/ruvnet/ruflo"
license: MIT
primary_language: TypeScript
org_or_maintainer: ruvnet
tags: [agents, orchestration, mcp, memory, local]
maturity: beta
cost_model: open-source
github_stars: 85537
github_stars_last_30d: 274
trending_score: 52
last_commit: "2026-12-28"
docs_url: null
demo_url: null
paper_url: null
paper_id: null
phase: agent-system
domain: [general-purpose]
relation_to_stack: [deploy-as-is, build-on-top]
health_signals: [community-driven, actively-maintained]
ecosystem_role:
  - "Meta-harness that layers swarms, memory, hooks and MCP orchestration onto existing coding agents"
best_for:
  - "You already use Claude Code or Codex and want shared agent definitions, hooks, memory and an MCP server around that harness"
  - "You want to try plugin-only slash commands without writing files into the repository, or install the full loop for swarm experiments"
  - "You need a local orchestration layer and are willing to review the workspace changes and permissions it adds"
avoid_if:
  - "You need a small dependency-free wrapper or a stable fixed API; the full CLI installs many agents, commands, skills, hooks and workspace files"
  - "You cannot allow a tool to write `.claude/`, `.claude-flow/`, `CLAUDE.md` and settings into the project"
  - "You require independently benchmarked orchestration gains or vendor production support"
upstream_dependencies: []
downstream_consumers: []
alternatives: [omnigent, orchestrator-ao]
integrates_with: [claude-code, opencode]
corresponding_tool_entry: null
enrichment_status: 'reviewed'
enrichment_notes: "Reviewed 2026-12-26. Official: ruvnet/ruflo README and guide; MIT, swarm/memory/hooks and push 2026-12-25 confirmed (85k+ stars). Independent: andrew.ooo review (https://andrew.ooo/posts/ruflo-review-agent-harness-claude-code-codex) confirms repo facts and reports cost/quality caveats. No hands-on run."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

Ruflo describes itself as an agent meta-harness for Claude Code and Codex. It does not replace the underlying coding agent; it adds a layer of agent definitions, slash commands, skills, hooks, memory, an MCP server and a swarm coordination model. It is installed into a project with `npx ruflo@latest init` or used as a set of Claude Code plugins with fewer workspace changes.

## Why it's in the Arsenal

Large coding-agent harnesses are becoming platforms with their own extension models. Ruflo is an instructive case of a meta-harness that sits above several of them and ships two very different installation footprints. It also shows the tradeoff between plugin convenience and full workspace integration: the plugin route adds no project files, while the CLI route installs hooks, memory and a daemon to get the complete loop.

## Architecture

The README distinguishes two install paths. The Claude Code plugin route installs core tools, a visual console and runtime modifications through slash commands and skills, without adding files to the project; it requires Claude Code 2.1.287 or later and describes production use as a reason to choose the CLI instead. The CLI route runs `npx ruflo@latest init` in the project folder, which adds agents, hooks, memory and an MCP server under `.claude/`, `.claude-flow/`, `CLAUDE.md` and related settings. The README lists 98 agents, 60-plus commands, 30 skills, an MCP server, hooks and a daemon for the full install.

Codex and other MCP clients connect to the MCP server with `npx -y ruflo@latest mcp start`. Swarm runs and task state can be inspected through Mission Control, and the repository includes memory and knowledge modules alongside orchestration. The implementation is primarily TypeScript with a Rust component, so the installed surface is broader than a single prompt template or plugin.

## Ecosystem Position

Ruflo competes with Omnigent and Agent Orchestrator as a coordination layer over coding agents, and overlaps with Claude Code plugins and MCP toolkits. Compared with Omnigent, Ruflo is more tightly coupled to Claude Code conventions and a swarm metaphor, with a large installed footprint. Compared with a plain MCP server, it adds hooks, daemon behavior and project files. It is not a model, an inference gateway or a hosted control plane, and its value depends heavily on whether the team wants a full meta-harness or a thin set of slash commands.

## Getting Started

Start with the full CLI in a disposable checkout. Run the initializer, open Claude Code in the directory, and ask it to use a Ruflo swarm for a bounded task such as reviewing a module and adding tests. Check the git diff and the tool output before installing into a repository with production credentials. If you only want slash commands, install `ruflo-core`, `ruflo-console` and `ruflo-mods` through the Claude Code plugin marketplace instead; that route leaves the project tree untouched.

```bash
npx ruflo@latest init
# Codex or another MCP client, without project init:
npx -y ruflo@latest mcp start
```

## Key Use Cases

1. **Coding-agent swarm**: split a review, test-writing or investigation task across multiple agent definitions and inspect the result in Mission Control.
2. **Plugin-only evaluation**: test Ruflo commands inside Claude Code without writing `.claude/` files into a repository.
3. **MCP-connected client**: expose the Ruflo MCP server to Codex or another MCP-compatible client and keep using that client's own interface.

## Strengths

- Supports both a no-workspace plugin route and a fuller CLI install, so teams can choose their exposure level.
- Adds agent definitions, hooks, skills and memory to existing coding agents instead of requiring a new model runtime.
- MCP server works with clients beyond Claude Code.
- Mission Control and the swarm model give operators a named place to inspect multi-agent work.

## Limitations

- The CLI modifies project files, hooks and settings and starts a daemon; review the changed files and permissions before running it on a sensitive repository.
- Plugin modifications run with the account's permissions, as the README warns, so third-party plugin review matters.
- The full install is large and fast-moving; API or file layout changes can break automation that pins an older version.
- Claims of swarm productivity are not independently benchmarked in the repository, and additional agents multiply token cost and coordination failures.
- The project is community-driven and the star count is far above what independent production evidence would normally imply; treat adoption as a signal to review, not a guarantee.

## Relation to the Arsenal

Ruflo sits in agent-systems beside Omnigent, Agent Orchestrator, Claude Code and OpenCode. Use it when you want a meta-harness around a coding agent; use a plain model gateway or inference engine when the problem is serving, and use a sandbox or security scanner when the problem is isolating the shell access those agents receive. Its repository layout also makes it a useful example when comparing plugin-only and project-injected agent architectures.

## Resources

- [GitHub repository](https://github.com/ruvnet/ruflo)
- [First-task guide](https://github.com/ruvnet/ruflo/blob/main/docs/ruflo-explained.md)
