---
id: crag
title: "CRAG (Comprehensive RAG Benchmark)"
entry_type: benchmark
category: retrieval-rag
modality: [text]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "Factual RAG question answering over diverse domains and question types, with dynamic facts, popularity variation, and mock web and knowledge-graph APIs."
metrics:
  - name: "accuracy"
    direction: higher
    notes: "Factual answer accuracy under the CRAG evaluation protocol"
  - name: "task score"
    direction: higher
    notes: "Separate scores for the three CRAG task settings, which provide different retrieval context"
protocol:
  dataset: "CRAG: 4,409 question-answer pairs across 5 domains and 8 question types, with web search results and mock knowledge-graph APIs"
  dataset_url: "https://github.com/facebookresearch/CRAG"
  evaluation_setup: "Run the RAG system on each question in one of three task settings: given retrieved pages, given pages plus mock web/KG APIs, or with a broader retrieval setup. Score final answers against reference answers."
  version: "KDD Cup 2024 release"
leaderboards:
  - name: "CRAG KDD Cup 2024 challenge leaderboard"
    url: "https://aicrowd.com/challenges/meta-comprehensive-rag-benchmark-kdd-cup-2024"
    last_checked: '2026-12-25'
known_issues:
  - "The question set and mock APIs are a 2024 snapshot; time-sensitive facts naturally age"
  - "The original competition leaderboard is historical and may not accept new submissions, so current comparisons often use local evaluation"
  - "The mock web/KG APIs simplify real retrieval and do not test live search-engine ranking or web noise"
  - "Three task settings exist; mixing task scores or using different retrieval budgets makes comparisons misleading"
recommended_usage:
  - "Use CRAG to test RAG systems across question types that include aggregation, comparison, set operations, and changing facts"
  - "Report the task setting, answer-accuracy metric, and whether the system used mock APIs, web pages, or its own retriever"
  - "Check whether the question set's time-sensitive facts are still valid for your evaluation date"
last_reviewed: '2026-12-25'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [frames, multihop-rag, bright, natural-questions]
enrichment_status: reviewed
enrichment_notes: "Verified against the facebookresearch/CRAG repository, the KDD Cup 2024 site, and arXiv:2406.04744 on 2026-12-25. No hands-on run; 4,409 QA pairs, five domains, and eight question types come from the paper and challenge page."
tags: [evaluation, retrieval, rag, benchmark]
---

## Overview

CRAG is a factual question-answering benchmark designed to represent the diversity of real RAG queries. It has 4,409 question-answer pairs across five domains and eight question types, and it varies entity popularity and time sensitivity.

The benchmark also supplies mock web search and knowledge-graph APIs, so systems can be evaluated on how they combine retrieved pages with structured lookups. It was built for the KDD Cup 2024 challenge and remains a useful multi-question-type RAG test.

## What it Measures (and what it doesn’t)

Measures answer accuracy on factual RAG questions, including simple facts, comparisons, aggregations, and set-based queries, under different context and API settings.

Does not measure open-ended assistant helpfulness, source citation quality, or live web search performance. It also does not test the retrieval backend in isolation; the task gives systems context or mock APIs.

## Dataset & Protocol

- **Dataset:** 4,409 QA pairs across five domains and eight question types, with retrieved HTML pages and mock web/KG APIs.
- **Dataset URL:** https://github.com/facebookresearch/CRAG
- **Evaluation setup:** choose one of the three CRAG task settings, run the RAG system, and score answer accuracy against reference answers. Record the retrieval budget and API use.
- **Version:** KDD Cup 2024 release.

## Metrics

- **accuracy:** factual answer correctness.
- **task scores:** separate results for the three task configurations.
- **question-type breakdown:** simple fact, comparison, aggregation, set, and other types.

## How to Run

Download the data from the CRAG repository and use the provided evaluation scripts. The mock API service is in the repository and must be started for the task settings that use it.

```bash
git clone https://github.com/facebookresearch/CRAG
cd CRAG
# Follow the README for data download, mock API setup, and evaluation.
```

## Known Issues, Leakage & Gaming Risks

- The data is from 2024 and includes time-sensitive facts; scores can change as facts change.
- Mock APIs are simpler than real search or enterprise knowledge graphs.
- Public questions and answers can be memorized by models.
- Competition leaderboard results may reflect tuning to the challenge's specific setup; compare only matching task settings.

## How to Interpret Scores

Read the task setting and question-type table. A system that does well on simple facts but fails on comparison or aggregation questions has a specific reasoning or retrieval gap. Do not compare a local run with its own retriever to a leaderboard run that used the provided mock APIs.

## Recommended Usage

Use CRAG to evaluate RAG systems beyond simple fact lookup, especially when aggregation and comparison questions matter. Pair it with FRAMES for factual reasoning and with MultiHop-RAG for evidence across documents. For end-to-end production RAG, also test against your own corpus.

## Related Benchmarks

- [FRAMES](../retrieval-rag/frames.md) — factuality, retrieval, and reasoning measurement
- [MultiHop-RAG](../retrieval-rag/multihop-rag.md) — multi-hop evidence retrieval
- [BRIGHT](../retrieval-rag/bright.md) — reasoning-intensive retrieval
- [Natural Questions](../retrieval-rag/natural-questions.md) — open-domain question answering

## Relation to the Arsenal

CRAG is the multi-question-type RAG benchmark in the catalog. It complements RAG projects, evaluation tips, and guidance on retrieval-augmented answer validation.

## Resources

- [GitHub repository](https://github.com/facebookresearch/CRAG)
- [KDD Cup 2024 challenge site](https://aicrowd.com/challenges/meta-comprehensive-rag-benchmark-kdd-cup-2024)
- [KDD Cup 2024 workshop site](https://kddcup24.github.io/)
- [Paper](https://arxiv.org/abs/2406.04744)
