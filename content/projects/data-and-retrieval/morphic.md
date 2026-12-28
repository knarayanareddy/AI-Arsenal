---
id: morphic
name: Morphic
version_tracked: null
artifact_type: platform
category: rag
subcategory: platforms
description: "Open-source AI answer engine with a generative UI, streamed cited answers and pluggable search and model providers"
github_url: "https://github.com/miurla/morphic"
license: Apache-2.0
primary_language: TypeScript
org_or_maintainer: miurla
tags: [rag, retrieval, streaming, self-hosted]
maturity: beta
cost_model: open-source
github_stars: 9447
github_stars_last_30d: 7
trending_score: 31
last_commit: "2026-12-28"
docs_url: "https://github.com/miurla/morphic/tree/main/docs"
demo_url: null
paper_url: null
paper_id: null
phase: data-and-retrieval
domain: [language]
relation_to_stack: [deploy-as-is, fork-and-adapt]
health_signals: [community-driven, actively-maintained]
ecosystem_role:
  - "Generative-UI answer engine that streams cited answers and rich components over pluggable search providers"
best_for:
  - "You want a self-hostable answer engine whose responses can render rich components from a streamed JSON spec, not only Markdown"
  - "You need to switch between search backends such as Tavily, SearxNG, Brave and Exa and between model providers"
  - "You want Docker Compose to start Morphic with PostgreSQL, Redis and SearxNG together for local evaluation"
avoid_if:
  - "You need a simple CLI or pure API with no UI; Morphic is a Next.js application with database, auth and streaming UI concerns"
  - "You cannot supply at least one model provider key and the optional search-provider keys you select"
  - "You need enterprise access controls, connectors and audit reports out of the box"
upstream_dependencies: []
downstream_consumers: []
alternatives: [open-webui]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against miurla/morphic README, docs and metadata (9,440 stars; push 2026-12-26). Independent: PromptQuorum review (https://www.promptquorum.com/power-local-llm/morphic-review); confirms self-hosted cited search and setup; no hands-on run."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

Morphic is an open-source AI-powered search engine with a generative UI. It returns grounded, cited answers and can stream a JSON specification that renders rich inline components such as source-credited images, grids and headings instead of plain Markdown. It is a Next.js application with Docker deployment, pluggable search and model providers and optional authentication and chat history.

## Why it's in the Arsenal

Morphic is a useful reference for the interface layer of a RAG answer engine. Most open-source search apps stop at Markdown text; Morphic streams structured UI from the model response and credits sources inside those components. It also keeps search providers and model providers behind configuration, making it a practical testbed for comparing Tavily, SearxNG, Brave or Exa without rewriting the application.

## Architecture

The application is built with TypeScript and Next.js. A chat request selects a search mode (Quick or Adaptive), a model provider and a search provider, performs retrieval, then streams a grounded response and optional generative-UI specification to the browser. Model providers include OpenAI, Anthropic, Google, Ollama, Vercel AI Gateway and OpenAI-compatible endpoints; search providers include Tavily, SearxNG, Brave and Exa. A model selector detects available providers dynamically.

Persistence and supporting services are part of the Compose stack: PostgreSQL stores chat history, Redis supports caching or rate limiting, and SearxNG is included so Docker Compose does not require a separate search API key. The README also lists shareable result URLs, file uploads, guest mode, built-in Better Auth accounts or Supabase Auth, and Docker images from GHCR. Local development uses Bun. The `docs` directory covers configuration, Docker deployment and provider setup.

## Ecosystem Position

Morphic competes with Vane, Scira and Open WebUI, and overlaps with other generative search interfaces. Compared with Vane, Morphic emphasizes generative UI components and multiple search-provider choices, while Vane emphasizes privacy-first SearxNG search and local models. Compared with Scira, Morphic is a smaller application with fewer specialised modes and tools, but it is easier to read as a Next.js reference. Compared with Open WebUI, it is an answer engine rather than a general local chat workspace. It is not an enterprise knowledge platform or an agent orchestration system.

## Getting Started

The README recommends Docker with an image from GHCR. Clone the repository, copy `.env.local.example` to `.env.local`, set at least one model provider key such as `OPENAI_API_KEY`, and start the Compose stack. That starts PostgreSQL, Redis, SearxNG and Morphic; open port 3000 and choose a model. For local development, install with Bun and configure search and model keys as described in the configuration docs.

```bash
git clone https://github.com/miurla/morphic.git
cd morphic
cp .env.local.example .env.local
# Set at least one model provider key, then:
docker compose up -d
```

## Key Use Cases

1. **Cited general research**: ask a question in Quick or Adaptive mode and inspect source-credited answers and rich components.
2. **Search-provider comparison**: switch between SearxNG, Tavily, Brave and Exa on the same questions to compare coverage and cost.
3. **Generative-UI prototyping**: study or extend the streamed JSON specification that renders non-Markdown response components.

## Strengths

- Generative UI turns source images, grids and other results into rich components with citations.
- Pluggable search and model providers let teams swap vendors without changing the interface.
- Docker Compose bundles PostgreSQL, Redis and SearxNG for a complete local evaluation.
- Apache-2.0 license and an actively maintained TypeScript codebase.

## Limitations

- Full functionality needs PostgreSQL and Redis, so it is more infrastructure than a single-process search wrapper.
- Hosted search and model providers add API keys, cost and data-sharing considerations; Ollama and SearxNG can reduce that but need local capacity.
- Generative UI components are more complex to test and style than plain text, and model output can produce malformed or unexpected specs.
- Authentication, history and file uploads are optional features that depend on additional configuration (Better Auth or Supabase Auth).
- No independent evaluation of answer quality, citation accuracy or latency was verified for this entry.

## Relation to the Arsenal

Morphic belongs in data-and-retrieval near Vane, Scira and Open WebUI. It is a reference for streamed generative UI over a search-and-summarize pipeline. Pair it with retrieval evaluation entries and provider-specific tools when comparing search backends or measuring citation quality.

## Resources

- [Documentation](https://github.com/miurla/morphic/tree/main/docs)
- [Docker guide](https://github.com/miurla/morphic/blob/main/docs/DOCKER.md)
- [GitHub repository](https://github.com/miurla/morphic)
