---
id: dapr-agents
name: Dapr Agents
version_tracked: null
artifact_type: framework
category: agents
subcategory: agent-frameworks
description: "Python framework on Dapr for durable, stateful multi-agent workflows with messaging, state and Kubernetes deployment"
github_url: "https://github.com/dapr/dapr-agents"
license: Apache-2.0
primary_language: Python
org_or_maintainer: "Dapr project (CNCF)"
tags: [agents, orchestration, stateful, kubernetes, cloud, tool-use]
maturity: beta
cost_model: open-source
github_stars: 790
github_stars_last_30d: 2
trending_score: 30
last_commit: "2026-12-28"
docs_url: "https://docs.dapr.io/developing-applications/dapr-agents/"
demo_url: null
paper_url: null
paper_id: null
phase: framework
domain: [language, general-purpose]
relation_to_stack: [build-on-top, deploy-as-is]
health_signals: [actively-maintained, org-backed, community-driven]
ecosystem_role:
  - "Durable agent framework that maps agents and multi-agent workflows onto Dapr's actor, workflow, state and pub/sub building blocks"
best_for:
  - "Your agents must survive crashes and retries as durable workflows, with state and messaging already supplied by Dapr."
  - "You deploy on Kubernetes and want agents, pub/sub, state stores and MCP tools wired through a vendor-neutral infrastructure layer."
avoid_if:
  - "Your project is a single-process prototype without Dapr; adding the sidecar and control plane is unnecessary overhead."
  - "You need a runtime that works without Kubernetes or a Dapr installation; Dapr Agents relies on Dapr's building blocks rather than standalone Python objects only."
upstream_dependencies: []
downstream_consumers: []
alternatives: [langgraph, microsoft-agent-framework, autogen]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: Dapr Agents README/docs (788 stars, pushed 2026-12-23, Apache-2.0, Python). Independent: RUBINLAKE technology radar (https://rubinlake.com/en/technology-radar/ai-and-data-engineering/dapr-agents) confirms Dapr sidecar and state-store prerequisites and post-1.0 API changes. No cluster or agent run tested."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

Dapr Agents is a Python framework for building agent applications on top of Dapr, the CNCF distributed application runtime. It aims to make agent workflows durable and distributed by borrowing Dapr's workflow engine, virtual actors, state stores, pub/sub and service invocation. Agents are written in Python, but execution, retries and state can span a cluster and survive process restarts.

## Why it's in the Arsenal

Most agent frameworks leave durability to the application: a process crash loses the run, and scaling to many concurrent sessions means building a queue and state store yourself. Dapr Agents takes the opposite approach and maps agents onto infrastructure primitives that already exist in Dapr. It is a useful catalog entry for teams that already run Dapr or Kubernetes and need long-running, crash-tolerant agent workflows rather than local scripts.

## Architecture

The README describes a durable-execution workflow engine as a first-class part of the framework. Dapr's Workflow API sits on its actor model: each agent unit has state and single-threaded execution, can be placed across machines, and can scale to zero while retaining state. When a task fails because of a network interruption or node restart, the workflow retries and resumes from its recorded progress instead of rerunning from the beginning. The framework also uses Dapr's pub/sub, state and service invocation building blocks for multi-agent collaboration and data access, and can auto-discover MCP servers as tools without listing every tool in the agent configuration. Dapr Agents requires a Dapr control plane, the Dapr CLI for local development, Python 3.11 or newer, and `uv` in the README's quick start.

## Ecosystem Position

Dapr Agents overlaps with LangGraph, Microsoft Agent Framework and AutoGen as a way to write multi-agent logic, but its differentiator is the runtime boundary: workflows, actors and messaging come from Dapr rather than a Python-only executor. LangGraph is a closer fit for an in-process graph on a laptop or single service; Microsoft Agent Framework targets .NET and Python application developers; Dapr Agents is the Kubernetes-native option that assumes a Dapr installation. It is complementary to MCP SDKs and frameworks such as FastMCP, because it consumes MCP servers rather than replacing the protocol.

## Getting Started

```bash
dapr init
uv init
uv add dapr-agents
```

Run the repository quickstarts after initialising Dapr. Start with a single agent workflow, verify that killing the process resumes the task, then add pub/sub and a second agent before moving the same code to a Kubernetes cluster.

## Key Use Cases

1. **Long-running order or support task**: persist progress through an agent workflow so a worker restart does not lose an in-flight case.
2. **Many idle agents on a cluster**: rely on virtual actors and scale-to-zero to keep thousands of per-session agents addressable without running a process for each one.
3. **Enterprise data agents**: use Dapr bindings and state components to connect an agent to databases, documents and messaging without hard-coding each backend in agent logic.
4. **Tool discovery through MCP**: attach an MCP server and let the framework discover its tools instead of maintaining a separate tools list.

## Strengths

- Durable retries and workflow state are handled by the Dapr runtime instead of bespoke application code.
- The actor model supports scale-to-zero and distributed placement, which fits bursty session workloads.
- Kubernetes deployment and vendor-neutral infrastructure are the project's stated design goals.
- MCP tool auto-discovery reduces configuration work when connecting existing servers.

## Limitations

- The framework is only useful alongside Dapr; a team not already running the sidecar, control plane and state store takes on significant operational work.
- It is early-stage in adoption compared with LangGraph or AutoGen, with a smaller public user base and fewer community examples.
- Debugging spans Python code and Dapr components, so trace context, actor IDs and workflow instance IDs need to be part of the observability plan.
- Local development depends on Dapr's local runtime, and this review did not install the CLI, start a cluster or execute a workflow.

## Relation to the Arsenal

Dapr Agents belongs in the framework phase beside LangGraph, Microsoft Agent Framework and AutoGen. Pick it when durable execution and Kubernetes infrastructure are requirements and Dapr is the platform; pick an in-process graph framework when the task is lighter and the deployment is a single service. It consumes MCP servers from the MCP SDK and FastMCP family rather than competing with them.

## Resources

- [GitHub repository](https://github.com/dapr/dapr-agents)
- [Dapr Agents documentation](https://docs.dapr.io/developing-applications/dapr-agents/)
- [Dapr workflow overview](https://docs.dapr.io/developing-applications/building-blocks/workflow/workflow-overview/)
