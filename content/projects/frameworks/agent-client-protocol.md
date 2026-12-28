---
id: agent-client-protocol
name: Agent Client Protocol (ACP)
version_tracked: null
artifact_type: framework
category: agents
subcategory: frameworks
description: "Open JSON-RPC protocol with Rust schema and runtime crates that connects code editors to coding agents"
github_url: "https://github.com/agentclientprotocol/agent-client-protocol"
license: Apache-2.0
primary_language: Rust
org_or_maintainer: "Agent Client Protocol project"
tags: [agents, code-gen, tool-use, streaming]
maturity: beta
cost_model: open-source
github_stars: 4965
github_stars_last_30d: 7
trending_score: 31
last_commit: "2026-12-28"
docs_url: "https://agentclientprotocol.com"
demo_url: null
paper_url: null
paper_id: null
phase: framework
domain: [language, general-purpose]
relation_to_stack: [build-on-top, contribute-to]
health_signals: [actively-maintained, org-backed, community-driven]
ecosystem_role:
  - "Wire protocol and Rust reference crates for editor-to-coding-agent sessions, permissions and file edits"
best_for:
  - "You maintain an editor or IDE and want one agent integration to work across multiple coding-agent backends."
  - "You are building a coding agent and need a typed JSON-RPC contract for sessions, permissions and file edits instead of a bespoke editor plugin API."
avoid_if:
  - "Your integration is between a user-facing app and a general agent that is not an editor; AG-UI covers rich app events and A2A covers agent-to-agent tasks."
  - "You need a full agent runtime or model client; ACP standardises the editor-agent wire protocol and leaves planning and inference to the agent."
upstream_dependencies: []
downstream_consumers: []
alternatives: [a2a-protocol, ag-ui]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: GitHub README and API (4,958 stars, pushed 2026-12-26, Apache-2.0): schema/runtime crates, v1 stable, v2 preview. Independent: AgentJournal field report (https://agentjournal.dev/blog/agent-gui-acp-measured) measured 643 runs; notes 10.4 s handshake and resume failures. No integration test run."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

The Agent Client Protocol (ACP) standardises the conversation between a code editor and an AI coding agent. The project publishes a Rust schema crate for wire types, a higher-level Rust client/agent runtime crate, and versioned JSON Schema artifacts. It targets editors that want to host several coding agents behind one contract, and agent authors that want their tool to work in any ACP-capable editor.

## Why it's in the Arsenal

Coding agents are increasingly separate processes invoked by editors, not libraries linked into them. Without a shared contract, every editor-agent pair needs a custom plugin. ACP gives that boundary a versioned JSON-RPC schema, which makes it comparable to MCP on the tools side and A2A on the delegation side. It is a useful reference for developers building editor extensions or selling coding agents into multiple IDE ecosystems.

## Architecture

The repository's root Rust crate, `agent-client-protocol-schema`, defines the data model for ACP wire messages: requests, responses, notifications, the JSON-RPC envelope and protocol-version types. The companion `agent-client-protocol` crate provides client and agent runtime APIs for Rust integrations. Generated JSON Schema files are checked into `schema/v1` and `schema/v2` and attached to `schema-v*` releases for external SDK generators. README separates three version numbers: the Rust crate version, the JSON Schema release version and the wire protocol version. The current stable protocol version is stated as `1`, and compatibility is negotiated in the protocol version exchanged during setup.

## Ecosystem Position

ACP overlaps with A2A and AG-UI only at a high level; each owns a different edge. A2A connects agents to other agents, AG-UI connects an agent to an application's user interface, and ACP connects an editor to a coding agent. MCP is complementary: an ACP agent can still call MCP servers for tools. The closest non-catalog comparison is an editor-specific plugin API, which ACP replaces with an open schema and published release artefacts. It is not a model API and does not compete with LangGraph or Google ADK as an agent building framework.

## Getting Started

```bash
# Rust runtime for an ACP client or agent
cargo add agent-client-protocol
# Lower-level wire types and schema helpers
cargo add agent-client-protocol-schema
```

Use the documentation at agentclientprotocol.com to choose the client or agent side, and generate bindings from the versioned JSON Schema release if you are not implementing in Rust. Test the initialise/version handshake first, then add session and file-edit flows.

## Key Use Cases

1. **Multi-agent editor**: let one IDE host several coding agents through a single session lifecycle and permission model instead of integrating each agent separately.
2. **Coding-agent distribution**: expose a terminal or hosted coding agent through an ACP server so editors can discover and run it without a proprietary extension.
3. **SDK and tooling generation**: consume the versioned JSON Schema artefacts to generate clients, validators or test fixtures in another language.

## Strengths

- Rust crates provide both a low-level schema model and a higher-level client/agent runtime.
- Versioned JSON Schema files are attached to releases, giving SDK authors a stable generation input.
- The protocol keeps editor UI and agent implementation separate, so either side can be replaced independently.
- Wire compatibility is versioned separately from Rust API releases, which clarifies what needs to match across implementations.

## Limitations

- The published crates are Rust-specific; other language bindings depend on separate projects or code generation from the schema.
- The distinction between crate version, schema release and protocol version is powerful but easy to misread during upgrades, so pin all three in integration tests.
- ACP covers editor-agent messages, not agent planning, model routing or durable task storage; those remain the agent's responsibility.
- This entry did not run an ACP client or agent, and the project and wider integration ecosystem are still maturing.

## Relation to the Arsenal

ACP is a framework-phase peer of A2A Protocol and AG-UI in the interoperability layer. Use ACP for editor-to-coding-agent sessions, A2A for delegation across agent systems, and AG-UI for app-facing event streams. For tools, an ACP agent can combine ACP with MCP Python, TypeScript or Go SDK entries rather than replacing them.

## Resources

- [GitHub repository](https://github.com/agentclientprotocol/agent-client-protocol)
- [Agent Client Protocol documentation](https://agentclientprotocol.com)
- [Versioned JSON Schema directory](https://github.com/agentclientprotocol/agent-client-protocol/tree/main/schema)
