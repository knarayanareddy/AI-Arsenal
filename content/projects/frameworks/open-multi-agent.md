---
id: open-multi-agent
name: "Open Multi-Agent (OMA)"
version_tracked: "v1.28.0"
artifact_type: framework
category: agents
subcategory: multi-agent
description: "Self-hosted TypeScript agent runtime with coordinator planning, durable approvals, egress policy and verifiable run journals"
github_url: "https://github.com/open-multi-agent/open-multi-agent"
license: "MIT"
primary_language: "TypeScript"
org_or_maintainer: "YuanASI (Shenzhen YuanASI Technology Co., Ltd.)"
tags: [agents, orchestration, stateful, tool-use, local, self-hosted]
maturity: beta
cost_model: open-source
github_stars: 7206
trending_score: 0
last_commit: "2026-12-24"
docs_url: "https://open-multi-agent.com/getting-started/introduction/"
demo_url: null
paper_url: null
paper_id: null
phase: framework
domain: [language, general-purpose]
relation_to_stack: [build-on-top, deploy-as-is]
health_signals: [actively-maintained, org-backed, community-driven]
ecosystem_role:
  - "Self-hosted TypeScript agent runtime with topology-neutral runTeam planning, human approvals and offline run verification"
best_for:
  - "A TypeScript backend needs a self-hosted multi-agent runtime with explicit approval pauses and run records that can be inspected offline."
  - "You want to choose cloud, local or OpenAI-compatible models and enforce an offline or allowlist egress policy without a hosted control plane."
avoid_if:
  - "You need a hosted control plane, approval UI or managed deployment; OMA leaves those product concerns to the application."
  - "Your app runs on Node.js older than 22 or only needs one model call; the package adds runtime concepts that a direct SDK does not need."
upstream_dependencies: []
downstream_consumers: []
alternatives: [langgraph, crewai, cotal]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: repo README, LICENSE (MIT), core package.json (1.28.1, Node >=22), release v1.28.0 (2026-12-11), ungh metadata (7,206 stars, created 2026-03-31, pushed 2026-12-24). Checked run modes, approvals, journal, egress and governance sections; no install or agent run."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

Open Multi-Agent (OMA) is a self-hosted TypeScript agent runtime for coordinating multiple agents, adding human approval gates and inspecting runs offline. It was launched in April 2026 under MIT, reached v1.28.0 on 2026-12-11 and had 7,206 stars on 2026-12-28. The package has no telemetry and no hosted control plane; keys, models and storage stay in the application's environment.

## Why it's in the Arsenal

A TypeScript application that needs a multi-agent run usually has to choose between a visual workflow service and a graph library that leaves approvals, run journals and model routing to custom code. OMA bundles those runtime concerns into one library: `runAgent()` for one agent, `runTasks()` for an explicit pipeline and `runTeam()` for planning from a goal. It is also explicit about governance and audit limits, which makes it a useful comparison point for teams that need self-hosted control rather than a managed platform.

## Architecture

`OpenMultiAgent` creates teams with agents, shared memory and model providers. `runTeam()` makes one coordinator model call to decompose a goal into a task graph with assignees and dependencies, executes the graph with a deterministic scheduler and writes the final answer in a second call. A run can pause before executing a plan, dispatching a task or calling a tool for human approval; with persistent storage a restarted process can continue from the reviewed content. An optional run journal records model inputs, tool calls and results, and `verifyRun()` checks recorded sources and content for consistency offline. Governance can declare required roles and execution order, with the result exposed as `governanceConclusion`. Built-in adapters cover Anthropic, OpenAI, Azure OpenAI, Bedrock, Gemini, Grok, NVIDIA, DeepSeek, local Ollama, vLLM and llama-server, plus OpenAI-compatible and Vercel AI SDK providers.

## Ecosystem Position

OMA competes with [LangGraph](langgraph.md) and [CrewAI](crewai.md) for multi-agent orchestration in application code, but its identity is a self-hosted runtime with approvals, a run store and an egress policy rather than a graph DSL or role-playing framework. Compared with [Cotal](cotal.md), which coordinates agents across separate CLIs and machines through a mesh, OMA runs the agents inside one TypeScript process and makes the finished run a data object the application can inspect. Its coordinator is deliberately simple: one planning call and one final synthesis call, not a mid-run supervisor.

## Getting Started

OMA requires Node.js 22 or newer. Scaffold an example application or add the core package to an existing backend:

```bash
npm create oma-app@latest my-oma
# or
npm install @open-multi-agent/core
```

```ts
import { OpenMultiAgent } from "@open-multi-agent/core";

const oma = new OpenMultiAgent({
  defaultProvider: "openai",
  defaultModel: "gpt-5.4",
});

const team = oma.createTeam("research-team", {
  name: "research-team",
  agents: [
    { name: "researcher", systemPrompt: "Find the relevant facts." },
    { name: "analyst", systemPrompt: "Compare evidence and identify tradeoffs." },
  ],
  sharedMemory: true,
});

const result = await oma.runTeam(team, "Compare three approaches and recommend one.");
```

The scaffold command can run a deterministic local demo without an API key. Production use should follow the core package guide's provider and credential setup and production checklist.

## Key Use Cases

1. **Self-hosted research or review team**: plan a task graph, run specialized agents with shared memory and return a structured final answer that the backend stores.
2. **Approval-gated automation**: pause a plan, task dispatch or tool call for a human decision and resume from reviewed state after a restart.
3. **Offline-compatible deployment**: run against local Ollama or vLLM endpoints with `offline` egress policy and inspect traces in the offline Run Viewer.

## Strengths

- OMA ships no hosted backend, analytics or phone-home path, so data and model credentials remain under the application's control.
- Three entry points cover a single agent, an explicit pipeline and a goal-driven team without requiring a separate orchestration service.
- Durable approvals, checkpoint/resume, run store leases, budgets and an egress allowlist are first-class runtime features rather than add-on scripts.
- The project is active with 7,206 stars and a broad provider list that includes local and Chinese model endpoints.

## Limitations

OMA's `verifyRun()` checks recorded source and content consistency but does not prove that a journal was never edited, and a successful run can still leave governance requirements unmet unless the application checks `governanceConclusion`. The egress policy covers built-in adapters and fails closed when a transport cannot enforce it, but process and ACP backends sit outside that control. OMA leaves approval interfaces, notifications, users, billing, persistence and scheduling to the host application, requires Node.js 22 or newer, and its README user claims were not independently audited for this entry. It also has no mid-run coordinator loop; planning and synthesis are separate model calls.

## Relation to the Arsenal

Use OMA when the application wants a TypeScript runtime with approval gates and run records; use [LangGraph](langgraph.md) when explicit graph state and a large ecosystem are more important, or [CrewAI](crewai.md) for role-oriented teams. [Cotal](cotal.md) is the better fit when agents live in separate CLIs or machines and need a messaging mesh rather than an in-process runtime. OMA's approval and journal model also pairs with the catalog's evaluation and observability guidance.

## Resources

- [GitHub repository](https://github.com/open-multi-agent/open-multi-agent)
- [Documentation](https://open-multi-agent.com/getting-started/introduction/)
- [Core package guide](https://github.com/open-multi-agent/open-multi-agent/blob/main/packages/core/README.md)
- [Durable approvals](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/durable-approvals.md)
- [Run journal](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/run-journal.md)
- [Egress policy](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/egress-policy.md)
- [npm package](https://www.npmjs.com/package/@open-multi-agent/core)
