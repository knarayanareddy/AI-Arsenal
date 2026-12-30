---
id: alma
name: Alma
version_tracked: null
artifact_type: platform
category: agents
subcategory: coding-agents
description: "Agent harness and GUI client for herdr that turns Claude Code, Codex and pi sessions into chats across desktop and mobile"
github_url: "https://github.com/yetone/alma"
license: MIT
primary_language: Go
org_or_maintainer: "yetone"
tags: [agents, orchestration, mcp, tool-use, memory, local]
maturity: beta
cost_model: open-source
github_stars: 7658
trending_score: 0
last_commit: "2026-12-28"
docs_url: "https://alma.now/"
demo_url: null
paper_url: null
paper_id: null
phase: agent-system
domain: [language, general-purpose]
relation_to_stack: [deploy-as-is, fork-and-adapt]
health_signals: [actively-maintained, community-driven]
ecosystem_role:
  - "Cross-device agent harness and GUI client that unifies external coding-agent sessions with its own agent, MCP tools and an encrypted phone relay"
best_for:
  - "You run several coding agents in parallel and need one inbox that flags which session waits for input and lets you answer from desktop or phone."
  - "You want a self-hosted harness that mixes external agent CLIs with its own model providers, skills, browser and local memory."
avoid_if:
  - "You only run one agent on one machine and do not need a mobile relay, multi-agent inbox or another harness layer."
  - "Your security policy forbids exposing agent sessions through a relay server, even an end-to-end encrypted one, or requires a stable release."
alternatives: [t3-code, openclaw, hermes-agent]
integrates_with: []
upstream_dependencies: []
downstream_consumers: []
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Fetched GitHub repo, README and ungh metadata on 2026-12-28: created 2026-12-24; 7,658 stars; pushed 2026-12-28; MIT; Go. README documents the herdr GUI, own agent, MCP, browser and encrypted relay. Installers not run."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

Alma is a desktop and mobile front end for coding agents, built around the herdr session protocol. Instead of replacing Claude Code, Codex or pi, it presents their sessions as chat threads, marks which thread is blocked on a person, and carries replies from a phone through an end-to-end encrypted relay. Alma also bundles its own agent loop with multiple model providers, skills, MCP tools, a built-in browser and local memory.

## Why it's in the Arsenal

Parallel coding agents move the bottleneck from writing code to supervising several sessions and noticing when one stops for a question. Alma fills the space between a terminal multiplexer and an autonomous personal agent: it keeps the existing CLIs and adds a shared inbox, mobile access and a consistent desktop interface. Its creation on 2026-12-24 and rise to 7,658 stars by 2026-12-28 make it one of the fastest-moving harness projects in the window.

## Architecture

The repository splits the client and server layers by platform. The native desktop app uses Go with the vendored Mygo UI layer; the Node `alma-server` sidecar exposes REST and WebSocket APIs, stores state in SQLite through Drizzle, and handles model providers, channels, relay and push. A Go port in `server-go/` owns the listening port and launches the Node process for capabilities that are not ported yet, so both runtimes coexist during migration. The iOS client is Swift 6 and SwiftUI, the Android client is Kotlin with Jetpack Compose, and `relay-server/` deploys the encrypted phone-to-desktop bridge. Shared contracts under `shared/` define the thread ledger, API types, relay encryption and locales that keep the clients in step.

## Ecosystem Position

Alma sits beside terminal coding agents and full personal-agent platforms rather than competing with them head on. [T3 Code](./t3-code.md) is a coding-agent client, while [OpenClaw](./openclaw.md) and [Hermes Agent](./hermes-agent.md) own the agent runtime and messaging channels; Alma can wrap Claude Code, Codex and pi sessions through herdr and also supply its own agent when a separate runtime is not needed. Compared with a plain editor extension, its differentiators are cross-device session visibility, a phone relay and a single place to manage both external and built-in agents.

## Getting Started

Installers for macOS, Windows, Linux, Android and the iPhone beta are linked from [alma.now](https://alma.now/#download). To run from source:

```bash
pnpm install
pnpm build:server              # builds bin/server.mjs, the alma-server bundle
cd desktop-native && go run .  # starts the desktop app and alma-server on port 23001+
```

The README lists Go, Node.js 22+ and pnpm 10 as build requirements. Mobile builds use XcodeGen for iOS and Gradle for Android.

## Key Use Cases

1. **Supervise a fleet of coding sessions**: run Claude Code, Codex and pi on different repositories, then use Alma's chat list to see which run needs approval and reply without switching terminals.
2. **Leave a long-running task at the desk**: when an agent pauses for a decision, answer from the iPhone or Android client through the encrypted relay instead of keeping a browser session open.
3. **Prototype a custom assistant beside external CLIs**: use Alma's own agent for tasks that need its browser, skills or memory, while keeping familiar coding agents available in the same window.
4. **Fork a multi-platform client**: build a branded or policy-specific desktop and mobile front end on the shared thread-ledger contracts.

## Strengths

- Keeps existing Claude Code, Codex and pi sessions instead of forcing migration to a new model runtime.
- Uses a thread ledger and explicit client contracts so desktop, web API and mobile clients share session state.
- Separates the Go desktop shell from the Node sidecar, which lets the project migrate hot paths to Go without a flag day.
- Ships an end-to-end encrypted relay design for phone access instead of exposing the desktop server directly.
- Includes a built-in agent with MCP support, so external and native agent workflows can share one interface.

## Limitations

The project was four days old at review time, with no tagged release or independent deployment report, so the desktop and mobile surfaces are still moving quickly. The Go port is incomplete by design: `server-go` delegates unported behavior to the Node child process, which adds packaging and debugging complexity compared with a single-binary server. Mobile access depends on a relay deployment and the iOS client is distributed through TestFlight. The README also bundles third-party code with separate licenses, which maintainers must track when redistributing installers. I verified the repository, README and metadata only; I did not install the app or run a phone pairing session.

## Relation to the Arsenal

Alma complements the coding-agent clients in this folder: [T3 Code](./t3-code.md) and [opencode](./opencode.md) focus on the coding loop, while Alma focuses on supervising sessions across devices. It is also a practical counterpart to [OpenClaw](./openclaw.md) and [Hermes Agent](./hermes-agent.md): those projects provide their own autonomous agents and channels, whereas Alma can wrap external agent CLIs and add its own agent inside the same workspace. Teams evaluating MCP hosts should compare Alma with the runtime they already use rather than adding a second agent layer blindly.

## Resources

- [GitHub repository](https://github.com/yetone/alma)
- [Alma downloads and documentation](https://alma.now/)
- [herdr session harness](https://herdr.dev)
- [README](https://github.com/yetone/alma/blob/main/README.md)
- [Security policy](https://github.com/yetone/alma/blob/main/SECURITY.md)
