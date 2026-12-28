---
id: ag-ui
name: AG-UI
version_tracked: null
artifact_type: framework
category: agents
subcategory: frameworks
description: "Open event protocol that streams agent tokens, shared state, tools and human-in-the-loop actions between agents and apps"
github_url: "https://github.com/ag-ui-protocol/ag-ui"
license: MIT
primary_language: TypeScript
org_or_maintainer: "AG-UI Protocol"
tags: [agents, streaming, stateful, tool-use]
maturity: beta
cost_model: open-source
github_stars: 24065
github_stars_last_30d: 101
trending_score: 38
last_commit: "2026-12-28"
docs_url: "https://docs.ag-ui.com"
demo_url: null
paper_url: null
paper_id: null
phase: framework
domain: [general-purpose]
relation_to_stack: [build-on-top, contribute-to]
health_signals: [actively-maintained, org-backed, community-driven]
ecosystem_role:
  - "Agent-to-application event protocol and SDK family for streaming chat, shared state and human-in-the-loop interfaces"
best_for:
  - "You are building a web or desktop UI and need token streaming, shared state, interrupts and approval events from an agent in one typed event stream."
  - "Your frontend and agent runtime use different languages and you want a standard event contract instead of bespoke WebSocket messages."
avoid_if:
  - "Your integration is agent-to-agent delegation or tool access; A2A and MCP address those channel boundaries rather than AG-UI's app-facing event stream."
  - "You only need a simple request/response chat completion with no client-side tools, shared state or resumable runs."
upstream_dependencies: []
downstream_consumers: []
alternatives: [a2a-protocol, agent-client-protocol, copilotkit]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: GitHub (23,964 stars, pushed 2026-12-26, MIT), docs and README. Independent: InfoWorld (https://www.infoworld.com/article/4248550/getting-started-with-ag-ui-the-agent-user-interaction-protocol.html) covers the event-driven architecture, 16 event types and Dojo demos. No adapter or UI run."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

AG-UI is an open protocol for the link between an agent runtime and an application frontend. It carries event streams for messages, tool calls, shared state, reasoning and human decisions in a typed form, with SDKs for TypeScript, Python and .NET plus community implementations in other languages. The project positions itself as the agent-to-user protocol alongside MCP for tools and A2A for agent-to-agent work.

## Why it's in the Arsenal

Agent teams repeatedly rebuild the same frontend bridge: token streaming, tool-call cards, approval interrupts and synchronised state. AG-UI turns those interactions into a reusable event vocabulary and ships adapters for several agent frameworks. It fills a gap between raw model streaming APIs and full UI products, giving frontend and backend teams a documented boundary to test against.

## Architecture

The protocol is event-based. A client SDK opens a run against an AG-UI endpoint; the server emits typed events for text deltas, tool calls, state snapshots, reasoning and run lifecycle changes. Shared state is synchronised through snapshots and JSON Patch deltas so both the app and the agent can read and update a typed store. Frontend tools let the agent call functions that execute in the app and return results to the run. Human-in-the-loop flows end a run with an interrupt outcome; the frontend collects approval, edits or rejection and starts the next run with that input. Generative UI payloads from A2UI or MCP Apps can travel inside AG-UI events because those specs describe interface content, while AG-UI supplies the runtime transport.

## Ecosystem Position

AG-UI is complementary to MCP and A2A: MCP gives an agent tools and context, A2A lets agents delegate to other agents, and AG-UI carries the interaction to the user. It overlaps with CopilotKit at the product layer, but CopilotKit is a frontend framework that implements AG-UI and bundles React components, whereas AG-UI is only the protocol and SDKs. It competes with bespoke SSE or WebSocket event formats, not with lower-level model streaming APIs. The project's README states adoption by Google, Microsoft, Amazon and Oracle and integrations with frameworks including LangChain, CrewAI, Microsoft Agent Framework and Google ADK; those are project-reported ecosystem claims.

## Getting Started

```bash
npm install @ag-ui/client
# Server SDK and event types: follow the TypeScript SDK documentation
# Python: pip install ag-ui-protocol
```

Start from the Dojo examples and choose an adapter for your existing agent framework. Define the event types your UI will consume, test interrupts separately from normal streaming, then add shared state once a run can complete reliably without it.

## Key Use Cases

1. **Agent chat product**: render token streams, tool-call cards and reasoning steps from one event reducer instead of custom callbacks per model provider.
2. **Collaborative workspace**: synchronise a typed document or canvas between the agent and the user through snapshots and JSON Patch deltas.
3. **Approval-gated automation**: end a run at a risky tool call, show an approval card in the app, and resume with the user's decision encoded as the next run input.

## Strengths

- The event vocabulary covers streaming, tools, state and human decisions in one place, which reduces custom glue between UI and agent teams.
- SDKs for TypeScript, Python and .NET plus community SDKs make polyglot frontend/backend stacks practical.
- It separates the runtime event protocol from generative UI specifications such as A2UI and MCP Apps.
- Live Dojo examples across several frameworks give implementers a reference for adapter behaviour.

## Limitations

- It is an event contract, not a UI kit; teams still build or adopt components for rendering messages, tool calls and approvals.
- Interoperability depends on each framework adapter mapping its internal events correctly, and those adapters can lag the protocol.
- Shared state through JSON Patch deltas needs conflict handling and a clear authority model when both user and agent edit the same fields.
- The protocol and SDKs are still evolving; this entry did not run an adapter or check compatibility across every listed framework.

## Relation to the Arsenal

AG-UI sits in the framework phase with A2A Protocol and the Agent Client Protocol as the app-facing member of the agent interoperability stack. Pair it with MCP Python, TypeScript or Go SDK entries when an agent needs tools, and with A2A when the agent delegates tasks to another agent. It is adjacent to CopilotKit, which provides a React implementation, rather than a replacement for it.

## Resources

- [GitHub repository](https://github.com/ag-ui-protocol/ag-ui)
- [AG-UI documentation](https://docs.ag-ui.com)
- [AG-UI Dojo examples](https://dojo.ag-ui.com)
