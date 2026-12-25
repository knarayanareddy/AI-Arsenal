---
id: "qwen-code"
name: "Qwen Code"
type: "tool"
job: ["prototyping"]
description: "Open-source terminal, IDE and desktop coding agent with memory, skills, subagents and local-model support"
url: "https://github.com/QwenLM/qwen-code"
cost_model: "open-source"
pricing_detail: "Open-source CLI and framework; free to install and self-host; model inference is billed by Qwen or the provider and local runtime you configure."
tags: ["code-gen","local","self-hosted","llm","mcp"]
maturity: "beta"
stack: ["typescript"]
free_tier: true
free_tier_limits: "Open-source CLI is free to use; model usage is billed by the configured provider or runs on local Ollama/vLLM hardware."
self_hostable: true
open_source: true
source_url: "https://github.com/QwenLM/qwen-code"
docs_url: "https://github.com/QwenLM/qwen-code"
github_url: "https://github.com/QwenLM/qwen-code"
alternatives: ["gemini-cli","claude-code","openai-codex-cli","mistral-vibe"]
integrates_with: ["vllm-tool","litellm","mcp-toolbox"]
added_date: "2026-12-25"
last_reviewed: "2026-12-25"
added_by: "repo-maintainer"
reviewed_by: null
verdict: "solid-choice"
verdict_rationale: "Broad open-source coding agent with strong local-model support; its 1.0 Preview status and experimental multi-agent features call for cautious rollout."
status: "active"
phase: "dx-and-tooling"
audience: ["prototype","production"]
best_when: ["You want an open-source coding agent for terminal, IDE or desktop that can run against Qwen or third-party/local models such as Ollama and vLLM.","You need built-in skills, subagents, MCP support and SDKs across TypeScript, Python and Java for embedding the agent."]
avoid_when: ["You require a frozen 1.0 API with no experimental surface, because Qwen Code 1.0 is labeled Preview and includes opt-in experimental features.","You cannot manage model keys or local GPU capacity, since using the agent depends on configuring a model provider or local runtime."]
version_tracked: null
enrichment_status: "draft"
enrichment_notes: "Sources checked 2026-12-25: github.com/QwenLM/qwen-code README (Qwen Code 1.0 Preview combining Qoder and Qwen Code harness; terminal, IDE, desktop, browser, chat; Auto-Memory, Skills, SubAgents, MCP; Agent Teams/Arena/Dynamic Workflows experimental or opt-in; third-party and local Ollama/vLLM; TS/Python/Java SDKs; qwen serve; computer use via MCP/Node REPL). No install test."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

Qwen Code is an open-source AI coding agent from the Qwen team. Version 1.0 Preview combines agent-harness capabilities from Qoder and Qwen Code and runs in the terminal, IDE plugins, desktop app, Web UI and chat integrations. It supports MCP, skills, subagents, auto-memory and its own SDKs.

## Why It's in the Arsenal

Most coding agents are tied to hosted models. Qwen Code pairs an open-source agent harness with Qwen models and optional local runtimes like Ollama or vLLM, giving teams a path to keep code and inference inside their own environment.

## Key Features

- Terminal-first agent with IDE plugins, desktop app and Web UI.
- Auto-Memory, Skills, SubAgents and MCP support out of the box.
- Agent Teams, Agent Arena and Dynamic Workflows as experimental or opt-in features.
- Third-party provider and local Ollama/vLLM model support.
- TypeScript, Python and Java SDKs plus a daemon mode (`qwen serve`).

## Architecture / How It Works

The Qwen Code CLI runs the agent loop locally and calls the configured model endpoint, whether Qwen's service, another provider or a local server. Tools handle file edits, shell commands and MCP connections; skills and memory are stored as project or user artifacts. `qwen serve` exposes an HTTP and SSE daemon so editors, Web UI and SDK clients can share the same agent backend. Computer-use support can be added through native MCP tools or a Node REPL and SDK.

## Getting Started

Install Qwen Code using the repository instructions, configure authentication for Qwen or another provider, or point it at a local Ollama/vLLM endpoint. Run it in a test repository and approve the file and shell permissions carefully. Try `qwen serve --open` for the Web UI or connect an IDE plugin if you prefer an editor surface.

## Use Cases

- Running an open-source coding agent with local Qwen models for privacy-sensitive repositories.
- Embedding an agent backend into internal tools through the TypeScript, Python or Java SDKs.
- Using skills and subagents for repeatable project maintenance tasks.

## Strengths

- Open-source agent harness and SDKs avoid single-vendor lock-in on the client.
- First-class support for local and third-party model runtimes.
- Ships memory, skills, subagents, MCP and multiple client surfaces together.
- Wide language SDK coverage and daemon mode support custom integrations.

## Limitations / When NOT to Use

Qwen Code 1.0 is labeled Preview, so interfaces and flags may change; Agent Teams, Agent Arena and Dynamic Workflows are explicitly experimental or opt-in and should not be treated as stable production features. Model quality, cost and latency depend on the provider or local GPU you configure, and local use shifts inference operations to your team. The harness can edit files and run commands, so permissions, sandboxing and review are essential. As an open-source project it does not include hosted support or managed infrastructure by default.

## Integration Patterns

- Pair the CLI with vLLM or LiteLLM when you need a stable model endpoint across providers.
- Use `qwen serve` to give a Web UI and multiple IDE clients one agent backend.
- Keep skills and agent memory in project-controlled directories for review and retention.
- Run untrusted repositories in a sandbox and limit command approvals for autonomous runs.

## Resources

- [Qwen Code repository and README](https://github.com/QwenLM/qwen-code)
- [Qwen Code documentation](https://qwenlm.github.io/qwen-code-docs/)
- [Qwen models](https://huggingface.co/Qwen)

## Buzz & Reception

Qwen Code publishes its 1.0 Preview status and capability list in the repository. This review used the README and repository only; no agent run or benchmark was performed. Treat experimental features as evaluation-grade.
