---
id: quivr
name: Quivr
version_tracked: null
artifact_type: platform
category: rag
subcategory: document-processing
description: "Open-source content-stream engine that ingests documents and images into searchable storage and triggers alerts on new matches"
github_url: "https://github.com/The-Vibe-Company/quivr"
license: MIT
primary_language: Go
org_or_maintainer: The Vibe Company
tags: [rag, retrieval, self-hosted, data, multimodal]
maturity: beta
cost_model: open-source
github_stars: 39727
github_stars_last_30d: 0
trending_score: 30
last_commit: "2026-12-28"
docs_url: "https://docs.quivr.thevibecompany.co"
demo_url: null
paper_url: null
paper_id: null
phase: data-and-retrieval
domain: [language, multimodal]
relation_to_stack: [deploy-as-is, fork-and-adapt]
health_signals: [org-backed, community-driven, actively-maintained]
ecosystem_role:
  - "Self-hosted ingestion and retrieval engine that turns continuous content streams into search and alerts"
best_for:
  - "You have a continuous stream of articles, documents or images and want them ingested, searchable and checked against alert rules"
  - "You want to self-host the engine and extend parsing, preparation or alert checks through plugins"
  - "You need a service that separates on-demand search from alerts that run as new content becomes searchable"
avoid_if:
  - "You need a ready-made chat UI over your documents; Quivr exposes an engine and HTTP API rather than a full end-user assistant"
  - "You develop on Windows natively or cannot run Docker Compose with the Go and Python toolchains"
  - "You want a managed zero-operations service with an SLA"
upstream_dependencies: []
downstream_consumers: []
alternatives: [ragflow, onyx, anything-llm]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: 'Reviewed 2026-12-26 against official README/docs and independent PromptQuorum review (https://www.promptquorum.com/power-local-llm/quivr-self-hosted-knowledge-assistant-review), which confirms V2 is a Go search-and-alerts engine rather than a chat app. Repo metadata: 39,728 stars, MIT, push 2026-12-21.'
added_date: "2026-12-26"
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

Quivr is an open-source engine that turns incoming documents and images into search and alerts. Content arrives through an HTTP API or a connected source; plugins read file formats, prepare content for search and check new documents against alert rules. Searching runs when asked, while alerts evaluate new content as it becomes searchable.

## Why it's in the Arsenal

Most RAG projects are chat interfaces or libraries for a single query path. Quivr is organized around a different job: continuous ingestion with monitoring. That makes it relevant to teams building a feed, watchlist or knowledge pipeline where the arrival of new content should trigger a check, not wait for a user to ask. The plugin boundary for parsing, preparation and alert rules also gives it a clear extension model.

## Architecture

The README describes a service-oriented engine. Content enters via the HTTP API or a connector; plugins handle file formats, transform content for search and evaluate alert rules. Search is request-driven, while alerts run against newly searchable documents. The local stack requires Docker with Compose v2, the Go toolchain version declared in go.mod, and Python 3.12 with a virtual environment; the docs cover operators, plugins, configuration and API fields.

This is a substantial rewrite from the older Quivr chat-over-files product: the current repository is an engine plus plugin system, not a document-chat frontend. The README's launch instructions use a local checkout with `make dev` and print environment variables, then point to the hosted docs for published images and cloud deployment. The stack includes an embedding container, and macOS users need x86-64 emulation enabled for that container. Because the engine, API and plugin boundaries are documented separately, teams can swap parsing or alert plugins without changing the ingestion entry point.

## Ecosystem Position

Quivr competes with RAGFlow, Onyx and AnythingLLM, but its boundary is narrower. RAGFlow is a full RAG engine with retrieval features, while Quivr focuses on streams, search and alert rules. Onyx bundles enterprise connectors and a chat assistant; Quivr provides the ingestion and search service that such an application could call. AnythingLLM is a local RAG workspace for end users, whereas Quivr exposes an engine and API for developers. It is not a general-purpose chatbot and does not replace a workflow orchestrator.

## Getting Started

The README's local path clones the repository and runs `make dev`; the printed environment variables configure the client. The project supports Linux x86-64 and macOS on Apple Silicon for local checkout, and requires Docker Compose v2. Use the docs to add content, connect a source and define an alert topic; `make down` stops the stack while keeping data.

```bash
git clone https://github.com/The-Vibe-Company/quivr.git
cd quivr
make dev
eval "$(make -s env)"
```

## Key Use Cases

1. **Topic monitoring**: ingest a stream of articles and run alert rules over new content as it becomes searchable.
2. **Self-hosted document and image search**: send files through the HTTP API and retrieve passages from an operator-controlled engine.
3. **Plugin-based ingestion**: add a parser or preparation step for a document format without replacing the core service.

## Strengths

- Separates request-time search from arrival-time alerts, which matches monitoring and watchlist workloads.
- Plugin points cover parsing, search preparation and alert checks, so the ingestion pipeline is extensible.
- Self-hosted Go and Python stack with Docker Compose and published deployment docs.
- MIT license and active development (push on 2026-12-21).

## Limitations

- The current repository is an engine and API, not the chat UI many older Quivr references describe; check the docs before assuming a drop-in chatbot.
- Local checkout is limited to Linux x86-64 and macOS on Apple Silicon, with extra emulation needed on macOS for the embedding container.
- Running Go, Python, Docker and an embedding service is more operational work than a single library.
- Alert rules and plugin behavior need testing against your own content; no independent benchmark or production case study was verified for this entry.
- Rapid positioning changes at the company may affect the API or product boundary; pin a commit or image tag.

## Relation to the Arsenal

Quivr sits in data-and-retrieval near RAGFlow, Onyx and AnythingLLM. Use it as a reference for event-driven ingestion and alert rules rather than static document chat. Pair it with a frontend assistant or agent system when users need a conversational layer, and with observability entries when alert rules drive external notifications.

## Resources

- [Documentation](https://docs.quivr.thevibecompany.co)
- [Get started guide](https://docs.quivr.thevibecompany.co/get-started/launch-quivr)
- [Plugin documentation](https://docs.quivr.thevibecompany.co/plugins/index)
- [GitHub repository](https://github.com/The-Vibe-Company/quivr)
