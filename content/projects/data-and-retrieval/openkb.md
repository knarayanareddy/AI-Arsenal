---
id: openkb
name: OpenKB
version_tracked: null
artifact_type: tool
category: rag
subcategory: document-processing
description: CLI knowledge-base compiler that turns raw documents into an interlinked LLM-maintained wiki using vectorless PageIndex retrieval
github_url: https://github.com/VectifyAI/OpenKB
license: Apache-2.0
primary_language: Python
org_or_maintainer: VectifyAI
tags:
  - rag
  - retrieval
  - llm
  - local
  - reasoning
maturity: beta
cost_model: open-source
github_stars: 5102
github_stars_last_30d: 5
trending_score: 30
last_commit: "2026-07-22"
docs_url: null
demo_url: null
paper_url: null
paper_id: null
phase: data-and-retrieval
domain:
  - general-purpose
relation_to_stack:
  - deploy-as-is
  - build-on-top
health_signals:
  - org-backed
  - community-driven
ecosystem_role:
  - Document-to-wiki compiler whose LLM-generated summaries, concept pages, and cross-references grow a reusable knowledge base
best_for:
  - You want to compile long documents into a structured wiki with summaries, entity pages, and cross-references instead of running a traditional vector RAG stack
  - You prefer PageIndex's vectorless, reasoning-based retrieval for long documents and want a CLI-first workflow
  - You are building a durable knowledge base where understanding compounds over time across repeated questions
avoid_if:
  - You need low-latency high-QPS retrieval over constantly changing corpora; compiling and updating wiki pages with models is slower than a vector index
  - You cannot send documents to an LLM provider or cannot review generated pages for factual errors
  - You need an actively maintained API with recent commits; the last recorded commit here is 2026-07-22, so verify the project is still moving
upstream_dependencies: []
downstream_consumers: []
alternatives:
  - openviking
  - weknora
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: |-
  Verified against official GitHub repository/docs and independent hands-on OpenKB review (https://blog.zakaria.lu/openkb-knowledge-that-compiles, 2026-08-30) on 2026-12-25; no hands-on run.

  Promoted to reviewed on 2026-12-26; batch report: docs/reports/draft-promotion-2026-12-26-projects-tools.md
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: watching
---

## Overview

OpenKB is an open-source command-line system from VectifyAI that compiles raw documents into an interlinked, wiki-style knowledge base using LLMs. It follows a concept described by Andrej Karpathy in which models generate summaries, concept pages, and cross-references that are maintained automatically. It is powered by PageIndex's vectorless, reasoning-based retrieval for long documents and generates entity pages for people, organizations, places, and products.

## Why it's in the Arsenal

- It is a concrete alternative to traditional vector RAG, turning documents into a maintained wiki rather than a pile of embedded chunks.
- The PageIndex reasoning-based retrieval approach is a distinct design point for long-document questions.
- The CLI workflow and optional web workbench make it testable without building a custom ingestion pipeline.

## Architecture

OpenKB ingests documents and uses an LLM to generate wiki pages, summaries, concept links, and entity pages, following the Google Open Knowledge Format for knowledge sharing. At query time, PageIndex offers vectorless reasoning-based retrieval over long documents instead of approximate nearest-neighbor search in a vector database. The CLI initializes a knowledge base, adds documents, and answers questions or runs chat; an optional `openkb[web]` workbench provides a UI. Because the wiki is model-generated, page quality and cross-reference accuracy depend on the model and document structure.

## Ecosystem Position

OpenKB overlaps OpenViking and WeKnora on knowledge organization, but it is a CLI compiler for a wiki rather than a context database or an enterprise agent platform. Compared with a classic RAG stack, it avoids a vector database and emphasizes durable, human-readable pages; compared with a note-taking wiki, it adds LLM compilation and reasoning retrieval. It is not a real-time search engine, and readers should compare its reasoning-retrieval latency and accuracy with a hybrid vector system on their own corpus.

## Getting Started

Install with `pip install openkb`, create a directory for the knowledge base, initialize it, add documents, and ask a question or start interactive chat. Use `pip install "openkb[web]"` for the workbench and configure an LLM provider as documented. The README links the CLI steps and PageIndex; start with a small document set and inspect generated pages for unsupported claims.

## Key Use Cases

1. **Long-document research base**: compile reports and papers into linked concept pages that answer follow-up questions.
2. **Entity-centric knowledge base**: generate pages for people, organizations, and products mentioned across documents.
3. **Vectorless RAG experiment**: compare PageIndex reasoning retrieval against a conventional vector index on the same corpus.

## Strengths

- Wiki-style compilation creates reusable, inspectable knowledge rather than transient chunks.
- PageIndex vectorless retrieval is a meaningful alternative to a vector database.
- CLI and optional web workbench with an Apache-2.0 codebase.

## Limitations

- The last recorded commit is 2026-07-22, so maintenance activity is uncertain; check issues and releases before adopting it for a long-lived system.
- Generated wiki pages can contain mistakes, stale summaries, or incorrect cross-references, especially with conflicting sources; human review and source links are required.
- Compilation and reasoning-based retrieval call models and are slower than a local vector index; the README's claims were not independently benchmarked here, and no knowledge base was built.

## Relation to the Arsenal

OpenKB belongs in the data-and-retrieval phase as a document-to-wiki compiler beside OpenViking and WeKnora. Read it when the goal is durable, compiled knowledge from long documents rather than a vector index; pair it with evaluation entries to measure answer quality and page accuracy on your corpus.

## Resources

- [GitHub repository](https://github.com/VectifyAI/OpenKB)
- [PageIndex](https://github.com/VectifyAI/PageIndex)
- [OpenKB quickstart](https://github.com/VectifyAI/OpenKB#-getting-started)
