---
id: loison-2026-vidore-v3
title: 'ViDoRe V3: A Comprehensive Evaluation of Retrieval Augmented Generation in Complex Real-World Scenarios'
phase: retrieval-and-memory
venue: acl
year: 2026
authors:
  - 'Loison, A.'
  - 'Macé, Q.'
  - 'Edy, A.'
  - 'Xing, V.'
  - 'et al.'
arxiv_id: '2601.08620'
arxiv_url: https://arxiv.org/abs/2601.08620
pdf_url: https://arxiv.org/pdf/2601.08620
code_url: null
venue_url: null
practical_applicability: high
reproduction_status: no-code
result_status: current
has_code: false
tldr: 'ViDoRe v3 is a multimodal RAG benchmark of 10 visually rich document collections, about 26,000 pages and 3,099 human-verified queries in six languages; visual retrievers beat textual ones but grounding remains weak.'
key_contribution: 'Releases a large multimodal RAG benchmark with multi-type queries, bounding-box annotations and verified reference answers built through 12,000 hours of human annotation, and evaluates retrieval, reranking and generation jointly.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - evaluation
  - rag
  - retrieval
  - multimodal
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: arXiv:2601.08620 abs/HTML, ACL 2026 record. Independent: OpenAlex https://openalex.org/W7166804103 (88 citations); Hugging Face Papers (https://huggingface.co/papers/2601.08620). Abstract-level review; no hands-on run."
---

## Overview

ViDoRe v3 evaluates retrieval-augmented generation over visually rich documents, where answers depend on tables, charts, diagrams and multi-document synthesis rather than plain text. The benchmark covers ten datasets across professional domains, with roughly 26,000 document pages and 3,099 human-verified queries, each available in six languages. Its annotations include retrieval relevance, bounding boxes and reference answers, allowing retrieval, grounding and generation to be scored separately and together.

## Why it's in the Arsenal

- It closes a gap in text-heavy RAG benchmarks by measuring visual document understanding with real page images and fine-grained grounding annotations.
- The multi-language, multi-domain design makes it useful for testing retrieval and reranking choices before committing to a document-AI stack.
- It evaluates retrieval and generation in one protocol, so failures in visual grounding can be separated from failures in answer synthesis.

## Core Contribution

The core artifact is a human-annotated multimodal RAG benchmark. Rather than asking only whether the right document was retrieved, ViDoRe v3 records which page regions support an answer and supplies verified reference answers, with queries spanning factual lookup and cross-document synthesis. It also provides an evaluation of modern RAG pipelines showing how visual retrieval, late-interaction models, reranking and context modality affect final answer quality.

## Key Results

- ViDoRe v3 spans 10 datasets, about 26,000 document pages and 3,099 human-verified queries available in six languages, with annotations for retrieval relevance, bounding-box localization and reference answers (2026).
- In the benchmark's evaluation of state-of-the-art RAG pipelines, visual retrievers outperform textual retrievers, while late-interaction models and textual reranking substantially improve results (2026).
- Hybrid or purely visual contexts improve answer generation quality, yet evaluated models still struggle with non-textual elements, open-ended queries and fine-grained visual grounding (2026).

## Methodology

The authors collect visually rich documents across professional domains and create multi-type queries that require locating evidence at page and region level. Human annotators mark relevant pages and bounding boxes and verify reference answers over roughly 12,000 hours of annotation. RAG pipelines are then evaluated in stages: retrieval relevance, localization, and generation quality, with controlled comparisons of text-only versus visual retrievers, late-interaction and reranking components, and text, visual or hybrid context supplied to the generator.

## Practical Applicability

If your RAG system ingests PDFs with charts, financial tables or diagrams, do not assume OCR-to-text plus a text retriever is sufficient; test a visual retriever and late-interaction or reranking stage on ViDoRe v3-style tasks. Measure page-level recall, region grounding and answer correctness separately, because a pipeline can retrieve the right page but miss the table cell that supports the answer. Use the bilingual splits to check language transfer, and remember the benchmark's professional-document mix may not reflect your own forms or handwritten material.

## Limitations & Critiques

The abstract reports directional findings rather than per-model scores, confidence intervals or cost comparisons. Annotation quality depends on the author team's protocol, and the benchmark's licence and dataset access were not verified here. The evaluation focuses on open-domain visual-document QA; agentic multi-turn retrieval and tool use are outside the reported setup. No code or dataset repository was linked on the arXiv page checked on 2026-12-26, and no independent reproduction was identified. Fine-grained grounding remains unsolved in the reported results, so a high retrieval score should not be read as reliable source attribution.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-26. The abstract says the benchmark is released under a commercially permissive licence, but its link and access terms were not fetched for this entry. Follow-up work may add harder visual queries or agentic retrieval baselines; no such results are recorded here.

## Relation to the Arsenal

ViDoRe v3 sits beside text RAG evaluations such as RAGTruth and CRAG, and beside multimodal retrieval systems such as VideoRAG and visual-document RAG projects. It pairs well with evaluation tools and benchmark entries for retrieval plus generation, especially when a team needs to justify a visual retriever or reranker.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2601.08620)
- [arXiv](https://arxiv.org/abs/2601.08620)
