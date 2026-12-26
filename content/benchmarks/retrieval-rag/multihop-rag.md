---
id: multihop-rag
title: "MultiHop-RAG"
entry_type: benchmark
category: retrieval-rag
modality: [text]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "Retrieval and reasoning across multiple documents, where each query needs evidence spread over two to four documents and metadata filters may be required."
metrics:
  - name: "answer accuracy"
    direction: higher
    notes: "Correctness of the final answer given retrieved evidence"
  - name: "retrieval recall"
    direction: higher
    notes: "Whether the supporting evidence documents are retrieved for the query"
protocol:
  dataset: "MultiHop-RAG: 2,556 multi-hop queries over a news article knowledge base, with evidence spread across 2 to 4 documents and document metadata"
  dataset_url: "https://huggingface.co/datasets/yixuantt/MultiHopRAG"
  evaluation_setup: "Run a retriever over the news corpus, then answer each query using retrieved evidence. Score answer accuracy and retrieval evidence recall; a leaderboard space accepts submissions."
  version: "COLM 2024 release"
leaderboards:
  - name: "MultiHop-RAG leaderboard"
    url: "https://huggingface.co/spaces/yixuantt/MultiHop-RAG"
    last_checked: '2026-12-25'
known_issues:
  - "The knowledge base is a news corpus, so results may not transfer to enterprise documents, code, or scientific papers"
  - "The benchmark includes metadata-dependent questions; a retriever without metadata filtering can look worse for a non-reasoning reason"
  - "Answer correctness can be affected by the evaluation method and answer format"
  - "Public queries and evidence labels are available; contamination is possible"
recommended_usage:
  - "Use MultiHop-RAG to test whether your RAG pipeline retrieves all evidence needed for a multi-document question"
  - "Report retrieval recall and answer accuracy separately, and state whether metadata filters were available"
  - "Pair with CRAG for broader question types and with BRIGHT for reasoning-heavy retrieval"
last_reviewed: '2026-12-25'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [crag, frames, bright, loft]
enrichment_status: reviewed
enrichment_notes: "Verified against the yixuantt/MultiHop-RAG repository, Hugging Face dataset and leaderboard, and arXiv:2401.15391 on 2026-12-25. No hands-on run; 2,556 queries and 2-to-4-document evidence come from the paper and repository."
tags: [evaluation, retrieval, rag, benchmark]
---

## Overview

MultiHop-RAG evaluates a RAG system when a single retrieved passage is not enough. Each of its 2,556 queries needs evidence from two to four documents in a news corpus, and some questions also require document metadata such as publication date or source.

The benchmark separates retrieval from answer generation by reporting evidence recall alongside final answer accuracy. That makes it easier to see whether a failure came from missing the right documents or from reasoning over them incorrectly.

## What it Measures (and what it doesn’t)

Measures multi-document evidence retrieval and answer accuracy, including questions that depend on document metadata.

Does not measure web browsing, tool use, or long-horizon actions. It also does not cover enterprise knowledge graphs or code retrieval, because the corpus is English news articles.

## Dataset & Protocol

- **Dataset:** 2,556 multi-hop queries over a news article corpus, with evidence spread across 2 to 4 documents and metadata fields.
- **Dataset URL:** https://huggingface.co/datasets/yixuantt/MultiHopRAG
- **Evaluation setup:** retrieve documents from the corpus, generate answers, and score both evidence recall and final answer correctness. Submit results to the Hugging Face leaderboard for comparison.
- **Version:** COLM 2024 release.

## Metrics

- **answer accuracy:** final answer correctness.
- **evidence recall:** share of required supporting documents retrieved.
- **metadata-question accuracy:** results on questions that rely on document metadata.

## How to Run

Load the dataset and corpus from Hugging Face and use the repository evaluation code. You need to supply a retriever and a reader or LLM answerer.

```python
from datasets import load_dataset
ds = load_dataset("yixuantt/MultiHopRAG")
# Follow https://github.com/yixuantt/MultiHop-RAG for evidence recall and answer evaluation.
```

## Known Issues, Leakage & Gaming Risks

- The news corpus is fixed and public; contamination is possible.
- Answer-format and parser differences can change accuracy even with the same retrieved evidence.
- Metadata filters may not be supported in every vector store, giving an advantage to systems that can filter on date or source.
- Multiple evidence documents can be retrieved but still not used correctly by the generator; the two metrics must be reported together.

## How to Interpret Scores

If evidence recall is high but answer accuracy is low, focus on context assembly and reasoning; if recall is low, fix retrieval or metadata filtering first. Report both metrics and the retriever, chunking, and reranker configuration. Do not compare a metadata-enabled run with a plain embedding baseline without saying so.

## Recommended Usage

Use MultiHop-RAG to validate multi-document RAG pipelines. Pair it with CRAG for question-type diversity and with BRIGHT for retrieval queries that require reasoning. For production, add an internal multi-hop test set from real support or research questions.

## Related Benchmarks

- [CRAG](../retrieval-rag/crag.md) — comprehensive RAG factuality benchmark
- [FRAMES](../retrieval-rag/frames.md) — factuality, retrieval, and reasoning measurement
- [BRIGHT](../retrieval-rag/bright.md) — reasoning-intensive retrieval
- [LOFT](../retrieval-rag/loft.md) — long-context retrieval and reasoning frontiers

## Relation to the Arsenal

MultiHop-RAG is the multi-document evidence benchmark in the catalog. It complements RAG projects, reranking tips, and guidance on measuring retrieval recall before answer quality.

## Resources

- [GitHub repository](https://github.com/yixuantt/MultiHop-RAG)
- [Dataset (Hugging Face)](https://huggingface.co/datasets/yixuantt/MultiHopRAG)
- [Leaderboard (Hugging Face)](https://huggingface.co/spaces/yixuantt/MultiHop-RAG)
- [Paper](https://arxiv.org/abs/2401.15391)
