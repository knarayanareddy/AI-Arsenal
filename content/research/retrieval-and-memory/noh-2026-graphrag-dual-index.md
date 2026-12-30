---
id: noh-2026-graphrag-dual-index
title: "GraphRAG Without a Graph Database: Dual-Index Triplet Retrieval on a Standard Search Engine"
phase: retrieval-and-memory
venue: arxiv-preprint
year: 2026
authors:
  - "Noh, Y."
  - "Kim, M."
  - "Han, Y."
  - "Jeon, B.-K."
  - "et al."
arxiv_id: "2612.40121"
arxiv_url: https://arxiv.org/abs/2612.40121
pdf_url: https://arxiv.org/pdf/2612.40121
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: "Store LLM-extracted triplets as a second index inside an existing text-search engine instead of adding a graph database; separate indexing raised recall on a Korean support corpus, while inlining triplets hurt retrieval."
key_contribution: "Evaluates dual-index triplet retrieval using the same BM25, dense and reranker pipeline as text, showing that delivery form changes the result and reporting recall and answer-accuracy deltas on industrial and public QA sets."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - rag
  - retrieval
  - graphs
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Verified 2026-12-28: arXiv:2612.40121 abs page (posted 2026-12-24; offline feasibility study, no code link). Abstract-level check; no hands-on run; no independent reproduction identified."
---

## Overview

Teams that already run a text-search engine may hesitate to add a graph database just to obtain GraphRAG-style gains. This paper asks whether LLM-extracted subject-relation-object triplets can live as a second index in the same standard search engine and be retrieved through the same hybrid BM25, dense and reranker pipeline as text. The study runs offline on a fixed snapshot of a 26,000-document Korean customer-support corpus and on public multi-hop QA datasets.

## Why it's in the Arsenal

- It tests a lower-infrastructure path to graph-aware retrieval for teams that cannot justify another datastore.
- The result that separate indexing helps while inlining the same triplets into document bodies hurts is an actionable indexing distinction.
- It reports both retrieval and answer-level changes, including cases with no gain, which helps teams decide when a graph-free design is worth trying.

## Core Contribution

The contribution is an empirical account of dual-index GraphRAG without a graph store or traversal algorithm. An LLM extracts (S, R, O) triplets, and those triplets are stored as a second index inside the existing text-search engine. Queries use the same hybrid retrieval and reranking pipeline for both the text index and the triplet index. The paper compares that separate-index design with inlining the identical verbalized triplets into document bodies, and measures recall, answer accuracy, latency and token-matched controls against a text-only baseline and against HippoRAG2.

## Key Results

- On the 26,000-document Korean customer-support snapshot with a 762-query gold set, indexing triplets separately raised recall@10 by 9.1 percentage points, while inlining the same triplets into document bodies lowered retrieval below the text-only baseline (2026).
- Under a token-matched control, the second index gained on four of five corpora but lost 0.69 points on ESCI, and the paper states that what determines gain size is not yet known (2026).
- On the industrial corpus, answer accuracy increased 4.6 percentage points on average across four GPT-5.1 runs, with every run positive, at 0.3% to 0.9% added retrieval latency; six open-weight runs averaged 3.9 points with a sign-test p-value of 0.13 (2026).
- Against HippoRAG2 on MultiHop-RAG, with the same answer model and reranker, the dual index led end-to-end by 1.82 and 4.83 points under two answer models; HotpotQA showed no end-to-end gain (2026).

## Methodology

The offline protocol starts from document chunks and an LLM triplet extractor. Extracted triplets are either verbalized and appended to the source chunks or indexed separately in the same engine. The separate-index path retrieves hits from both indexes through hybrid BM25 plus dense retrieval, then applies one reranker and supplies the result to the answer model. The reported comparisons hold the answer model and reranker fixed, include a token-matched control across corpora, and separately run MultiHop-RAG and HotpotQA against a graph-based baseline. The customer-support study uses a fixed snapshot and was not deployed to live traffic.

## Practical Applicability

If your team already operates a hybrid search engine and wants graph-aware retrieval, first try a second triplet index inside that engine rather than adding a graph database. Keep triplets in their own index; do not append them to the source passages, because this study found that inline delivery reduced retrieval quality. Run a token-matched test on your own corpus before committing, since the public ESCI result went the other way.

## Limitations & Critiques

The industrial evaluation is an offline feasibility study on one fixed Korean customer-support snapshot, not a live deployment, and the long-term maintenance cost of keeping the triplet index current is not measured. The token-matched control was mixed: four of five corpora gained and ESCI lost, and the authors explicitly do not know what determines the size of the gain. The open-weight answer-model runs were directionally positive but statistically weak (sign-test p = 0.13). HotpotQA showed no end-to-end improvement where retrieval is near-saturated. The arXiv page links no code, and no independent reproduction was identified as of 2026-12-28.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-28, and no public code repository was listed on the arXiv page. The next useful test is a longitudinal run on a changing corpus that tracks triplet-index refresh cost and stale-triplet removal, plus a replication of the separate-versus-inline comparison on English enterprise datasets beyond ESCI. The paper leaves the cause of corpus-dependent gain unresolved.

## Relation to the Arsenal

This is the graph-free counterpart to GraphRAG and RAPTOR-style retrieval entries. It sits beside hybrid-search and reranking papers such as MAG and Rank-R1, because it reuses a standard BM25 plus dense plus reranker stack rather than introducing graph traversal. Teams evaluating graph databases for RAG should compare it with GraphRAG and multi-hop retrieval studies before adding another store.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.40121)
- [arXiv](https://arxiv.org/abs/2612.40121)
