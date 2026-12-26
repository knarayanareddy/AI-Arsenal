---
id: helmet
title: "HELMET"
entry_type: benchmark
category: retrieval-rag
modality: [text]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "Long-context language model quality across seven application-centric categories, with controllable context lengths up to 128K tokens and reliable evaluation protocols."
metrics:
  - name: "category score"
    direction: higher
    notes: "Task-specific metrics across recall, RAG, reranking, long QA, summarization, in-context learning, and citation generation"
  - name: "length breakdown"
    direction: higher
    notes: "Results at controlled context lengths show whether performance degrades with input size"
protocol:
  dataset: "HELMET: seven application-centric long-context categories with controllable lengths up to 128K tokens"
  dataset_url: "https://huggingface.co/datasets/princeton-nlp/HELMET"
  evaluation_setup: "Run each category at the declared lengths using the official harness, model-based evaluation for summarization and citation tasks, and few-shot prompting for base models. Report category and length breakdowns."
  version: "ICLR 2025 release"
leaderboards:
  - name: "HELMET leaderboard"
    url: "https://princeton-nlp.github.io/HELMET"
    last_checked: '2026-12-25'
known_issues:
  - "Several categories use model-based evaluation, so the judge model and prompt affect scores"
  - "The benchmark targets contexts up to 128K tokens; models with larger windows are not fully exercised"
  - "Running all categories at multiple lengths is compute-heavy and may require long-context inference infrastructure"
  - "Data is large (tens of gigabytes on Hugging Face) and some categories depend on external datasets or retrieval steps"
recommended_usage:
  - "Use HELMET to compare long-context models on application-realistic tasks rather than only synthetic recall"
  - "Report the category table, the lengths tested, the judge configuration, and whether few-shot prompting was used"
  - "Pair with RULER for synthetic stress tests and LongBench v2 for realistic multiple-choice tasks"
last_reviewed: '2026-12-25'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [ruler, longbench-v2, loft, natural-questions]
enrichment_status: reviewed
enrichment_notes: "Verified against the HELMET project page, GitHub repository, Hugging Face dataset card, and arXiv:2410.02694 on 2026-12-25. No hands-on run; seven categories and the 128K length target come from the paper and project page."
tags: [evaluation, retrieval, rag, benchmark]
---

## Overview

HELMET is a long-context benchmark built around seven application-centric categories: synthetic recall, long-document QA, summarization, many-shot in-context learning, retrieval-augmented generation, passage reranking, and generation with citations.

It differs from synthetic needle benchmarks by adding controllable lengths up to 128K tokens, model-based evaluation for generation tasks, and few-shot prompting for base models. Those choices make it closer to how long-context models are used in applications.

## What it Measures (and what it doesn’t)

Measures long-context retrieval, reasoning, summarization, citation, and in-context learning across controlled lengths.

Does not measure tool use, multi-turn agent memory, or context windows beyond 128K tokens. It also does not eliminate judge-model noise in subjective tasks.

## Dataset & Protocol

- **Dataset:** seven categories with preprocessed task data and lengths up to 128K tokens.
- **Dataset URL:** https://huggingface.co/datasets/princeton-nlp/HELMET
- **Evaluation setup:** run the official eval scripts per category and length, with the specified prompts and model-based evaluators. Report category scores and length curves.
- **Version:** ICLR 2025 release.

## Metrics

- **category scores:** recall, RAG, reranking, long QA, summarization, ICL, and citation performance.
- **length curves:** score at each controlled context length.

## How to Run

Clone the HELMET repository and download the Hugging Face data. The evaluation harness expects a serving backend or model adapter and a judge model for the generative categories.

```bash
git clone https://github.com/princeton-nlp/HELMET
cd HELMET
# Follow the README to download data and run evaluation for chosen categories and lengths.
```

## Known Issues, Leakage & Gaming Risks

- Model-based summarization and citation scoring can vary with the judge model.
- The 128K cap excludes newer million-token models from full evaluation.
- Some categories require retrieval or specific data processing; configuration differences can move scores.
- Public evaluation datasets can leak into training data over time.

## How to Interpret Scores

Read the category table and length curves. A model that holds up at 128K on retrieval but fails on citation or summarization has a specific long-context weakness. Check the judge model and prompt before comparing small score differences, and treat category averages as a portfolio summary.

## Recommended Usage

Use HELMET when choosing a long-context model for document QA, summarization, or citation-grounded tasks. Pair it with RULER for synthetic length stress tests and LongBench v2 for multiple-choice long-context reasoning. For RAG, also evaluate retrieval separately.

## Related Benchmarks

- [RULER](../retrieval-rag/ruler.md) — synthetic long-context stress test
- [LongBench v2](../retrieval-rag/longbench-v2.md) — realistic long-context multiple-choice tasks
- [LOFT](../retrieval-rag/loft.md) — long-context retrieval and reasoning frontiers
- [Natural Questions](../retrieval-rag/natural-questions.md) — open-domain QA

## Relation to the Arsenal

HELMET is the application-centric long-context benchmark in the catalog. It complements context-window management tips, long-context model projects, and evaluation guidance on length curves.

## Resources

- [HELMET project page and leaderboard](https://princeton-nlp.github.io/HELMET)
- [GitHub repository](https://github.com/princeton-nlp/HELMET)
- [Dataset (Hugging Face)](https://huggingface.co/datasets/princeton-nlp/HELMET)
- [Paper](https://arxiv.org/abs/2410.02694)
