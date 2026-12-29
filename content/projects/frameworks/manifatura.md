---
id: manifatura
name: manifatura
version_tracked: "v0.14.0"
artifact_type: library
category: agents
subcategory: libraries
description: "Rust library for embedding agent loops in your own programs with typed hooks, tree sessions, approvals and durable runs"
github_url: "https://github.com/manifatura/manifatura"
license: "MIT"
primary_language: "Rust"
org_or_maintainer: "Manifatura contributors"
tags: [agents, tool-use, stateful, local]
maturity: alpha
cost_model: open-source
github_stars: 5
trending_score: 0
last_commit: "2026-12-26"
docs_url: "https://manifatura.dev/docs/"
demo_url: "https://manifatura.dev/"
paper_url: null
paper_id: null
phase: framework
domain: [language, general-purpose]
relation_to_stack: [build-on-top, fork-and-adapt]
health_signals: [actively-maintained, community-driven]
ecosystem_role:
  - "Small Rust agent runtime where approvals, retries, compaction and limits are explicit typed hooks"
best_for:
  - "You are embedding an agent loop in a Rust application and want custom UI, policy and storage without adopting a server or CLI."
  - "You need approvals, journals, branching sessions, child agents and durable runs exposed as composable hooks rather than hidden defaults."
avoid_if:
  - "Your team is not using Rust 1.91 or newer, or needs a stable 1.0 API; the library is on 0.x releases."
  - "You want batteries-included RAG, vector stores or a no-code platform; manifatura supplies the loop and primitives, not those subsystems."
upstream_dependencies: []
downstream_consumers: []
alternatives: [rig, langgraph]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: repo README, LICENSE (MIT), crates.io and docs.rs pages, manifatura.dev, releases v0.14.0 (2026-12-25) and v0.14.2 (2026-12-26), ungh metadata (5 stars, created 2026-11-25, pushed 2026-12-26), HN story 51061996 (6 points, 2026-12-26). No build or agent run."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources:
  - source: hackernews
    url: "https://news.ycombinator.com/item?id=51061996"
    date: "2026-12-26"
    description: "Show HN thread reached 6 points on 2026-12-26."
featured: false
status: active
---

## Overview

manifatura is a small Rust library for embedding an agent loop in your own program. It provides a loop, typed hooks and sessions kept as a tree while the application supplies the model, user interface and policy. The repository was created on 2026-11-25, published manifatura v0.14.0 on 2026-12-25 and was shown on Hacker News on 2026-12-26.

## Why it's in the Arsenal

Agent libraries often choose retry counts, step limits, compaction and approval behavior on behalf of the application, or require a server and directory format. manifatura takes the opposite approach: the loop decides nothing a hook could decide, and the kit's approvals, retries, step limits and compaction are plain functions that an application can read, copy or replace. That makes it a useful Rust option when the agent is one component inside a larger product with its own UI and authorization model.

## Architecture

The core crate exposes a stateless loop with typed hooks at sixteen points, sessions stored as a tree so a caller can resume or branch from any entry, and traits for `Provider`, `Env` and `Store`. `manifatura-actions` adds authorization rules, approval requests that any client can answer, a call journal and durable execution that survives restarts; `manifatura-kit` bundles hook helpers such as compaction, retries, max steps, tool-failure handling, subagents and a deferred-tool catalog. `manifatura-tools` provides file tools, commands, `web_fetch`, and an `Env` abstraction for local, sandboxed or remote execution, while MCP server tools also act through that environment. Providers cover OpenAI-compatible endpoints, OpenAI Responses, Anthropic Messages, Gemini and Vertex; skills load `SKILL.md`, and child sessions let an agent start another agent through a `task` tool.

## Ecosystem Position

In the Rust ecosystem, [Rig](rig.md) covers broader LLM application building blocks such as retrieval, vector stores and embeddings, while manifatura narrows its scope to the agent loop and explicit policy hooks. [LangGraph](langgraph.md) is the better-known Python and TypeScript reference for graph-structured agent workflows with durable checkpoints; manifatura keeps state in Rust values and a session tree rather than a graph DSL. Compared with hand-writing a loop around provider SDKs, it adds typed hooks, journals and a durable crate, but the application must still opt into limits, retries and compaction.

## Getting Started

```bash
cargo add manifatura
cargo add tokio --features rt-multi-thread,macros
```

```rust
use manifatura::{Agent, Runtime, SessionId, actions, kit, providers, tools};

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let agent = Agent::new("You are a careful coding assistant.")
        .tools(tools::file_tools())
        .hooks(kit::max_steps(50))
        .hooks(kit::retry())
        .hooks(kit::tool_failures());

    let rt = Runtime::builder()
        .provider(providers::from_env()?)
        .env(tools::Local::new(".")?)
        .runner(
            actions::Actions::new()
                .authorize(actions::ask(["apply_patch", "exec_command"])),
        )
        .build();

    let session = rt.session(&agent, SessionId::new());
    let mut turn = session.prompt("Why does the build fail?").await?;
    turn.wait().await?;
    Ok(())
}
```

manifatura requires Rust 1.91 or newer; `Local` runs commands on Linux and macOS. Each subsystem sits behind a Cargo feature listed on docs.rs.

## Key Use Cases

1. **Embedded Rust agent**: add an agent that reads files and runs commands inside an existing Rust service while keeping the service's own UI and persistence layer.
2. **Approval-aware automation**: route tool calls through an authorization policy and durable approval journal so a paused action can resume after a restart.
3. **Branching agent sessions**: fork a session tree to explore an alternative plan without destroying the original conversation, or spawn a child session for a delegated task.

## Strengths

- The loop is small and follows Rust-style composition: applications add only the behavior they want instead of opting out of hidden defaults.
- Approvals, call journals, durable runs and child sessions are separate crates, so an application can adopt process control without adopting every feature.
- Providers, environments and stores are traits, making it possible to test with local or mock backends and swap storage.
- Agent Skills and `AGENTS.md` context are supported, while tools can run through local, sandboxed or remote environments.

## Limitations

manifatura was at v0.14.0 with five stars on 2026-12-28 and explicitly ships no default step limit, retry policy or loop guard; an application that forgets those hooks gets a loop with none of them. The project requires Rust 1.91 or newer, and `Local` execution targets Linux and macOS, so Windows services need a different environment. It does not provide RAG, vector stores, a hosted UI or a no-code platform, and its crates are versioned and released separately. No production deployment or independent evaluation was found for this entry.

## Relation to the Arsenal

Choose manifatura when a Rust application needs an explicit agent loop and policy hooks; use [Rig](rig.md) when the same project also needs RAG, embeddings and structured LLM pipelines. For graph-based workflows in Python or TypeScript, [LangGraph](langgraph.md) remains the broader reference. manifatura's separation between loop, actions and durable storage is also useful for teams comparing agent runtimes on control and auditability rather than feature count.

## Resources

- [GitHub repository](https://github.com/manifatura/manifatura)
- [Documentation](https://manifatura.dev/docs/)
- [Documentation site](https://manifatura.dev/)
- [API documentation](https://docs.rs/manifatura)
- [Show HN thread](https://news.ycombinator.com/item?id=51061996)
