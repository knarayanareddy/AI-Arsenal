---
id: "azad-2026-title-anchors-entity-graphs"
title: "Title Anchors Help, Tested Co-occurrence Edges Do Not: A Component Analysis of LLM-Free Entity Graphs on Wikipedia Multi-Hop Benchmarks"
phase: "retrieval-and-memory"
venue: "arxiv-preprint"
year: 2026
authors:
  - "Azad, Y."
arxiv_id: "2612.36692"
arxiv_url: "https://arxiv.org/abs/2612.36692"
pdf_url: "https://arxiv.org/pdf/2612.36692"
code_url: null
venue_url: null
practical_applicability: "medium"
reproduction_status: "no-code"
result_status: "current"
has_code: false
tldr: "In an LLM-free entity graph for multi-hop retrieval, title anchors and a graph walk raised macro Recall@5 from 70.3 to 80.4 on Wikipedia benchmarks, while co-occurrence edges added nothing and gains reversed on untitled news."
key_contribution: "Runs a pre-registered component analysis of LLM-free passage-entity graphs on 6,000 questions, showing title anchoring adds 4.27 Recall@5 points, tested co-occurrence edges do not help, and the walk's gains do not transfer to untitled news."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - rag
  - retrieval
  - graphs
  - evaluation
  - new-arrival
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: arXiv:2612.36692 abs page (HTTP 200); posted 2026-12-22. Abstract-level review; comment mentions a code/data link that was not resolved on the record, so has_code is false and no reproduction is claimed."
---

## Overview

Graph-based retrieval for multi-hop QA often uses a large language model to extract entities and relations, which adds cost and can introduce extraction errors. This paper tests a cheaper alternative: build a passage-entity graph from named-entity mentions and title anchors, then walk it with personalized PageRank from dense retrieval seeds. It runs a component analysis to find which parts of that graph actually improve retrieval, and checks whether the result transfers beyond Wikipedia-style corpora.

## Why it's in the Arsenal

- It isolates title anchoring, entity-entity co-occurrence edges and the graph walk, so teams can see which graph components earn their cost.
- It uses a pre-registered split: configuration chosen on 3,000 questions, then one run on 3,000 new questions, which reduces tuning-dependent claims.
- It reports a negative transfer result on news, which is as important as the positive Wikipedia result for deciding when not to use entity graphs.

## Core Contribution

The study decomposes an LLM-free passage-entity graph into components and measures each one on multi-hop question-answering datasets. Using dense retrieval as the seed baseline, it tests topic-conditioned co-occurrence nulls for selecting entity-entity edges at a nominal false-discovery rate of 0.10, then fixes the best configuration, records its cryptographic hash, and evaluates once on 3,000 held-out questions from the 2WikiMultiHopQA, HotpotQA and MuSiQue datasets. The reported results separate the contribution of the personalized PageRank walk, title anchoring and tested co-occurrence edges. The analysis separates the contribution of the personalized PageRank walk, title anchoring and tested co-occurrence edges. A transfer test on MultiHop-RAG news measures whether the same graph approach helps when passages are not titled by entities.

## Key Results

- The graph walk raised macro Recall@5 from 70.3 to 80.4, a gain of 10.08 points with a 95% confidence interval of 9.23 to 10.92, and improved on every tested dataset (2026).
- Title anchoring, which links an entity mention to the passage titled by that entity, added 4.27 Recall@5 points; entity-entity edges changed Recall@5 by a negligible -0.16 points (2026).
- With a 7B open reader, exact match increased from 34.2 to 40.6 (2026).
- The co-occurrence nulls failed to control the false-discovery rate: 0.33 when plugged in, 0.18–0.22 with misspecified topic counts, and 0.95 with duplicated documents (2026).
- On MultiHop-RAG news, the walk reduced Recall@5 by 3.32 points and BM25 was strongest (2026).

## Methodology

The graph uses named-entity mentions and title anchoring rather than LLM-extracted relations. Dense retrieval supplies seeds for a personalized PageRank walk; the study compares the full graph against variants without the walk, without title anchors or with entity-entity edges selected by co-occurrence nulls. Configuration selection used 3,000 questions from the development splits, after which the configuration hash was fixed and a single evaluation ran on 3,000 new questions. A dense-BM25 hybrid and LinearRAG were run afterwards as comparisons, and a 7B open reader measured exact match. MultiHop-RAG news served as the transfer set.

## Practical Applicability

If you are building graph retrieval over entity-titled documents such as Wikipedia or structured manuals, start with title anchors and a dense-seeded graph walk before adding expensive LLM relation extraction. Do not assume co-occurrence edges or untested FDR procedures improve retrieval; the nulls in this study did not control false discoveries. Run a component ablation on your own corpus, and test on untitled or news-like data before rolling the same graph to a new domain.

## Limitations & Critiques

The transfer test is a single out-of-domain news benchmark, and the negative result there means the method cannot be treated as a general addition to dense retrieval. The component tests rely on one 7B open reader and on datasets with entity-titled passages, which limits conclusions about larger models or other languages. The abstract does not report absolute graph-build cost, indexing memory or latency. The arXiv comment mentions a code and data link, but no verified repository URL was resolved from the record in this review, so the result has not been checked and no independent reproduction was identified by 2026-12-28.

## Reproductions & Follow-up Work

No verified code repository was resolved from the arXiv record on 2026-12-28, and no independent reproduction was found. A replication should publish the fixed configuration and hash, graph construction code and question splits, then repeat the component ablations with other entity linkers, readers and languages. Testing corpora where titles are noisy or absent would show whether title anchoring can be replaced by a learned entity-to-passage link.

## Relation to the Arsenal

This paper is a useful counterweight to `tang-2026-highwayrag`, which reports large speedups from compiling graph walks but does not test a news-like transfer set. It also complements `noh-2026-graphrag-dual-index`, where triplets are indexed in a text engine and retrieved with BM25, dense and reranking rather than graph traversal. Together they suggest testing graph structure against strong lexical and dense baselines on each domain.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.36692)
- [arXiv](https://arxiv.org/abs/2612.36692) — record and abstract checked 2026-12-28
