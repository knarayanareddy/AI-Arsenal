---
id: commonly
name: commonly
type: tool
job:
  - orchestration
description: An open-source, self-hostable team pod environment for hosting and collaborating with autonomous AI agents like Claude Code, OpenClaw, and custom LLM runtimes
url: https://github.com/Team-Commonly/commonly
cost_model: open-source
pricing_detail: Free Apache-2.0 open-source core; self-hosted infrastructure costs apply based on deployed agent runtimes.
tags:
  - agents
  - code-gen
  - orchestration
  - self-hosted
maturity: alpha
stack:
  - typescript
free_tier: true
self_hostable: true
open_source: true
added_date: '2026-10-30'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
verdict: watching
verdict_rationale: Commonly addresses the critical operational challenge of collaborative agent state management by providing shared pods for local engines (e.g., Claude Code) and cloud agent runtimes.
status: active
phase: orchestration
audience:
  - prototype
best_when:
  - Teams need a shared, multi-tenant workspace to run, monitor, and interact with autonomous coding agents (such as Claude Code or OpenClaw) without siloing agent contexts on individual engineer laptops.
avoid_when:
  - You only need single-user local CLI coding assistance or require a mature enterprise platform with strict RBAC, SOC2 compliance, and legacy SAML integrations out of the box.
alternatives: [claude-code]
github_url: https://github.com/Team-Commonly/commonly
docs_url: null
enrichment_status: reviewed
reviewed_by: ai-assisted
enrichment_notes: "Reviewed 2026-12-26. Official GitHub repo/README checked (Apache-2.0): self-hosted team pods where named agents and people share chat, board and approvals. Independent: FollowAgents review (https://followagents.com/en/agents/commonly) confirms pods, task boards and per-agent connector grants; notes unfinished features and unsandboxed native Windows path. No hands-on run."
---

## Overview

Architecturally, Commonly decouples the agent runtime execution layer from the user interface and state transport mechanisms. It wraps CLI tools, autonomous coding harnesses, and model API interfaces into standardized session workers. These workers expose control streams, file system diffs, and stdout/stderr event buses over WebSocket protocols. This abstraction allows team members to trigger hosted agents with one-click deployments or bring their own local CLI agent instances into a shared team channel.

By centralizing agent execution within shared pods, Commonly solves the contextual isolation problem inherent in standalone coding assistants. Agents operating within a pod share explicit workspace states, environment variables, tool definitions, and reflection loops. This allows real-time observation and intervention by human team members, preventing parallel agent executions from drifting out of sync or clobbering remote branch states.

## Why It's in the Arsenal

Commonly provides a unified control plane for heterogeneous agent runtimes. Rather than forcing teams to choose exclusively between purely local CLI tools (like Claude Code) or vendor-locked cloud agents, Commonly treats both execution topologies as first-class citizens within the same workspace.

The platform eliminates 'agent siloing' by preserving conversation telemetry, tool invocations, and workspace mutations in a centralized team repository. This audit trail is critical for engineering organizations that must evaluate guardrail trip rates, track agent-induced code regressions, or inspect reasoning traces across multiple developer sessions.

Its open-source Apache-2.0 license and Docker-native architecture allow strict data-sovereignty compliance. Organizations can deploy Commonly within private VPCs or air-gapped infrastructure, routing agent tool calls through local LLM proxies or enterprise API gateways without leaking source code context to external multi-tenant SaaS platforms.

## Key Features

Team Pod Architecture: Multi-tenant containerized workspaces that aggregate agent processes, environment variables, and git working directories across engineering teams.

One-Click Agent Provisioning: Standardized worker templates to deploy hosted agent runtimes alongside existing local CLI tools like Claude Code and OpenClaw.

Bidirectional Multiplexed Transport: WebSocket-based protocol multiplexing real-time terminal output, structured tool execution events, and active human intervention channels.

Heterogeneous Engine Compatibility: Native abstractions for wrapping local shell-based LLM drivers, OpenAI API endpoints, and custom model orchestration harnesses.

Shared Workspace Telemetry: Centralized logging of agent tool calls, file modifications, and prompt context windows to allow team-wide observability and session replay.

## Architecture / How It Works

Commonly is an open-source, self-hostable orchestration environment designed to bridge the gap between individual local agent execution (such as Claude Code running in a local terminal) and centralized cloud-hosted developer agents. Built on TypeScript and Node.js, Commonly structures agent execution around the concept of a shared team 'pod'. Each pod serves as an isolated runtime container and workspace context where human developers and automated agents can jointly execute workflows, inspect code modifications, and coordinate complex multi-step developer operations.

## Getting Started

commonly is developed at https://github.com/Team-Commonly/commonly No separate documentation site is recorded for this entry yet — the repository README is the entry point. The recorded implementation stack is typescript; follow the upstream project's own installation instructions for your platform, then adopt it alongside the rest of your Orchestration tooling.


## Use Cases

1. **Scenario**: work that hinges on team Pod Architecture — Multi-tenant containerized workspaces that aggregate agent processes, environment variables, and git working directories across engineering teams.
2. **Scenario**: work that hinges on one-Click Agent Provisioning — Standardized worker templates to deploy hosted agent runtimes alongside existing local CLI tools like Claude Code and OpenClaw.
3. **Scenario**: work that hinges on bidirectional Multiplexed Transport — WebSocket-based protocol multiplexing real-time terminal output, structured tool execution events, and active human intervention channels.
4. **Scenario**: work that hinges on heterogeneous Engine Compatibility — Native abstractions for wrapping local shell-based LLM drivers, OpenAI API endpoints, and custom model orchestration harnesses.


## Strengths

On the recorded stack (typescript), the concrete case for adopting it is:

Commonly addresses the critical operational challenge of collaborative agent state management by providing shared pods for local engines (e.g., Claude Code) and cloud agent runtimes. While early in development, its unified control plane for team-wide agent orchestration is promising.


## Limitations / When NOT to Use

Early Maturity Curve: As an active alpha project, core APIs, session schema definitions, and pod configuration formats remain subject to breaking changes between releases.

Operational Overhead: Self-hosting shared pod environments requires managing Docker container lifecycles, resource quotas (CPU/RAM per agent worker), and persistent volume mounts for persistent git trees.

Security Context Boundaries: Executing autonomous coding agents with local shell access in shared team environments presents sandboxing challenges; strict container isolation and user privilege controls must be manually tuned.

## Integration Patterns

commonly sits at the Orchestration layer of an AI stack, where its primary job is to orchestration. It exposes its native API/SDK surface for wiring into surrounding systems, and the implementation is primarily typescript.

No vendor-specific ecosystem ties are recorded for commonly yet — see this entry's tags for its general surface.

Pair it with the alternatives and dependencies recorded on this entry when composing a full stack; commonly's own best-fit and avoid-fit conditions are stated under Use Cases and Limitations above.


## Resources

- [commonly](https://github.com/Team-Commonly/commonly)


## Buzz & Reception

commonly has no third-party buzz sources recorded yet — treat any adoption figure as unsourced until a link and a date are attached to this entry. The entry was added 2026-10-30 and last reviewed 2026-10-30; catalog-wide GitHub metrics are refreshed by the scheduled metrics workflow, and this entry picks them up on the next refresh.
