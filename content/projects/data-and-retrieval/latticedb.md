---
id: latticedb
name: LatticeDB
version_tracked: "v0.23.0"
artifact_type: library
category: rag
subcategory: vector-databases
description: "Embedded single-file graph database with native HNSW vector search, BM25 full-text search and Cypher queries"
github_url: "https://github.com/jeffhajewski/latticedb"
license: MIT
primary_language: Other
org_or_maintainer: "Jeff Hajewski"
tags: [rag, graphs, retrieval, embeddings, local, data]
maturity: beta
cost_model: open-source
github_stars: 772
trending_score: 0
last_commit: "2026-12-26"
docs_url: "https://docs.latticedb.org/"
demo_url: null
paper_url: null
paper_id: null
phase: data-and-retrieval
domain: [general-purpose]
relation_to_stack: [build-on-top, fork-and-adapt]
health_signals: [actively-maintained, community-driven]
ecosystem_role:
  - "Single-file embedded property-graph database that adds HNSW vectors, BM25 text and durable streams to local agent and RAG workloads"
best_for:
  - "You want a local application or agent to traverse relationships, search embeddings and run keyword queries from one file with no database server."
  - "You need SQLite-like deployment for a single-writer desktop, CLI or edge workload that combines graph and semantic data."
avoid_if:
  - "Several applications must write to the same database over a network or you need sharding and multi-node replicas."
  - "Your queries depend on the complete Neo4j Cypher surface, including quantified path patterns, LOAD CSV or user-defined procedures."
upstream_dependencies: []
downstream_consumers: []
alternatives: [lancedb, zvec, chroma, duckdb]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: GitHub README, docs.latticedb.org, release feed (v0.20.0 on 2026-12-25, v0.21-0.23 on 2026-12-26/28) and ungh metadata (772 stars; created 2025-12-20; pushed 2026-12-26). Verified MIT and Zig; schema language enum has no Zig, so primary_language is Other. No local build."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

LatticeDB is an embedded property-graph database written in Zig and stored as one portable file. It combines relationship traversal, HNSW approximate nearest-neighbor search, BM25 full-text search, durable named streams and a graph changefeed in one engine with a Cypher-style query layer. There is no daemon or network hop: a process opens the file, runs ACID transactions with snapshot isolation and can expose the same database to C, Python, TypeScript, Go, Java and Swift callers. The project shipped v0.20 through v0.23 releases between 2026-12-25 and 2026-12-28.

## Why it's in the Arsenal

Local RAG and agent-memory applications often need three things at once: entity relationships, embedding similarity and exact keyword matching. Running separate graph, vector and text services on one machine adds operations weight. LatticeDB offers a SQLite-shaped deployment for connected data, with optional MCP and Studio tooling. The December release burst and the project benchmarks make it worth evaluating for local knowledge tools where zero configuration matters more than cluster scale.

## Architecture

The Zig core uses B+trees, a buffer pool, a write-ahead log and a checkpointer around an embedded single-writer model. Transactions keep per-transaction overlays, while vector and posting pages are read through the buffer pool. HNSW index metadata is persisted in vector storage, connection-pool pages and a B+tree registry; BM25 postings, property indexes and durable streams share the transaction and WAL path. The engine exposes a C API that language bindings wrap, and the Python package bundles the native library. A built-in `lattice mcp` server, `lattice studio` workbench and online backup command keep the local deployment self-contained.

## Ecosystem Position

LatticeDB competes with SQLite-style local stores and embedded vector databases, not with distributed graph clusters. Compared with Neo4j, it is single-node and single-writer but avoids running a server and keeps graph, vector and text data in one file. Compared with LanceDB, Chroma or zvec, it adds native property-graph traversal and a Cypher-like layer rather than treating vectors as the only index. DuckDB is stronger for tabular analytics, while LatticeDB is stronger when edges are the main data model. It is complementary to higher-level GraphRAG systems that need a compact local store.

## Getting Started

The README publishes a shell installer for Linux and macOS, Python wheels with the native library bundled, an npm package and a Java artifact. A quick start is:

```bash
curl -fsSL https://raw.githubusercontent.com/jeffhajewski/latticedb/main/dist/install.sh | bash
# or
pip install latticedb
# or
npm install @hajewski/latticedb
```

Open a database file through the CLI or a language binding, create nodes and edges, then declare vector and full-text indexes before querying them together. The documentation covers Cypher syntax, the C API, Python/TypeScript/Go/Java bindings and the storage engine. `lattice mcp memory.ltdb --studio` connects an MCP client while opening the local Studio; test the file with a backup copy before putting real data in it.

## Key Use Cases

1. **Notes and citation graphs**: keep Markdown-like notes, links and embeddings in one local file so a desktop assistant can traverse references and search semantically.
2. **Embedded agent memory**: give an on-device agent a durable graph of entities, events and facts with keyword and vector recall, without a database service.
3. **Offline catalogs and knowledge tools**: ship a single `.ltdb` file with an application and query relationships, text and vectors wherever the app runs.

## Strengths

- One file and one process cover graph traversal, HNSW vectors, BM25 text and durable event streams.
- The C API plus bundled language packages cover Python, TypeScript, Go, Java and Swift.
- The binary includes an embedded Studio, MCP server, backup command and Prometheus metrics.
- The published project benchmarks report 0.24 µs property reads through the C API, 2.5 µs indexed Cypher lookups at 100K nodes and 122 µs for 10-nearest-neighbor vector search over 100K vectors at 98% recall.

## Limitations

LatticeDB is an embedded single-writer database: one process owns the file, so multi-client server deployments, sharding and read replicas are out of scope. Its Cypher coverage omits quantified path patterns, `LOAD CSV`, user-defined procedures, temporal and spatial types and schema DDL. The Zig toolchain and native bindings add packaging work for some languages, and the project remains on v0.x with rapid releases. Benchmarks on latticedb.org are project-run on an Apple M5 with default settings and were not independently reproduced here. The `primary_language` value is recorded as Other because the catalog schema has no Zig option.

## Relation to the Arsenal

LatticeDB belongs with [LanceDB](./lancedb.md), [zvec](./zvec.md), [Chroma](./chroma.md), [pgvector](./pgvector.md) and [DuckDB](./duckdb.md) in the data-and-retrieval phase. Choose LatticeDB when relationships and single-file deployment are both required; choose LanceDB or zvec for a vector-only embedded index, and Neo4j-style servers when multi-writer access matters. It can serve as a local substrate for graph-aware RAG or agent memory built with higher-level projects such as [Graphiti](./graphiti.md).

## Resources

- [GitHub repository](https://github.com/jeffhajewski/latticedb)
- [LatticeDB documentation](https://docs.latticedb.org/)
- [Project site and benchmarks](https://latticedb.org/)
- [Release v0.23.0](https://github.com/jeffhajewski/latticedb/releases/tag/v0.23.0)
- [MIT license](https://github.com/jeffhajewski/latticedb/blob/main/LICENSE)
