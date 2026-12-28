---
id: kotaemon
name: Kotaemon
version_tracked: null
artifact_type: platform
category: rag
subcategory: document-processing
description: "Open-source RAG UI and framework for chat over documents, with local or hosted LLMs and modular pipelines"
github_url: "https://github.com/Cinnamon/kotaemon"
license: Apache-2.0
primary_language: Python
org_or_maintainer: Cinnamon AI
tags: [rag, retrieval, self-hosted, local]
maturity: beta
cost_model: open-source
github_stars: 25978
github_stars_last_30d: 0
trending_score: 30
last_commit: "2026-07-14"
docs_url: "https://cinnamon.github.io/kotaemon/"
demo_url: "https://huggingface.co/spaces/cin-model/kotaemon"
paper_url: null
paper_id: null
phase: data-and-retrieval
domain: [language]
relation_to_stack: [deploy-as-is, build-on-top]
health_signals: [org-backed, community-driven, actively-maintained]
ecosystem_role:
  - "Batteries-included RAG application and Python UI framework for document QA and custom pipelines"
best_for:
  - "A team wants a self-hosted document-QA interface with citations, multi-user collections and local or hosted model support"
  - "You want to prototype a custom RAG pipeline in Python and inspect it through a Gradio UI"
  - "You need hybrid retrieval, reranking, PDF citation previews and question decomposition in one starter application"
avoid_if:
  - "You need a high-scale enterprise search platform with dozens of connectors and operational SLAs; Kotaemon is a document-QA app and framework"
  - "You require frequent releases and a fast-moving feature roadmap; the repository's latest push was 2026-07-14 as checked on 2026-12-26"
  - "You cannot run Python dependencies, embedding models and an LLM provider alongside the web UI"
upstream_dependencies: []
downstream_consumers: []
alternatives: [onyx, anything-llm, ragflow]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against Cinnamon/kotaemon README, docs and metadata (25,978 stars; push 2026-07-14). Independent: brethof.ai hands-on Docker review of 0.12.0 (https://brethof.ai/reviews/kotaemon) reports slow upkeep, a broken PDF preview and Google-bound relevance scoring; no hands-on run by Arsenal."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

Kotaemon is an open-source RAG application and framework for chatting with documents. It serves two audiences in one repository: end users get a Gradio-based document-QA interface, while developers can import its pipeline components to build a custom RAG application. It supports hosted providers and local models, hybrid retrieval with reranking, multimodal document parsing and citation previews.

## Why it's in the Arsenal

Kotaemon is a practical middle ground between a demo notebook and an enterprise RAG platform. The README documents the parts that usually get skipped in quick demos: hybrid full-text and vector retrieval, a reranker, low-relevance warnings, document previews with citation highlights, multi-user collections and configurable prompts. That makes it a useful baseline for teams comparing local document QA stacks or building their own pipeline on a known structure.

## Architecture

Kotaemon splits into an application layer and a pipeline framework. The UI is built with Gradio and includes multi-user login, private and public file collections, shared chats, a model and embedding settings page and a configurable retrieval interface. The Python side exposes components for document indexing, retrieval and generation so developers can assemble their own pipeline and still use the supplied UI.

The default RAG pipeline combines full-text and vector retrieval and applies reranking. The README lists support for local LLMs through Ollama and llama-cpp-python as well as API providers such as OpenAI, Azure OpenAI and Groq. Multi-modal QA handles documents with figures and tables, with selectable document-parsing options in the UI. Answers include detailed citations and a relevant-score display in an in-browser PDF viewer with highlights; the interface also warns when retrieval returns low-relevance articles. Complex questions can use question decomposition or agent-based reasoning such as ReAct and ReWOO. Prompts and major retrieval and generation settings are editable from the UI.

## Ecosystem Position

Kotaemon competes with Onyx, AnythingLLM and RAGFlow. Onyx is oriented toward enterprise connectors and a search assistant across many data sources; Kotaemon is a document-QA workspace and Python framework. AnythingLLM is a local all-in-one workspace with agents and workspaces, while Kotaemon exposes RAG components more directly for code-level customization. RAGFlow emphasizes deep document parsing and a full RAG engine; Kotaemon's advantage is a readable reference pipeline and a Gradio UI that developers can adapt. It is not a hosted service and does not provide a large connector catalog.

## Getting Started

The README links live Hugging Face demos, an online installer and a Colab notebook for local RAG. For a local install, follow the user guide at cinnamon.github.io/kotaemon/ and configure an LLM and embedding provider before adding documents. Docker installation is described in the docs; the application can run fully local with Ollama or connect to hosted APIs.

```bash
# Follow the local installation guide linked in the README:
# https://cinnamon.github.io/kotaemon/
```

Load a small document collection first, confirm the citation preview and low-relevance warning behave as expected, then tune retrieval settings and prompts for your domain.

## Key Use Cases

1. **Private document QA**: give a team a self-hosted chat interface over reports and manuals with citations opened beside the answer.
2. **RAG pipeline prototyping**: import Kotaemon's components to test hybrid retrieval, reranking and question decomposition before building a product UI.
3. **Local model evaluation**: compare hosted and Ollama or llama-cpp-python models over the same document collection using one interface.

## Strengths

- Hybrid retrieval with reranking and a low-relevance warning are enabled in the default starter path.
- Citation previews with PDF highlights make it easier to verify answers than reading raw source snippets.
- Covers multi-user collections, configurable prompts and multimodal documents in one application.
- Apache-2.0 license and both a UI and a Python framework for developers.

## Limitations

- The repository was last pushed on 2026-07-14, slower than the most active projects in this batch; confirm maintenance expectations before adopting it for long-term production.
- The Gradio UI is optimized for document QA rather than high-scale multi-tenant deployment, and connector coverage is limited compared with enterprise search products.
- Local models and multimodal parsing require substantial memory and dependency setup; PDF viewing and highlighting depend on the browser and parser behavior.
- Agent-based reasoning modes such as ReAct and ReWOO add latency and cost and are not a replacement for a dedicated agent runtime.
- No independent benchmark was verified for this entry; quality depends on the embedding model, reranker, parser and generation model chosen by the operator.

## Relation to the Arsenal

Kotaemon belongs in data-and-retrieval near Onyx, AnythingLLM and RAGFlow. It is a good starting point for document QA and a readable reference for hybrid retrieval, reranking and citation UX. Pair it with evaluation entries when measuring retrieval quality and with the model tools catalog when selecting embeddings or local inference runtimes.

## Resources

- [User and developer guide](https://cinnamon.github.io/kotaemon/)
- [Live demo](https://huggingface.co/spaces/cin-model/kotaemon)
- [GitHub repository](https://github.com/Cinnamon/kotaemon)
