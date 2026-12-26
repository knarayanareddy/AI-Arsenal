---
id: han-2026-rag-vs-graphrag
title: 'RAG vs. GraphRAG: A Systematic Evaluation and Key Insights'
phase: retrieval-and-memory
venue: other
year: 2026
authors:
  - 'Han, H.'
  - 'Ma, L.'
  - 'Wang, Y.'
  - 'Shomer, H.'
  - 'et al.'
arxiv_id: '2502.11371'
arxiv_url: https://arxiv.org/abs/2502.11371
pdf_url: https://arxiv.org/pdf/2502.11371
code_url: null
venue_url: null
practical_applicability: high
reproduction_status: no-code
result_status: current
has_code: false
tldr: 'A unified evaluation of RAG and text GraphRAG on question answering and query-based summarization finds complementary task-dependent strengths; combining selection and integration strategies improves results.'
key_contribution: 'Standardizes preprocessing, retrieval configuration and generation settings for a systematic comparison of RAG and text GraphRAG, then derives selection and integration strategies and documents failure modes, efficiency trade-offs and evaluation biases.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - rag
  - retrieval
  - graphs
  - evaluation
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: arXiv:2502.11371 abs/HTML, KDD 2026 record. Independent: OpenAlex https://openalex.org/W4407697889 (193 citations) confirms indexing. Abstract-level review; no hands-on run."
---

## Overview

RAG and GraphRAG are often compared with incompatible pipelines: GraphRAG systems for text differ in graph construction, retrieval units and generation prompts, while standard RAG baselines vary in chunking and reranking. This paper builds a common evaluation protocol and compares the two paradigms on question answering and query-based summarization. It reports that neither dominates everywhere and that selecting or integrating the two can improve performance over using either alone.

## Why it's in the Arsenal

- It replaces vendor-style GraphRAG claims with a controlled comparison that standardizes preprocessing, retrieval settings and generation, giving architects a clearer basis for choosing a paradigm.
- It explicitly analyses failure modes, efficiency trade-offs and evaluation biases, which are the practical questions teams face after the first benchmark table.
- The integration results suggest hybrid routing or combination strategies rather than a binary "graphs versus vectors" decision.

## Core Contribution

The core artifact is a unified protocol for comparing RAG and GraphRAG on text tasks. By fixing data preprocessing, retrieval configuration and generation settings, the authors make graph-based and passage-based retrieval comparable across established QA and summarization benchmarks. They then study selection and integration strategies that draw on both paradigms and catalogue where each approach breaks down, what it costs, and how evaluation choices can bias the comparison.

## Key Results

- Under a standardized protocol covering data preprocessing, retrieval configurations and generation settings, RAG and GraphRAG show distinct strengths across question answering and query-based summarization rather than one paradigm winning uniformly (2026).
- Selection and integration strategies that combine the two paradigms produced consistent improvements over either paradigm alone in the reported study (2026).
- The analysis documents failure modes, efficiency trade-offs and evaluation biases that affect how RAG and GraphRAG comparisons should be designed and read (2026).

## Methodology

The authors assemble an evaluation suite around established text tasks: question answering and query-based summarization. They normalize data preprocessing, retrieval configuration and generation settings so RAG and GraphRAG systems face the same inputs and output conditions. Against that controlled setup they run both paradigms, analyze task-level strengths and errors, and test ways to select between them or combine their retrieved evidence. They also examine cost and evaluation-bias effects rather than reporting accuracy alone.

## Practical Applicability

If you are choosing between vector RAG and GraphRAG for a text-heavy corpus, run both on your own query mix before adopting graph construction; this study shows the better choice depends on task and evaluation perspective. Budget for the graph pipeline's indexing and maintenance work, and consider a routing or integration layer that sends different query types to the appropriate retriever. When comparing vendors or papers, insist on matched preprocessing and generation settings, because the protocol choices can change the apparent winner.

## Limitations & Critiques

The abstract does not name the specific benchmarks, graph construction methods, model backbones or numeric deltas, so this entry cannot be used to estimate effect sizes. The comparison is limited to question answering and query-based summarization; agentic search, code retrieval and multimodal corpora are outside the reported scope. GraphRAG cost depends heavily on extraction model and graph maintenance, which the abstract flags as a trade-off but does not quantify here. No code repository was linked on the arXiv page and no independent reproduction was identified as of 2026-12-26; the KDD 2026 venue was taken from OpenAlex.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-26. The arXiv abstract page listed no code or dataset repository, so reproducing the unified protocol requires implementation details from the full paper. Follow-up work may extend the comparison to newer graph retrievers and agentic search; no such results are claimed here.

## Relation to the Arsenal

Pair this study with GraphRAG's original design and with GraphRAG-Bench, which asks when graphs help and evaluates the full pipeline. It also informs architecture choices in data-strategy and system-design guides that compare vector retrieval, knowledge graphs and hybrid stacks.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2502.11371)
- [arXiv](https://arxiv.org/abs/2502.11371)
