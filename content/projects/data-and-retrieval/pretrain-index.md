---
id: pretrain-index
name: pretrain-index
version_tracked: "v0.7.1"
artifact_type: dataset
category: data-pipelines
subcategory: datasets
description: "Markdown-first knowledge base and typed lite-graph of foundation-model pre-training techniques with CLI, REST API and MCP"
github_url: "https://github.com/Sudhendra/pretrain-index"
license: "CC0-1.0 content; MIT code"
primary_language: TypeScript
org_or_maintainer: "Sudhendra Kambhamettu"
tags: [data, llm, retrieval, training, agents]
maturity: beta
cost_model: open-source
github_stars: 1826
trending_score: 0
last_commit: "2026-12-27"
docs_url: "https://pretrainindex.org/docs/"
demo_url: "https://pretrainindex.org/"
paper_url: null
paper_id: null
phase: data-and-retrieval
domain: [language, general-purpose]
relation_to_stack: [build-on-top, study-and-reference]
health_signals: [actively-maintained, community-driven]
ecosystem_role:
  - "Agent-queryable pre-training knowledge graph with Markdown technique specs, typed dependency edges and MCP/REST retrieval"
best_for:
  - "You need to compare pre-training techniques across scale regimes, modalities, hardware backends and evidence quality before running an experiment."
  - "You want an agent to query a cited knowledge base over MCP for technique dependencies, conflicts, recipes or loss-spike diagnostics."
avoid_if:
  - "You need a training framework or runnable implementation of each technique; pretrain-index is a curated knowledge base and query layer."
  - "You need a large community-maintained corpus with independent editorial review; this is a new single-maintainer project with AI-assisted synthesis."
upstream_dependencies: []
downstream_consumers: []
alternatives: [huggingface-datasets]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: GitHub README/LICENSE/LICENSING, releases v0.1.0 (2026-12-19) and v0.7.1 (2026-12-23), pretrainindex.org docs/API and ungh metadata (1,826 stars; created 2026-12-19; pushed 2026-12-27). Content CC0-1.0, code MIT; TypeScript. No API call or local run."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

pretrain-index is a Markdown-first knowledge base and typed lite-graph of foundation-model pre-training techniques, published by Sudhendra Kambhamettu on 2026-12-19 and updated through v0.7.1 on 2026-12-23. It organises technique specs, composed training recipes, frontier-lab hardware dossiers, symptom-driven playbooks and open problems across eight pillars, nine modalities and scale regimes from sub-500M-parameter speedruns to frontier runs. The repository also ships a CLI, a SQLite FTS5 and edge-compiled search layer, a REST API with Scalar documentation, and MCP servers over stdio and Streamable HTTP.

## Why it's in the Arsenal

Pre-training knowledge is scattered across papers, technical reports, training logs and practitioner notes, with evidence often mixed together. pretrain-index separates controlled ablations from production adoption, lore and hypotheses, and links techniques through typed edges such as `requires`, `conflicts_with` and `evolved_from`. For agents, the same corpus is queryable as Markdown, JSON, REST or MCP. That makes it a useful reference layer for experiment planning and a concrete example of schema-enforced provenance in a knowledge base. It is a dataset and query product, not a training tool.

## Architecture

The corpus lives as Markdown files with YAML frontmatter under `techniques/`, `recipes/`, `labs/`, `playbooks/` and `open-problems/`. TypeScript scripts validate the schema and graph invariants, compile the corpus into a SQLite FTS5 index and an in-memory Workers bundle, and expose a Hono REST API, Scalar OpenAPI docs, a CLI and an MCP server. The lite-graph is stored as four optional YAML edge lists and compiled into a SQLite edge table and `graph.json` for conflict checks and lineage traces. The MCP surface exposes 15 read-only tools and three resources, including `search_techniques`, `recommend_for_setup`, `check_stack`, `trace_lineage`, `diagnose_symptom` and `diff_recipes`. The site deploys as a roughly 506 KB gzipped Cloudflare edge bundle with static JSON export paths.

## Ecosystem Position

