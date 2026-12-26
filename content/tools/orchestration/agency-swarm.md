---
id: agency-swarm
name: Agency Swarm
type: tool
job:
  - orchestration
  - prototyping
description: "Open-source Python framework for multi-agent orchestration built on the OpenAI Agents SDK and Responses API"
url: "https://agency-swarm.ai/"
cost_model: open-source
pricing_detail: "Open-source under the MIT license; no paid hosted tier or commercial license is listed on the project site."
tags:
  - agents
  - orchestration
  - memory
  - openai
maturity: production
stack:
  - python
free_tier: true
free_tier_limits: "Free and open source under MIT; you pay only for the model provider and any infrastructure you use to run it."
self_hostable: true
open_source: true
source_url: "https://github.com/VRSEN/agency-swarm"
docs_url: "https://agency-swarm.ai/welcome/overview"
github_url: "https://github.com/VRSEN/agency-swarm"
alternatives:
  - openai-agents-python
  - langgraph-tool
  - strands-agents
integrates_with:
  - openai-agents-python
  - mcp-toolbox
  - langchain-tool
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: "An MIT-licensed, readable layer over the OpenAI Agents SDK for agencies and role-based agents; it inherits that SDK's model and API constraints and offers no hosted control plane."
status: active
phase: orchestration
audience:
  - prototype
  - production
best_when:
  - "A Python team wants role-based agencies of agents on top of the OpenAI Agents SDK without building routing and handoff plumbing"
  - "You need MCP tools, guardrails, FastAPI integration and typed agent responses in an MIT-licensed codebase"
avoid_when:
  - "Your stack is TypeScript, Java or another non-Python runtime"
  - "You want a managed hosting platform, visual builder or scheduler rather than a library you deploy yourself"
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: agency-swarm.ai overview and GitHub repo (MIT, 4,664 stars, push 2026-12-23). Independent: AI Multiple agent-swarm comparison (https://aimultiple.com/agent-swarm) confirms directional communication flows, Pydantic tools, callbacks, and OpenAI Agents SDK dependency (v1.x; LiteLLM for non-OpenAI models). No hands-on run."
buzz_sources: []
---

## Overview

Agency Swarm is an open-source Python framework for building multi-agent systems on top of the OpenAI Agents SDK and Responses API. It organises work around agencies and specialised roles: each agent has instructions, tools and a description, and agents communicate or delegate based on those descriptions. The project adds structure for tools, guardrails, streaming, MCP integration and deployment around the underlying SDK.

## Why It's in the Arsenal

The catalogue lists the OpenAI Agents SDK and code-first frameworks such as LangGraph, but Agency Swarm fills a specific niche: an opinionated agency metaphor for multi-agent orchestration in Python. It is small enough to read, MIT-licensed and built directly on the Agents SDK, which makes it a practical reference for teams deciding whether to use a thin orchestration layer or a larger graph framework. Its migration from v1 to v2 is also worth noting for teams following older examples.

## Key Features

- Agents and agencies with role definitions, instructions and custom tool functions.
- Built on the OpenAI Agents SDK and Responses API, including handoffs and tool use.
- MCP tool and MCP server support for connecting external tools.
- Guardrails, streaming, FastAPI integration and voice-agent support.
- Third-party model and Azure OpenAI integrations, plus observability and deployment guidance.

## Architecture / How It Works

An agency is a coordinator agent plus a set of agency members, each an SDK agent with a name, description and tool list. The coordinator decides which member should handle a request based on descriptions and hands control over; members can return results or delegate onward through custom communication flows. Tools are Python functions or MCP tools validated against schemas, and guardrails inspect inputs or outputs. Because the runtime is the Agents SDK, the application owns deployment, storage and API keys, while the framework supplies the agency composition and convenience layer.

## Getting Started

Create a Python virtual environment, install the package from PyPI and configure an OpenAI API key or another supported provider. Define one agent with a simple tool, wrap it in an agency and run a sample request to see the handoff behaviour. Add a second specialist only after the first agent's tool schemas and instructions are stable. For production, put the agency behind FastAPI and add tracing and timeouts.

## Use Cases

1. A small business builds an agency with research, writing and review agents that collaborate on client deliverables.
2. A support team routes requests between triage, technical and billing specialists with handoffs.
3. A developer platform exposes MCP tools to Python agents with typed validation and guardrails.
4. A voice application uses the streaming and FastAPI integration to connect an agency to a telephony front end.

## Strengths

- MIT licence and a compact Python codebase make it easy to audit and extend.
- The agency and role metaphor maps cleanly to human team structures.
- Direct use of the OpenAI Agents SDK means less bespoke runtime code and access to SDK tracing and tools.
- MCP support, guardrails and FastAPI integration cover common production needs.

## Limitations / When NOT to Use

- The framework is Python-only and closely tied to the OpenAI Agents SDK and Responses API.
- It is a library, not a hosted orchestration service: scheduling, persistence, deployment and monitoring are the team's responsibility.
- Version 1 to version 2 is a breaking migration, so older tutorials and examples may not run unchanged.
- Multi-agent conversations can spend many tokens; cost controls and step budgets must be built by the application.

## Integration Patterns

Wrap the agency behind FastAPI endpoints, with one endpoint per workflow and shared request tracing. Expose internal systems as MCP tools or typed Python tools, and keep secrets in environment or secret-manager configuration. Use guardrails for input filtering and output validation, and add a maximum-turn or budget check around agent loops. Send traces to an external observability backend for production monitoring.

## Resources

- [Agency Swarm](https://agency-swarm.ai/)
- [Documentation](https://agency-swarm.ai/welcome/overview)
- [GitHub repository](https://github.com/VRSEN/agency-swarm)
- [Source licence](https://github.com/VRSEN/agency-swarm)

## Buzz & Reception

No independent third-party review was identified as of 2026-12-26. The feature description comes from the project's documentation read on that date and the public GitHub repository metadata; the framework was not run here.

---
*Last reviewed: 2026-12-26 by @repo-maintainer*
