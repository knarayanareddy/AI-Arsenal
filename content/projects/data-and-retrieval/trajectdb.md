---
id: trajectdb
name: TrajectDB
version_tracked: "v1.13.2"
artifact_type: platform
category: data-pipelines
subcategory: platforms
description: "Apache-2.0 Rust database for agent trajectories with SQL, BM25 and vector search, replay, MCP and OTLP ingestion"
github_url: "https://github.com/future-agi/trajectdb"
license: Apache-2.0
primary_language: Rust
org_or_maintainer: "Future AGI"
tags: [agents, observability, tracing, retrieval, embeddings, data]
maturity: beta
cost_model: open-source
github_stars: 214
trending_score: 0
last_commit: "2026-12-27"
docs_url: "https://future-agi.github.io/trajectdb/"
demo_url: null
paper_url: null
paper_id: null
phase: data-and-retrieval
domain: [general-purpose, multimodal]
relation_to_stack: [deploy-as-is, build-on-top]
health_signals: [actively-maintained, org-backed]
ecosystem_role:
  - "Trajectory-aware Rust database that stores agent traces, replays runs and serves SQL, full-text and vector queries from one engine"
best_for:
  - "You need to store multi-turn agent traces once and then search, replay, compare and export them for debugging or post-training."
  - "Your observability pipeline wants OTLP, PostgreSQL wire and ClickHouse-style SQL over object storage without gluing five separate stores."
avoid_if:
  - "You need a mature general-purpose OLTP database for arbitrary business schemas; TrajectDB is specialised for agent and telemetry data."
  - "You cannot operate object storage, clustered shards or experimental wire-compatibility layers; a simpler tracing backend is a better first step."
upstream_dependencies: []
downstream_consumers: []
alternatives: [clickhouse-clickhouse, duckdb, lancedb]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: GitHub README/LICENSE/architecture, launch blog 2026-12-22, releases v1.12.0 (2026-12-16) and v1.13.2 (2026-12-23), ungh metadata (214 stars; created 2026-12-14; pushed 2026-12-27). Apache-2.0/Rust. Project-run benchmarks; no hands-on run."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

TrajectDB is an open-source database from Future AGI focused on AI agent trajectories, evaluations, voice and multimodal telemetry, robotics streams and RL training data. It launched publicly as v1.12.0 on 2026-12-16 and reached v1.13.x on 2026-12-23. The engine is a single Rust binary that can run embedded, in a browser through WebAssembly, as a standalone node or as a distributed cluster on S3, GCS or MinIO. Its query language, ATQL, extends SQL with trajectory pattern matching, replay, timeline inspection and hybrid text-plus-vector search.

## Why it's in the Arsenal

Agent platforms often assemble an OLAP store, a log search cluster, a vector database, a CDC pipeline and an ETL job just to keep traces queryable. TrajectDB makes agent trajectories the primary data model and keeps storage, sequence queries, full-text search, vector search and export in one engine. That is directly relevant to observability and evaluation teams that want to replay a failed run or build a post-training dataset without moving data between systems. It is a young project, so the entry focuses on where the architecture fits and what still needs verification.

## Architecture

TrajectDB stores columnar span segments with lossless codecs, inverted full-text indexes and IVF/RaBitQ vector indexes in a Rust engine. ATQL adds structural patterns such as `TRAJECTORY 'AGENT -> TOOL(ERROR) >> LLM'`, plus `SHOW TREE`, `SHOW TIMELINE`, `DIFF TRAJECTORIES` and `REPLAY ... FROM STEP n`. Shared multi-turn prompts are content-addressed in a Merkle-DAG, and copy-on-write branches allow replay without copying payloads. A control plane manages Raft shards, while stateless readers cache hot data on NVMe over object storage. Protocols include OTLP, PostgreSQL wire, ClickHouse HTTP/native TCP, Arrow Flight SQL, MCP JSON-RPC and a PostgreSQL CDC mirror; vector and BM25 scores can be combined with `RRF`.