pretrain-index overlaps with [Hugging Face Datasets](./huggingface-datasets.md) as a distribution channel and with curated paper or technique lists as a reference, but it is neither a general dataset hub nor a generic RAG engine. Compared with a static awesome-list or PDF collection, it adds typed cross-technique edges, evidence tiers, a schema validator, API endpoints and MCP tools. Compared with a full experiment tracker or training framework, it does not run training jobs or store your own runs. It sits beside specialised retrieval projects such as [GNO](./gno.md) or [GraphRAG](./graphrag.md), which could index the Markdown corpus while pretrain-index supplies the curated schema and relationship graph.

## Getting Started

The project is a Node.js and TypeScript repository; consumers can query the hosted workbench, API or MCP endpoint without installing anything. For a local checkout, the README documents `npm` commands for the CLI, build and MCP server:

```bash
npm install
npm run cli -- search "grouped query attention"
npm run cli -- check-stack muon-optimizer --with qk-norm
npm run cli -- labs --accelerator TPU
```

The project exposes a remote Streamable HTTP MCP endpoint documented on its site, and the static index is at `/api/v1/index.jsonl`. Local MCP clients can run `npm --prefix /path/to/pretrain-index run --silent mcp`. Start with `get_manifest` to see valid filter IDs, then call `search_techniques` with `compact: true` before fetching a full technique.

## Key Use Cases

1. **Experiment planning**: filter techniques by model scale, modality, hardware backend and optimization axis, then check conflicts and prerequisites before combining changes.
2. **Agent-assisted diagnosis**: let an MCP agent map a symptom such as a loss spike or routing collapse to a playbook and retrieve the relevant technique specs with cited observations.
3. **Lab and recipe research**: compare accelerator fleets, interconnects and composed training recipes across model generations without reading dozens of separate reports.

## Strengths

- Every observation is tied to a source URL and locator, with explicit T1–T5 evidence tiers instead of blending all claims together.
- The typed lite-graph supports conflict, dependency and lineage queries without operating a graph database.
- One corpus serves Markdown readers, a CLI, REST/Scalar docs, JSONL exports, a web workbench and two MCP transports.
- The project is active with v0.1.0 on 2026-12-19 and v0.7.1 on 2026-12-23, and the content and code have clear CC0/MIT licensing.

## Limitations

The README says the initial corpus was authored as clean-room synthesis using AI-assisted literature research, so errors, stale verdicts or misattributed metrics are possible and depend on ongoing citation audits. Counts change between releases: the review-time README lists 360 technique specs, 1,480 edges, 25 lab folders and 1,121 sources, while earlier releases and third-party reviews reported different numbers. The evidence tiers are editorial classifications, not independent replications, and no independent quality audit was identified. The project was created on 2026-12-19 and is largely maintained by one author; one third-party review reported that the remote MCP endpoint timed out during its test, though the HTTP API worked. This entry did not run the CLI, API or MCP server.

## Relation to the Arsenal

pretrain-index sits in the data-and-retrieval phase beside [Hugging Face Datasets](./huggingface-datasets.md), and it complements research and training entries rather than replacing a training framework. For teams building agent retrieval over technical knowledge, compare its schema-validated Markdown and lite-graph approach with [GNO](./gno.md) for local file indexing or [GraphRAG](./graphrag.md) for large document graphs. Its MCP interface also makes it a source an agent can consult before choosing a pre-training experiment.

## Resources

- [GitHub repository](https://github.com/Sudhendra/pretrain-index)
- [Live workbench](https://pretrainindex.org/)
- [REST API and Scalar docs](https://pretrainindex.org/docs/)
- [Hugging Face dataset](https://huggingface.co/datasets/Sudhendra/pretrain-index)
- [Release v0.7.1](https://github.com/Sudhendra/pretrain-index/releases/tag/v0.7.1)
- [Licensing notes](https://github.com/Sudhendra/pretrain-index/blob/main/LICENSING.md)
- [Zenodo record](https://doi.org/10.5281/zenodo.25500092)
