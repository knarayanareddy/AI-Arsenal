---
id: neug
name: NeuG
version_tracked: "v0.4.1"
artifact_type: platform
category: rag
subcategory: vector-databases
description: "Alibaba graph-native transactional database with Cypher, HNSW vector and BM25 indexes over one dataset"
github_url: "https://github.com/alibaba/neug"
license: Apache-2.0
primary_language: C++
org_or_maintainer: "Alibaba GraphScope"
tags: [rag, graphs, retrieval, embeddings, data, agents]
maturity: beta
cost_model: open-source
github_stars: 186
trending_score: 0
last_commit: "2026-12-25"
docs_url: "https://neug.io/docs/overview/introduction/"
demo_url: null
paper_url: null
paper_id: null
phase: data-and-retrieval
domain: [general-purpose]
relation_to_stack: [build-on-top, deploy-as-is]
health_signals: [actively-maintained, org-backed, community-driven]
ecosystem_role:
  - "Graph-native embedded or service database that keeps relationship traversal, HNSW vector search and BM25 text search in one transactional store"
best_for:
  - "Your agent or retrieval service needs to filter by graph relationships and then rank candidates by vector similarity or keywords without synchronizing three stores."
  - "You want an embedded C++ database with a public C API, Python package and optional service mode for local or single-team deployments."
avoid_if:
  - "You need a mature multi-node graph platform with the complete Neo4j ecosystem and hundreds of third-party integrations."
  - "Your workload is pure vector similarity at billion scale; a dedicated distributed vector database is a simpler fit."
upstream_dependencies: []
downstream_consumers: []
alternatives: [zvec, lancedb, qdrant, milvus]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: GitHub README, NeuG docs and release pages (v0.4.0/v0.4.1 on 2026-12-22/23), PyPI 0.4.1, ungh metadata (186 stars; created 2026-03-02; pushed 2026-12-25). Verified Apache-2.0 and C++; no build or query run."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

NeuG is a graph-native transactional database from Alibaba's GraphScope team. It runs embedded inside an application process or as a service and provides durable storage, explicit transactions, Cypher queries and in-place graph algorithms. On the same graph it can maintain HNSW vector indexes and BM25 full-text indexes, so structural, semantic and keyword retrieval share one dataset and one transaction boundary. The v0.4 line added a public C API, standalone Lite packages, configurable WAL synchronization and parallel HNSW bulk construction.

## Why it's in the Arsenal

Agent and RAG systems often keep a graph store, a vector store and a text index in separate systems, then spend engineering time on change propagation and reconciliation. NeuG makes those access paths extensions over one graph: a Cypher traversal can be combined with vector distance or a BM25 score. The project is backed by an active organization and ships Python, C and cross-platform packages, so it fills a useful gap between a small embedded library and a full graph platform.

## Architecture

The core is a C++ transactional store with WAL, checkpoints, Cypher query execution and graph analytics such as PageRank, Leiden and shortest paths. Vector search is an optional `vector_search` extension that stores dense FP32 arrays and builds HNSW indexes with L2, cosine or inner-product distance; full-text search is a separate `fts` extension that builds BM25 indexes. Both extensions operate on graph properties, and the README states that graph changes and index changes commit atomically and recover together through the write-ahead log. Applications can embed the library, call `db.serve()` for network access, or use the public C API and Lite packages introduced in v0.4.

## Ecosystem Position

NeuG overlaps with Neo4j, LatticeDB, zvec and LanceDB, but its boundary is graph-first transactional storage with vector and text inside the same database. Compared with Neo4j, it is embedded-first, has a smaller ecosystem and a narrower Cypher surface, while offering native HNSW and BM25 extensions that Neo4j does not ship as core index types. Compared with LatticeDB, NeuG is an org-backed C++ engine with a service mode and graph analytics; LatticeDB is a single-file Zig library. Compared with zvec or LanceDB, NeuG keeps relationships and transactions central. Milvus is the better alternative for large-scale distributed vector serving.

## Getting Started

The Python package is published on PyPI, and the installation guide covers C++, Linux, macOS and Windows builds. A minimal embedded flow loads the extensions, creates indexes and queries the same data three ways:

```bash
pip install neug
```

```python
import neug

db = neug.Database("agent.db")
conn = db.connect()
conn.execute("LOAD vector_search;")
conn.execute("LOAD fts;")
conn.execute("CREATE INDEX runbook_vec ON Runbook USING HNSW (embedding) WITH (metric = 'l2');")
conn.execute("CREATE INDEX runbook_text ON Runbook USING FTS (content);")
```

After the indexes exist, use `MATCH` and `vector_distance_l2` for semantic lookup or `bm25` for keyword ranking. Start with a local file to verify extension loading, then move to `db.serve()` only when another process needs network access.

## Key Use Cases

1. **Agent runbook and service lookup**: store services, owners and runbooks as a graph, then retrieve a relevant runbook by path, embedding or exact error text in one query.
2. **Local graph analytics**: compute PageRank, communities or shortest paths next to the data instead of exporting the graph to another analytics system.
3. **Embedded knowledge graph in an application**: ship a file-backed graph with Python or C bindings and no separate database daemon.

## Strengths

- Structure, vector and BM25 indexes live over one graph, with atomic commits and shared recovery.
- The embedded mode keeps operations simple, while `db.serve()` offers a service path for shared access.
- v0.4 adds a public C API, standalone Lite libraries for several platforms and parallel HNSW bulk construction.
- The Apache-2.0 core comes with documentation, extension pages and a reproducible dual-mode benchmark in the repository.

## Limitations

NeuG is a pre-1.0 project at v0.4.1, so APIs and extension behavior can still change. Its Cypher and ecosystem coverage is narrower than Neo4j's, and advanced deployments depend on loading the right extensions. The team documents a sharp edge: creating a cosine HNSW index normalizes indexed vectors by default and can permanently replace the original magnitudes. Some release paths for the public C API were still marked as partial or under validation. The project had 186 stars on ungh at review time, and this entry did not build or benchmark it on local hardware.

## Relation to the Arsenal

NeuG belongs beside [LatticeDB](./latticedb.md), [zvec](./zvec.md), [LanceDB](./lancedb.md), [Qdrant](./qdrant.md) and [Milvus](./milvus.md) in the data-and-retrieval phase. LatticeDB is the simpler single-file option for one process; NeuG adds a service mode, transactional graph analytics and Alibaba-backed release engineering. [GraphRAG](./graphrag.md) and [LightRAG](./lightrag.md) are higher-level RAG systems that could use such a store as a backend rather than compete with it directly.

## Resources

- [GitHub repository](https://github.com/alibaba/neug)
- [NeuG documentation](https://neug.io/docs/overview/introduction/)
- [NeuG v0.4.0 release note and C API post](https://neug.io/blog/release-0-4-0-public-c-api)
- [Release v0.4.1](https://github.com/alibaba/neug/releases/tag/v0.4.1)
- [PyPI package](https://pypi.org/project/neug/)
- [Apache-2.0 license](https://github.com/alibaba/neug/blob/main/LICENSE)
