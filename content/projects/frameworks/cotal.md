---
id: cotal
name: Cotal
version_tracked: "v0.206.0"
artifact_type: platform
category: agents
subcategory: multi-agent
description: "Open Pub/Sub agent coordination standard and TypeScript tool for connecting Claude Code, Codex, OpenCode and other agents"
github_url: "https://github.com/Cotal-AI/Cotal"
license: "Apache-2.0"
primary_language: "TypeScript"
org_or_maintainer: "Cotal AI"
tags: [agents, orchestration, stateful, streaming, self-hosted]
maturity: beta
cost_model: open-source
github_stars: 437
trending_score: 0
last_commit: "2026-12-28"
docs_url: "https://docs.cotal.ai"
demo_url: "https://cotal.cloud"
paper_url: null
paper_id: null
phase: framework
domain: [language, general-purpose]
relation_to_stack: [deploy-as-is, build-on-top]
health_signals: [actively-maintained, org-backed, community-driven]
ecosystem_role:
  - "Open agent coordination layer using Pub/Sub channels, roles and durable delivery on NATS JetStream"
best_for:
  - "You want agents in Claude Code, Codex, OpenCode, Hermes or pi to share findings and delegate work across applications or machines."
  - "You need channel, direct and role-based messaging with durable delivery, manifest-defined teams and human checkpoints in workflows."
avoid_if:
  - "You run a single-process agent or simple graph and do not want a messaging mesh or NATS dependency."
  - "Your policy forbids default CLI telemetry, a hosted control plane, or early 0.x protocol changes."
upstream_dependencies: []
downstream_consumers: []
alternatives: [a2a-protocol, ag-ui, langgraph]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: repo README, LICENSE (Apache-2.0), ungh metadata (437 stars, created 2026-06-02, pushed 2026-12-28), docs.cotal.ai links, releases v0.205.0-v0.206.0 (2026-12-12 to 2026-12-14). Architecture, workflow and install sections checked; no install or agent run."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

Cotal is an open Pub/Sub agent management and orchestration tool from Cotal AI. Its open standard defines identity, messaging, presence and endpoint control for agents that work in a shared space, while the TypeScript implementation runs on NATS and JetStream and ships a CLI, application connectors, a process manager, workflow runs and observation tools. The project published v0.205.x and v0.206.0 releases during 2026-12-12 to 2026-12-14.

## Why it's in the Arsenal

Agent work often spans separate applications and machines: a Claude Code session, a Codex worker on a laptop and an OpenCode agent on a remote host each keep their own context and sign-in. Cotal gives those processes a shared space where they can find peers, post to channels, ask a role for help or call a service, while the human chooses the delegation topology. It is useful for adding coordination between existing agents without rewriting each one into a single orchestration framework.

## Architecture

Every participant has an identity and reports presence. Messages use three delivery modes: multicast to channel subscribers, unicast to one peer with a durable inbox, and anycast to a role such as `reviewer` so one available instance claims the work. On authenticated meshes, a durable backstop retains messages for busy or offline agents within configured retention limits, and attention modes control which channels may interrupt an agent. The manager starts and stops agent processes but does not sit between their messages. Cotal Lang is a small JavaScript subset over a step journal for coordinating work with `spawn`, `turn`, `checkpoint` and durable resume; connectors integrate Claude Code, OpenCode, Codex, Hermes, Jcode and pi through each application's own extension mechanisms. Services publish command contracts through a common endpoint interface.

## Ecosystem Position

Cotal occupies a different layer from [A2A Protocol](a2a-protocol.md), [AG-UI](ag-ui.md) and [LangGraph](langgraph.md). A2A standardizes agent cards and task exchange between servers, AG-UI streams agent events to a user interface, and LangGraph runs a stateful graph inside one process. Cotal is a coordination mesh for agents that already run in separate CLIs or hosts, with channels, roles and durable Pub/Sub delivery. Compared with using a plain message queue, it adds agent presence, role addressing, workflow checkpoints and connectors, but it also introduces a NATS-based deployment and its own 0.x protocol and CLI.

## Getting Started

Run Cotal locally with the installer:

```bash
curl -fsSL https://get.cotal.ai | sh
cotal setup
cotal up
cotal spawn
# in another terminal
cotal console
```

With an existing Node 22.10+ installation, use `npm install -g cotal-ai@latest` followed by `cotal setup`. Guided setup can prepare a local space or connect to a Cotal Cloud space; `cotal setup --configure-only` prepares configuration without starting the stack, and `cotal down` stops the local mesh, delivery daemon and manager.

## Key Use Cases

1. **Cross-application handoff**: a Claude Code agent posts a finding, a Codex worker makes the edit and a reviewer role claims the review request in the same Cotal space.
2. **Supervisor and worker team**: a manifest defines personas and channel permissions, a manager launches workers on different machines, and agents request teammates when grants allow it.
3. **Human-checkpoint workflow**: a Cotal Lang program spawns a planner and builder, waits at a durable `checkpoint` for approval, and resumes after the answer arrives.

## Strengths

- One coordination model supports multicast channels, direct messages and role-based anycast delivery across applications and machines.
- Agents keep their own model sign-ins and native harnesses through connectors such as Claude Code hooks, OpenCode plugins and Codex app-server integration.
- Cotal Lang records workflow progress in a step journal, so a supported host can resume an interrupted run and collect human answers later.
- The project publishes both an open standard and a TypeScript implementation with CLI, console, watch commands and dashboard support.

## Limitations

Cotal was on 0.x releases (v0.206.0 in the window) with 437 stars on 2026-12-28; the TypeScript implementation on NATS and JetStream is the reference, and other independent implementations were not verified. The CLI sends usage telemetry by default unless disabled with `cotal telemetry off`. Delivery behavior differs by host: personal native Claude Code sessions receive messages at supported busy boundaries, and a heartbeat reports liveness rather than task progress. A workflow cancellation record does not prove that every external process stopped, and running a local mesh adds NATS and process-manager operational work.

## Relation to the Arsenal

Compare Cotal with [A2A Protocol](a2a-protocol.md) for standard agent-to-agent cards and task exchange, [AG-UI](ag-ui.md) for bringing agent events into a frontend, and [LangGraph](langgraph.md) for a graph that owns planning inside one runtime. Cotal complements those layers when the agents already live in separate applications and need shared channels, role addressing and durable handoffs. Teams that only need one agent loop should start with a library such as [manifatura](manifatura.md) or [Rig](rig.md) instead.

## Resources

- [GitHub repository](https://github.com/Cotal-AI/Cotal)
- [Documentation](https://docs.cotal.ai)
- [Cotal Cloud](https://cotal.cloud)
- [Live demo](https://booth.apps.cotal.ai)
- [Workflow guide](https://github.com/Cotal-AI/Cotal/blob/main/docs/workflows.mdx)
- [Architecture](https://github.com/Cotal-AI/Cotal/blob/main/docs/architecture.mdx)