## Ecosystem Position

TrajectDB competes with a stack of [ClickHouse](./clickhouse-clickhouse.md) for spans, a vector store such as [LanceDB](./lancedb.md) and a separate observability product, while also overlapping with [DuckDB](./duckdb.md) for embedded analytics. Compared with ClickHouse, it adds agent-trajectory semantics, replay and an in-process vector index but has a much smaller ecosystem. Compared with DuckDB, it is a server and object-storage engine rather than an in-process analytical library. Compared with tracing platforms, it is a storage and query substrate rather than a UI; teams would still pair it with dashboards or evaluation tooling. It sits between data infrastructure and agent observability rather than replacing either category.

## Getting Started

The README provides an install script, Homebrew, Docker, Python, npm and Go packages. A local Docker trial starts the core protocols:

```bash
curl -fsSL https://raw.githubusercontent.com/future-agi/trajectdb/main/scripts/install.sh | bash
# or
brew install future-agi/tap/trajectdb
docker run --rm -p 127.0.0.1:4318:4318 -p 127.0.0.1:5432:5432 -p 127.0.0.1:9000:9000 \
  -v trajectdb_data:/data ghcr.io/future-agi/trajectdb:latest serve --data /data \
  --bind 0.0.0.0:4318 --pg-bind 0.0.0.0:5432 --clickhouse-tcp-port 9000 --allow-insecure-bind
```

The Python client is `pip install trajectdb`; the JavaScript package is `@future-agi/trajectdb`. Start with the quickstart dataset before enabling object storage or a multi-node cluster, and keep the PostgreSQL mirror as the source of truth for transactional application data.

## Key Use Cases

1. **Agent trace forensics**: store every model call, tool call and state transition, then diff two runs or replay from a chosen step with cached outputs.
2. **Training-data preparation**: query trajectories with ATQL, filter by outcome and export columnar data for reinforcement learning or preference optimisation.
3. **Multi-tenant telemetry**: keep traces, vectors and wide attributes beside an existing PostgreSQL application while reading them from object storage.

## Strengths

- Trajectory patterns, replay, timeline views and hybrid BM25-plus-vector search share one SQL engine.
- The binary covers embedded, WASM, standalone and object-storage cluster deployments, with a small edge build.
- Wire compatibility with PostgreSQL, ClickHouse, OTLP and MCP reduces custom client work.
- Future AGI backs the project and ships frequent releases, including the open-source launch in the review window.

## Limitations

TrajectDB was created on 2026-12-14, so it is only days old in this review window and its API and storage format have little external validation. The README makes wide claims about petabyte-scale use, protocol parity and performance; those benchmarks are project-run, and the repository itself notes places where SQLite, DuckDB or ClickHouse are faster or smaller. Running the distributed mode needs object storage, Raft coordination and careful security configuration, while the single-node mode is much easier. It is specialised for telemetry and agent data rather than general OLTP, and no independent benchmark was identified as of 2026-12-28.

## Relation to the Arsenal

TrajectDB sits in the data-and-retrieval phase beside [ClickHouse](./clickhouse-clickhouse.md), [DuckDB](./duckdb.md) and [LanceDB](./lancedb.md), and it also connects to the observability and evaluation sections of the catalog. Choose it when trajectory-aware queries and replay are central; choose ClickHouse for proven large-scale analytics with a mature operator community, or DuckDB for local file analysis. Agents and evaluation harnesses can write to it through OTLP or SDKs while PostgreSQL remains the transactional database.

## Resources

- [GitHub repository](https://github.com/future-agi/trajectdb)
- [TrajectDB documentation](https://future-agi.github.io/trajectdb/)
- [Launch post: Introducing TrajectDB](https://futureagi.com/blog/introducing-trajectdb)
- [Release v1.13.2](https://github.com/future-agi/trajectdb/releases/tag/v1.13.2)
- [Apache-2.0 license](https://github.com/future-agi/trajectdb/blob/main/LICENSE)
