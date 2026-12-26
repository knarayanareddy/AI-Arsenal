---
id: ragbench
title: "RAGBench"
entry_type: benchmark
category: retrieval-rag
modality: [text]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "Explainable RAG evaluation across 100k examples and 12 component datasets, using TRACe annotations for Context Relevance, Context Utilization, Adherence, and Completeness."
metrics:
  - name: "TRACe context relevance"
    direction: higher
    notes: "How much of the retrieved context is useful for answering the query"
  - name: "TRACe context utilization"
    direction: higher
    notes: "How much of the relevant context the generated response actually uses"
  - name: "TRACe adherence and completeness"
    direction: higher
    notes: "Whether the response is grounded in the context and covers the relevant information"
protocol:
  dataset: "RAGBench: roughly 100k RAG examples across 12 component datasets and 5 industry domains (biomedical, legal, finance, customer support, and general knowledge)"
  dataset_url: "https://huggingface.co/datasets/galileo-ai/ragbench"
  evaluation_setup: "Load one or more component datasets from Hugging Face, run a RAG pipeline or judge on the query-context-response triples, and compare annotations and predictions using the official TRACe scoring scripts. Report metrics per component dataset and per domain; do not collapse to a single accuracy without stating the aggregation."
  version: "2024 release (arXiv:2407.11005); 12 subsets on Hugging Face"
leaderboards:
  - name: "RAGBench repository and baseline results"
    url: "https://github.com/rungalileo/ragbench"
    last_checked: "2026-12-26"
  - name: "RAGBench paper (arXiv:2407.11005)"
    url: "https://arxiv.org/abs/2407.11005"
    last_checked: "2026-12-26"
known_issues:
  - "Labels were generated with an automated annotator (GPT-4-0125-preview) and released as sentence-level judgments. Automated label noise remains, so small metric differences are not decisive."
  - "The 12 component datasets differ in domain, size, and task type. A single average can hide weakness in finance, legal, or biomedical subsets."
  - "TRACe metrics describe different stages of the RAG pipeline; low adherence with high relevance points to generation problems, while low relevance points to retrieval problems."
  - "Several component datasets come from public QA corpora that may appear in model training data; treat high scores on familiar subsets with caution."
recommended_usage:
  - "Use RAGBench when diagnosing whether a RAG failure comes from retrieval or generation."
  - "Report all four TRACe metrics per component dataset and per domain, with the model and judge configuration."
  - "Use the official `calculate_metrics.py` scripts for baseline comparability."
  - "Pair with RAGTruth for hallucination rate and RGB or CRAG for end-to-end RAG robustness."
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [ragtruth, rgb, crag, financebench]
enrichment_status: reviewed
enrichment_notes: "Verified 2026-12-26 against the RAGBench GitHub README, Hugging Face dataset card, arXiv:2407.11005, and paper description of TRACe and component datasets. Checked dataset and code URLs; no hands-on run. Independent: OpenAlex citation record (250 citations): https://openalex.org/W4403753183."
tags: [evaluation, rag, retrieval, benchmark]
---

## Overview

RAGBench is a large explainable benchmark for retrieval-augmented generation, released by Galileo. It aggregates roughly 100k examples from 12 existing QA datasets into a standardized RAG format. The component datasets cover five domains: biomedical, legal, finance, customer support, and general knowledge.

Its main contribution is the TRACe evaluation framework. Instead of judging only final answer accuracy, RAGBench annotates which context sentences are relevant, which are used by the response, whether the response is supported by the context, and whether useful context was omitted. This lets a team separate retrieval failures from generation failures.

## What it Measures (and what it doesn’t)

Measures: context relevance, context utilization, answer adherence to retrieved context, and completeness of the generated response; also the agreement of automated RAG judges with the released annotations.

Does not measure: retrieval latency, index size, operating cost, or production reliability. It also does not fully measure tool-using RAG or answers that require information outside the provided context.

## Dataset & Protocol

- **Dataset:** roughly 100k examples across 12 component datasets: CovidQA, CUAD, DelucionQA, EManual, ExpertQA, FinQA, HAGRID, HotpotQA, MS MARCO, PubMedQA, TAT-QA, and TechQA.
- **Dataset URL:** https://huggingface.co/datasets/galileo-ai/ragbench
- **Evaluation setup:** load a subset via the `datasets` library, run a RAG system or judge to produce context/response data, and compare with the released sentence-level annotations using the repository's TRACe metrics. Report per-dataset metrics because domain and task difficulty differ.
- **Version:** 2024 release (arXiv:2407.11005); 12 subsets with train/validation/test splits.

## Metrics

- **TRACe context relevance:** higher is better; how much retrieved context is useful for the query.
- **TRACe context utilization:** higher is better; how much of the relevant context the response uses.
- **TRACe adherence:** higher is better; whether the response is grounded in the supplied context.
- **TRACe completeness:** higher is better; how much of the relevant context the response covers.

## How to Run

The repository includes baseline metric scripts and inference scripts for RAG evaluation frameworks. The example below reproduces baseline metrics on four component datasets.

```bash
git clone https://github.com/rungalileo/ragbench
cd ragbench
python calculate_metrics.py --dataset hotpotqa msmarco hagrid expertqa
```

## Known Issues, Leakage & Gaming Risks

- **Automated labels:** annotations were produced with a GPT-4-era annotator. Sentence-level labels can be noisy, especially for ambiguous or multi-hop answers.
- **Domain imbalance:** the 12 subsets differ in size and difficulty. Reporting only a global average can make a system look strong while it fails in finance, legal, or biomedical content.
- **Metric interpretation:** adherence and completeness are conditional on the retrieved context. A system that retrieves little context may appear adherent because its answer is short.
- **Public-source overlap:** component questions come from public benchmarks and corpora. Models may have seen similar examples during training.

## How to Interpret Scores

- Read relevance and utilization first: poor retrieval shows up as low relevance; poor prompting or generation shows up as low utilization or adherence despite good context.
- Report per-domain and per-dataset results; do not compare a single subset with a full-benchmark average.
- Use the same annotation version and metric implementation when comparing judges or models.
- Inspect examples where the judge and annotation disagree to estimate label noise.

## Recommended Usage

- Use RAGBench to diagnose retrieval versus generation failures in a RAG pipeline.
- Report all four TRACe components by dataset and domain, with sample counts.
- Use it to compare RAG judges and metric models against the released labels.
- Pair with [RAGTruth](./ragtruth.md), [RGB](./rgb.md), or [CRAG](./crag.md) for complementary robustness and hallucination checks.

## Related Benchmarks

- [RAGTruth](./ragtruth.md) — word-level hallucination annotations across RAG tasks
- [RGB](./rgb.md) — RAG noise, negative rejection, and information integration
- [CRAG](./crag.md) — comprehensive RAG factuality with retrieval accuracy
- [FinanceBench](./financebench.md) — finance-domain RAG evaluation

## Relation to the Arsenal

RAGBench is the explainable-evaluation benchmark in the retrieval set. It gives teams component-level signals instead of only an end-to-end answer score. Use it alongside RAG projects and evaluation tools to decide whether to invest in a better retriever, a better reranker, or a stricter grounded-generation prompt.

## Resources

- [RAGBench GitHub repository](https://github.com/rungalileo/ragbench)
- [RAGBench dataset on Hugging Face](https://huggingface.co/datasets/galileo-ai/ragbench)
- [RAGBench paper (arXiv:2407.11005)](https://arxiv.org/abs/2407.11005)
- [RAGBench HTML paper](https://arxiv.org/html/2407.11005)
