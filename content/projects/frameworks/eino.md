---
id: eino
name: Eino
version_tracked: null
artifact_type: framework
category: agents
subcategory: agent-frameworks
description: "Go LLM application framework with typed components, graph composition, streaming and interrupt handling for agents"
github_url: "https://github.com/cloudwego/eino"
license: Apache-2.0
primary_language: Go
org_or_maintainer: "CloudWeGo (ByteDance)"
tags: [agents, llm, orchestration, graphs, streaming, tool-use]
maturity: beta
cost_model: open-source
github_stars: 13963
github_stars_last_30d: 12
trending_score: 31
last_commit: "2026-12-14"
docs_url: "https://www.cloudwego.io/docs/eino/"
demo_url: null
paper_url: null
paper_id: null
phase: framework
domain: [language, general-purpose]
relation_to_stack: [build-on-top]
health_signals: [actively-maintained, org-backed, community-driven]
ecosystem_role:
  - "Go-native LLM application framework from CloudWeGo with typed components and composable graph workflows"
best_for:
  - "Your production services are written in Go and you want typed ChatModel, Tool and Retriever components without adding a Python sidecar."
  - "You need explicit graph composition with streaming callbacks and interrupt/resume handling for long-running agent flows."
avoid_if:
  - "Your team standardises on Python and needs the largest catalogue of prebuilt framework integrations rather than a Go runtime."
  - "You want a no-code builder or a hosted agent cloud; Eino is a code-first library you wire into your own service."
upstream_dependencies: []
downstream_consumers: []
alternatives: [langgraph, google-adk, langchaingo]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: README/docs (13,951 stars, pushed 2026-12-14, Apache-2.0, Go). Independent: QubitTool architecture review (https://qubittool.com/blog/eino-framework-overview-why-go-for-ai) confirms typed graph composition, the eino-ext split and pre-v1 version pinning. No build test."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

Eino is an LLM application framework maintained by CloudWeGo for Go services. It provides reusable components such as ChatModel, Tool, Retriever and ChatTemplate, a composition layer for graph and chain workflows, and an agent development kit with streaming, callback aspects and interrupt/resume support. The project states that it draws on LangChain and Google ADK while following Go conventions.

## Why it's in the Arsenal

Go teams often run their API and worker tiers in Go but still have to reach for Python when they add an LLM workflow. Eino offers a typed Go-native layer for those services, with an official component repository (`eino-ext`) for provider adapters. It fills the Go orchestration gap beside Python-first frameworks in the catalog.

## Architecture

The framework separates small interfaces (ChatModel, Tool, Retriever, ChatTemplate, Document Loader and Transformer) from the composition layer. Developers connect nodes as graphs or chains; each node receives typed input and returns typed output, with stream processing handled across node boundaries. The agent development kit adds `ChatModelAgent`, `DeepAgent` and `Runner` abstractions, while callback aspects hook into lifecycle events for logging, tracing or metrics. An interrupt/resume mechanism lets a workflow pause for external input and continue from saved state. Provider implementations are maintained as separate modules in `eino-ext`, so a core upgrade does not pin every model integration to one version.

## Ecosystem Position

Eino competes with LangGraph and Google ADK for graph-based agent orchestration, and with LangChainGo for Go teams seeking LangChain-style abstractions. LangGraph has a deeper Python integration ecosystem; LangChainGo mirrors LangChain concepts more directly, whereas Eino is designed around Go conventions and CloudWeGo's own component set. It works alongside the MCP Go SDK and HTTP model APIs rather than replacing them: those handle protocol transport, while Eino organises retries, tools and state across steps.

## Getting Started

```bash
go get github.com/cloudwego/eino@latest
# Provider adapters and official components live in github.com/cloudwego/eino-ext
```

The README's quick start wires an OpenAI-compatible ChatModel through `eino-ext`, wraps it in `adk.NewChatModelAgent`, and runs queries with `adk.NewRunner`. Start with a single-node agent, add a tool node, then introduce graph branches once the state shape is settled.

## Key Use Cases

1. **Go API with an internal assistant**: add a tool-calling agent to an existing HTTP service without introducing Python or a separate model gateway.
2. **Streaming document workflow**: compose a retriever, prompt template and model node so partial deltas reach the client while the graph continues to run.
3. **Approval-aware automation**: pause a graph with interrupt/resume when an action needs operator approval, then resume the same workflow after the decision arrives.

## Strengths

- Interfaces are explicitly typed in Go, so component contracts are checked by the compiler before any prompt is sent.
- The graph composition layer keeps branching and streaming logic separate from model-provider code.
- CloudWeGo maintains a substantial companion component set, reducing the need to write provider adapters from scratch.
- Callback aspects give operators one place to attach tracing and metrics around every node.

## Limitations

- The Go ecosystem has fewer ready-made integrations and community examples than Python, and some provider features arrive in `eino-ext` after the upstream API changes.
- Graph wiring is explicit: simple single-call scripts carry more ceremony than calling a model SDK directly.
- Node and adapter versions must be tracked together; this entry did not run a build against the current release, and the recorded maturity is beta.
- Interrupt/resume depends on where state is stored in your service; the framework provides hooks, not a managed durable store.

## Relation to the Arsenal

Eino is a framework-phase entry alongside LangGraph, Google ADK and LangChainGo. Choose it when the calling service is written in Go; choose LangGraph or Google ADK when the team's runtime and integration needs centre on Python. It complements rather than replaces protocol libraries such as the MCP Go SDK.

## Resources

- [GitHub repository](https://github.com/cloudwego/eino)
- [Eino documentation](https://www.cloudwego.io/docs/eino/)
- [CloudWeGo component repository](https://github.com/cloudwego/eino-ext)
