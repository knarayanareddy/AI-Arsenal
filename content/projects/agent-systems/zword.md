---
id: zword
name: Zword
version_tracked: null
artifact_type: tool
category: code-generation
subcategory: tools
description: Reverse-engineering engine and MCP server for AI agents that decompiles binaries into typed C with byte-level evidence
github_url: https://github.com/sai2fast/zword
license: Apache-2.0
primary_language: Rust
org_or_maintainer: sai2fast
tags:
  - agents
  - tool-use
  - mcp
  - security
  - code-gen
maturity: beta
cost_model: open-source
github_stars: 7107
github_stars_last_30d: 568
trending_score: 70
last_commit: "2026-12-26"
docs_url: null
demo_url: null
paper_url: null
paper_id: null
phase: agent-system
domain:
  - general-purpose
  - safety-and-alignment
relation_to_stack:
  - deploy-as-is
  - build-on-top
health_signals:
  - actively-maintained
  - community-driven
ecosystem_role:
  - Fast binary decompilation engine with a terminal CLI and shared MCP server for agent-driven reverse engineering
best_for:
  - You need an agent to decompile executables, libraries, firmware, or app packages and return functions, callers, pseudocode, and byte evidence in one call
  - You want a Rust binary and MCP server that can be shared across several agents working on the same reverse-engineering project
  - You are comparing deterministic decompiler output with agent-guided analysis and need a fast whole-binary pass first
avoid_if:
  - You need a mature interactive decompiler with plugins and a GUI for deep manual reversing; Zword targets speed and agent integration rather than a full analyst workstation
  - The target is protected by license terms or law that forbid reverse engineering, or you lack authorization
  - You need dynamic debugging and runtime tracing; this is primarily a static decompilation engine
upstream_dependencies: []
downstream_consumers: []
alternatives:
  - rea
  - reverse-api-engineer
integrates_with: []
corresponding_tool_entry: null
enrichment_status: 'reviewed'
enrichment_notes: "Reviewed 2026-12-26. Official: sai2fast/zword README/docs; Apache-2.0 Rust decompiler, zword CLI and MCP server, complete/partial labels and byte evidence confirmed. Independent: Dirty Static profile (https://dirtystatic.com/articles/zword-decompiles-whole-binaries-for-ai-agents-in-seconds) confirms features and notes speed claims are self-reported. No hands-on test."
added_date: '2026-12-25'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

Zword is a reverse-engineering engine built for AI agents. It reads executables, libraries, firmware, and app packages, finds functions and references, and decompiles machine code into typed C pseudocode with byte-level evidence. The project ships a `zword` terminal tool and a `zword-mcp` server that several agents can share, plus an optional desktop preview built on the same server.

## Why it's in the Arsenal

- Whole-binary decompilation with a stable evidence trail is a useful tool primitive for agents doing security or interoperability work.
- The shared MCP server lets multiple agents query one analysis store instead of each loading a separate binary.
- The speed claims target a real bottleneck: decompiling every function before an agent starts reasoning.

## Architecture

The Rust engine parses a binary, builds function and reference indexes, decompiles machine code to C, and persists an analysis store that the CLI and MCP server query. Agent calls ask for a function, its callers, pseudocode, and evidence; the engine returns structured responses tied to the original bytes. The MCP server exposes the same store to multiple clients at once, and the README documents supported formats and upgrade notes for the store format. An optional desktop preview is a thin client over the same server rather than a separate analyzer.

## Ecosystem Position

Zword overlaps REA and Reverse API Engineer on agent-driven reverse engineering, but it is a decompilation engine first rather than a multi-target workflow pack or a website-to-API generator. It is closer to a fast headless decompiler that agents can call repeatedly; it does not replace an interactive decompiler for deep manual work and does not provide runtime debugging. Its MCP server is complementary to agent skills such as REA, which can drive Zword as one analysis backend.

## Getting Started

Build from source with `cargo install --locked --path . --bin zword --bin zword-mcp`, or download a prebuilt release for the platform. Run `zword` on a binary, index the functions you need, and connect an MCP client to `zword-mcp` for agent access. The README links format and documentation sections; start with a small binary and verify a known function before running whole-firmware jobs.

## Key Use Cases

1. **Agent-led binary triage**: decompile a suspicious file, list functions and callers, and let the agent narrow to the relevant code path.
2. **Interoperability analysis**: recover pseudocode for a file format or protocol before writing a clean implementation.
3. **Shared analysis store**: run one MCP server for several agents so they query the same decompilation evidence without recomputing it.

## Strengths

- Rust engine with both CLI and MCP interfaces.
- Function, caller, pseudocode, and byte-evidence responses designed for agent consumption.
- Persistent store format supports repeated queries and shared server access.

## Limitations

- Decompiled pseudocode is not source code; types, names, and control flow can be misleading, so an agent's answer still needs validation against tests or a debugger.
- README speed and benchmark numbers are self-reported, have different hardware and binary sets, and were not reproduced here; store-format upgrades can require re-indexing.
- Static decompilation does not observe runtime behavior or protected code packing, and legal authorization for the target remains the user's responsibility.

## Relation to the Arsenal

Zword sits in the agent-systems phase beside REA and Reverse API Engineer as an analysis backend for agents. It is relevant to security tooling and to any workflow where an agent needs to read compiled code; pair it with sandboxed execution and explicit scope controls when handling untrusted binaries.

## Resources

- [GitHub repository](https://github.com/sai2fast/zword)
- [Zword documentation](https://github.com/sai2fast/zword/tree/main/docs)
- [Releases](https://github.com/sai2fast/zword/releases)
