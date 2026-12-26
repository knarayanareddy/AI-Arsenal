---
id: crush
name: Crush
type: tool
job:
  - prototyping
description: Charm terminal coding agent with configurable model providers, ACP editor support and background jobs
url: https://charm.land/crush
cost_model: freemium
pricing_detail: Free to use under FSL-1.1-MIT (source-available, converts to MIT); bring your own provider key or pay for Charm Hyper model usage.
tags:
  - code-gen
  - local
  - tool-use
maturity: production
stack:
  - go
free_tier: true
free_tier_limits: CLI is free under FSL-1.1-MIT; model inference is billed by the provider you configure, such as Charm Hyper or another API key.
self_hostable: true
open_source: false
source_url: https://github.com/charmbracelet/crush
docs_url: https://github.com/charmbracelet/crush
github_url: https://github.com/charmbracelet/crush
alternatives:
  - aider
  - claude-code
  - openai-codex-cli
  - gemini-cli
integrates_with:
  - zed
  - litellm
  - openrouter
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
reviewed_by: null
verdict: solid-choice
verdict_rationale: Good terminal-native coding agent for people who want model choice and editor integration; its FSL license is source-available rather than OSI open source.
status: active
phase: dx-and-tooling
audience:
  - prototype
  - production
best_when:
  - You want a terminal-first coding agent where any supported model provider can be selected with your own key.
  - You switch between a TUI and editors such as Zed or JetBrains and want the same agent through Agent Client Protocol.
avoid_when:
  - An OSI-approved license is mandatory, because Crush uses the Functional Source License 1.1 with an MIT future license rather than an open-source license today.
  - You need a hosted cloud agent with remote sandboxes and team orchestration, since Crush is a local TUI and ACP agent that uses providers you configure.
version_tracked: null
enrichment_status: reviewed
enrichment_notes: |-
  Verified against charm.land/crush, README/LICENSE (FSL-1.1-MIT) and HN Show HN discussion https://news.ycombinator.com/item?id=44736176 (2025-07-30). GitHub live check 2026-12-25: 29,866 stars, last commit 2026-12-25. Terminal agent; ACP support; no hands-on run.

  Promoted to reviewed on 2026-12-26; batch report: docs/reports/draft-promotion-2026-12-26-projects-tools.md
corresponding_project_entry: null
buzz_sources:
  - source: hackernews
    url: https://news.ycombinator.com/item?id=44736176
    date: '2025-07-30'
    description: HN discussion of Crush terminal coding agent (367 points, 235 comments)
---

## Overview

Crush is a terminal coding agent from Charm. It runs in a TUI, connects to the model provider of your choice, reads and searches project files and executes commands with approval. It also speaks the Agent Client Protocol so editors can run it as their agent, and its license is the source-available FSL-1.1-MIT.

## Why It's in the Arsenal

Terminal agents are where many developers already work, but model choice and editor integration vary widely. Crush offers a Go binary with provider flexibility and ACP support, making it a practical alternative to single-vendor coding CLIs.

## Key Features

- Terminal UI coding agent with project-aware file reading and search.
- Provider-agnostic model picker; Charm Hyper is the official provider and other API keys are supported.
- Agent Client Protocol support for editors such as Zed and JetBrains.
- Reads open editor files including unsaved changes and writes through the editor when used via ACP.
- Background jobs, context and cost display, compaction notices and MCP server sign-in links.

## Architecture / How It Works

Crush runs as a local Go process with a client/server core: the TUI, or an ACP editor client, talks to the same server so threads share the project state. The agent loop sends conversation and tool calls to the configured model provider, requests approval for commands, and runs shell or file tools locally. In editor mode the editor supplies open-buffer context and handles writes, while MCP server integrations are configured through the agent.

## Getting Started

Install Crush through the documented package or release path, run `crush` in a project and open the model picker to paste a provider API key or sign in to Charm Hyper. Approve the file reads and commands you are comfortable with, then test a small change. For editor use, connect Crush through ACP in Zed or a JetBrains IDE and confirm that it sees unsaved buffers.

## Use Cases

- Fixing a bug or writing tests from a terminal without leaving the keyboard.
- Running Crush as the agent inside Zed or a JetBrains IDE through ACP.
- Switching between local models and hosted providers for cost or privacy while keeping the same interface.

## Strengths

- Model-provider freedom with no mandatory hosted model account.
- Same agent works in a TUI and ACP-capable editors.
- Context and cost indicators help keep long sessions visible.
- Written in Go and distributed as a self-contained binary-friendly tool.

## Limitations / When NOT to Use

Crush is licensed under FSL-1.1-MIT, which is source-available with a future MIT conversion, not an OSI open-source license today; legal teams with strict open-source policies should review it. You pay the configured model provider for tokens, and provider rate limits or outages affect the agent. It is a local developer tool, not a multi-tenant cloud agent platform, and ACP features depend on editor support. The Catwalk model list and provider integrations are community-maintained, so model compatibility can vary.

## Integration Patterns

- Use ACP from Zed or JetBrains when you want editor context and diffs beside the agent loop.
- Configure LiteLLM or a direct provider key in the model picker for consistent routing across tools.
- Keep dangerous shell commands behind approval and run untrusted repositories in a container or VM.
- Review context usage and cost indicators in long sessions and compact or start fresh threads as needed.

## Resources

- [Crush product page](https://charm.land/crush)
- [GitHub repository](https://github.com/charmbracelet/crush)
- [Charm](https://charm.sh)

## Buzz & Reception


Crush's launch thread on Hacker News drew 367 points and 235 comments on 2025-07-30, giving the terminal coding agent substantial third-party discussion. The official site, README and license remain the source for features and FSL terms; no hands-on run was added.

