---
id: switzer-2026-llm-wiki-vs-raw-documents
title: "RAG over Compiled LLM-Wikis vs. Raw Documents: Per-Stage Failure Attribution and Cost-Scaling"
phase: retrieval-and-memory
venue: arxiv-preprint
year: 2026
authors:
  - "Switzer, C. M."
  - "Weinstein, J. P. D. C."
arxiv_id: "2612.35420"
arxiv_url: https://arxiv.org/abs/2612.35420
pdf_url: https://arxiv.org/pdf/2612.35420
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: "Compiling documents into cross-referenced LLM-wikis did not consistently improve claim recall over raw-document RAG; wikis halved query tokens, but one-time compilation cost grew superlinearly with corpus size."
key_contribution: "Measures answer quality, per-stage failure attribution and cost scaling for LLM-wiki versus raw-document RAG across 150 to 600 documents and two compiler models, and introduces an attribution method for ordered agent pipelines."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - rag
  - retrieval
  - evaluation
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Verified 2026-12-28: arXiv:2612.35420 abs page (posted 2026-12-21; 47 pages; no code link). Abstract-level check; no hands-on run; no independent reproduction identified."
---

## Overview

An LLM-wiki is a set of cross-referenced topic pages that an agent compiles from source documents. This paper tests whether retrieving from such a wiki improves answer quality and lowers query cost compared with retrieving from the raw sources. It builds wikis from 150 to 600 EnterpriseRAG-Bench documents with two compiler models and uses a file-browsing agent to answer single-hop and multi-hop questions. The authors also attribute each missing reference fact to its first failing stage among sources, compilation, retrieval and answer generation.

## Why it's in the Arsenal

- It tests a popular idea, pre-compiling documents into an agent-readable wiki, against raw-document retrieval rather than only against a weak baseline.
- The cost accounting separates query-time token savings from one-time compilation cost, which is the trade-off teams need to price.
- The per-stage failure attribution method is reusable for other multi-stage agent pipelines that pass intermediate artifacts downstream.

## Core Contribution

The paper contributes an empirical comparison and an attribution method. Wiki pages are compiled from 150, 300 and 600 documents using Claude Sonnet 4.6 and Qwen3-32B, then a file-browsing agent answers 100 single-hop questions from each wiki and from the raw sources. Answer quality is measured as claim recall, the fraction of reference facts present in the answer. Each missing fact is assigned to its first failing stage among sources, compilation, retrieval and answer generation. The same attribution approach is presented as applicable to ordered pipelines in which one agent treats another agent's output as ground truth.

## Key Results

- Across corpus sizes, claim recall showed no systematic wiki advantage: only two of eight comparisons were significant, and they pointed in opposite directions (2026).
- Claude Sonnet 4.6 had higher recall on raw sources at 600 documents, while Qwen3-32B had higher recall on the wiki at 150 documents; on multi-hop questions, recall did not differ significantly (2026).
- Wiki retrieval used about half the query tokens of raw retrieval, but the one-time compilation cost grew superlinearly with corpus size, and Qwen3-32B compilation loss increased once inputs exceeded the 16K-token input budget (2026).

## Methodology

For each compiler model and corpus size, the pipeline compiles source documents into a wiki of cross-referenced topic pages. A file-browsing agent then answers 100 single-hop questions from either the wiki or the raw files. Claim recall compares the presence of reference facts in answers, and the failure-attribution procedure follows each missing fact from source selection through compilation, retrieval and final generation to find the first stage that lost it. The study also runs multi-hop questions and records query-time token use and compilation cost as corpus size increases.

## Practical Applicability

If you plan to compile a wiki for RAG, treat it as a query-token optimization with a separate compilation bill, not as a quality upgrade. Estimate compilation cost at your largest expected corpus and test whether the file-browsing agent actually retrieves better from the compiled pages. For multi-hop questions or small corpora, raw documents may be simpler and at least as accurate; for repeated queries over a stable corpus, the lower query-token use may still justify the one-time build.

## Limitations & Critiques

The comparison covers 150 to 600 documents, two compiler models and one question type set with 100 single-hop questions, so the cost-scaling result is an extrapolation beyond those sizes. Claim recall measures whether reference facts appear, not whether the final answer is coherent or correctly cited. The wiki and raw-source conditions use a file-browsing agent, which adds its own retrieval behaviour to the comparison. The arXiv page provides no code repository, and the attribution method has not been independently validated as of 2026-12-28.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-28, and no public code was linked from the arXiv record. Replication should test larger corpora, other file-browsing agents and update-heavy wikis where documents change after compilation. Another useful test is whether per-stage attribution agrees with manual failure analysis on a sample of missing facts.

## Relation to the Arsenal

This paper complements compiled-knowledge approaches such as RAPTOR and GraphRAG by measuring the full cost and failure distribution of a pre-compiled artifact. It sits beside RAG evaluation work that separates retrieval from generation, and it gives a template for attributing errors in multi-stage pipelines. It is also relevant to agent filesystem and memory design, where compiled pages become a persistent intermediate store.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.35420)
- [arXiv](https://arxiv.org/abs/2612.35420)
