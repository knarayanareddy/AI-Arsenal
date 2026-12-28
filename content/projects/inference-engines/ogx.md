---
id: ogx
name: OGX (Open GenAI Stack)
version_tracked: null
artifact_type: platform
category: llms
subcategory: platforms
description: "Open-source agentic API server, formerly Llama Stack, with OpenAI, Anthropic, and Google GenAI-compatible endpoints and pluggable model providers"
github_url: "https://github.com/ogx-ai/ogx"
license: MIT
primary_language: Python
org_or_maintainer: ogx-ai
tags: [llm, inference, routing, tool-use, self-hosted, rag]
maturity: beta
cost_model: open-source
github_stars: 8483
github_stars_last_30d: 1
trending_score: 30
last_commit: "2026-12-28"
docs_url: "https://ogx-ai.github.io/docs"
demo_url: null
paper_url: null
paper_id: null
phase: inference-engine
domain: [language, general-purpose]
relation_to_stack: [deploy-as-is, build-on-top]
health_signals: [actively-maintained, org-backed, community-driven]
ecosystem_role:
  - "A model-agnostic API server that standardises OpenAI, Anthropic, and Google GenAI interfaces over local runners, vLLM, or hosted providers, with built-in RAG and tool orchestration."
best_for:
  - "You want one self-hosted endpoint that lets applications switch between Ollama, vLLM, and hosted models without changing client code."
  - "You need OpenAI-compatible chat, embeddings, files, vector stores, batches, and server-side tool or MCP orchestration in one server."
  - "You want Anthropic Messages or Google GenAI SDK clients to reach the same model pool through one deployment."
avoid_if:
  - "You only need a thin provider proxy with no vector store, files, or agentic orchestration; LiteLLM is a smaller layer."
  - "You require a stable long-term API name and package identity; the project recently renamed from Llama Stack to OGX and is still evolving."
  - "You need a single-node embedded runtime with no Python server; a direct client to vLLM, Ollama, or llama.cpp is simpler."
upstream_dependencies: []
downstream_consumers: []
alternatives: [litellm, vllm-production-stack, localai]
integrates_with: [ollama, vllm]
corresponding_tool_entry: null
added_date: "2026-12-26"
added_by: repo-maintainer
buzz_sources: []
featured: false
status: active
enrichment_status: reviewed
last_reviewed: '2026-12-26'
reviewed_by: ai-assisted
enrichment_notes: "Reviewed 2026-12-26. Official repo/docs (MIT; 8,482 stars; pushed 2026-12-26) and InferenceWeekly analysis (https://inferenceweekly.com/news/ogx-formerly-llama-stack-inside-the-open-source-agentic-api-server-that-swaps-models-without-rewriting-code). Confirms Llama Stack rename, OpenAI-compatible agent server, provider model and multi-SDK support. No server run."
---

## Overview

OGX, formerly Llama Stack, is an open-source API server for AI applications. It exposes OpenAI-compatible chat, completion, embedding, file, vector-store, and batch endpoints, plus native Anthropic Messages and Google GenAI SDK interfaces, and adds a Responses API with server-side tool calling, MCP integration, and file search. The README states that the project changed its name and mission from Llama Stack to a model-agnostic, multi-SDK stack.

## Why it's in the Arsenal

Teams that start with one model provider often end up with application code tied to that provider's SDK and a separate RAG service beside it. OGX proposes one self-hosted control point: keep client code on standard APIs, swap the model backend through provider plugins, and use the same server for vector stores, batches, and agentic orchestration. It is broader than a gateway and narrower than a custom platform, so it is valuable to compare directly with LiteLLM and LocalAI before choosing a deployment shape.

## Architecture

OGX is a Python server with a pluggable provider layer. The same deployment can route to local runners such as Ollama, to production engines such as vLLM, or to managed provider APIs while presenting the same `/v1` endpoints. The server implements OpenAI chat/completions and embeddings, a Responses API with tool calling, MCP server integration, and file search, vector-store and file APIs, a batches endpoint, and versioned skill bundles under `/v1alpha/skills`. Official Python and TypeScript client SDKs wrap the API. Because providers are selected from environment configuration, the server can auto-detect available backends at startup.

## Ecosystem Position

OGX overlaps with [LiteLLM](../../tools/serving-and-deployment/litellm.md), which focuses on provider routing and an OpenAI-compatible proxy, and with [LocalAI](./localai.md), which bundles local backends and an OpenAI-compatible server. OGX adds a richer application surface, including vector stores, files, batches, skills, and a Responses API, so it compares more with a small internal AI platform than with a pure proxy. It complements [vLLM](./vllm.md) and [Ollama](./ollama.md) as a front-end layer and is an alternative to wiring separate RAG and agent services around them. It is not a serving engine itself; it still depends on a backend to run model weights.

## Getting Started

The README publishes a one-line installer and a `uv` path. Start the server, which auto-detects providers from the environment, then point any OpenAI, Anthropic, or Google GenAI client at `http://localhost:8321/v1`:

```bash
curl -LsSf https://github.com/ogx-ai/ogx/raw/main/scripts/install.sh | bash
# or: uv pip install ogx
uv run ogx go
```

Use the official quick-start guide to connect a specific provider and configure API keys or local endpoints.

## Key Use Cases

1. **Model portability**: keep application calls on OpenAI-compatible endpoints while switching the backend between a local Ollama model and a vLLM deployment.
2. **Self-hosted RAG without a second service**: use file, vector-store, and built-in file-search endpoints for small document collections.
3. **Multi-SDK compatibility**: serve Anthropic and Google GenAI clients from the same pool of models while migrating application code.
4. **Agentic orchestration**: use the Responses API with MCP server integration and versioned skill bundles for tool-using applications.

## Strengths

- Covers chat, embeddings, files, vector stores, batches, and a Responses API in one open-source server rather than requiring a chain of separate products.
- Provider abstraction lets the same API sit in front of local runners, vLLM, and hosted models.
- Native Anthropic and Google GenAI endpoints reduce client rewrites for teams using more than one SDK.
- MIT license, active repository, official client SDKs, and a documented quick-start and provider matrix.

## Limitations

- The project recently renamed from Llama Stack to OGX; package names, repository URLs, and documentation moved, so older guides and scripts need checking.
- It is an API and orchestration server, not a high-throughput model runtime; latency and GPU efficiency still depend on the configured backend.
- Built-in RAG, vector-store, and skill features add state and storage concerns that must be operated, backed up, and secured.
- Compatibility across three SDK families and many providers creates a broad test matrix; provider-specific behavior can differ even when the endpoint shape matches.
- The repository is active but young under the OGX name; pin versions and load-test before putting it on a critical path.

## Relation to the Arsenal

OGX is the provider-agnostic server layer above engines such as [vLLM](./vllm.md), [Ollama](./ollama.md), and [LocalAI](./localai.md). Compare it with [LiteLLM](../../tools/serving-and-deployment/litellm.md) for thin routing, and with [vLLM Production Stack](./vllm-production-stack.md) for cluster-level deployment. For a vector database beneath a custom RAG build, see the data-and-retrieval projects.

## Resources

- [GitHub repository](https://github.com/ogx-ai/ogx)
- [OGX documentation](https://ogx-ai.github.io/docs)
- [Quick start](https://ogx-ai.github.io/docs/getting_started/quickstart)
- [OpenAI API compatibility](https://ogx-ai.github.io/docs/api-openai)
- [From Llama Stack to OGX announcement](https://ogx-ai.github.io/blog/from-llama-stack-to-ogx)

---
*Last reviewed: 2026-12-26 by @repo-maintainer; source documents fetched 2026-12-26.*
