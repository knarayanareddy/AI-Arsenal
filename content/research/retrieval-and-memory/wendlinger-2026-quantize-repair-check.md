---
id: "wendlinger-2026-quantize-repair-check"
title: "Quantize, Repair, Check: How Far LLM Embedders and Rerankers Can Go Below 16 Bits"
phase: "retrieval-and-memory"
venue: "arxiv-preprint"
year: 2026
authors:
  - "Wendlinger, L."
  - "Messikh, W."
  - "Dinzinger, M."
  - "Wahl, F."
arxiv_id: "2612.39298"
arxiv_url: "https://arxiv.org/abs/2612.39298"
pdf_url: "https://arxiv.org/pdf/2612.39298"
code_url: "https://github.com/wendli01/p2026-retrieval-quant"
venue_url: null
practical_applicability: "high"
reproduction_status: "code-available"
result_status: "current"
has_code: true
tldr: "Quantization tolerance for LLM embedders and rerankers varies by model; Q4_K_M can already exceed a 0.01 nDCG@10 budget, while imatrix repair, small adapters, and top-10 overlap checks make sub-16-bit retrieval safer."
key_contribution: "Benchmarks 16 LLM embedders and rerankers below 16 bits, identifies imatrix repair and low-rank adapters as recovery methods, and shows quantized-vs-16-bit top-10 overlap predicts nDCG@10 failures without relevance judgments."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - retrieval
  - embeddings
  - quantization
  - evaluation
  - new-arrival
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: arXiv:2612.39298 abs page (HTTP 200); posted 2026-12-22; comment says accepted as a short paper at WSDM 2027. Abstract-level review. Official code/results repo linked and HTTP 200 on 2026-12-28; not run."
---

## Overview

Retrieval pipelines now run LLM embedders and rerankers beside the generator, so their memory footprint matters too. This paper asks how far sixteen such retrieval models can be quantized while keeping nDCG@10 within 0.01 of their 16-bit run. It finds that the answer varies by model, that the common Q4_K_M format can already exceed that budget on deep judgments, and that an importance matrix plus a small low-rank adapter recovers most of the loss. It also tests a judgment-free check based on top-10 overlap.

## Why it's in the Arsenal

- It gives a concrete accuracy budget for quantizing retrieval models, rather than assuming that 4-bit weights are safe because they work for generators.
- It separates three practical questions: how low a model can go, how to repair the loss, and how to catch a bad setting without a labelled relevance set.
- It supplies code and results for sixteen models, which makes the findings more useful than a single-model quantization note.

## Core Contribution

The authors evaluate sixteen LLM embedders and rerankers across quantization levels below 16 bits on deeply judged TREC DL pools, measuring nDCG@10 loss against each model's own 16-bit run. They test llama.cpp's importance matrix (imatrix) computed from MS MARCO text as a repair and add a small low-rank adapter where the repair is insufficient. They also propose a deployment check: compare the top 10 documents returned by the quantized model with its own 16-bit run and use the overlap to predict whether that model and setting will breach the nDCG@10 threshold, including on unseen models, formats, engines and repairs.

## Key Results

- Across sixteen models, the lowest safe level ranged from Q8_0 to Q3_K_M; at the median, the resulting file was 61% smaller than the 16-bit model while staying within ±0.01 nDCG@10 on the TREC DL pools (2026).
- The widely used Q4_K_M format already cost both Qwen3 rerankers 0.013 nDCG@10, a loss that shallow benchmarks missed (2026).
- An imatrix computed from MS MARCO text removed up to nine-tenths of the Q3_K_M loss; with a small low-rank adapter where needed, twelve models held at Q3_K_M, for a median saving of 66% across all sixteen (2026).
- Top-10 overlap between a quantized model and its own 16-bit run predicted nDCG@10 failures with AUC 0.93, and with AUC 0.96 and 89% correct decisions for unseen models, formats, engines and repairs (2026).
- On a new collection, the overlap threshold had to be matched to the number of judged queries and the list depth used for evaluation (2026).

## Methodology

The study compares each quantized model against its own 16-bit baseline on deeply judged TREC DL pools and checks whether nDCG@10 stays within ±0.01. It tests llama.cpp quantization levels and computes an imatrix from MS MARCO text as a free repair; where repair alone is not enough it adds a small low-rank adapter. The no-judgment check compares the top 10 results of the quantized and 16-bit runs and uses their overlap as a failure predictor. The evaluation covers sixteen retrieval models and tests transfer of the predictor to unseen models, formats, engines and repairs.

## Practical Applicability

If you are deploying quantized embedders or rerankers, validate each model at your production list depth against its own 16-bit run instead of assuming Q4 is safe. Compute an imatrix from a representative retrieval corpus and add a low-rank adapter if a model still misses the nDCG budget. Log top-10 overlap against the 16-bit model as an online regression signal, and recalibrate the overlap threshold when you change the number of judged queries or the evaluation depth.

## Limitations & Critiques

This is a five-page WSDM 2027 short paper, so the abstract does not give per-model tables, variance across quantization runs or end-to-end latency and throughput. The tolerance results depend on sixteen LLM embedders and rerankers and TREC DL pools; models with different architectures, pooling strategies or shallow judging may need their own thresholds. The overlap predictor needed recalibration on a new collection and its threshold depends on judged-query count and list depth, so it is not a universal constant. The official code and results repository is linked and was live on 2026-12-28, but this review did not execute it and found no independent reproduction.

## Reproductions & Follow-up Work

The arXiv comment points to code and results at https://github.com/wendli01/p2026-retrieval-quant, which returned HTTP 200 on 2026-12-28. No independent third-party replication was identified by that date. Follow-up work should test different imatrix corpora, measure serving memory and latency alongside nDCG, and examine whether the overlap check transfers to multi-vector and sparse retrieval models.

## Relation to the Arsenal

This entry pairs with `li-2026-rank-r1-reproducibility`, another study that warns against small retrieval test sets, and with `tang-2026-ovhead-reranking`, which targets reranking quality directly. It also connects to `vinodh-2026-e-longrag` on controlling retrieved context size and to quantization and embedding resources elsewhere in the Arsenal. Use it before treating quantization as a free memory saving in a retrieval stack.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.39298)
- [arXiv](https://arxiv.org/abs/2612.39298) — record and abstract checked 2026-12-28
- [Official code and results](https://github.com/wendli01/p2026-retrieval-quant) — linked from the arXiv record, HTTP 200 on 2026-12-28
