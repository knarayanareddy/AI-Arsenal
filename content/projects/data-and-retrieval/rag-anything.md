---
id: rag-anything
name: RAG-Anything
version_tracked: null
artifact_type: framework
category: rag
subcategory: advanced-rag
description: "All-in-one multimodal RAG framework built on LightRAG for parsing and querying text, images, tables and equations"
github_url: "https://github.com/HKUDS/RAG-Anything"
license: MIT
primary_language: Python
org_or_maintainer: HKUDS
tags: [rag, retrieval, multimodal, graphs]
maturity: beta
cost_model: open-source
github_stars: 25877
github_stars_last_30d: 23
trending_score: 32
last_commit: "2026-12-28"
docs_url: "https://github.com/HKUDS/RAG-Anything/tree/main/docs"
demo_url: null
paper_url: "https://arxiv.org/abs/2510.12323"
paper_id: null
phase: data-and-retrieval
domain: [language, vision, multimodal]
relation_to_stack: [build-on-top, deploy-as-is]
health_signals: [org-backed, research-origin, actively-maintained, community-driven]
ecosystem_role:
  - "Multimodal document RAG framework that builds text-and-visual knowledge graphs on top of LightRAG"
best_for:
  - "Your corpus contains PDFs, Office files and images with interleaved text, tables, charts and equations"
  - "You want one multimodal ingestion and query path instead of stitching a parser, a vision model and a graph RAG system together"
  - "You already use or are evaluating LightRAG and need native multimodal support"
avoid_if:
  - "Your documents are plain text and you want the smallest possible RAG stack; RAG-Anything adds parsing and multimodal processing overhead"
  - "You cannot pay for vision-model calls or provide a GPU or hosted parser for image-heavy content"
  - "You need a fully managed platform with stable APIs and vendor support"
upstream_dependencies: [lightrag]
downstream_consumers: []
alternatives: [lightrag, ragflow, illuin-tech-colpali]
integrates_with: [lightrag]
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: 'Reviewed 2026-12-26 against official README, docs and arXiv 2510.12323; independent andrew.ooo review (https://andrew.ooo/posts/rag-anything-hkuds-multimodal-rag-framework) confirms multimodal parsing, dual-graph retrieval and heavy MinerU install. Repo metadata: 25,854 stars, MIT, push 2026-12-23.'
added_date: "2026-12-26"
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

RAG-Anything is an all-in-one multimodal document RAG framework built on LightRAG. It processes documents that mix text, images, tables, equations, charts and multimedia through a single ingestion and query interface. Its technical report is arXiv 2510.12323, and its README documents dedicated multimodal processors, a multimodal knowledge graph, parsing options and hybrid retrieval.

## Why it's in the Arsenal

Real technical documents rarely contain only prose. Most RAG pipelines bolt a parser and a vision model onto a text-only retriever, losing the relationship between a sentence and the chart it references. RAG-Anything makes multimodal processing and cross-modal relationships part of the retrieval model. Because it builds on LightRAG, it also gives a concrete example of how a graph-based RAG backend can be extended rather than replaced.

## Architecture

The README describes three layers. A multi-modal content understanding pipeline automatically categorizes and routes content types through concurrent textual and multimodal channels, extracting document hierarchy and inter-element relationships during transformation. A multimodal analysis engine applies modality-aware processors for images, tables, equations and heterogeneous content. A multimodal knowledge graph performs entity extraction and cross-modal relationship discovery.

On top of those layers sits a hybrid retrieval and query path with VLM-enhanced query mode, a context configuration module and support for documents, images, Office files and other formats. Operators can choose a MinerU-based parsing workflow or inject already parsed content lists from an external parser, and adaptive processing modes let the pipeline skip parsing when preprocessed content exists. The package is Python, installs from the repository or PyPI per the README, and exposes a Python API, CLI and an OpenAI-compatible server surface according to its documentation. LightRAG is the required graph and retrieval backend, so indexing and storage behavior inherit LightRAG's design.

## Ecosystem Position

RAG-Anything competes with RAGFlow, ColPali-based visual retrieval and other multimodal RAG systems, while directly extending LightRAG. Compared with LightRAG, it adds multimodal parsing, VLM queries and modality-aware knowledge-graph extraction but keeps the same graph storage model. Compared with ColPali, which retrieves page images through vision-language embeddings, RAG-Anything parses and structures text, tables and figures into a knowledge graph. Compared with RAGFlow, it is a framework that developers compose in Python rather than a full document-AI platform with a UI. It is not a standalone vector database or an OCR service, although it can use MinerU for parsing.

## Getting Started

The README's quick-start path installs the package and its dependencies, configures model and embedding providers, and initializes LightRAG storage. Follow the docs directory for parsing, VLM-enhanced queries, context-aware processing and direct content-list insertion. Start with a small mixed document to verify that tables and images are extracted, linked and retrieved before indexing a large corpus.

```bash
# Clone and install per README; then follow docs/ for parser and query setup.
git clone https://github.com/HKUDS/RAG-Anything.git
```

## Key Use Cases

1. **Technical documentation search**: query manuals and papers where diagrams, tables and equations carry meaning alongside the prose.
2. **Financial and research reports**: connect narrative sections to tables and charts and retrieve both through one knowledge graph.
3. **Multimodal RAG research**: compare MinerU parsing against pre-parsed content injection and VLM query modes on the same corpus.

## Strengths

- Treats text, images, tables and equations as one multimodal ingestion and retrieval problem.
- Builds cross-modal relationships into the knowledge graph instead of returning isolated image or text chunks.
- Supports both MinerU parsing and externally pre-parsed content, which helps when a team already has a parser.
- Maintained by an active research group and backed by a technical report.

## Limitations

- Vision-model calls and multimodal parsing increase indexing cost and latency compared with text-only RAG.
- The framework inherits LightRAG's graph storage and indexing tradeoffs; large corpora need storage and performance planning.
- Parsing quality depends heavily on the chosen parser and document layout; complex scans, handwriting or unusual tables can still fail.
- It is a developer framework without a polished admin UI or vendor SLA, and APIs evolve quickly.
- The technical report is project-authored; no independent benchmark verification was performed for this entry.

## Relation to the Arsenal

RAG-Anything belongs in data-and-retrieval beside LightRAG, RAGFlow and ColPali. It is the multimodal extension to choose when a LightRAG-style knowledge graph is already in the design. Pair it with document parsing projects such as Docling or Marker when evaluating extraction quality, and with evaluation entries when comparing multimodal retrieval against text-only baselines.

## Resources

- [Paper: RAG-Anything](https://arxiv.org/abs/2510.12323)
- [Documentation](https://github.com/HKUDS/RAG-Anything/tree/main/docs)
- [GitHub repository](https://github.com/HKUDS/RAG-Anything)
