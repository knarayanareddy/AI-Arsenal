---
id: sag
name: SAG
version_tracked: null
artifact_type: framework
category: rag
subcategory: advanced-rag
description: "SQL-based retrieval architecture that indexes events and entities and builds query-time hyperedges instead of a global GraphRAG index"
github_url: "https://github.com/Zleap-AI/SAG"
license: MIT
primary_language: Python
org_or_maintainer: Zleap AI
tags: [rag, retrieval, graphs, self-hosted, embeddings]
maturity: beta
cost_model: open-source
github_stars: 3169
github_stars_last_30d: 6
trending_score: 30
last_commit: "2026-12-08"
docs_url: null
demo_url: null
paper_url: "https://arxiv.org/abs/2606.15971"
paper_id: null
phase: data-and-retrieval
domain: [language, reasoning]
relation_to_stack: [deploy-as-is, study-and-reference]
health_signals: [org-backed, research-origin, actively-maintained, community-driven]
ecosystem_role:
  - "Retrieval engine whose event-entity SQL model resolves multi-hop relations at query time without prebuilt global graph summaries"
best_for:
  - "You want an open-source knowledge-base application that combines cited retrieval with a query-time event-entity graph"
  - "You are comparing graph-based RAG designs and want to inspect a system that avoids offline triple extraction and global graph maintenance"
  - "You need a local-first, single-user knowledge base with SQLite and LanceDB and an API or MCP surface"
avoid_if:
  - "You need an established, independently benchmarked RAG platform with enterprise support; SAG is new and its benchmark results are project-run"
  - "You cannot provide LLM and embedding provider credentials for extraction and query understanding"
  - "You need multi-tenant production scale today; the current application is deliberately local-first and single-user"
upstream_dependencies: []
downstream_consumers: []
alternatives: [lightrag, graphrag]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: 'Reviewed 2026-12-26 against official README and arXiv 2606.15971; independent 80aj analysis (https://www.80aj.com/2026/06/20/sql-join-rag-graph-database) confirms SQL-join retrieval and that benchmark margins are author-reported. Repo metadata: 3,163 stars, MIT, push 2026-12-08.'
added_date: "2026-12-26"
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

SAG is a retrieval architecture and knowledge-base application from Zleap AI. It replaces the usual choice between dense chunk retrieval and offline GraphRAG with an event-entity model: each chunk becomes one semantically complete event, entities act as lightweight index points, and SQL joins create query-time hyperedges. The project includes a self-hosted knowledge base, REST and OpenAI-compatible chat APIs, MCP support and a Python package.

## Why it's in the Arsenal

GraphRAG systems pay for triple extraction, entity merging, relation normalization and global graph maintenance, and incremental updates are awkward. SAG is an interesting alternative because it keeps events intact, uses relational joins over shared entities at query time and keeps original chunks as the citation boundary. The event-entity data model is concrete and documented, making it a useful compare-and-contrast entry beside LightRAG and GraphRAG rather than another wrapper around either.

## Architecture

The data model is the defining choice. Offline indexing parses a document into semantically coherent chunks, extracts one event and multiple entities from each chunk, stores chunks, events, entities and event-entity associations in relational storage, and writes representations to vector and full-text indexes. An event carries the complete meaning of its chunk; entities are indexing and expansion points rather than replacements for event meaning. The hyperedges between events and entities are latent until query time.

Online retrieval finds seed entities and events using semantic and lexical signals, then uses SQL joins over shared entities to expand from seed events into a local candidate space. It instantiates only the hyperedges relevant to the query, so there is no global graph traversal or rebuild, then selects, deduplicates and returns events and direct-chunk candidates. Search modes include a fast vector or `multi_es_fast` path, a precise `multi` path and an optional JEV reranking mode. Selected events always map back to source chunks for generation and citation.

The product is deliberately local-first and single-user, starting with SQLite and LanceDB and no external database. It exposes a web application, REST/OpenAPI, an OpenAI-compatible chat endpoint, MCP and the `zleap-sag` Python package; Docker Compose boots the full stack. A later README section points to SAG-Wiki and SAG2 as a newer knowledge-base app, so the project is actively evolving beyond this repository.

## Ecosystem Position

SAG competes with LightRAG and GraphRAG and differs in when relations are built. LightRAG extracts entities and relations into a graph index ahead of queries; GraphRAG builds community summaries and global structures offline; SAG keeps events intact and lets SQL create local hyperedges at query time. Compared with a dense vector RAG system, SAG adds entity expansion and relational reasoning without a separate graph service. Compared with a full knowledge platform such as RAGFlow, it is smaller and local-first with SQLite and LanceDB. It is not a vector database or an embedding model, and its own README explicitly positions SAG as an alternative architecture rather than a fusion of two existing systems.

## Getting Started

The README's Docker path builds the stack with Compose and opens a web app on port 3000 and API docs on port 8000. On first launch, create a local identity, choose a quick model setup or configure provider connections, then create a source and upload documents. The UI and services start without model credentials, but embeddings are required for indexing and vector retrieval, and an LLM is required for event extraction, query understanding and generated answers. The package and benchmark repository are linked from the README.

```bash
git clone https://github.com/Zleap-AI/SAG.git
cd SAG
docker compose up -d --build
```

## Key Use Cases

1. **Cited knowledge base**: upload documents, inspect the event-entity graph and ask multi-turn questions with links back to the original chunks.
2. **Graph-RAG alternative evaluation**: compare query-time SQL hyperedges against LightRAG's prebuilt graph on the same multi-hop questions.
3. **Local agent knowledge API**: expose SAG's REST or OpenAI-compatible chat endpoint and MCP interface to another agent application.

## Strengths

- Event-entity indexing preserves chunk meaning instead of fragmenting content into triples.
- Query-time hyperedges avoid maintaining a global graph, which simplifies incremental corpus changes.
- Original source chunks remain the citation boundary, making evidence tracing direct.
- Local-first stack with SQLite and LanceDB boots without external databases or API keys.

## Limitations

- Benchmarks claiming the best retrieval and QA results on HotpotQA, 2WikiMultiHopQA and MuSiQue are project-run; no independent reproduction was verified.
- The knowledge-base application is local-first and single-user; scaling to multi-tenant production needs PostgreSQL/pgvector work and operational hardening.
- Event and entity extraction requires an LLM, so indexing cost and quality depend on the provider and prompts.
- Query-time SQL joins over many shared entities can become a performance bottleneck on large corpora.
- The project is young and already promoting SAG-Wiki and SAG2, so repository focus and APIs may shift; pin a commit for evaluation.

## Relation to the Arsenal

SAG belongs in data-and-retrieval near LightRAG and GraphRAG as a different point in the graph-RAG design space. It is both a runnable knowledge base and a reference architecture for query-time hyperedges. Pair it with retrieval evaluation entries and benchmark work on multi-hop QA, and compare it directly with LightRAG when selecting a graph-based retrieval backend.

## Resources

- [Paper: SAG](https://arxiv.org/abs/2606.15971)
- [Benchmark repository](https://github.com/Zleap-AI/SAG-Benchmark)
- [SAG-Wiki](https://github.com/Zleap-AI/SAG-Wiki)
- [GitHub repository](https://github.com/Zleap-AI/SAG)
