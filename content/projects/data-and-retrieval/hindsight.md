---
id: hindsight
name: Hindsight
version_tracked: null
artifact_type: platform
category: rag
subcategory: advanced-rag
description: Agent memory system focused on learning from experience with retain, recall, and reflect operations and self-hosted or cloud modes
github_url: https://github.com/hindsightai/hindsight
license: MIT
primary_language: Python
org_or_maintainer: Hindsight AI
tags:
  - agents
  - memory
  - retrieval
  - stateful
  - local
maturity: beta
cost_model: open-source
github_stars: 76410
trending_score: 0
last_commit: '2026-12-23'
docs_url: https://hindsight.ai/oss
demo_url: null
paper_url: https://arxiv.org/abs/2512.12818
paper_id: null
phase: data-and-retrieval
domain:
  - general-purpose
relation_to_stack:
  - build-on-top
  - deploy-as-is
health_signals:
  - actively-maintained
  - org-backed
  - community-driven
ecosystem_role:
  - Memory service and client library whose retain, recall, and reflect operations aim to turn experience into reusable agent memory
best_for:
  - You want an agent to retain experience over time and retrieve it through memory operations rather than only replaying chat history
  - You need a self-hosted memory server or Python embedded mode with Python and Node.js clients
  - You are comparing memory architectures and want an open implementation with a published paper and benchmark site
avoid_if:
  - You need a lightweight in-memory conversation buffer; a full memory server and model-backed compression are unnecessary overhead
  - You cannot send stored memories through a model or cannot host the service where data residency matters
  - You need a mature API with years of stability; this is a young, fast-changing memory project
upstream_dependencies: []
downstream_consumers: []
alternatives:
  - supermemory
  - mem-os
  - claude-mem
integrates_with: []
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: 'Stars (76,410), licence (MIT) and last commit (2026-12-23) were read from the GitHub repository page and commits Atom feed on 2026-12-25. Retain/recall/reflect, server, client, and benchmark claims come from the README and links; no memory workload was run. Still draft: weak third-party citation removed in the 2026-12-26 audit.'
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

Hindsight is an agent memory system from Hindsight AI, formerly Vectorize. The README describes it as focused on making agents learn over time rather than only recalling conversation history, with retain, recall, and reflect operations. It can run as a self-hosted server or through a Python client, offers a Python embedded mode, and provides Python and Node.js clients plus an LLM wrapper that recalls memories before a call; the README also links a paper and benchmark site.

## Why it's in the Arsenal

- It is an open memory platform with strong public adoption, a clear API surface, and a published paper and benchmark links.
- The retain, recall, and reflect operations give a concrete decomposition for memory workflows beyond vector search.
- Both server and embedded modes let teams choose between a shared service and an in-process dependency.

## Architecture

Hindsight stores retained facts or memories and exposes recall for retrieval plus reflect for generating a response that uses memory disposition. A server mode runs locally or via Docker, while clients call it over HTTP; an embedded Python mode avoids a separate server. An LLM wrapper can automatically recall relevant memories before forwarding a prompt, and clients are available for Python and Node.js. The README warns that the default wrapper targets Hindsight Cloud unless a self-hosted API URL is passed, so deployment choice changes the data path.

## Ecosystem Position

Hindsight overlaps Supermemory, MemOS, and claude-mem on agent memory, but it emphasizes learning from experience through retain/recall/reflect rather than only recency-based recall or session archeology. Compared with a vector database, it adds memory operations, extraction, and a model-backed reflect step; compared with a hosted memory API, it offers a self-hosted server and MIT licence. It is not a full RAG framework, and teams still need to decide what should be stored and how memory quality is evaluated.

## Getting Started

Start a self-hosted server with the documented Docker command or `pip install hindsight-api`, then connect a Python or Node.js client; for local use, install `hindsight-client` or the embedded Python package. Pass `hindsight_api_url` explicitly when you want the LLM wrapper to use your self-hosted server instead of the cloud default. The README includes quick-start retain, recall, and reflect examples and a benchmark site.

## Key Use Cases

1. **Long-lived assistant memory**: retain user preferences and past decisions, recall them on later turns, and reflect a disposition-aware answer.
2. **Agent skill learning**: store successful procedures and retrieved evidence so later tasks can reuse them.
3. **Self-hosted memory service**: run one memory backend for several agents and clients while keeping data on your infrastructure.

## Strengths

- Clear memory API with retain, recall, and reflect plus server, embedded, and wrapper integration paths.
- Open MIT implementation with Python and Node.js clients and links to a paper and benchmark site.
- Self-hosted mode avoids the cloud default when configured explicitly.

## Limitations

- The README's "most popular" and benchmark claims are vendor-reported and were not independently reproduced here; memory quality depends heavily on what is retained and how retrieval is evaluated.
- The LLM wrapper defaults to the cloud service unless a self-hosted URL is passed, which can leak data if configuration is missed; review defaults before production use.
- Reflection and extraction call models, adding cost and latency, and the project is young with a fast-changing API; no memory workload or benchmark was run for this entry.

## Relation to the Arsenal

Hindsight belongs in the data-and-retrieval phase as an agent memory platform beside Supermemory, MemOS, and claude-mem. Read it when the question is how an agent accumulates useful experience over time, not only how to store embeddings. It complements evaluation and observability entries because memory quality needs its own tests.

## Resources

- [GitHub repository](https://github.com/hindsightai/hindsight)
- [Hindsight OSS documentation](https://hindsight.ai/oss)
- [Hindsight benchmark site](https://benchmarks.hindsight.ai/)
