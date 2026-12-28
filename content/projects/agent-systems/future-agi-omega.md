---
id: future-agi-omega
name: Omega
version_tracked: null
artifact_type: framework
category: agents
subcategory: agent-frameworks
description: TypeScript framework for long-running, proactive agent teams with persistent memory, sessions, and self-improvement loops
github_url: https://github.com/future-agi/omega
license: Apache-2.0
primary_language: TypeScript
org_or_maintainer: Future AGI
tags:
  - agents
  - orchestration
  - memory
  - stateful
  - planning
maturity: beta
cost_model: open-source
github_stars: 7239
github_stars_last_30d: 1479
trending_score: 70
last_commit: "2026-12-28"
docs_url: https://docs.futureagi.com/docs/omega/
demo_url: null
paper_url: null
paper_id: null
phase: agent-system
domain:
  - reasoning
  - general-purpose
relation_to_stack:
  - build-on-top
  - deploy-as-is
health_signals:
  - actively-maintained
  - org-backed
  - community-driven
ecosystem_role:
  - Runtime and framework for long-running agent teams that keep state across sessions and restarts
best_for:
  - You need an agent to keep pursuing a goal for hours or days, survive a restart, and resume from persisted session state rather than starting from a fresh prompt
  - You want multiple specialist agents to share tools and memory while a supervisor coordinates work across a TypeScript or Python call boundary
  - You are evaluating self-improving harness patterns and need an open implementation with explicit session, memory, and evaluation components
avoid_if:
  - 'Your task fits in one model call or a short chat turn: the session, memory, and team machinery adds latency and operational surface you do not need'
  - You refuse to run a Node 22.18+ TypeScript runtime or container stack, even though the Python client is lighter
  - You need a mature, long-supported API with years of compatibility guarantees; this project is young and its interfaces can still move
upstream_dependencies: []
downstream_consumers: []
alternatives:
  - langgraph
  - crewai
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: 'Reviewed 2026-12-26. Official: README, docs and commits feed (5,760 stars; Apache-2.0; last commit 2026-12-25). Independent: i10X test (https://i10x.ai/news/future-agi-omega-open-source-agent-framework-test-claims-exactly-once) installed 1.3.0 offline and found recovery is not exactly-once; it did not test paid model runs. No hands-on run.'
added_date: '2026-12-25'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

Omega is a TypeScript runtime for building agents and agent teams that run beyond a single request-response cycle. The README describes a goal-oriented loop with persisted sessions, shared memory, and a proactive execution model; the project also ships a Python client (`omega-client`) and adapters for agents built in other frameworks. Its practical thesis is that long-running autonomy needs runtime support for state, recovery, and coordination, not only a graph or a prompt loop.

## Why it's in the Arsenal

- It targets the long-horizon end of the agent design space: work that spans hours or days, survives a process restart, and accumulates context across sessions.
- The TypeScript runtime plus Python client and framework adapters give teams a path to use it beside existing LangGraph-style agents instead of rewriting a whole stack.
- It is an open Apache-2.0 implementation with an explicit model of sessions, memory, teams, and serving, which makes the design inspectable rather than a hosted black box.

## Architecture

Agents, tools, and teams are authored in TypeScript on Node 22.18 or newer. The runtime keeps session state and memory libraries separate from the model call, exposes agents through `omega serve`, and lets a Python process call a served agent through the dependency-free `omega-client`. The README documents adapters for running an existing Python framework agent, such as a LangGraph graph, inside the Omega harness, and a Docker Compose path for a local stack. Execution is organized around a persistent goal loop with stored progress rather than a stateless single invocation.

## Ecosystem Position

Omega overlaps the long-running agent territory of LangGraph and CrewAI but makes a different bet: LangGraph emphasizes explicit graph and checkpoint control, CrewAI emphasizes role-based teams, while Omega emphasizes proactive session lifetime, persistent memory, and self-improvement as runtime features. It is complementary to model providers and tracing tools, and the Python client lets it sit beside a Python agent stack rather than demanding a full migration. Teams choosing between them should compare failure recovery, state inspection, and operational cost on their own workload.

## Getting Started

Install with npm (or try it through npx) on Node 22.18+, or use the documented Docker Compose stack. Create an agent or team in TypeScript, give it a goal and tools, then run it locally with `omega`; use `omega serve` plus `omega-client` when Python code needs to call the agent. The repository links a 60-second quickstart, cookbook, and deployment docs.

## Key Use Cases

1. **Multi-day research or migration work**: an agent keeps a goal, progress notes, and intermediate findings across restarts while separate workers handle sub-tasks.
2. **Bridging an existing Python agent**: run a LangGraph graph through the adapter and let Omega manage sessions, scheduling, and memory around it.
3. **Prototyping proactive assistants**: test agents that should continue working or check in without a new user prompt, with the session store visible for debugging.

## Strengths

- Explicit runtime concepts for sessions, memory, and teams match the real failure points of long-running agents.
- TypeScript plus Python client lowers the integration barrier for mixed-language teams.
- Open Apache-2.0 codebase with architecture, cookbook, and deployment documentation.

## Limitations

- The project is young and changes quickly; the README and docs describe moving APIs, so pin versions and budget for interface churn before building a platform on it.
- Long-running agents need step budgets, spend caps, and human approval gates; Omega provides runtime primitives, but those controls still require configuration and testing in your environment.
- A Node 22.18+ runtime and optional container stack add deployment complexity compared with a single-process Python script, and the project has not been exercised here on a real workload.

## Relation to the Arsenal

Omega sits in the agent-systems phase beside LangGraph, CrewAI, and other orchestration frameworks. Read it when the question is how an agent keeps running, remembers, and coordinates over time, not when you only need a single prompt workflow. The Python client and adapters make it a candidate for wrapping existing catalogued frameworks rather than replacing them wholesale.

## Resources

- [GitHub repository](https://github.com/future-agi/omega)
- [Omega documentation](https://docs.futureagi.com/docs/omega/)
- [README and architecture notes](https://github.com/future-agi/omega#architecture)
