---
id: yoagent
name: yoagent
version_tracked: "v0.28.4"
artifact_type: library
category: agents
subcategory: libraries
description: "Rust agent-loop library with seven native model protocols, tool gates, tree sessions and WASM support"
github_url: "https://github.com/yologdev/yoagent"
license: "MIT"
primary_language: "Rust"
org_or_maintainer: "Yolog"
tags: [agents, llm, tool-use, streaming, stateful, edge]
maturity: beta
cost_model: open-source
github_stars: 391
trending_score: 0
last_commit: "2026-12-27"
docs_url: "https://yologdev.github.io/yoagent/"
demo_url: null
paper_url: null
paper_id: null
phase: framework
domain: [language, general-purpose]
relation_to_stack: [build-on-top, fork-and-adapt]
health_signals: [actively-maintained, org-backed, community-driven]
ecosystem_role:
  - "Rust library that owns the tool-calling agent loop so applications can supply models, tools and extensions"
best_for:
  - "You are building a Rust agent and need native Anthropic, OpenAI, Gemini, Bedrock or Vertex protocol features without losing thinking or cache controls."
  - "You want one loop that runs as a native binary or compiles to wasm32 for a Cloudflare Worker, with fail-closed tool gates and branching sessions."
avoid_if:
  - "You need RAG pipelines, vector stores, embeddings or task graphs; the README points those use cases to Rig or Swiftide."
  - "Your team uses Python or TypeScript, or requires a 1.0 API; yoagent is a 0.28 Rust crate."
upstream_dependencies: []
downstream_consumers: []
alternatives: [rig]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: repo README, LICENSE (MIT), docs and release metadata v0.28.2-v0.28.4 (2026-12-18 to 2026-12-25), ungh metadata (391 stars, created 2026-02-16, pushed 2026-12-27). Checked providers, tools, extensions, sessions and WASM sections; no build or agent run."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

yoagent is a Rust library that implements the tool-calling agent loop for applications and other agents. It describes itself as a loop library rather than a complete agent: callers supply the model, tools, prompts and user interface, while yoagent handles streaming, tool dispatch, context management, sessions and policy hooks. It published v0.28.2 through v0.28.4 during 2026-12-18 to 2026-12-25 and had 391 stars on 2026-12-28.

## Why it's in the Arsenal

Hand-written agent loops tend to repeat the same failures: a stream that ends badly, a tool that hangs, context that overflows, or a run that never terminates. yoagent writes that loop once and pins its guarantees with tests. It also implements seven native provider protocols instead of flattening everything through one OpenAI-compatible shim, so provider-specific features such as thinking budgets, prompt-cache breakpoints and reasoning deltas survive the round trip. That makes it a practical reference for Rust teams building agents that need low-level control.

## Architecture

The core is a stateless `agent_loop()` free function that takes everything it needs as arguments; the optional `Agent` wrapper adds history and queues. Seven native providers cover Anthropic Messages, OpenAI Completions, OpenAI Responses, Azure, Gemini, Vertex and Bedrock, and applications can implement `StreamProvider` for another protocol. Tools include bash, file read/write/edit, list and search, plus custom traits, MCP over stdio or HTTP, OpenAPI specs and refreshable `ToolSource`s; per-file locking and a `ReadLog` reduce conflicting edits. The `Extension` contract can add tools, inspect input, allow or modify or deny a tool call, redact results and check the final answer, with fresh state per run and fail-closed behavior when policy hooks fail. Context tracking, tiered compaction, loop detection, subagents, JSONL session trees, Agent Skills, typed structured output and optional GASP recording cover the rest of the loop.

## Ecosystem Position

In the Rust ecosystem, yoagent sits at the agent-loop layer while [Rig](rig.md) covers broader LLM application building blocks such as retrieval, vector stores and embeddings. The README explicitly directs retrieval and task-graph needs to Rig or Swiftide, and positions yoagent for a tool-calling loop that an application can host, gate, steer, branch and record. Compare yoagent with Python-first frameworks such as [LangGraph](langgraph.md): it offers native Rust binaries and wasm32 deployment rather than a Python runtime, but has a smaller ecosystem of integrations and examples.

## Getting Started

```toml
[dependencies]
yoagent = "0.28"
tokio = { version = "1", features = ["full"] }
```

```rust
use yoagent::provider::ModelConfig;
use yoagent::{tools, Agent, AgentEvent, StreamDelta};

#[tokio::main]
async fn main() {
    let mut agent = Agent::from_config(ModelConfig::claude_sonnet_5())
        .with_system_prompt("You are a coding assistant.")
        .with_tools(tools::default_tools());

    let mut events = agent.prompt("Find every TODO in src/ and summarise them").await;
    while let Some(event) = events.recv().await {
        match event {
            AgentEvent::MessageUpdate { delta: StreamDelta::Text { delta }, .. } => print!("{delta}"),
            AgentEvent::ToolExecutionStart { tool_name, .. } => println!("\n▶ {tool_name}"),
            AgentEvent::AgentEnd { .. } => break,
            _ => {}
        }
    }
    agent.finish().await;
}
```

The repository also includes a terminal CLI example that runs against a local Ollama model or a hosted provider. For wasm32 targets, disable default features and follow the WebAssembly guide.

## Key Use Cases

1. **Rust coding or operations agent**: build a native CLI or service with file and shell tools, MCP servers and a policy extension that gates dangerous calls.
2. **Steerable long-running run**: inject guidance between tool batches, branch a session tree and inspect recorded runs without restarting the whole task.
3. **Edge or worker deployment**: compile a minimal agent loop to wasm32 for a Cloudflare Worker or another WebAssembly host.

## Strengths

- Native implementations of seven wire protocols preserve provider-specific caching, reasoning and tool features instead of adapting everything to one schema.
- The loop is a free function, so callers can drive it without adopting the `Agent` state wrapper, and `MockProvider` supports offline tests.
- Extensions enforce policy across a run and its subagents; a policy that cannot run denies the call rather than failing open.
- Session trees, JSONL persistence, GASP recording and typed structured outputs cover debugging and replay workflows.

## Limitations

yoagent was on 0.x releases (v0.28.4 in the window) and had 391 stars on 2026-12-28, so API changes are still possible. It deliberately omits vector stores, embedding pipelines and task graphs; teams needing those should use Rig or another framework. Costs are not bundled: applications must supply a live price table or their own pricing, and native targets need the default `native` feature for TLS, while wasm builds require `default-features = false`. Recorded GASP runs sit behind a feature flag, and this entry did not build or run the crate.

## Relation to the Arsenal

Use yoagent when the application needs a Rust-native agent loop with provider-level control; use [Rig](rig.md) when the same project also needs RAG, embeddings and typed pipelines. For workflows that need a graph DSL and managed state in Python or TypeScript, [LangGraph](langgraph.md) is the closer comparison. yoagent's extension and session-tree design is also useful when comparing how agent frameworks expose policy gates, replay and provider features.

## Resources

- [GitHub repository](https://github.com/yologdev/yoagent)
- [Documentation](https://yologdev.github.io/yoagent/)
- [Design philosophy](https://yologdev.github.io/yoagent/design-philosophy.html)
- [API documentation](https://docs.rs/yoagent)
- [MCP guide](https://yologdev.github.io/yoagent/guides/mcp.html)
- [WebAssembly and Workers guide](https://yologdev.github.io/yoagent/guides/wasm-workers.html)
