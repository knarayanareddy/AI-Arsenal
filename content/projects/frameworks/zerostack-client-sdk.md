---
id: zerostack-client-sdk
name: Zerostack Client SDK
version_tracked: "1.0.0"
artifact_type: library
category: agents
subcategory: libraries
description: "Rust SDK for driving zerostack CLI agents with typed command builders, process supervision, streaming and session parsing"
github_url: "https://github.com/gi-dellav/zerostack-client-sdk"
license: "MIT"
primary_language: "Rust"
org_or_maintainer: "Giuseppe Della Vedova (gi-dellav)"
tags: [agents, local, streaming, tool-use]
maturity: beta
cost_model: open-source
github_stars: 5
trending_score: 0
last_commit: "2026-12-09"
docs_url: "https://docs.rs/zerostack-client-sdk"
demo_url: null
paper_url: null
paper_id: null
phase: framework
domain: [language, general-purpose]
relation_to_stack: [build-on-top]
health_signals: [actively-maintained, community-driven]
ecosystem_role:
  - "Rust process-control layer for headless zerostack CLI agents, with typed commands, supervision and session artifacts"
best_for:
  - "Your Rust service already calls the zerostack CLI and needs typed commands, preflight checks and process cleanup around headless runs."
  - "You want bounded fan-out or durable agent checkpoints without embedding a model loop in the application."
avoid_if:
  - "You need interactive TUI or Agent Client Protocol sessions; the SDK rejects both and targets headless -p/--loop runs."
  - "Your host is Windows or you need a broadly adopted multi-language SDK; this crate is Unix-oriented and had five stars at v1.0.0."
upstream_dependencies: []
downstream_consumers: []
alternatives: [claude-agent-sdk]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: repo README, LICENSE (MIT), docs.rs crate page, crates.io listing, ungh metadata (5 stars, pushed 2026-12-09), and HN story 50829799 (35 points, 2026-12-09). Confirmed v1.0.0 and zerostack 1.8.0+ requirement; no local process run."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources:
  - source: hackernews
    url: "https://news.ycombinator.com/item?id=50829799"
    date: "2026-12-09"
    description: "Show HN thread reached 35 points and 4 comments on 2026-12-09; crates.io v1.0.0 shipped the same day."
featured: false
status: active
---

## Overview

The Zerostack Client SDK is a Rust library for driving `zerostack` CLI processes as supervised child processes. Version 1.0.0 reached crates.io on 2026-12-09 and was discussed on Hacker News the same day. It supplies typed command builders, binary discovery, flag preflight, streaming output, status-socket state and read-only parsing of session files; it does not implement its own model loop.

## Why it's in the Arsenal

A Rust service that wants to use a CLI coding agent usually starts with `Command::new` and ad hoc stdout parsing. This SDK makes the process boundary explicit: commands are typed, the installed binary is probed before spawn, flags are checked against the detected version, and child processes can be supervised, streamed and shut down as a group. That is useful for teams that want a small Rust control plane around an existing agent executable instead of adopting a full agent framework.

## Architecture

The crate is split into layers: Discovery (`Binary`, `Capabilities`, `Preflight`), typed command construction (`Command`, `Mode`, `PermissionMode`), supervision (`Instance`, `SpawnOptions`, `Capture`, `OutputEvent`), one-shot runs, named agents with checkpoints and loops, multi-turn conversations, bounded fleets and session artifact parsing (`SessionStore`, `SessionRecord`). The default API is synchronous; enabling the `async` feature adds Tokio-based types for the same layers. Before spawning, `Preflight` probes `--help` and rejects unsupported feature-gated flags with a rebuild hint instead of passing them to the CLI. Status signals use a Unix socket, and session files are parsed in a forward-compatible way.

## Ecosystem Position

The SDK is a thin control-plane wrapper, not a peer of [LangGraph](langgraph.md) or [CrewAI](crewai.md); those frameworks own the model loop and state graph, while this crate treats the `zerostack` executable as the agent runtime. [Claude Agent SDK](claude-agent-sdk.md) embeds a coding-agent harness in Python or TypeScript and exposes tools and hooks inside that harness. Zerostack Client SDK keeps the agent outside the Rust process and focuses on spawning, preflighting, streaming and cleaning up the process. That boundary fits polyglot stacks but adds a dependency on zerostack 1.8.0 or newer and on its headless output formats.

## Getting Started

```bash
cargo add zerostack-client-sdk
```

```rust
use zerostack_client_sdk::{Command, PermissionMode};

fn main() -> zerostack_client_sdk::error::Result<()> {
    let cmd = Command::new(false)?
        .permission(PermissionMode::ReadOnly)
        .name("sdk-run");

    let out = cmd.run("summarise this repository")?;
    println!("{}", out.text);

    let session = cmd.session_store().find_by_name("sdk-run")?;
    println!("{session:?}");
    Ok(())
}
```

Enable `features = ["async"]` for `AsyncInstance`, `AsyncRun`, `AsyncAgent`, `AsyncLoop` and `AsyncFleet`. The examples cover an agent loop, conversation, fleet, instance, retry loop and status-socket flow; they resolve `ZS_BIN` first and require a configured zerostack provider.

## Key Use Cases

1. **Rust API around a coding agent**: expose a narrow HTTP or worker interface that runs headless zerostack tasks with read-only or scoped permissions and streams progress back to callers.
2. **Bounded fan-out**: use `Fleet` to run several named agents, merge their events and enforce cleanup with `kill_all` when a job is cancelled.
3. **Checkpointed automation**: use `AgentCheckpoints` and `Loop` to resume a named agent and retry until an external Rust check passes.

## Strengths

- Typed builders and preflight checks catch unsupported flags before a child process starts, which avoids opaque CLI errors after a version change.
- Sync and Tokio-based async APIs cover simple scripts and async services without requiring one runtime style.
- Process-group shutdown, piped capture, live stdout/stderr events and explicit instance disposal make subprocess cleanup part of the API.
- Session parsing separates human-readable stdout from structured tool calls, so callers do not have to scrape `-p` text for machine data.

## Limitations

The SDK requires zerostack 1.8.0 or newer and was tested against 1.8.7; version and flag coupling must be managed when either side upgrades. Headless `-p` and `--loop` runs deny every permission prompt, so callers must choose a `PermissionMode` deliberately, and `-p` stdout is not a machine contract. Status sockets, process-group shutdown and the installer are Unix-only, interactive TUI and ACP are rejected, and child stdin is `/dev/null` unless inherited. The project had five stars at v1.0.0 and `SIGKILL` on the SDK host bypasses `Drop`, so explicit cleanup remains necessary.

## Relation to the Arsenal

Zerostack Client SDK is a process-supervision option in the frameworks phase beside [Claude Agent SDK](claude-agent-sdk.md), while [LangGraph](langgraph.md) and [CrewAI](crewai.md) cover stateful in-process orchestration. Choose this crate when the Rust application owns scheduling, permissions and persistence and wants the agent to remain an external CLI process. Teams that need the agent loop, tools and callbacks inside the same Python or TypeScript process should use those SDKs instead.

## Resources

- [GitHub repository](https://github.com/gi-dellav/zerostack-client-sdk)
- [API documentation](https://docs.rs/zerostack-client-sdk)
- [zerostack CLI repository](https://github.com/gi-dellav/zerostack)
- [Show HN thread](https://news.ycombinator.com/item?id=50829799)
