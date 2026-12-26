---
id: a2a-protocol
name: Agent2Agent (A2A) Protocol
version_tracked: null
artifact_type: framework
category: agents
subcategory: frameworks
description: "Open protocol and SDK family for agent discovery, task delegation and streaming over JSON-RPC 2.0"
github_url: "https://github.com/a2aproject/A2A"
license: Apache-2.0
primary_language: Other
org_or_maintainer: "A2A Project (Agentic AI Foundation)"
tags: [agents, orchestration, streaming, tool-use]
maturity: beta
cost_model: open-source
github_stars: 27078
trending_score: 0
last_commit: "2026-12-16"
docs_url: "https://a2a-protocol.org"
demo_url: null
paper_url: null
paper_id: null
phase: framework
domain: [general-purpose]
relation_to_stack: [build-on-top, contribute-to]
health_signals: [actively-maintained, org-backed, community-driven]
ecosystem_role:
  - "Agent-to-agent interoperability standard defining discovery, task exchange and streaming across separate agent systems"
best_for:
  - "You need independent agents, possibly from different vendors, to discover each other through Agent Cards and collaborate on tasks."
  - "Your architecture must keep each agent's internal memory, tools and model hidden while exposing only declared capabilities."
avoid_if:
  - "You only need to connect an agent to tools or context; MCP is the narrower fit and A2A adds agent-to-agent machinery you do not need."
  - "You want a single-process agent library with planning and retries included; A2A defines the wire contract and leaves execution to your SDK or framework."
upstream_dependencies: []
downstream_consumers: []
alternatives: [ag-ui, agent-client-protocol, mcp-python-sdk]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: GitHub (27,078 stars, pushed 2026-12-16, Apache-2.0), README and a2a-protocol.org. Independent: InfoWorld (https://www.infoworld.com/article/3958032/googles-agent2agent-open-protocol-aims-to-connect-disparate-agents.html) confirms cross-vendor agent communication; BenchClaw notes v1.0 breaking changes. No SDK run."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

Agent2Agent, usually shortened to A2A, is an open protocol for communication between separate agent systems. It defines how an agent publishes an Agent Card, how another agent sends a task, and how results flow back synchronously, over server-sent events or through push notifications. The project is part of the Agentic AI Foundation and keeps its language SDKs in separate repositories.

## Why it's in the Arsenal

As agent products multiply, the hard boundary is no longer only "agent to tool" but "agent to agent owned by another team or vendor." A2A addresses that boundary with a documented contract instead of custom HTTP glue. It is worth cataloguing as the multi-agent wire layer that complements MCP, and because several independent SDK implementations now exist in Python, Go, JavaScript, Java, .NET and Rust.

## Architecture

A2A uses JSON-RPC 2.0 over HTTP(S) as its base transport. An agent publishes an Agent Card that describes its capabilities, endpoint and authentication expectations; a client agent reads that card before sending tasks. Interactions can be ordinary request/response calls, streaming replies over server-sent events, or asynchronous updates delivered by push notification when a task runs for a long time. Payloads support text, files and structured JSON. The central repository holds protocol material and links the per-language SDKs, where the actual client/server implementations and task state handling live.

## Ecosystem Position

A2A is complementary to MCP rather than a replacement: MCP connects an agent to tools and context, while A2A connects agents to other agents. It also differs from AG-UI, which carries events between an agent and a user-facing application, and from the Agent Client Protocol, which standardises editor-to-coding-agent sessions. The overlap is real at the edges, because a product may embed an A2A client inside an agent framework, but choosing A2A is about cross-organisational task delegation rather than frontend streaming or local tool schemas.

## Getting Started

```bash
pip install a2a-sdk
# Other official SDKs: a2a-go, @a2a-js/sdk, a2a-java, A2A for .NET, and a Rust crate
```

Read the specification and Agent Card examples at the project documentation before choosing a transport. Implement one simple request/response agent first, then add streaming and push notifications after authentication and task identifiers are stable.

## Key Use Cases

1. **Cross-vendor workflow**: a procurement agent delegates a compliance check to a vendor's specialised agent without sharing internal prompts or tools.
2. **Long-running task handoff**: an orchestrator submits a task and receives push notifications after the worker finishes, avoiding a held-open HTTP connection.
3. **Internal agent marketplace**: platform teams publish Agent Cards for approved internal services, giving product agents a discovery surface with declared capabilities.

## Strengths

- Keeps agent internals opaque; collaborators exchange declared tasks and artefacts rather than memory or tool implementations.
- Supports synchronous, streaming and asynchronous task patterns under one protocol.
- Multiple official SDK languages reduce the need to implement JSON-RPC frames by hand.
- Backing from the Agentic AI Foundation gives adopters a neutral governance venue.

## Limitations

- A2A defines the contract, not the execution engine; retries, idempotency, task persistence and dead-letter handling remain application responsibilities.
- Authentication, authorisation and trust between organisations are deployment-specific and need careful policy design before a task leaves a boundary.
- The protocol and SDKs are still maturing, and feature coverage can differ across the six language implementations.
- Running streaming and push notifications requires reachable endpoints and a notification receiver, which adds infrastructure compared with a local function call.

## Relation to the Arsenal

A2A Protocol belongs in the framework phase beside AG-UI and the Agent Client Protocol as the agent-to-agent member of the interoperability stack. For tool and context access, pair it with the MCP Python, TypeScript or Go SDK entries; for the user-facing event stream, use AG-UI. It is not an alternative to an agent framework such as LangGraph; it is the boundary those frameworks can expose.

## Resources

- [GitHub repository](https://github.com/a2aproject/A2A)
- [A2A protocol documentation](https://a2a-protocol.org)
- [A2A specification](https://a2a-protocol.org/latest/specification/)
