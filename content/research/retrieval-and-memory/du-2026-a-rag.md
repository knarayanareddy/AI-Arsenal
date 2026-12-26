---
id: du-2026-a-rag
title: 'A-RAG: Scaling Agentic Retrieval-Augmented Generation via Hierarchical Retrieval Interfaces'
phase: retrieval-and-memory
venue: arxiv-preprint
year: 2026
authors:
  - 'Du, M.'
  - 'Xu, B.'
  - 'Zhu, C.'
  - 'Wang, S.'
  - 'et al.'
arxiv_id: '2602.03442'
arxiv_url: https://arxiv.org/abs/2602.03442
pdf_url: https://arxiv.org/pdf/2602.03442
code_url: https://github.com/Ayanami0730/arag
venue_url: null
practical_applicability: high
reproduction_status: code-available
result_status: current
has_code: true
tldr: 'A-RAG exposes hierarchical keyword search, semantic search and chunk-read tools directly to the model, so the agent decides how to search across granularities instead of following a fixed RAG pipeline.'
key_contribution: 'Replaces fixed single-shot or pre-scripted RAG workflows with model-driven hierarchical retrieval interfaces (keyword search, semantic search, chunk read), then studies how performance scales with model size and test-time compute.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - rag
  - agents
  - retrieval
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: arXiv:2602.03442 abs/HTML, code (https://github.com/Ayanami0730/arag). Independent: OpenAlex https://openalex.org/W7127612489 (55 citations); Hugging Face Papers (https://huggingface.co/papers/2602.03442). Abstract-level review; no hands-on run."
---

## Overview

A-RAG argues that typical RAG pipelines fail to use the reasoning and tool-use skills of frontier models. Existing systems either retrieve passages once and concatenate them, or ask the model to follow a predefined workflow. A-RAG instead exposes hierarchical retrieval interfaces to the model itself: keyword search, semantic search, and chunk read. The agent calls these tools adaptively, moving between coarse search and fine-grained reading as its evidence needs change.

## Why it's in the Arsenal

- It shifts retrieval control from a fixed pipeline to the model, which matters when queries require iterative search or evidence at multiple granularities.
- The three-tool interface is concrete enough to implement in an existing agent stack without designing a bespoke retrieval API from scratch.
- The paper studies scaling with model size and test-time compute, which helps teams reason about when agentic retrieval repays its extra tool calls.

## Core Contribution

The core idea is to design the retrieval API, not the retrieval workflow. A-RAG gives the model keyword search for lexical matching, semantic search for embedding-based recall, and chunk read for pulling detailed context after a coarse hit. By exposing those operations as tools, the framework lets a capable model plan search, inspect intermediate results and decide when to stop, while keeping the retrieved token budget comparable to or lower than fixed pipelines.

## Key Results

- A-RAG exposes three retrieval tools — keyword search, semantic search and chunk read — so the model can adaptively retrieve at multiple granularities instead of receiving a single fixed context (2026).
- Across multiple open-domain QA benchmarks, the paper reports that A-RAG consistently outperforms existing approaches with comparable or lower numbers of retrieved tokens (2026).
- The study further analyses how the framework scales with model size and test-time compute, supporting the claim that stronger models can exploit the retrieval interface more effectively (2026).

## Methodology

A-RAG wraps a retrieval index behind three callable operations. Keyword search and semantic search provide different first-stage candidate generation, while chunk read returns the detailed content around a selected chunk. The agent chooses when to call each tool, can interleave search with reading, and synthesizes an answer from the observed evidence. Evaluations cover several open-domain QA benchmarks, with retrieved-token counts tracked against baselines; additional experiments vary model scale and inference-time search budget to see how the interface scales.

## Practical Applicability

If you have a strong tool-calling model and a corpus where one-shot top-k retrieval misses multi-hop or detail-sensitive questions, expose search and read as separate tools rather than a single retrieve API. Budget tool calls and retrieved tokens explicitly, because agentic search can loop or over-read if left unbounded. Start with a cheap keyword call for exact names, reserve semantic search for paraphrased queries, and require the agent to read the selected chunk before citing it. This pattern fits research assistants and code or documentation search more than latency-critical single-turn lookup.

## Limitations & Critiques

The abstract does not name the QA benchmarks, the underlying retriever or embedding model, or the absolute gains over baselines. Agentic multi-step retrieval can increase latency and inference cost even when retrieved tokens fall, and those end-to-end costs are not quantified in the abstract. The evaluation focuses on open-domain QA; whether the same tool interface helps over private enterprise corpora, structured databases or code repositories is untested here. The repository resolved on 2026-12-26 but was not run, and no independent reproduction was identified.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-26. The arXiv page links the Ayanami0730/arag repository, which resolved on 2026-12-26; code and evaluation suite were not exercised for this entry. Follow-up work may compare retrieval-interface designs or apply the pattern to other domains; no such results are recorded here.

## Relation to the Arsenal

A-RAG sits with agentic RAG and tool-use work in retrieval-and-memory, and with orchestration patterns for tool-calling agents. Pair it with agent benchmarks and with retrieval tools for hybrid search; it is an interface design, not a replacement for a vector index or embedding model.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2602.03442)
- [arXiv](https://arxiv.org/abs/2602.03442)
- [Official Code](https://github.com/Ayanami0730/arag)
