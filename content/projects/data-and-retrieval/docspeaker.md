---
id: docspeaker
name: DocSpeaker
version_tracked: null
artifact_type: platform
category: rag
subcategory: platforms
description: "Self-hosted enterprise RAG platform with modular LlamaIndex pipelines, LiteLLM routing, citations and configurable retrieval"
github_url: "https://github.com/stxnext/docspeaker"
license: Apache-2.0
primary_language: Python
org_or_maintainer: "STX Next"
tags: [rag, retrieval, self-hosted, local, multimodal, agents]
maturity: beta
cost_model: open-source
github_stars: 15
trending_score: 0
last_commit: "2026-12-10"
docs_url: "https://github.com/stxnext/docspeaker#readme"
demo_url: null
paper_url: null
paper_id: null
phase: data-and-retrieval
domain: [language, multimodal]
relation_to_stack: [deploy-as-is, fork-and-adapt]
health_signals: [actively-maintained, org-backed]
ecosystem_role:
  - "Enterprise RAG stack that exposes parsing, chunking, retrieval and generation as configurable per-collection strategies"
best_for:
  - "You need a self-hosted document assistant for internal manuals, procedures or contracts where each team gets separate collections and permissions."
  - "Your organisation wants to mix local Ollama models with external providers and choose retrieval strategy by collection rather than by rewriting application code."
avoid_if:
  - "You want a small embeddable retrieval library; DocSpeaker is a multi-service Docker platform with database, queue and model dependencies."
  - "You need a heavily adopted open-source project with many external contributors and release tags; DocSpeaker had 15 stars when reviewed."
upstream_dependencies: []
downstream_consumers: []
alternatives: [ragflow, onyx, anything-llm, fastgpt]
integrates_with: [llamaindex, ollama]
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: GitHub README/LICENSE, STX Next launch press release and blog (2026-12-10), services page and ungh metadata (15 stars; created 2026-12-10; pushed 2026-12-10). Apache-2.0/Python. No release tag and no deployment run."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

DocSpeaker is an open-source enterprise RAG platform released by STX Next on 2026-12-10 under Apache-2.0. It lets employees ask questions about internal documents and returns answers with citations to the source passages. The repository calls the architecture an Elastic RAG system: parsing, chunking, retrieval and generation are hot-swappable plugins configured per collection. It ships as a Docker Compose stack with a FastAPI backend, a React/Vite frontend, PGVector, PostgreSQL, Redis and optional LiteLLM or Ollama components. The repository was created and last pushed on the launch date.

## Why it's in the Arsenal

Enterprise RAG comparisons often stop at a single similarity search and an API wrapper. DocSpeaker exposes the choices that matter in production: different retrieval strategies per collection, local versus cloud model routing and an evaluation layer. Its public launch adds another self-hosted option to the catalog beside RAGFlow and Onyx, with an explicit emphasis on data control and source verification. The project is very new and externally unproven, so it is catalogued as a platform to evaluate rather than a default recommendation.

## Architecture

DocSpeaker is built on LlamaIndex and packages each pipeline stage as a configurable strategy. The README describes a Docker Compose stack with `sat-db-api` (FastAPI on port 8030) for ingestion and query, `sat-db-web` (React/Vite on port 3000), PGVector for embeddings, metadata PostgreSQL, Redis for the worker task queue, and a chat PostgreSQL plus Phoenix for evaluation and tracing. All model traffic goes through LiteLLM, with direct SDK mode as the default and an optional LiteLLM Proxy control plane; model providers are declared in `system/config/llm_providers.yml`. Ollama profiles support local models such as DeepSeek R1, Llama and Bielik, while external providers cover OpenAI, Anthropic and Google Gemini. Optional profiles add S3 storage, NeMo guardrails and GPU builds.

## Ecosystem Position

