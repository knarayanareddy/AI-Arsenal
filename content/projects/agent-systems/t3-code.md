---
id: t3-code
name: T3 Code
version_tracked: null
artifact_type: platform
category: agents
subcategory: coding-agents
description: Open-source control plane that runs coding-agent CLIs locally and lets you supervise threads from desktop, web, or phone
github_url: https://github.com/pingdotgg/t3code
license: MIT
primary_language: TypeScript
org_or_maintainer: Pingdotgg
tags:
  - agents
  - code-gen
  - tool-use
  - local
  - stateful
maturity: beta
cost_model: open-source
github_stars: 115355
github_stars_last_30d: 3335
trending_score: 70
last_commit: "2026-12-28"
docs_url: null
demo_url: null
paper_url: null
paper_id: null
phase: agent-system
domain:
  - general-purpose
  - language
relation_to_stack:
  - deploy-as-is
health_signals:
  - actively-maintained
  - org-backed
  - community-driven
ecosystem_role:
  - Local control plane that keeps one thread and one server across desktop, web, and mobile coding-agent clients
best_for:
  - You already use several coding-agent CLIs and want one place to start threads, switch models mid-task, and hand work between agents
  - You start a task at your desk and want to approve the next agent step from a phone while the agent keeps running on your machine
  - You want the agent to use your existing subscriptions and local sign-ins instead of routing tokens through a reseller
avoid_if:
  - You need a fully hosted, vendor-managed coding agent with no local server or desktop client to maintain
  - Your environment forbids running a local control-plane process that can drive multiple agent CLIs and their credentials
  - You only use one agent in one terminal and do not need cross-device threads or multi-provider handoff; a single CLI is simpler
upstream_dependencies: []
downstream_consumers: []
alternatives: []
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: |-
  Verified against official GitHub repository/docs and Hacker News discussion https://news.ycombinator.com/item?id=50175075 (2026-10-21; 8 points, 21 comments) on 2026-12-25; no hands-on run.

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

T3 Code is a local control plane for coding agents that already run on the user's machine. One server owns the threads and keeps desktop, web, and iOS or Android clients in sync while driving CLIs such as Claude Code, Codex, OpenCode, Grok Build, Antigravity, Kiro, Pi, GitHub Copilot, and other ACP-compatible agents. The design keeps subscriptions with the user and treats the agent CLI as a replaceable execution engine.

## Why it's in the Arsenal

- It addresses the coordination problem created by having several capable coding agents: threads, approvals, and model switching live in one interface instead of many terminals.
- It does not resell model tokens; it wraps existing agent sign-ins, which fits teams that already pay for one or more coding-agent subscriptions.
- The same server backing desktop, mobile, and web clients makes remote supervision possible without placing the source repository in a third-party cloud IDE.

## Architecture

A local server stores thread state and invokes each agent through its CLI or ACP integration. Clients connect to that server over the web or native apps, so a thread can move from a desk to a phone while the repository stays on the host machine. The README documents switching models within a thread, handing work from one engine to another, and using Claude Code, Codex, OpenCode, Grok Build, Antigravity, Kiro, Pi, Muse Code, fx, GitHub Copilot, and generic ACP providers. Because each provider has its own tool permissions and sandbox behavior, the control plane is a supervisor rather than a security boundary.

## Ecosystem Position

T3 Code sits above coding-agent CLIs and beside existing IDE or terminal agents; it is not an alternative model or a replacement for Codex CLI, Claude Code, or OpenCode. Compared with Orca, which also runs fleets of coding agents, T3 Code emphasizes a single thread and cross-device continuity, while Orca emphasizes parallel worktree fleets. It overlaps agent harness projects that expose a shared runtime, but keeps execution on the user's own machine and lets users bring their existing subscriptions.

## Getting Started

On macOS install with `brew install --cask t3-code`, or try it without installing through `npx t3@latest`. Start the local server, sign in to the coding agent CLIs you already use, then open a thread, choose an agent, and continue the same thread from the web, iOS, or Android client. Provider-specific setup and ACP notes are in the repository docs.

## Key Use Cases

1. **Cross-device supervision**: begin a refactor at a desk, then review and approve the next step from a phone while the host machine continues running the CLI agent.
2. **Model and agent handoff**: let one agent draft a plan, switch engines mid-thread, and compare how another CLI completes the same work.
3. **Using existing subscriptions**: keep billing and sign-in with each provider while gaining a shared history and approval surface.

## Strengths

- Keeps credentials and repository execution local while adding multi-client thread continuity.
- Supports a wide set of agent CLIs and generic ACP agents rather than locking users to one provider.
- MIT-licensed, actively developed, and backed by a large public user base.

## Limitations

- Each wrapped CLI keeps its own permission and sandbox model; T3 Code does not turn an unrestricted agent into a safe one, and users must still configure approvals per provider.
- Running a local server that drives multiple agent credentials increases the blast radius if the host or web endpoint is compromised, so network exposure and authentication deserve explicit review.
- The project is still on a pre-1.0-style release cadence with a large issue backlog, and its multi-provider compatibility matrix will need testing against the exact CLI versions a team uses.

## Relation to the Arsenal

T3 Code belongs in the agent-systems phase as an agent control plane, alongside coding-agent CLIs and orchestration projects. It is useful when the catalog question is how to operate several agents together, not which model or coding agent to choose. Pair its evaluation with Orca for parallel fleets and with individual agent entries for capability comparisons.

## Resources

- [GitHub repository](https://github.com/pingdotgg/t3code)
- [T3 Code website](https://t3.codes)
- [Documentation index](https://github.com/pingdotgg/t3code/tree/main/docs)
