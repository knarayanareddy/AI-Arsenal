---
id: "stack-go"
title: "Tools by Stack — Go"
entry_type: "guide"
section: "tools"
description: "Tools in the Arsenal filtered by Stack facet Go, with an auto-generated routing table that keeps this page current"
tags:
  - llm
  - data
added_date: "2026-07-07"
last_reviewed: "2026-12-27"
added_by: "maintainer"
status: "active"
---

## Overview

The shortlist for a Go service, filtered to what fits a compiled, statically typed build. The defining constraint is that the ML ecosystem in Go is thin, so the realistic architecture is a Go client to a purpose-built inference server rather than embedded inference.

## Why It's in the Arsenal

A compiled, statically typed service that cannot depend on Python has a realistic architecture available to it, and it is usually a client to a purpose-built server rather than embedded inference. Grouping by stack keeps that honest, rather than implying a Go-native model runtime exists for every workload.

## Key Features

- Every entry fits a compiled, statically typed service without adding a second language to the build.
- Streaming, retry and backoff behaviour is documented per entry, since it is what production actually depends on.
- Where the answer is a client to an inference server, that is stated rather than dressed up as an in-process option.

## Architecture / How It Works

Each entry records whether it runs in-process or behind an HTTP contract, which is the architectural decision a Go team is actually making. The page is generated from the stack facet, with the client semantics documented in the tool entry where the retry and streaming behaviour is specific.

## Getting Started

Pick a tool from the table below and validate it with a small proof of concept before adoption.

## Use Cases

1. **Scenario**: you are adding AI capability to a Go service and need to know what runs in-process versus what needs a sidecar.
2. **Scenario**: you are choosing a Go client library and need to know whether its streaming and retry behaviour is production-shaped.
3. **Scenario**: you are standardising on Go across a fleet and need tooling that does not introduce a second language into the build.

## Strengths

- Filters to what fits a compiled, statically typed service without introducing a second language into the build.
- Emphasises that the realistic Go pattern is a client to a purpose-built server, not embedded inference.
- Notes that interface-based clients ease swapping while also hiding behavioural differences between providers.

## Limitations / When NOT to Use

- Go's concurrency model suits streaming and fan-out well, so HTTP and SSE clients here tend to be the stronger option compared with a blocking client in another language.
- The ML ecosystem in Go is thinner than Python's, so the practical pattern is a Go service calling a purpose-built inference server rather than embedding a model.
- Interface-based clients make it easy to swap providers, which is useful, and also easy to hide a behavioural difference between them.

## Integration Patterns

- Link a Go client here from any entry whose documented integration path is an HTTP call from Go.
- When a provider's streaming semantics change, check the Go client entry specifically, since retry and backoff behaviour lives there.

## Resources

- Linked tool entries in the table below carry the authoritative detail

## Buzz & Reception

This page is a maintained routing surface; the tool table below is auto-refreshed and is not a popularity ranking.