DocSpeaker overlaps with [RAGFlow](./ragflow.md), [Onyx](./onyx.md), [AnythingLLM](./anything-llm.md) and [FastGPT](./fastgpt.md), and it sits on top of LlamaIndex. Compared with RAGFlow, which centres on deep document parsing and a visual workflow builder, DocSpeaker emphasises pluggable retrieval strategies and collection-level model configuration, while both provide self-hosted multi-user deployments. Compared with Onyx and AnythingLLM, it is more narrowly focused on verifiable answers over internal documents and does not try to be a general chat or agent platform. It is complementary to LlamaIndex rather than a replacement for that library, and it competes with commercial RAG offerings that STX Next also supports.

## Getting Started

The README requires Python 3.12, `uv`, Docker with Compose and Git. The first-time setup installs dependencies, copies the environment file and starts the service stack:

```bash
git clone https://github.com/stxnext/docspeaker.git
cd docspeaker
uv sync --all-extras
cp system/.env.example system/.env
# Fill the required secrets and database credentials in system/.env, then:
uv run poe system-start
uv run poe system-status
cd system && docker compose --profile init up ollama-init hf-init
```

The environment file requires JWT and API-key encryption secrets, a LiteLLM master key, Redis and PostgreSQL passwords, PGVector credentials, chat database credentials and a bootstrap admin account. Provider entries live in `system/config/llm_providers.yml`. The default Compose stack uses SQLite for the auth registry; the README warns this is unsafe for concurrent writers and points to a PostgreSQL cutover runbook for production-like deployments.

## Key Use Cases

1. **Internal procedure lookup**: give staff a cited answer over regulatory procedures, technical manuals or maintenance schedules, with each department limited to its own collection.
2. **Sensitive-document assistant**: keep regulated files on-premise with Ollama models while routing less sensitive collections to an external provider through LiteLLM.
3. **RAG strategy comparison**: run several retrieval pipelines over the same collection and compare answer quality with the built-in Phoenix evaluation setup.

## Strengths

- Pipeline stages are hot-swappable and configurable per collection, so retrieval strategy can follow the document type.
- LiteLLM routing supports local models and external providers without changing application code.
- The published stack includes citations, multi-team collections and permissions, document parsing for common office formats and OCR for scanned files.
- STX Next publishes a launch article, press release and onboarding guide, and the code is Apache-2.0.

## Limitations

DocSpeaker is very new: it was created on 2026-12-10, had 15 stars and one push at review time, and has no tagged GitHub release. Running it means operating a multi-service stack with many required secrets and dependencies, including PostgreSQL, PGVector, Redis, LiteLLM and optional Phoenix or S3. The README is a developer onboarding document and still uses legacy `rag-study` identifiers for packages and commands. STX Next's pages claim 10 retrieval strategies with an adaptive router and 21 evaluation metrics including RAGAS and BERTScore, but those are vendor descriptions and were not independently benchmarked here. The default SQLite auth registry is not suitable for concurrent writers, and no deployment was tested for this entry.

## Relation to the Arsenal

DocSpeaker belongs in the data-and-retrieval phase next to [RAGFlow](./ragflow.md), [Onyx](./onyx.md), [AnythingLLM](./anything-llm.md) and [FastGPT](./fastgpt.md), and it builds on [LlamaIndex](../frameworks/llamaindex.md). Choose it when a team wants an on-premises enterprise RAG platform with configurable retrieval strategies and model routing; choose RAGFlow for its document-parsing depth or Onyx for broader connector and search coverage. It complements evaluation and observability tools by shipping Phoenix and optional guardrails profiles, but those additions increase the operational surface to test.

## Resources

- [GitHub repository](https://github.com/stxnext/docspeaker)
- [STX Next launch announcement](https://www.stxnext.com/press/stx-next-launches-docspeaker-an-open-source-rag-platform)
- [STX Next technical overview](https://www.stxnext.com/blog/docspeaker-enterprise-rag)
- [DocSpeaker services and architecture page](https://www.stxnext.com/services/rag-development)
- [Apache-2.0 license](https://github.com/stxnext/docspeaker/blob/main/LICENSE)
