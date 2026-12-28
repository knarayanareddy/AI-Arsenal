---
id: langchaingo
name: LangChain Go
version_tracked: null
artifact_type: framework
category: agents
subcategory: frameworks
description: "Go port of LangChain providing composable LLM chains, agents, prompts, memory, tools and retrieval components"
github_url: "https://github.com/tmc/langchaingo"
license: MIT
primary_language: Go
org_or_maintainer: "tmc and contributors"
tags: [langchain, llm, agents, orchestration, rag, retrieval]
maturity: beta
cost_model: open-source
github_stars: 9836
github_stars_last_30d: 1
trending_score: 30
last_commit: "2026-12-20"
docs_url: "https://tmc.github.io/langchaingo/docs/"
demo_url: null
paper_url: null
paper_id: null
phase: framework
domain: [language, general-purpose, reasoning]
relation_to_stack: [build-on-top]
health_signals: [actively-maintained, community-driven]
ecosystem_role:
  - "Community-maintained Go implementation of LangChain abstractions for LLM applications, agents and retrieval"
best_for:
  - "You write Go services and want LangChain-style chains, prompt templates and retrieval components without running a Python process."
  - "You want to combine Go LLM clients with vector stores, document loaders, splitters and agents using one composable module set."
avoid_if:
  - "You need feature parity with the Python LangChain ecosystem or its newest integrations; a Go port may lag behind upstream releases."
  - "You prefer a framework designed around Go idioms and CloudWeGo's typed component ecosystem rather than a direct LangChain port; Eino is the comparable alternative."
upstream_dependencies: []
downstream_consumers: []
alternatives: [langchain, langchain4j, eino]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: README/docs (9,835 stars, pushed 2026-12-20, MIT, Go). Independent: Go blog RAG tutorial (https://go.dev/blog/llmpowered) confirms modular providers/vector-store interfaces and shorter integration code. No Go build or chain run tested; package coverage not audited one by one."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

LangChain Go is the Go-language implementation of LangChain. It brings the familiar building blocks of prompts, model wrappers, chains, agents, memory and retrieval into Go packages under the `github.com/tmc/langchaingo` module. The project is community maintained, with documentation on a GitHub Pages site and runnable examples in the repository.

## Why it's in the Arsenal

Go teams adopt cloud services, gateways and backend APIs for good reasons, but historically had to bridge to Python to use LangChain-style orchestration. LangChain Go provides a direct port with the same conceptual vocabulary, making it useful both to teams migrating from Python and to developers who want retrieval and prompt composition in a Go binary. It also gives the catalog a second Go framework to compare with Eino: one is a direct LangChain port, the other is designed around Go conventions.

## Architecture

The module groups components by LangChain concept: large language models and chat models, prompts and output parsers, chains, agents and tools, memory, embeddings, vector stores, document loaders and text splitters. Go interfaces compose these pieces; a chain or agent calls the underlying model and tools through those interfaces, while a retriever wraps a vector store plus embedding model. Because the components are ordinary Go packages, applications can import only the pieces they need rather than adopting a monolithic runtime. Provider integrations and vector-store backends live behind adapters, so adding a new model or store follows the same interface pattern as adding a chain.

## Ecosystem Position

LangChain Go overlaps with LangChain and LangChain4j as a language port of the same framework family, while Eino is the main Go-native alternative. Eino is backed by CloudWeGo and focuses on typed components and graph composition; LangChain Go follows LangChain terminology more closely, which helps teams already familiar with Python examples. It competes with calling provider SDKs directly when a prompt is simple, and it is complementary to MCP Go SDK and Eino when an application uses protocol servers or Go-native graphs for orchestration. The boundary is mainly language and ecosystem rather than a different theory of agents.

## Getting Started

```bash
go get github.com/tmc/langchaingo
```

```go
import (
    "github.com/tmc/langchaingo/llms"
    "github.com/tmc/langchaingo/prompts"
)

// See the examples directory and https://tmc.github.io/langchaingo/docs/
// for a complete chain or agent wired to a specific provider.
```

The repository examples are the fastest way to see provider setup; start with one prompt-plus-model chain before adding a vector store or tool-calling agent.

## Key Use Cases

1. **Go RAG endpoint**: load documents, split them, embed them into a vector store and answer queries inside one Go service.
2. **Prompt pipeline**: compose templates, output parsers and model calls without adding a Python sidecar to an existing Go API.
3. **Tool-using Go agent**: combine an LLM wrapper with Go tools and memory for internal automation tasks.
4. **LangChain migration**: reuse concepts and example patterns from Python-oriented documentation while implementing in Go.

## Strengths

- Offers a broad set of LangChain-style components under a single Go module.
- Familiar abstractions reduce migration friction for teams that already know LangChain from Python.
- Ordinary Go packages allow selective imports and composition with existing services.
- The repository includes examples and generated API documentation on pkg.go.dev.

## Limitations

- The project is community-maintained, not the upstream LangChain organisation, and feature coverage can lag Python releases.
- Component quality and API stability vary across provider and vector-store adapters; pin versions and test the exact integration you depend on.
- The abstraction layer can be heavier than calling a provider SDK directly for simple prompts, and debugging chains can require tracing through multiple packages.
- Recorded maturity is beta; this review did not compile a Go project or run any of the examples.

## Relation to the Arsenal

LangChain Go is a framework-phase entry alongside LangChain, LangChain4j and Eino. Choose it for a direct LangChain mental model in Go; choose Eino when Go-native typed components and CloudWeGo support matter more. For MCP tool servers or clients, pair either Go framework with MCP Go SDK rather than treating protocol SDKs as orchestration frameworks.

## Resources

- [GitHub repository](https://github.com/tmc/langchaingo)
- [LangChain Go documentation](https://tmc.github.io/langchaingo/docs/)
- [Go package reference](https://pkg.go.dev/github.com/tmc/langchaingo)
