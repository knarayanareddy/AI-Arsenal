---
id: yang-2026-mag
title: 'MAG: Unifying Retrieval, Reranking, and Search Planning through Shared Parameters'
phase: retrieval-and-memory
venue: arxiv-preprint
year: 2026
authors:
  - 'Yang, D.'
  - 'Luo, Y.'
  - 'Chen, Y.'
  - 'Zhao, Y.'
  - 'et al.'
arxiv_id: '2612.37124'
arxiv_url: https://arxiv.org/abs/2612.37124
pdf_url: https://arxiv.org/pdf/2612.37124
code_url: https://github.com/deeplethe/mag
venue_url: null
practical_applicability: medium
reproduction_status: code-available
result_status: current
has_code: true
tldr: 'MAG shares one 4B model across retrieval, reranking and search planning by varying input and depth, improving multi-hop retrieval and enabling a shallow filter that cuts reranking time while keeping recall.'
key_contribution: 'Shows retrieval, reranking and search planning stages can share one weight set with stage specialization from inputs and layer depth; introduces MAG, which uses 4, 12 and 32 layers of one 4B model and reports 94.85% final recall@10 on MuSiQue.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - rag
  - retrieval
  - agents
  - efficiency
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: 'Reviewed 2026-12-26: https://arxiv.org/abs/2612.37124 record (title, authors, abstract). Independent: OpenAlex citation record https://openalex.org/W7254211472 (0 citations); Hugging Face Papers (https://huggingface.co/papers/2612.37124). Code https://github.com/deeplethe/mag resolved. Abstract/metadata check; no reproduction.'
---

## Overview

Agentic RAG pipelines often train or host separate models for retrieval, reranking and deciding the next search query. MAG asks whether those stages can share one set of weights and specialize mainly through their inputs and computational depth. The paper reports that a 12-layer reranker given both the original question and the current hop's query beats a 32-layer reranker given only the question on previously uncited evidence. It then builds MAG from one 4B model, using its first four layers for retrieval, twelve for filtering and all 32 for reranking and planning.

## Why it's in the Arsenal

- It offers a simpler serving architecture for agentic multi-hop retrieval: one model with depth-controlled stages instead of several task-specific models.
- The hop-query insight is practical even outside MAG: including the current connecting entity or query in the reranker's input changes recall substantially.
- It quantifies a latency-saving shallow filter and the GPU-memory cost of separate task adapters, giving engineers concrete engineering trade-offs.

## Core Contribution

MAG contributes an architecture and an analysis of stage specialization under parameter sharing. The analysis shows that the current query in multi-hop search names the entity connecting a passage to the original question, and that a shallow reranker exploiting this beats a deeper model that sees only the question. MAG turns that finding into a single 4B model whose layer depth sets each stage's capacity: 4 layers for retrieval, 12 for a cheap filter, 32 for full reranking and search planning. It also reports what separate adapters add and what they cost in peak memory when merged.

## Key Results

- On identical candidate sets from later MuSiQue hops, a 12-layer reranker given the question and current query reached 54.0% recall@10 on previously uncited evidence, versus 50.0% for a 32-layer reranker given the question alone; masking the connecting entity dropped the 12-layer score to 43.5% (2026).
- A shallow filter that rescores only 20 of 100 passages at full depth delivered 94.85% final recall@10 on MuSiQue and cut reranking time by 26% at similar final recall (2026).
- Training separate task adapters improved test recall by 0.7 percentage points but raised peak GPU memory from 13.7 GB to 20.9 GB when the adapters were merged for inference (2026).

## Methodology

For each multi-hop step, the reranker receives both the original question and the current query; the candidate passages are identical when comparing configurations. The shallow stage filters a 100-passage candidate set down to a small subset before the full 32-layer reranker and planner score it. MAG instantiates the three stages inside one 4B model: the first four layers power retrieval, layers up to twelve serve filtering, and all 32 layers handle final reranking and generating the next search query. Experiments on MuSiQue measure recall@10 on previously uncited evidence and final recall, and compare parameter sharing with separate adapters.

## Practical Applicability

If you run multi-hop or agentic RAG with separate retrieval and reranking models, add the current hop's query to the reranker input before scaling model size; the entity in that query may do more for recall than extra layers. Use a cheap shallow filter to cut the number of passages that reach expensive reranking, and verify on your own candidate depth that final recall holds. Prefer depth-shared weights over merged task adapters when GPU memory is tight; the 0.7-point adapter gain may not justify a multi-gigabyte increase at inference.

## Limitations & Critiques

The paper centres on MuSiQue, and the abstract does not establish whether these gains transfer to open-web search, enterprise corpora or other multi-hop datasets. The 4B model's training procedure, filtering threshold and latency measurements beyond reranking time are not available in the abstract, so end-to-end serving cost is unverified here. The code repository was created days before this check and was reachable on 2026-12-26 but not run; no independent reproduction was identified. Prompt sensitivity and failure cases for query generation are also not quantified in the abstract.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-26. The arXiv page links the deeplethe/mag code repository and a model page, both reported as available by the authors; the repository resolved on 2026-12-26 but was not exercised. Follow-up work may test shared-depth retrieval on other benchmarks or with larger models; no such results are recorded here.

## Relation to the Arsenal

MAG connects agentic retrieval designs such as A-RAG with reranking and serving-efficiency concerns. Use it beside A-RAG and GraphRAG studies when deciding whether to host one depth-shared retriever/reranker or several task-specific models.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.37124)
- [arXiv](https://arxiv.org/abs/2612.37124)
- [Official Code](https://github.com/deeplethe/mag)
