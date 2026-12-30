---
id: "ockerman-2026-supernova-vector-search"
title: "Supernova: Scaling Vector Search Evaluation to 10 Billion Vectors"
phase: "retrieval-and-memory"
venue: "arxiv-preprint"
year: 2026
authors:
  - "Ockerman, S."
  - "LeRoy, N."
  - "Georgiou, A."
  - "Vasquez, M."
  - "et al."
arxiv_id: "2612.37646"
arxiv_url: "https://arxiv.org/abs/2612.37646"
pdf_url: "https://arxiv.org/pdf/2612.37646"
code_url: null
venue_url: null
practical_applicability: "medium"
reproduction_status: "no-code"
result_status: "current"
has_code: false
tldr: "Supernova is a distributed toolkit and benchmark suite for billion-scale vector search; Q-FineWeb-10B holds 10B dense and 10B sparse vectors, and exact ground truth for 120k queries cost $32.41 on 20 EC2 instances."
key_contribution: "Releases Supernova, a distributed embedding-generation and nearest-neighbor-search toolkit, plus three vector-search benchmarks including Q-FineWeb-10B with 10 billion dense and 10 billion sparse vectors, exact ground truth, and measured baselines against FAISS and cuVS."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - retrieval
  - embeddings
  - benchmark
  - evaluation
  - efficiency
  - new-arrival
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: arXiv:2612.37646 abs page (HTTP 200); posted 2026-12-22. Abstract-level review; toolkit described as open-source but no code URL was listed on the arXiv page. No independent reproduction identified."
---

## Overview

Vector database benchmarks have lagged behind production retrieval workloads, which include filtered, sparse and multi-vector search, payload metadata and exact ground truth for recall. Supernova is an open-source toolkit for generating embeddings and running nearest-neighbor search at billion-vector scale. The authors use it to release three benchmarks, led by Qdrant-FineWeb-10B, a corpus with ten billion dense and ten billion sparse vectors plus FineWeb text and metadata. The paper reports both search performance and the cost of computing exact ground truth.

## Why it's in the Arsenal

- It moves vector-search evaluation from million-vector toy sets to a 10-billion-vector corpus with dense, sparse and filtered queries.
- It publishes exact ground truth for 120,000 queries and reports the cloud cost and wall-clock time to produce it, which makes recall-based evaluation reproducible.
- It directly compares Supernova with FAISS and cuVS, giving practitioners a large-scale baseline for NN-search rather than a vendor-only leaderboard.

## Core Contribution

The paper contributes Supernova, a toolkit that distributes embedding generation and nearest-neighbor search across nodes, and three benchmarks built with it. Qdrant-FineWeb-10B (Q-FineWeb-10B) contains over 50 TiB of data, with ten billion dense vectors, ten billion sparse vectors, FineWeb text and metadata. The benchmark covers dense, sparse, multi-vector and filtered search, and includes exact ground truth for 120,000 queries across dense, sparse and filtered types. The authors evaluate Supernova against established baselines and report that it matches or exceeds them while producing the ground-truth set at low cost.

## Key Results

- Q-FineWeb-10B holds over 50 TiB of data, including 10 billion dense vectors and 10 billion sparse vectors alongside FineWeb text and metadata (2026).
- Across dense, sparse, multi-vector and filtered search, Supernova matches or exceeds existing baselines, outperforming FAISS dense search by up to 2.17x and cuVS dense search by up to 3.65x (2026).
- The authors computed exact ground truth for 120,000 dense, sparse and filtered queries over Q-FineWeb-10B in 41.6 minutes using 20 EC2 instances, at a reported cost of $32.41 (2026).
- Three benchmarks were released, not only Q-FineWeb-10B, according to the abstract (2026).

## Methodology

Supernova combines distributed embedding generation with scalable nearest-neighbor search so that data larger than a single node can be indexed and queried. The central benchmark, Q-FineWeb-10B, pairs FineWeb text and metadata with dense and sparse vectors and supports filtered and multi-vector query workloads. To measure recall, the authors compute exact ground truth for dense, sparse and filtered queries on a 20-instance EC2 cluster and report the runtime and cost. They then compare Supernova's search against FAISS and cuVS baselines across the query types.

## Practical Applicability

If you are selecting or tuning a vector index, test it on a workload with filtered and sparse queries and measure recall against exact ground truth, not only speed on unfiltered dense vectors. Supernova provides a public benchmark and the cost recipe for generating ground truth; use it to check whether a vendor's recall claims hold at depth and filter selectivity that resemble your data. Treat the reported speedups as a baseline on this specific cloud setup and rerun on your own hardware and index settings.

## Limitations & Critiques

The abstract describes Supernova as open-source, yet the arXiv page did not expose a repository URL in this review, so the code and benchmarks could not be checked for license, maintenance or reproducibility. The performance comparison covers FAISS and cuVS dense search and does not establish behaviour against every production vector database, index family or hardware configuration. Cost and time results come from a specific 20-instance EC2 run and will move with cloud prices and instance types. No independent replication was identified as of 2026-12-28, and the evaluation here was limited to the abstract and metadata.

## Reproductions & Follow-up Work

No code URL appeared on the arXiv record for this review, and no independent reproduction was identified by 2026-12-28. A follow-up should publish the toolkit and benchmark download locations, repeat the ground-truth run on another cluster, and evaluate filtered and multi-vector recall against production engines. It would also be useful to test the three released benchmarks separately, since the abstract gives details mainly for Q-FineWeb-10B.

## Relation to the Arsenal

Supernova belongs with vector search and retrieval infrastructure research. It connects to `johnson-2017-faiss`, which established the ANN library used as a baseline here, and to `noh-2026-graphrag-dual-index`, which explores retrieval over standard text-search engines. It is a useful companion to large-scale RAG latency work such as `vinodh-2026-e-longrag`, where retrieval cost and candidate depth directly affect the prompt budget.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.37646)
- [arXiv](https://arxiv.org/abs/2612.37646) — record and abstract checked 2026-12-28
