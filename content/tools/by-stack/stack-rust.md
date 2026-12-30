---
id: "stack-rust"
title: "Tools by Stack — Rust"
entry_type: "guide"
section: "tools"
description: "Tools in the Arsenal filtered by Stack facet Rust, with an auto-generated routing table that keeps this page current"
tags:
  - llm
  - data
added_date: "2026-07-07"
last_reviewed: "2026-12-27"
added_by: "maintainer"
status: "active"
---

## Overview

The shortlist for a Rust codebase, filtered to what avoids a Python runtime in the process. The defining trade is binary size and startup against the loss of an ecosystem you would otherwise reuse for free, plus the fact that an absent Rust implementation means a port rather than an install.

## Why It's in the Arsenal

Not running a Python interpreter in the process is the reason to choose Rust here, and it is a real operational benefit: smaller binaries, faster starts, no second runtime to patch. Grouping by stack makes the corresponding cost visible too, which is that an absent Rust implementation is a port you own.

## Key Features

- Every entry avoids a Python runtime in the process, which is the defining argument for this stack.
- Backend feature flags are named, since a CUDA or Metal build is a different artefact from a CPU build.
- Where no Rust implementation exists, that is stated as a port you would own rather than an install.

## Architecture / How It Works

Each entry records its backend feature flags and whether it is a crate or a service, because in Rust those determine what you link and what you operate. The page is generated from the stack facet, and the build detail lives in the tool entry where it can be specific to the project.

## Getting Started

Pick a tool from the table below and validate it with a small proof of concept before adoption.

## Use Cases

1. **Scenario**: you are embedding inference or ML-adjacent work in a Rust service and need options that do not require a Python runtime.
2. **Scenario**: you are choosing between a Rust crate and a sidecar service and want the operational difference for a compiled binary.
3. **Scenario**: you are targeting an edge or WASM runtime and need to know which options compile for that target.

## Strengths

- Filters to what avoids a Python runtime, which is the defining constraint for this stack in an ML context.
- Makes backend feature flags visible, since a CUDA build and a CPU build are different artefacts.
- Acknowledges that absence of a Rust implementation means a port rather than an install.

## Limitations / When NOT to Use

- Rust removes the Python runtime from the process, which is the whole argument, and also removes the Python ecosystem you would otherwise reuse for free.
- Compile-time feature flags select the backend, so a CUDA or Metal build is a different artefact from a CPU build and the difference is invisible until link time.
- Ecosystem coverage is the constraint: an option with no Rust implementation means a port, not an install.

## Integration Patterns

- Link a Rust-native option here from inference-engine and edge entries, where removing the Python runtime is the deciding argument.
- When a crate's feature flags change, check the deployment guidance in every entry that depends on it.

## Resources

- Linked tool entries in the table below carry the authoritative detail

## Buzz & Reception

This page is a maintained routing surface; the tool table below is auto-refreshed and is not a popularity ranking.

