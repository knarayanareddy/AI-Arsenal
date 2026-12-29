---
id: k-graph-saas
name: K-Graph SaaS
version_tracked: "v0.8.0.beta8"
artifact_type: platform
category: rag
subcategory: advanced-rag
description: "Self-hosted GraphRAG knowledge base joining Neo4j graph paths with Milvus vector search, citations and an MCP server"
github_url: "https://github.com/KrisWuli006/k-graph-saas"
license: MIT
primary_language: Python
org_or_maintainer: "KrisWuli006"
tags: [rag, graphs, retrieval, agents, mcp, self-hosted]
maturity: beta
cost_model: open-source
github_stars: 1929
trending_score: 0
last_commit: "2026-12-26"
docs_url: "https://github.com/KrisWuli006/k-graph-saas/tree/main/docs"
demo_url: null
paper_url: null
paper_id: null
phase: data-and-retrieval
domain: [language, reasoning]
relation_to_stack: [deploy-as-is, fork-and-adapt]
health_signals: [actively-maintained, community-driven]
ecosystem_role:
  - "Self-hosted GraphRAG workspace that connects Neo4j relationship paths with Milvus vector retrieval and source-line citations"
best_for:
  - "You need to trace an answer across several documents, where the evidence is a chain of entity relationships rather than one matching passage."
  - "You want a private, multi-tenant Docker deployment with a graph explorer, agent workspace and MCP access rather than a graph library to wire yourself."
avoid_if:
  - "You need a small library embedded in an existing service; K-Graph is a multi-container application stack, not a Python graph component."
  - "You expect automatic upgrades from Yuxi-based databases or want to follow upstream Yuxi changes without maintaining a rebased copy."
upstream_dependencies: []
downstream_consumers: []
alternatives: [graphrag, lightrag, graphiti, ragflow]
integrates_with: [milvus]
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: GitHub README (Chinese; English README.en.md), docs links, release v0.8.0.beta8 (2026-12-19), and live GitHub API metadata (1,929 stars; created 2026-12-10; pushed 2026-12-26); ungh snapshot showed 949 stars. Based on Yuxi 0.8. No deployment test."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

K-Graph SaaS is a self-hosted knowledge-base and agent workspace derived from the Yuxi 0.8 codebase. It parses PDFs, Word files, presentations, Markdown and web pages, stores document chunks in Milvus, and writes entities and relationships extracted by a language model into Neo4j. Its central use case is an evidence walk: answer a question by following up to eight graph hops and keep a line-level citation to every source passage so an operator can check the chain.

## Why it's in the Arsenal

Many RAG systems return the best-matching chunks and leave relationship questions unanswered. K-Graph packages graph construction, Neo4j path traversal, hybrid retrieval, a knowledge-base UI and an agent runner in one deployable application. The addition is useful for teams that need to inspect how a conclusion was assembled across documents, not only the final text. Its December release activity and rapid star growth make it a project to watch, though it is still pre-1.0.

## Architecture

Docker Compose runs PostgreSQL, Neo4j, Milvus, object storage, the Python backend and the Vue frontend, with optional container-sandbox runners. Document ingestion parses and chunks files before indexing them in Milvus; a configured extraction model creates graph nodes and edges in Neo4j. Retrieval combines local graph traversal with global graph insight through reciprocal rank fusion, while deterministic label propagation and PageRank identify communities and bridge entities. The MCP server exposes 13 stdio tools, and a DeepSeek Harness plugin adds host tools plus a BFF proxy. Each agent segment can run in an isolated temporary container while keeping its workspace files.

## Ecosystem Position

K-Graph competes with Microsoft GraphRAG, LightRAG, Graphiti and RAGFlow, but it is an application stack rather than a retrieval library. Compared with GraphRAG or LightRAG, it bundles multi-tenancy, a graph workbench, evidence exports and a sandboxed agent UI; compared with RAGFlow, it makes Neo4j path queries a first-class part of retrieval instead of treating graph memory as an add-on. Graphiti focuses on temporal knowledge graphs for agents, whereas K-Graph targets enterprise documents and operational investigation. It uses Milvus alongside Neo4j and can export evidence as Markdown, so it complements rather than replaces a vector database or an MCP client.

## Getting Started

The README requires Git, Docker Engine and Docker Compose v2, plus an API key for a model provider. The initialization script currently prompts for a SiliconFlow key, and other providers can be configured after login. A fresh deployment is the supported path; older Yuxi databases need a separate migration review. Start from the repository root:

```bash
git clone https://github.com/KrisWuli006/k-graph-saas.git
cd k-graph-saas
./scripts/init.sh
docker compose --profile container config --quiet
docker compose --profile container up --build -d
curl --fail http://localhost:5050/api/system/ready
```

After readiness, open `http://localhost:5173`, create the superuser, and test an agent task that writes a file in the workspace. The container sandbox shares the host kernel; choose the Cube/KVM runner when VM-level isolation is required. The primary README is in Chinese, with a linked English README.

## Key Use Cases

1. **Dependency and outage impact**: follow service, handoff and customer records across documents to identify which accounts a failing component can affect, then inspect the exact lines behind each hop.
2. **Due diligence and research desks**: build a topic knowledge base from public pages, monitor changes over time, and compare snapshots with an evidence trail for analysts.
3. **Policy and procedure navigation**: turn SOPs, tickets and contracts into an entity graph so an agent can find related owners, systems and obligations instead of only the nearest paragraph.

## Strengths

- Path analysis spans one to eight hops and keeps source-file line references, which makes multi-document claims reviewable.
- The stack includes a graph workspace, research timelines, version diffs, a 3D graph view and a 13-tool MCP server.
- Multi-tenant roles separate users, departments and shared scopes across knowledge bases, graphs and models.
- The Docker Compose path keeps data, keys and model configuration inside the operator's environment.

## Limitations

The codebase is a re-based copy of Yuxi 0.8: the README states that 2,260 of 2,292 files match the upstream baseline, so bug fixes from Yuxi require manual reconciliation. Existing databases do not upgrade automatically, and the documentation is mainly Chinese. Graph quality depends on the extraction model, and uploaded files are not graphed until a build job runs. The default container sandbox shares the host kernel and is intended for trusted single-tenant trials; VM isolation needs a separate KVM/Cube runner. The repository is still on a beta tag and needs Docker, Neo4j, Milvus and a model API.

## Relation to the Arsenal

K-Graph SaaS belongs in the data-and-retrieval phase next to [GraphRAG](./graphrag.md), [LightRAG](./lightrag.md), [Graphiti](./graphiti.md) and [RAGFlow](./ragflow.md). Read those entries when you want to compare graph extraction methods or choose a lighter retrieval component; choose K-Graph when the missing piece is an integrated, self-hosted graph workspace with citations. Its Milvus dependency connects it to [Milvus](./milvus.md), while its MCP endpoint fits agent setups that already consume tool servers. Treat the graph health score and extraction quality as project features to test on your own corpus.

## Resources

- [GitHub repository](https://github.com/KrisWuli006/k-graph-saas)
- [English README](https://github.com/KrisWuli006/k-graph-saas/blob/main/README.en.md)
- [Documentation directory](https://github.com/KrisWuli006/k-graph-saas/tree/main/docs)
- [Release v0.8.0.beta8](https://github.com/KrisWuli006/k-graph-saas/releases/tag/v0.8.0.beta8)
- [MIT license](https://github.com/KrisWuli006/k-graph-saas/blob/main/LICENSE)
