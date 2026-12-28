---
id: chonkie
name: Chonkie
version_tracked: null
artifact_type: library
category: rag
subcategory: libraries
description: "Lightweight Python chunking library with multiple chunkers, refineries and integrations for RAG ingestion pipelines"
github_url: "https://github.com/feyninc/chonkie"
license: MIT
primary_language: Python
org_or_maintainer: feyninc
tags: [chunking, rag, retrieval, embeddings]
maturity: beta
cost_model: open-source
github_stars: 4873
github_stars_last_30d: 0
trending_score: 30
last_commit: "2026-12-26"
docs_url: "https://docs.chonkie.ai"
demo_url: null
paper_url: null
paper_id: null
phase: data-and-retrieval
domain: [language]
relation_to_stack: [build-on-top]
health_signals: [org-backed, actively-maintained, community-driven]
ecosystem_role:
  - "Small-footprint ingestion library for token, sentence, semantic and recursive chunking before embedding"
best_for:
  - "You need a lightweight Python chunker that avoids a large document-processing dependency for every ingestion job"
  - "Your pipeline needs to test token, sentence, semantic or recursive chunking and feed chunks into a vector database"
  - "You want optional dependencies per chunker and an installed footprint smaller than full parsing suites"
avoid_if:
  - "You need full document layout parsing, OCR or format conversion; Chonkie consumes text and leaves parsing to tools such as Docling or Unstructured"
  - "You cannot install Python packages or extra dependencies for semantic chunking and embedding integrations"
  - "You require independently benchmarked throughput numbers rather than the project's self-reported comparisons"
upstream_dependencies: []
downstream_consumers: []
alternatives: [unstructured, docling]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against feyninc/chonkie README, docs and metadata (4,874 stars; push 2026-12-26). Independent benchmark: Crio.Do test https://resources.criodo.com/tested/chonkie-benchmark found 9.2x vs LlamaIndex (not 33x) and LangChain token splitter faster; no hands-on run."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

Chonkie is a Python chunking library for RAG ingestion pipelines. It provides multiple chunkers, optional refineries and pipeline steps that fetch, chunk, refine, embed and send text into vector databases. The README emphasizes a small install, per-feature extras and integrations with more than thirty tools and vector stores.

## Why it's in the Arsenal

Chunking is a small stage with a large effect on retrieval quality, and many teams either write yet another splitter or install a heavy parsing stack just to split text. Chonkie is a focused library for that stage. It is worth cataloguing because it exposes several chunking strategies behind a shared package boundary and documents the dependency tradeoff of installing only the parts a pipeline needs.

## Architecture

The library is organized around chunkers, refineries and a pipeline that connects ingestion steps. The README's basic example imports `RecursiveChunker` and calls it on text; the docs and README list token, sentence, semantic and other chunker families, along with the ability to install optional dependencies per chunker. The pipeline description covers fetching content, chunking, refining, embedding and shipping to a vector database, with 32-plus integrations and support for 56 languages according to the README.

Chonkie keeps the base package small and follows a rule of minimum installs: users can install only the chunker or integration they need, or install the `all` extra for convenience, which the README discourages for production environments. This means a deployment should choose extras deliberately rather than shipping every optional embedding, tokenizer and vector-store client. It is a Python package and also offers a cloud option; the library itself is the focus here.

## Ecosystem Position

Chonkie compares with broader ingestion libraries such as Unstructured and Docling, but its boundary is narrower. Unstructured and Docling parse files, extract layout and convert formats; Chonkie assumes you already have text and focuses on splitting and refining it. Compared with a one-off recursive character splitter, it adds several chunker strategies, pipeline helpers and integrations, at the cost of optional dependencies. It is not a vector database, an embedding server or a document parser, so it complements those tools rather than replacing them.

## Getting Started

Install with pip or uv, choosing extras for the chunker and integrations you need. The README shows `RecursiveChunker` as a minimal example and recommends reading the docs before installing `chonkie[all]`. Add the chonkie stage after document parsing and before embedding; test chunk sizes and overlap against your own retrieval set rather than accepting the defaults.

```bash
pip install chonkie
# Or install all extras (not recommended for production):
# pip install "chonkie[all]"
```

## Key Use Cases

1. **Custom RAG ingestion**: split parsed text with a chosen chunker and send chunks to a vector database through an integration.
2. **Chunking experiments**: compare token, sentence, semantic and recursive chunking on the same corpus without replacing the rest of the pipeline.
3. **Edge or lightweight services**: use the small base install where a full document-processing library would dominate the image size.

## Strengths

- Focused on chunking, with multiple strategies and optional refinements in one package.
- Minimal base install and per-chunker extras avoid pulling every optional dependency into production.
- Many vector database and embedding integrations shorten pipeline assembly.
- Active maintenance and documentation at docs.chonkie.ai.

## Limitations

- It does not parse PDFs, Office files or images; layout-aware and OCR-heavy documents still need Docling, Unstructured, MinerU or a similar parser first.
- Semantic chunking requires an embedding model and adds cost and latency compared with token or recursive splitting.
- The README's speed and package-size comparisons are project-run benchmarks; no independent reproduction was verified for this entry.
- Installing the `all` extra or several integrations can negate the lightweight advantage and introduce version conflicts.
- Chunking quality still depends on document structure, chunk size, overlap and the downstream retriever; the library cannot choose those for you.

## Relation to the Arsenal

Chonkie belongs in data-and-retrieval near Docling and Unstructured. It is an ingestion-stage component that sits between document parsing and embedding or vector storage. Pair it with chunking strategy guidance, embedding model tools and evaluation entries when tuning retrieval quality.

## Resources

- [Documentation](https://docs.chonkie.ai)
- [GitHub repository](https://github.com/feyninc/chonkie)
- [License](https://github.com/feyninc/chonkie/blob/main/LICENSE)
