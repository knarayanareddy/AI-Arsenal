---
id: nemo-retriever
name: NeMo Retriever Library
version_tracked: "26.12.1"
artifact_type: framework
category: rag
subcategory: document-processing
description: "NVIDIA document extraction pipeline turning PDFs, tables, charts and images into structured RAG-ready JSON and embeddings"
github_url: "https://github.com/NVIDIA/NeMo-Retriever"
license: Apache-2.0
primary_language: Python
org_or_maintainer: "NVIDIA"
tags: [rag, retrieval, multimodal, vision, data, self-hosted]
maturity: production
cost_model: open-source
github_stars: 3146
trending_score: 0
last_commit: "2026-12-19"
docs_url: "https://docs.nvidia.com/nemo/retriever/latest/"
demo_url: null
paper_url: null
paper_id: null
phase: data-and-retrieval
domain: [language, vision, multimodal]
relation_to_stack: [deploy-as-is, build-on-top]
health_signals: [actively-maintained, org-backed]
ecosystem_role:
  - "GPU-accelerated document ingestion framework that classifies, extracts and embeds text, tables, charts and infographics for enterprise RAG"
best_for:
  - "Your RAG pipeline must preserve tables, charts and scanned page layout from enterprise PDFs instead of extracting flat text."
  - "You can run NVIDIA NIM microservices or local GPU models and want a Kubernetes/Helm deployment path for high-volume ingestion."
avoid_if:
  - "You need a lightweight CPU parser for a few hundred simple documents; Docling or pdfctx will be much easier to operate."
  - "You need a turnkey knowledge-base application with user management and chat UI; NeMo Retriever is an ingestion and retrieval library, not a finished product."
upstream_dependencies: []
downstream_consumers: []
alternatives: [docling, marker, llamaparse, unstructured]
integrates_with: [lancedb, langchain, llamaindex]
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: GitHub README/LICENSE, NVIDIA docs, release 26.12.1 (2026-12-10), PyPI 26.12.1 and ungh metadata (3,146 stars; created 2024-08-22; pushed 2026-12-19). Apache-2.0/Python. Main branch can be ahead of supported release lines. No GPU or Kubernetes run."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

NeMo Retriever Library is NVIDIA's open-source framework for extracting structured content from PDFs, Office documents, HTML, images and other enterprise inputs. It splits documents into pages, classifies artifacts such as text, tables, charts and infographics, extracts them through OCR or layout models and emits a defined JSON schema. It can then compute embeddings and load vectors into LanceDB. The project was formerly associated with NVIDIA Ingest, and its 26.12.1 release was published on 2026-12-10.

## Why it's in the Arsenal

Enterprise RAG often fails before retrieval starts because a PDF parser turns a financial table or chart into unusable text. NeMo Retriever treats ingestion as a multi-stage pipeline with page-level parallelism and artifact-specific extraction, then connects the output to embeddings and a vector store. It is a useful reference for teams that need GPU-backed throughput, Kubernetes deployment and NVIDIA's NIM serving stack. Its size and vendor dependencies also make it a clear contrast to lightweight parsers in the catalog.

## Architecture

A Python ingestion client exposes chainable, lazily executed tasks: files or URLs feed `extract`, then `embed` and `vdb_upload`. The extraction stage runs per page, classifies content types, applies OCR where needed and preserves tables, charts and infographics in structured fields. Local development can use Hugging Face models on local GPUs or NIMs hosted on build.nvidia.com; production deployments use NIM microservices with the repository's Helm chart or service image. The pipeline can store vectors in LanceDB, and outputs can be consumed as DataFrames or Markdown by LlamaIndex and LangChain examples. The repository is transitioning away from legacy ingestion APIs and the main branch may run ahead of the supported release branch.

## Ecosystem Position

NeMo Retriever overlaps with [Docling](./docling.md), [Marker](./marker.md), [LlamaParse](./llamaparse.md) and [Unstructured](./unstructured.md), but it is much more of a deployed ingestion platform. Compared with Docling, it adds NVIDIA NIM serving, Helm/Kubernetes deployment and an end-to-end embedding and LanceDB path, at the cost of GPU and operational complexity. Marker and LlamaParse focus on document conversion, while NeMo Retriever adds page-level extraction services and failure handling across tasks. It complements [LanceDB](./lancedb.md) and higher-level frameworks such as LangChain or LlamaIndex rather than competing with them.

## Getting Started

The README shows a small-scale library flow for fewer than roughly 100 PDFs using local GPU models or hosted NIMs:

```python
from nemo_retriever import create_ingestor

ingestor = (
    create_ingestor(run_mode="batch")
    .files(["data/multimodal_test.pdf"])
    .extract(extract_text=True, extract_tables=True, extract_charts=True, extract_infographics=True)
    .embed()
    .vdb_upload()
)
chunks = ingestor.ingest()
```

Install the library from the official quickstart, then follow the Helm chart for production. The PyPI artifact is `nemo-retriever`; the stable release line is documented in the repository, and deployments should pin a supported tag instead of tracking `main`.

## Key Use Cases

1. **Financial report ingestion**: extract statements, tables and chart data from annual reports before indexing them for question answering.
2. **Large on-premises document pipelines**: run page-parallel extraction on Kubernetes with NIM microservices and store embeddings in LanceDB.
3. **Multimodal RAG research**: compare OCR, layout and vision extraction paths over a controlled set of PDFs using one pipeline interface.

## Strengths

- Page-level extraction separates text, tables, charts and infographics instead of flattening every page into one string.
- The same orchestration layer can call local models or NIM microservices and can compute embeddings and upload vectors.
- NVIDIA backs the project with documentation, Helm charts, service images and examples for LangChain and LlamaIndex.
- The 26.12.1 release and active repository show current maintenance; Apache-2.0 covers the library code.

## Limitations

The full production path expects GPUs, NIM microservices and Kubernetes, which is much heavier than a local Python parser. The code license does not cover every external component: optional Adobe PDF services and the default Nemotron embedding model have separate terms, and users must review them. The default branch tracks development, so operators should pin a supported release branch. The README also notes that legacy ingestion APIs are being phased out, which creates migration work. Authentication, network controls and production security remain the deployer's responsibility, and no independent benchmark or cluster run was performed for this entry.

## Relation to the Arsenal

NeMo Retriever belongs in the data-and-retrieval phase next to [Docling](./docling.md), [Marker](./marker.md), [LlamaParse](./llamaparse.md), [Unstructured](./unstructured.md) and [LanceDB](./lancedb.md). Choose it when extraction must handle complex page layouts at GPU-backed scale; choose Docling or pdfctx for local CPU workflows. Higher-level RAG systems such as [RAGFlow](./ragflow.md) or [GraphRAG](./graphrag.md) could call it as an ingestion stage. The catalog's LangChain and LlamaIndex entries cover the downstream retrieval application layer.

## Resources

- [GitHub repository](https://github.com/NVIDIA/NeMo-Retriever)
- [Official documentation](https://docs.nvidia.com/nemo/retriever/latest/)
- [Release 26.12.1](https://github.com/NVIDIA/NeMo-Retriever/releases/tag/26.12.1)
- [PyPI package](https://pypi.org/project/nemo-retriever/)
- [Apache-2.0 license](https://github.com/NVIDIA/NeMo-Retriever/blob/main/LICENSE)