<!-- AUTO-GENERATED TOOL TABLE BELOW — do not edit -->
| Tool | Phase | Jobs | Cost model | Free tier | Self-hostable | Open source | Stack | Verdict |
|---|---|---|---|---|---|---|---|---|
| [agentgateway](../serving-and-deployment/agentgateway.md) | serving and deployment | production-serving, deployment | freemium | Yes | Yes | Yes | rust | recommended |
| [AI Engineering From Scratch](../dx-and-tooling/ai-engineering-from-scratch.md) | dx and tooling | prototyping | open-source | Yes | Yes | Yes | python, rust, typescript | recommended |
| [ante](../orchestration/ante.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | rust | recommended |
| [Code2Prompt](../dx-and-tooling/code2prompt.md) | dx and tooling | prototyping | open-source | Yes | Yes | Yes | rust, python | solid-choice |
| [CubeSandbox](../serving-and-deployment/cubesandbox.md) | serving and deployment | deployment, security-and-guardrails | open-source | Yes | Yes | Yes | rust | watching |
| [DocVortex](../data-ingestion/docvortex.md) | data ingestion | web-scraping, structured-output | open-source | Yes | Yes | Yes | python, rust | solid-choice |
| [frugl](../model-layer/frugl.md) | model layer | fine-tuning | open-source | Yes | Yes | Yes | rust | watching |
| [Goose](../dx-and-tooling/goose.md) | dx and tooling | prototyping, orchestration | open-source | Yes | Yes | Yes | rust | recommended |
| [InferGround](../serving-and-deployment/inferground.md) | serving and deployment | production-serving | open-source | Yes | Yes | Yes | rust, cpp | solid-choice |
| [Infinity Embedding Server](../serving-and-deployment/infinity-embedding-server.md) | serving and deployment | production-serving, vector-search | open-source | Yes | Yes | Yes | rust, python | solid-choice |
| [Isolyn](../serving-and-deployment/isolyn.md) | serving and deployment | deployment, security-and-guardrails | open-source | Yes | Yes | Yes | rust | watching |
| [Jan](../dx-and-tooling/jan.md) | dx and tooling | prototyping | open-source | Yes | Yes | Yes | typescript, rust | solid-choice |
| [Konyok](../serving-and-deployment/konyok.md) | serving and deployment | production-serving, prototyping | open-source | Yes | Yes | Yes | rust | watching |
| [llmfit](../model-layer/llmfit.md) | model layer | fine-tuning | open-source | Yes | Yes | Yes | rust | recommended |
| [LoRAX](../serving-and-deployment/lorax.md) | serving and deployment | production-serving | open-source | Yes | Yes | Yes | python, rust | use-with-caution |
| [MCP Console](../data-ingestion/mcp-console.md) | data ingestion | data-labeling, prototyping | open-source | Yes | Yes | Yes | rust | watching |
| [Meilisearch](../data-ingestion/meilisearch.md) | data ingestion | vector-search | freemium | Yes | Yes | Yes | rust | recommended |
| [Mesh-LLM](../serving-and-deployment/mesh-llm.md) | serving and deployment | deployment | open-source | Yes | Yes | Yes | rust | watching |
| [Miser](../serving-and-deployment/miser.md) | serving and deployment | production-serving | open-source | Yes | Yes | Yes | rust | watching |
| [Extend OfficeKit](../data-ingestion/officekit.md) | data ingestion | web-scraping, structured-output | freemium | Yes | Yes | Yes | typescript, rust, python | watching |
| [OpenAI Codex CLI](../dx-and-tooling/openai-codex-cli.md) | dx and tooling | prototyping | usage-based | No | No | Yes | rust | recommended |
| [PromptPro](../dx-and-tooling/promptpro.md) | dx and tooling | prompt-management | open-source | Yes | Yes | Yes | typescript, rust | watching |
| [QuCelerate AI Gateway](../serving-and-deployment/qucelerate-ai-gateway.md) | serving and deployment | production-serving, deployment | open-source | Yes | Yes | Yes | rust | watching |
| [Restate](../orchestration/restate.md) | orchestration | orchestration, deployment | freemium | Yes | Yes | No | rust, typescript, java | solid-choice |
| [rtk](../dx-and-tooling/rtk.md) | dx and tooling | prototyping | open-source | Yes | Yes | Yes | rust | recommended |
| [Screenpipe](../data-ingestion/screenpipe.md) | data ingestion | memory-management | open-source | Yes | Yes | Yes | rust | solid-choice |
| [serviette](../orchestration/serviette.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | python, rust | recommended |
| [Tabby](../dx-and-tooling/tabby-ml.md) | dx and tooling | prototyping | open-source | Yes | Yes | Yes | rust | solid-choice |
| [Text Embeddings Inference (TEI)](../serving-and-deployment/text-embeddings-inference.md) | serving and deployment | production-serving, vector-search | open-source | Yes | Yes | Yes | rust | recommended |
| [turbovec](../data-ingestion/turbovec.md) | data ingestion | vector-search | open-source | Yes | Yes | Yes | rust, python | solid-choice |
| [uzu](../serving-and-deployment/uzu.md) | serving and deployment | production-serving | open-source | Yes | Yes | Yes | rust, cpp | watching |
| [Valyu](../data-ingestion/valyu.md) | data ingestion | web-scraping | usage-based | Yes | No | No | python, typescript, go, rust | solid-choice |
| [Zed](../dx-and-tooling/zed.md) | dx and tooling | prototyping | freemium | Yes | Yes | Yes | rust | solid-choice |
| [zerogravity](../serving-and-deployment/zerogravity.md) | serving and deployment | production-serving | open-source | Yes | Yes | Yes | rust | watching |
| [zerostack](../dx-and-tooling/zerostack.md) | dx and tooling | orchestration | open-source | Yes | Yes | Yes | rust | watching |
