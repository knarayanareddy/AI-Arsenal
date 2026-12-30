---
id: "chaurasia-2026-visual-document-retrieval-survey"
title: "Advances in Visual Document Retrieval: Architectures, Benchmarks, and Challenges"
phase: "surveys"
venue: "arxiv-preprint"
year: 2026
authors:
  - "Chaurasia, P."
  - "Mohanta, B. B. S."
  - "Viji, R. A."
  - "Adhikari, N."
  - "et al."
arxiv_id: "2612.31527"
arxiv_url: "https://arxiv.org/abs/2612.31527"
pdf_url: "https://arxiv.org/pdf/2612.31527"
code_url: null
venue_url: null
practical_applicability: "high"
reproduction_status: "no-code"
result_status: "current"
has_code: false
tldr: "This survey maps OCR-free visual document retrieval from LayoutLM and CLIP to ColPali-style late interaction, single-vector DSE, and dual-mode jina-embeddings-v4, and flags weak sub-page grounding and reranking gaps."
key_contribution: "Organizes visual document retrieval into multi-vector late interaction, dense single-vector embedding, and unified dual-mode retrieval; compares models across benchmarks and identifies six research frontiers including sub-page grounding, multilingual degradation, and reranking gaps."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - retrieval
  - multimodal
  - vision
  - benchmark
  - new-arrival
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: arXiv:2612.31527 abs page (HTTP 200); posted 2026-12-18; accepted book chapter for a forthcoming CRC Press / Taylor & Francis volume per comment. Abstract-level review; no code and no independent reproduction identified."
---

## Overview

Visually rich documents such as annual reports and scientific papers carry meaning in layout, tables and figures that OCR-based pipelines lose or distort. This book chapter surveys visual document retrieval, which embeds page images directly with vision-language models instead of extracting text first. It traces the field from text embeddings and LayoutLM through CLIP, Donut and Flamingo, then compares three architecture families: multi-vector late interaction, dense single-vector embedding and unified dual-mode retrieval.

## Why it's in the Arsenal

- It gives a single map of the OCR-free visual retrieval design space, separating per-patch late interaction from single-vector and dual-mode approaches.
- It focuses on page-level visual evidence such as tables and figures, which text-only RAG pipelines often mishandle.
- It lists persistent weaknesses, including sub-page grounding, multilingual degradation and weak visual reranking, that should shape an evaluation plan before deployment.

## Core Contribution

The chapter frames visual document retrieval as the bypass of OCR and text chunking in favour of direct page-image embeddings. It traces the technical lineage from text embeddings to LayoutLM for layout, CLIP for contrastive vision-language alignment, Donut for OCR-free document understanding and Flamingo for few-shot multimodal reasoning. It then analyses three architectural families: multi-vector late interaction, represented by ColPali and derivatives, which keeps per-patch embeddings; dense single-vector embedding from the DSE family, which compresses each page into one vector; and unified dual-mode retrieval in jina-embeddings-v4, which supports both from one model. The chapter compares these models across benchmarks and outlines six research frontiers.

## Key Results

Because this is a survey chapter, it reports no new benchmark experiments of its own. Its comparative findings are that multi-vector late interaction retains fine-grained patch matching at higher storage cost, dense single-vector embedding reduces the index to one vector per page, and dual-mode models expose both modes from one checkpoint (2026). The chapter identifies limited sub-page grounding, multilingual degradation and a significant gap between visual and textual reranking effectiveness as persistent challenges across the reviewed benchmarks (2026).

## Methodology

The authors synthesize prior work on visual document retrieval and organize it around model lineage, architecture families and benchmark evidence. They compare multi-vector late interaction, dense single-vector embedding and unified dual-mode retrieval on reported benchmarks, then group open challenges into research frontiers. The chapter is 41 pages with five figures and 13 tables, accepted for a forthcoming CRC Press / Taylor & Francis book. The abstract does not describe a systematic search protocol, inclusion criteria or a meta-analysis of effect sizes.

## Practical Applicability

If you are building RAG over visually rich PDFs such as annual reports, scientific papers or scanned tables, use this chapter to choose a retrieval family before committing to an index. Multi-vector late interaction is the fit when fine-grained figure or table matching matters and storage can grow; single-vector embedding suits large-page collections with tighter budgets; a dual-mode model avoids running separate checkpoints. Plan tests for sub-page grounding, multilingual pages and reranking, because the survey flags those as weak points in current visual retrieval systems.

## Limitations & Critiques

This is a book chapter rather than a systematic review, and the abstract does not report a search protocol, exclusion criteria or a quality assessment of the included studies. The three-family comparison relies on published benchmark results that may use different datasets, prompts and evaluation settings, so the chapter cannot establish a clean ranking of models. It covers publicly documented VDR systems and may miss proprietary production deployments. The six research frontiers are the authors' synthesis rather than tested predictions. No code or benchmark artifact accompanies the chapter, and no independent reproduction was identified as of 2026-12-28.

## Reproductions & Follow-up Work

The chapter has no experimental code to reproduce and no independent reproduction was identified by 2026-12-28. A useful follow-up would build a common protocol that evaluates multi-vector, single-vector and dual-mode models on the same page-level QA and retrieval sets, reports storage and latency, and includes non-English documents. That would turn the chapter's qualitative comparisons into controlled guidance for teams choosing a visual document retriever.

## Relation to the Arsenal

This survey sits with `rao-2026-data-centric-llm-lifecycle-survey` in the data and retrieval literature map, and complements `switzer-2026-llm-wiki-vs-raw-documents`, which studies RAG over compiled text representations rather than page images. For teams working on multimodal RAG, it pairs with `vinodh-2026-e-longrag` on controlling retrieved context and with `li-2026-rank-r1-reproducibility` on the need to validate retrieval claims on more than one benchmark.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.31527)
- [arXiv](https://arxiv.org/abs/2612.31527) — record and abstract checked 2026-12-28
