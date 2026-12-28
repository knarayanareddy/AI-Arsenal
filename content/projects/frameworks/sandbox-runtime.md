---
id: sandbox-runtime
name: Anthropic Sandbox Runtime (srt)
version_tracked: null
artifact_type: library
category: agents
subcategory: libraries
description: Lightweight OS-level sandbox for AI agents and MCP servers that restricts filesystem and network access without a container
github_url: https://github.com/anthropics/sandbox-runtime
license: Apache-2.0
primary_language: TypeScript
org_or_maintainer: Anthropic
tags:
  - agents
  - security
  - local
  - mcp
maturity: beta
cost_model: open-source
github_stars: 8666
github_stars_last_30d: 89
trending_score: 37
last_commit: "2026-12-23"
docs_url: null
demo_url: null
paper_url: null
paper_id: null
phase: framework
domain:
  - safety-and-alignment
  - general-purpose
relation_to_stack:
  - build-on-top
  - deploy-as-is
health_signals:
  - actively-maintained
  - org-backed
  - experimental
ecosystem_role:
  - OS-primitive sandbox and proxy filter that wraps agent processes, bash commands, and local MCP servers without a full container
best_for:
  - You want to restrict an agent or MCP server's filesystem and network access on macOS or Linux without paying the startup or operational cost of a container
  - You are prototyping safer agent execution and need a CLI plus library that can sandbox arbitrary commands through a settings file
  - You want a reference implementation of dual filesystem and network isolation using platform primitives and a filtering proxy
avoid_if:
  - You need a hardened multi-tenant container boundary with kernel-level isolation for untrusted code; OS-level sandboxing is a lighter, different guarantee
  - You target Windows production hosts; the README describes a research preview and platform behavior differs across operating systems
  - You need stable, long-term configuration formats; this is a beta research preview whose APIs and settings may change
upstream_dependencies: []
downstream_consumers: []
alternatives: []
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: repo/docs (8,577 stars, last commit 2026-12-23, Apache-2.0). Independent: Kartikay Dhar test (https://www.kartikaydhar.com/blog/sandbox-runtime-srt-tested) confirms default read exposure and strict config denials. No sandboxed process was run here."
added_date: '2026-12-25'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

Anthropic Sandbox Runtime, distributed as `srt`, is a lightweight sandboxing tool for enforcing filesystem and network restrictions on processes at the operating-system level. The README describes it as usable for agents, local MCP servers, bash commands, and arbitrary processes, and notes that it was developed as a research preview for Claude Code. It uses native OS sandboxing primitives, such as `sandbox-exec` on macOS and bubblewrap on Linux, plus proxy-based network filtering, and can be used as a CLI or a library.

## Why it's in the Arsenal

- Agent safety often depends on restricting filesystem and network reach; this gives that control without requiring every tool to run in a container.
- It covers both CLI commands and local MCP servers, two common places where an agent gains unintended access.
- The implementation is a useful reference for layered isolation: OS sandbox primitives plus a network proxy with its own policy boundary.

## Architecture

The runtime takes a settings file that declares allowed filesystem paths and network rules, then launches the target command inside a platform sandbox. On macOS it uses the system sandbox profile mechanism; on Linux it uses bubblewrap, and a proxy handles network egress filtering, including JVM and other tool integrations that need helper agents. The design is a dual isolation model: filesystem access is constrained by the OS sandbox while network access is constrained by the proxy. The CLI exposes debug logging and settings-path options, and the npm package includes the helper assets needed by consumers.

## Ecosystem Position

Sandbox Runtime overlaps container sandboxes and full agent-execution platforms, but it occupies a lighter layer: compared with Docker or a VM, it is faster to start and uses OS primitives, at the cost of a weaker isolation boundary. Compared with a policy-only prompt guardrail, it enforces restrictions at process level. It is complementary to agent frameworks and MCP gateways; those decide what an agent may call, while `srt` limits what a spawned process can touch.

## Getting Started

Install with `npm install -g @anthropic-ai/sandbox-runtime`, write an `srt-settings.json` with the allowed filesystem and network rules, and run a command through `srt --settings /path/to/srt-settings.json <command>`. The README documents using it as a library, sandboxing MCP servers, and Windows installation notes; start with a harmless command and verify that a blocked path and blocked host are actually denied.

## Key Use Cases

1. **Sandbox an agent CLI or MCP server**: launch a tool with read-only project access and an allowlisted network destination set.
2. **Constrained code execution**: run a generated script with access to a scratch directory while blocking home-directory reads and arbitrary outbound requests.
3. **Safety prototyping**: compare policy configurations and inspect allowed versus denied operations in debug logs.

## Strengths

- Uses native OS primitives and network proxying without requiring a container daemon.
- Works as both a CLI and a library, covering commands, agents, and MCP servers.
- Clear dual-isolation architecture and organization-backed Apache-2.0 implementation.

## Limitations

- This is a beta research preview; settings, platform support, and APIs may change, and the README does not present it as a hardened boundary for hostile multi-tenant code.
- Filesystem and network rules are only as good as their configuration: broad paths, inherited environment variables, proxy bypasses, or unhandled tools can reopen access, so test denied cases explicitly.
- Platform primitives differ across macOS and Linux, and Windows behavior is documented separately; do not assume identical isolation on every host, and no sandbox test was run for this entry.

## Relation to the Arsenal

Sandbox Runtime belongs in the frameworks phase as an agent-safety primitive. Read it beside sandbox and guardrail entries rather than as an alternative to a full container runtime. It is useful when an agent process needs a cheap first boundary around filesystem and network operations.

## Resources

- [GitHub repository](https://github.com/anthropics/sandbox-runtime)
- [npm package](https://www.npmjs.com/package/@anthropic-ai/sandbox-runtime)
- [README overview and settings examples](https://github.com/anthropics/sandbox-runtime#readme)