<!-- AUTO-GENERATED TOOL TABLE BELOW — do not edit -->
| Tool | Phase | Jobs | Cost model | Free tier | Self-hostable | Open source | Stack | Verdict |
|---|---|---|---|---|---|---|---|---|
| [ADK for Go (Agent Development Kit)](../orchestration/adk-go.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | go | recommended |
| [Agent Router (formerly Envoy AI Gateway)](../serving-and-deployment/ai-gateway.md) | serving and deployment | production-serving, deployment | open-source | Yes | Yes | Yes | go | recommended |
| [AxonHub](../serving-and-deployment/axonhub.md) | serving and deployment | deployment | open-source | Yes | Yes | Yes | go | solid-choice |
| [Bifrost](../serving-and-deployment/bifrost.md) | serving and deployment | production-serving, deployment | freemium | Yes | Yes | Yes | go | solid-choice |
| [Cog (Replicate)](../serving-and-deployment/cog.md) | serving and deployment | deployment | open-source | Yes | Yes | Yes | python, go | solid-choice |
| [Crush](../dx-and-tooling/crush.md) | dx and tooling | prototyping | freemium | Yes | Yes | No | go | solid-choice |
| [CSGHub](../serving-and-deployment/csghub.md) | serving and deployment | production-serving | open-source | Yes | Yes | Yes | typescript, go, python | recommended |
| [Docker MCP Gateway](../serving-and-deployment/docker-mcp-gateway.md) | serving and deployment | deployment, production-serving | open-source | Yes | Yes | Yes | go | recommended |
| [E2B](../orchestration/e2b.md) | orchestration | orchestration | usage-based | Yes | Yes | Yes | typescript, python, go | recommended |
| [Ferro Labs Model Catalog](../model-layer/ferro-model-catalog.md) | model layer | model-registry | open-source | Yes | Yes | Yes | go | watching |
| [Gemini API](../model-layer/gemini-api.md) | model layer | production-serving, prototyping, structured-output | usage-based | Yes | No | No | python, typescript, java, go | recommended |
| [Firebase Genkit](../orchestration/genkit-tool.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | typescript, go, python | recommended |
| [Hatchet](../orchestration/hatchet.md) | orchestration | orchestration, deployment | freemium | Yes | Yes | Yes | go, python, typescript | solid-choice |
| [Inngest](../orchestration/inngest.md) | orchestration | orchestration, deployment | freemium | Yes | Yes | No | typescript, python, go | solid-choice |
| [KrakenD AI Gateway](../serving-and-deployment/krakend-ai-gateway.md) | serving and deployment | production-serving, deployment, orchestration | paid | No | Yes | No | go | solid-choice |
| [KServe](../serving-and-deployment/kserve.md) | serving and deployment | production-serving, deployment | open-source | Yes | Yes | Yes | go, python | solid-choice |
| [KubeAI](../serving-and-deployment/kubeai.md) | serving and deployment | deployment, production-serving | open-source | Yes | Yes | Yes | go | solid-choice |
| [Lamatic](../orchestration/lamatic.md) | orchestration | orchestration, prototyping | freemium | Yes | Yes | No | typescript, python, go | solid-choice |
| [llm-d](../serving-and-deployment/llm-d-tool.md) | serving and deployment | production-serving | open-source | Yes | Yes | Yes | python, go | recommended |
| [LocalAI](../serving-and-deployment/localai-tool.md) | serving and deployment | production-serving | open-source | Yes | Yes | Yes | go, cpp | recommended |
| [mcp-toolbox](../orchestration/mcp-toolbox.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | go | recommended |
| [Multica](../orchestration/multica.md) | orchestration | orchestration, monitoring | freemium | Yes | Yes | No | go | solid-choice |
| [Muxlio](../orchestration/muxlio.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | go, typescript | watching |
| [nvidia_gpu_exporter](../evaluation-and-observability/nvidia-gpu-exporter.md) | evaluation and observability | monitoring | open-source | Yes | Yes | Yes | go | recommended |
| [Obot](../serving-and-deployment/obot.md) | serving and deployment | deployment, orchestration, security-and-guardrails | freemium | Yes | Yes | Yes | go | solid-choice |
| [Partite Mesh](../orchestration/partite-mesh.md) | orchestration | orchestration, deployment | open-source | Yes | Yes | Yes | go | watching |
| [PingAlert Agent Guard](../evaluation-and-observability/pingalert-agent-guard.md) | evaluation and observability | security-and-guardrails, orchestration | open-source | Yes | Yes | Yes | go, python, typescript | watching |
| [Scuro](../serving-and-deployment/scuro.md) | serving and deployment | deployment, security-and-guardrails | open-source | Yes | Yes | Yes | go | watching |
| [semantic-router](../serving-and-deployment/semantic-router-tool.md) | serving and deployment | production-serving | open-source | Yes | Yes | Yes | go, python | recommended |
| [Temporal](../orchestration/temporal.md) | orchestration | orchestration | self-hostable | Yes | Yes | Yes | go, polyglot | recommended |
| [Testkube](../evaluation-and-observability/testkube.md) | evaluation and observability | evaluation, monitoring | freemium | Yes | Yes | Yes | go | solid-choice |
| [ToolHive](../serving-and-deployment/toolhive.md) | serving and deployment | security-and-guardrails, deployment | open-source | No | Yes | Yes | go | watching |
| [Tyk AI Gateway](../serving-and-deployment/tyk-ai-gateway.md) | serving and deployment | production-serving, deployment, orchestration | freemium | Yes | Yes | Yes | go | solid-choice |
| [Valyu](../data-ingestion/valyu.md) | data ingestion | web-scraping | usage-based | Yes | No | No | python, typescript, go, rust | solid-choice |
| [Windmill](../orchestration/windmill.md) | orchestration | orchestration, deployment | freemium | Yes | Yes | Yes | python, typescript, go | solid-choice |
