---
id: morera-2026-mapper-chunking
title: "Mapper-Based Chunking for Retrieval-Augmented Generation: A Topological Approach to Text Segmentation"
phase: retrieval-and-memory
venue: arxiv-preprint
year: 2026
authors:
  - "Morera, Y. D."
  - "Mejía, J. B."
  - "Morera, F. D."
  - "Arango, E. R."
arxiv_id: "2612.37936"
arxiv_url: https://arxiv.org/abs/2612.37936
pdf_url: https://arxiv.org/pdf/2612.37936
code_url: null
venue_url: null
practical_applicability: low
reproduction_status: no-code
result_status: current
has_code: false
tldr: "Mapper-based topological chunking produced coherent cuts in Spanish documents but did not beat the best fixed-size baseline on retrieval at equal token budgets, and graph expansion added no signal beyond embedding similarity."
key_contribution: "Evaluates the Mapper algorithm from topological data analysis as a RAG segmentation strategy on 1,733 sentences and 320 test queries, reporting where topology helps coherence and where it fails to improve retrieval over fixed-size chunking."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - rag
  - chunking
  - retrieval
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Verified 2026-12-28: arXiv:2612.37936 abs page (posted 2026-12-22; no code link). Abstract-level check; no hands-on run; no independent reproduction identified."
---

## Overview

Fixed-size chunking is common in RAG frameworks, but it ignores semantic boundaries. This paper tests the Mapper algorithm from topological data analysis as an alternative segmentation method for Spanish documents without explicit structure. It builds retrieval units from a Mapper graph of sentence embeddings from multilingual-e5-large and compares three strategies with fixed-size and semantic baselines on a calibrated query set. The result is a careful negative finding: topological cuts improve some coherence measures but do not improve retrieval over the best fixed-size baseline.

## Why it's in the Arsenal

- It gives an honest negative result for a tempting but complex chunking method, saving teams from adopting topology without evidence.
- It separates segmentation quality from retrieval quality, showing that cleaner-looking chunks do not automatically improve answers.
- It records a concrete implementation trap: Mapper parameters must be calibrated to the embedding model, or clustering can silently stop working.

## Core Contribution

The study evaluates Mapper-based segmentation as a RAG preprocessing step. Sentences are embedded with multilingual-e5-large, a Mapper graph is built, and retrieval units are formed using three strategies, M1, M2 and M4. These are compared with fixed-size chunking and semantic baselines on a corpus of 1,733 sentences and 320 test queries after every method is calibrated on a separate query set. Retrieval is compared at equal token budgets. The paper also tests whether expanding retrieval along the Mapper graph adds evidence beyond direct cosine similarity, and whether Mapper cuts align with reference answer boundaries.

## Key Results

- Mapper did not outperform the best fixed-size baseline on retrieval at equal token budgets: M1 was close to one-sentence chunks under small budgets and fell behind three-sentence chunks under large budgets (2026).
- Expanding retrieval along the Mapper graph added no signal beyond direct similarity of e5 embeddings (2026).
- M1 and M2 produced chunks with higher internal coherence than random contiguous blocks, and all Mapper strategies placed cuts at lower-similarity boundaries, but they did not reproduce the reference boundaries between answers (2026).
- Mapper's parameters had to be calibrated to the embedding model; the usual clustering threshold disabled clustering under multilingual-e5-large (2026).

## Methodology

The pipeline embeds each sentence, constructs a Mapper graph with a chosen cover and clustering threshold, and turns graph components into retrieval units under M1, M2 and M4. A separate calibration query set selects parameters before evaluation on 320 test queries. Retrieval runs at matched token budgets against fixed-size and semantic chunkers. The analysis reports retrieval effectiveness, internal coherence of chunks, boundary similarity and agreement with reference answer boundaries. A graph-expansion arm adds neighbours along the Mapper graph to test whether topological structure contributes evidence that direct embedding similarity does not already capture.

## Practical Applicability

If you are choosing a chunker for unstructured documents, do not adopt topological segmentation without a matched-token retrieval test. Start with the best fixed-size or semantic baseline on your corpus; only add Mapper if you need its specific coherence properties and you are prepared to calibrate the clustering threshold to your embedding model. If your goal is better retrieval, spend effort on embeddings, reranking or query transformation first, because this study found no retrieval gain from the graph structure.

## Limitations & Critiques

The evaluation covers one Spanish-language corpus with 1,733 sentences and 320 test queries, using multilingual-e5-large as the only embedding model; the negative result may not generalise to other languages, sentence lengths or embedding families. The paper does not link code, so exact parameter grids and graph-construction choices cannot be inspected from the arXiv record. The comparison uses fixed-size and semantic baselines that were also calibrated, which strengthens the negative claim but still leaves open whether a different Mapper cover could perform better. No independent reproduction was identified as of 2026-12-28.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-28, and the arXiv record lists no code repository. A useful follow-up would release the Mapper grid-search code and test the calibrated thresholds across several embedding models and languages. Another open question is whether graph expansion helps when retrieval must gather evidence from distant sections rather than from adjacent sentences.

## Relation to the Arsenal

This paper belongs with chunking research and RAG tuning tips, where it acts as a counterweight to papers that report gains from structure-aware segmentation. It is relevant to teams comparing fixed, semantic and topology-based chunking, and it pairs with retrieval evaluations that separate segmentation quality from end-to-end answer quality. It does not introduce a production tool; it records when a mathematically appealing splitter loses to a simpler baseline.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.37936)
- [arXiv](https://arxiv.org/abs/2612.37936)
