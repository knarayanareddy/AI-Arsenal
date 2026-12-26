---
id: bright
title: "BRIGHT"
entry_type: benchmark
category: retrieval-rag
modality: [text]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "Reasoning-intensive retrieval: finding documents that are relevant to a query only after deliberate reasoning, not simple lexical or semantic matching."
metrics:
  - name: "nDCG@10"
    direction: higher
    notes: "Primary retrieval quality metric averaged over the BRIGHT datasets"
  - name: "per-domain nDCG@10"
    direction: higher
    notes: "Breakdown across StackExchange, LeetCode, math, and other domains"
protocol:
  dataset: "BRIGHT: 1,385 real-world queries across 12 datasets, with documents requiring reasoning to connect to the query"
  dataset_url: "https://huggingface.co/datasets/xlangai/BRIGHT"
  evaluation_setup: "Retrieve a ranked list of documents for each query from the domain corpus and score nDCG@10 against the relevance labels. Report overall and per-domain results; the official leaderboard also appears in MTEB retrieval views."
  version: "ICLR 2025 release"
leaderboards:
  - name: "BRIGHT leaderboard"
    url: "https://brightbenchmark.github.io/"
    last_checked: '2026-12-25'
known_issues:
  - "Queries are long and often require multi-step reasoning; standard embedding models perform poorly, and scores are much lower than on simpler retrieval benchmarks"
  - "The benchmark has 12 domain datasets and 1,385 queries, so per-domain slices are small"
  - "Public queries and relevance labels are available; contamination and overfitting are possible"
  - "Retrieval models that use LLM query expansion may be much more expensive than plain embedding retrievers even when they score higher"
recommended_usage:
  - "Use BRIGHT to test whether your retriever can handle queries that need reasoning, such as code questions or math problems"
  - "Report nDCG@10 overall and by domain, and include retrieval latency and query-expansion cost"
  - "Pair with MTEB retrieval tasks to separate general embedding quality from reasoning-intensive retrieval"
last_reviewed: '2026-12-25'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [beir, mteb, crag, multihop-rag]
enrichment_status: reviewed
enrichment_notes: "Verified against brightbenchmark.github.io, the xlang-ai/BRIGHT repository, the Hugging Face dataset, and arXiv:2407.12883 on 2026-12-25. No hands-on run; 1,385 queries and 12 datasets come from the project page and paper."
tags: [evaluation, retrieval, reasoning, rag, benchmark]
---

## Overview

BRIGHT is a retrieval benchmark built around queries that require reasoning to know what is relevant. The queries come from StackExchange, coding problems, and math competitions, and the relevant documents are often linked through a proof, explanation, or indirect clue rather than direct keyword overlap.

It has 1,385 queries across 12 datasets. The benchmark matters because production RAG often faces questions where semantic similarity alone retrieves the wrong passage; a retriever that can follow a reasoning chain or query decomposition has an advantage.

## What it Measures (and what it doesn’t)

Measures ranking quality on reasoning-intensive retrieval, reported primarily as nDCG@10 across domains.

Does not measure end-to-end answer correctness, citation formatting, or long-context generation. It also does not isolate retrieval quality from expensive LLM-based query rewriting when systems use it.

## Dataset & Protocol

- **Dataset:** 1,385 queries across 12 datasets in domains such as code, math, biology, economics, and robotics.
- **Dataset URL:** https://huggingface.co/datasets/xlangai/BRIGHT
- **Evaluation setup:** retrieve and rank documents from each domain corpus for every query, then compute nDCG@10 against relevance labels. Report overall and per-domain results.
- **Version:** ICLR 2025 release.

## Metrics

- **nDCG@10:** main retrieval quality metric.
- **per-domain nDCG@10:** domain-level breakdown.
- **latency and cost:** additional operational metrics when using query expansion or reranking.

## How to Run

Load BRIGHT from Hugging Face and use the repository evaluation script. You provide the retriever; the script runs queries over the domain corpora and computes nDCG@10.

```bash
git clone https://github.com/xlang-ai/BRIGHT
cd BRIGHT
# Follow the README to load xlangai/BRIGHT and evaluate a retriever.
```

## Known Issues, Leakage & Gaming Risks

- Public relevance labels and queries can be used to tune models; hold out an internal domain set if you care about generalization.
- Reasoning-heavy retrieval often depends on an LLM rewrite, which can be expensive and may leak the answer into the query.
- Domain corpora vary in size and style, so the average can be dominated by one dataset.
- Scores are not comparable to lexical or dense retrieval results on BEIR because the task and query distribution differ.

## How to Interpret Scores

Compare BRIGHT scores only within BRIGHT and report the domain breakdown. A retriever that performs modestly on plain BEIR but well on BRIGHT may be using query reasoning effectively. Check whether the system uses an LLM for query expansion and include that cost in the comparison.

## Recommended Usage

Use BRIGHT when your RAG queries involve code, math, or multi-step technical questions. Pair it with MTEB for general embedding quality and with CRAG or MultiHop-RAG for end-to-end RAG evaluation. For low-latency production, measure the cost of any reasoning step.

## Related Benchmarks

- [BEIR](../retrieval-rag/beir.md) — zero-shot retrieval generalization
- [MTEB](../../projects/benchmarks-and-evals/mteb.md) — broad embedding benchmark
- [CRAG](../retrieval-rag/crag.md) — comprehensive RAG factuality benchmark
- [MultiHop-RAG](../retrieval-rag/multihop-rag.md) — multi-hop evidence retrieval

## Relation to the Arsenal

BRIGHT is the reasoning-retrieval benchmark in the catalog. It complements hybrid-search and reranking tips, retrieval projects, and guidance on query rewriting.

## Resources

- [BRIGHT website and leaderboard](https://brightbenchmark.github.io/)
- [GitHub repository](https://github.com/xlang-ai/BRIGHT)
- [Dataset (Hugging Face)](https://huggingface.co/datasets/xlangai/BRIGHT)
- [Paper](https://arxiv.org/abs/2407.12883)
