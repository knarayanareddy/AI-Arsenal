---
id: omlx
name: oMLX
version_tracked: null
artifact_type: framework
category: llms
subcategory: inference-engines
description: LLM inference server for Apple Silicon with continuous batching, tiered KV caching, and a macOS menu-bar app
github_url: https://github.com/jundot/omlx
license: Apache-2.0
primary_language: Python
org_or_maintainer: jundot
tags:
  - llm
  - inference
  - local
  - caching
  - batching
maturity: beta
cost_model: open-source
github_stars: 26489
github_stars_last_30d: 185
trending_score: 45
last_commit: "2026-12-28"
docs_url: https://omlx.ai
demo_url: null
paper_url: null
paper_id: null
phase: inference-engine
domain:
  - general-purpose
  - language
relation_to_stack:
  - deploy-as-is
  - build-on-top
health_signals:
  - actively-maintained
  - community-driven
ecosystem_role:
  - Apple Silicon LLM server with continuous batching, tiered KV cache management, CLI, and macOS menu-bar control
best_for:
  - You want to serve local models on a Mac with continuous batching and tiered KV caching rather than a single-request runtime
  - You prefer a menu-bar app or Homebrew service to manage a background OpenAI-style server on Apple Silicon
  - You want optional MCP support and a CLI alongside a local inference server for agent workloads
avoid_if:
  - You run NVIDIA, Linux, or Windows inference; oMLX targets Apple Silicon and macOS
  - You need a multi-node serving system with Kubernetes autoscaling; this is a local Mac server
  - You cannot build or install custom MLX kernels, though a no-kernels Homebrew path exists
upstream_dependencies: []
downstream_consumers: []
alternatives:
  - llama-cpp
  - inferrax
  - lm-studio
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: |-
  Verified against official GitHub repository/docs and independent oMLX review (https://andrew.ooo/posts/omlx-apple-silicon-ssd-kv-cache-review, 2026-08-20) on 2026-12-25; no hands-on run.

  Promoted to reviewed on 2026-12-26; batch report: docs/reports/draft-promotion-2026-12-26-projects-tools.md
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

oMLX is an LLM inference server optimized for Apple Silicon Macs. The README highlights continuous batching and tiered KV caching managed from a menu-bar app, with CLI, Homebrew, background-service, and optional MCP support. It targets developers who want a local Mac server for multiple requests rather than a single-request playground.

## Why it's in the Arsenal

- It brings serving-oriented features such as continuous batching and tiered KV cache management to the Apple Silicon local inference space.
- A menu-bar app and Homebrew service lower the operational friction of running a persistent local model server.
- Optional MCP support connects the local server to agent tooling on the same machine.

## Architecture

oMLX builds on Apple's MLX runtime and provides a local inference server with continuous batching so concurrent requests can share GPU work, plus a tiered KV cache across storage levels to keep repeated prefixes warm. A macOS menu-bar app and CLI manage models, start a background server, and restart it after crashes; Homebrew provides both a path with custom native kernels and a no-kernels install. The server speaks an OpenAI-style API for local clients, and an MCP option can be enabled with extra Python packages. Apple Silicon unified memory is the main capacity limit.

## Ecosystem Position

oMLX overlaps llama.cpp, LM Studio, and Inferrax on Apple Silicon local inference, but its emphasis is a managed background server with batching and tiered caching rather than a single-user desktop chat app or a minimal Metal engine. Compared with llama.cpp, it is more Mac-service oriented; compared with a hosted API, it keeps models and requests on the machine. It is not a cross-platform GPU server and does not target multi-node deployments.

## Getting Started

Install the macOS app or use Homebrew (`brew install jundot/omlx/omlx` for the no-kernels path, or with custom kernels if full Xcode is available), then start the background service or run the CLI foreground server. Download or point it at a supported model and send a request from an OpenAI-style client. The README covers MCP setup, model management, CLI configuration, and benchmarks; start with one small model to verify memory use.

## Key Use Cases

1. **Personal Mac model server**: serve one or more local models to agents and scripts while controlling the server from the menu bar.
2. **Repeated-prefix workloads**: use tiered KV caching for agents that send the same long system prompt or repository context repeatedly.
3. **Local agent backend with MCP**: pair oMLX with an MCP-capable assistant that needs a local OpenAI-compatible endpoint.

## Strengths

- Serving-focused features (continuous batching, tiered KV cache) on Apple Silicon.
- Multiple install and control paths: app, Homebrew, CLI, background service, and optional MCP.
- Active Apache-2.0 project with documentation and benchmark notes.

## Limitations

- Apple Silicon only; unified memory capacity and thermal limits bound model size and sustained throughput.
- Custom kernels need full Xcode, and optional MCP support adds dependencies; model-specific performance varies, so reproduce README benchmarks on your Mac.
- A background server exposes a local network endpoint; bind it carefully and avoid untrusted network access, especially when an MCP server is enabled. No Mac run was performed for this entry.

## Relation to the Arsenal

oMLX belongs in the inference-engine phase beside llama.cpp and Inferrax on the Apple Silicon side of local serving. Read it when you need a persistent, batching-aware Mac server rather than a simple CLI chat loop. It complements local agent and MCP entries in the catalog.

## Resources

- [GitHub repository](https://github.com/jundot/omlx)
- [oMLX website](https://omlx.ai)
- [Installation and CLI docs](https://github.com/jundot/omlx#install)
