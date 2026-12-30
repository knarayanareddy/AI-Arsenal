---
id: luxir
name: Luxir
version_tracked: "0.1.0 / nightly 2026-12-28"
artifact_type: platform
category: rag
subcategory: vector-databases
description: "Native hybrid search engine combining BM25, vector similarity, faceting and analytics in one request tree"
github_url: "https://github.com/luxir-search/luxir"
license: Apache-2.0
primary_language: C++
org_or_maintainer: "Yonik Seeley / Luxir"
tags: [retrieval, embeddings, rag, self-hosted]
maturity: alpha
cost_model: open-source
github_stars: 450
trending_score: 0
last_commit: "2026-12-28"
docs_url: "https://luxir.org/docs/latest/"
demo_url: null
paper_url: null
paper_id: null
phase: data-and-retrieval
domain: [language, general-purpose]
relation_to_stack: [deploy-as-is, build-on-top]
health_signals: [actively-maintained, community-driven]
ecosystem_role:
  - "Single-binary hybrid search engine where lexical relevance, vector kNN, filters, facets and analytics compose in one request"
best_for:
  - "You want one search engine to return BM25 results, vector similarity, exact facets and statistics in the same request without operating separate lexical and vector stores."
  - "You need filtered vector search where filters apply inside the kNN query and facet counts come from the same consistent view of the index."
avoid_if:
  - "You need a production hardened, stable API with built-in authentication and distributed query execution; Luxir is pre-release."
  - "You require the JVM ecosystem and operational tooling of Elasticsearch or OpenSearch."
upstream_dependencies: []
downstream_consumers: []
alternatives: [qdrant, weaviate, lancedb, chroma]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: GitHub README/LICENSE, luxir.org docs and download page, HN story on 2026-12-20 (176 points), nightly release 2026-12-28, ungh metadata (450 stars; created 2026-09-08; pushed 2026-12-28). Apache-2.0; C++; pre-release; no benchmark run."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

Luxir is an open-source hybrid search engine created by Yonik Seeley, the original author of Apache Solr. Its native C++ core combines BM25 full-text relevance, dense-vector similarity, faceting, geo search and analytics in a single composable request tree. Clients send HTTP/JSON or streaming gRPC requests, and one request can return ranked documents, facet counts, statistics and fused lexical-plus-vector results over the same index view. A Hacker News thread on 2026-12-20 brought 176 points of attention, and a nightly binary followed on 2026-12-28.

## Why it's in the Arsenal

RAG teams often run a text search engine and a vector database side by side, then reconcile filters, counts and ranking in application code. Luxir makes those operations nodes in one request: a vector kNN query can sit under a boolean filter or a facet bucket, and rank fusion runs beside exact counts and statistics. That is a meaningful architecture alternative for catalog search and grounded retrieval. The project is early, so it is catalogued as an alpha engine to evaluate, not as a default production dependency.

## Architecture

A Luxir instance stores documents in collections and shards composed of immutable segments plus a commit metadata file. Segments are memory-mapped, and a work-stealing scheduler spreads queries across cores. Full-text search uses BM25 with block-max pruning; vector kNN is treated as an ordinary query node with filters applied inside the search rather than as a post-filter over unfiltered top-k results. Vectors live beside documents in the same index, and a single request tree can name documents, facets, statistics, metrics and reciprocal-rank fusion. The engine exposes an HTTP/JSON API for hand-written requests and a typed gRPC API for applications; schema field templates let new fields be indexed without a full schema declaration.

## Ecosystem Position

Luxir competes with hybrid search stacks built from Elasticsearch or OpenSearch plus a vector database, and overlaps with vector-first engines such as [Qdrant](./qdrant.md), [Weaviate](./weaviate.md), [LanceDB](./lancedb.md) and [Chroma](./chroma.md). Compared with Qdrant or Weaviate, Luxir puts BM25, exact faceting and analytics in the same native request tree instead of treating text ranking as a secondary feature. Compared with Elasticsearch, it is a single native process without a JVM or built-in authentication, and it is far less mature. LanceDB serves embedded vector workloads, while Luxir runs as a server with HTTP and gRPC APIs.

## Getting Started

Download a binary from the project site, start it on loopback and check health:

```bash
./luxir
curl http://localhost:9400/health
curl -X POST http://localhost:9400/collections/books/_update \
  -H 'Content-Type: application/json' \
  -d '{"docs":[{"id":"b1","title_t":"The Way of Kings","author_name":"Brandon Sanderson","year_i":2010}],"commit":{}}'
curl -X POST 'http://localhost:9400/collections/books/_search?pretty' \
  -H 'Content-Type: application/json' \
  -d '{"query":{"match":{"title_t":"kings"}},"fields":["id","author_name","year_i"]}'
```

The quickstart covers schema field types, vector search, faceting and hybrid fusion. Use a dedicated host or container because the engine has no built-in authentication, even though it binds loopback by default and supports TLS.

## Key Use Cases

1. **Catalog and product search**: combine keyword relevance, semantic similarity, metadata filters and facets such as brand or price range in one response.
2. **Grounded retrieval prototypes**: test whether filtered vector kNN plus BM25 fusion in one engine beats a multi-store RAG retriever on your corpus.
3. **Analytics beside search**: return counts, statistics and facet metrics for the same query without exporting data to a separate analytical store.

## Strengths

- One request tree composes lexical, vector, facet, metric and fusion operations over a single consistent index view.
- Vector filters run inside the search and facet counts are exact by default, avoiding two-phase application-side reconciliation.
- The C++ core uses memory-mapped segments and a work-stealing scheduler instead of a managed heap and per-node coordination layer.
- The project is active, with a public roadmap of shipped features, design docs and nightly builds.
- Hacker News discussion and the author's Solr background give it a clear point of comparison for search engineers.

## Limitations

Luxir is explicitly pre-release: the HTTP and gRPC APIs, configuration and on-disk index format can change without notice, and upgrades may require reindexing. It has no built-in authentication and must sit behind its own network or security boundary. Replication uses followers with manual failover, each query runs on one node, and distributed query execution and packaged clients are not shipped yet. Numbered releases are Linux x86-64 only, while nightly binaries cover Linux ARM64 and Apple silicon. The project had 450 stars on ungh at review time and its performance and design claims were not independently reproduced here.

## Relation to the Arsenal

Luxir sits in the data-and-retrieval phase alongside [Qdrant](./qdrant.md), [Weaviate](./weaviate.md), [LanceDB](./lancedb.md), [Chroma](./chroma.md) and [Milvus](./milvus.md). It is a server-shaped alternative to a vector database plus separate BM25 engine; for embedded single-file workloads, [LatticeDB](./latticedb.md) or LanceDB fit better. Higher-level RAG frameworks such as [GraphRAG](./graphrag.md) or [RAGFlow](./ragflow.md) could call Luxir as a retrieval backend, but this entry recommends testing it behind an interface until its API stabilises.

## Resources

- [GitHub repository](https://github.com/luxir-search/luxir)
- [Luxir documentation](https://luxir.org/docs/latest/)
- [Download page](https://luxir.org/download/)
- [Luxir releases](https://github.com/luxir-search/luxir/releases)
- [Apache-2.0 license](https://github.com/luxir-search/luxir/blob/main/LICENSE)
