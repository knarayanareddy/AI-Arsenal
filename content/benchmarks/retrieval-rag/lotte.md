---
id: lotte
title: "LoTTE"
entry_type: benchmark
category: retrieval-rag
modality: [text]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "Long-tail, topic-stratified retrieval across 12 StackExchange-derived domain datasets, with search-style and forum-style queries and Success@k scoring."
metrics:
  - name: "Success@5"
    direction: higher
    notes: "Primary metric from the official script; checks whether at least one answer passage is in the top 5"
  - name: "per-domain Success@k"
    direction: higher
    notes: "Report results by StackExchange domain and by search versus forum query type"
protocol:
  dataset: "LoTTE: 12 domain-specific test sets built from StackExchange questions and answers, covering writing, recreation, science, technology, and lifestyle, with search-based and forum-based queries"
  dataset_url: "https://huggingface.co/datasets/colbertv2/lotte"
  evaluation_setup: "Rank passages from each topic corpus for each query type. Use the official evaluate_lotte_rankings.py script with the dev or test split and Success@k. Dev and test corpora are disjoint; report per-domain, per-query-type, and pooled scores separately."
  version: "Introduced with ColBERTv2 (NAACL 2022); Hugging Face release 2021"
leaderboards:
  - name: "LoTTE results and evaluation notes"
    url: "https://github.com/stanford-futuredata/ColBERT/blob/main/LoTTE.md"
    last_checked: "2026-12-26"
  - name: "ColBERTv2 paper (NAACL 2022)"
    url: "https://arxiv.org/abs/2112.01488"
    last_checked: "2026-12-26"
known_issues:
  - "Success@k is a hit-rate metric: it gives no partial credit for ranking the answer lower within the top k, so it can tie models that differ in fine-grained ordering."
  - "Relevance comes from StackExchange answers (accepted or upvoted). That signal is noisy and biased toward popular answer styles."
  - "Dev and test corpora are intentionally disjoint, and the pooled setting mixes topics. Per-domain, search, forum, and pooled numbers answer different questions and should not be merged."
  - "Corpus sizes range from about 100k to 2M passages across topics, so compute cost and retrieval difficulty vary widely; there is no single official live leaderboard."
recommended_usage:
  - "Use LoTTE when evaluating retrieval on long-tail technical questions and out-of-domain StackExchange-style content."
  - "Report per-domain results for both search-style and forum-style queries, plus the pooled score."
  - "State the split (dev or test), k, and whether the ranking files follow the official format."
  - "Pair with BEIR for broad zero-shot retrieval and with BRIGHT for reasoning-intensive retrieval."
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [beir, bright, msmarco, natural-questions]
enrichment_status: reviewed
enrichment_notes: "Verified 2026-12-26 against the ColBERT LoTTE.md documentation, official evaluate_lotte_rankings.py argument parsing, Hugging Face dataset card, and arXiv:2112.01488. Checked dataset, results, and code URLs; no hands-on run. Independent: Benchmark Almanac profile (https://www.benchmarkalmanac.com/benchmarks/lotte)."
tags: [evaluation, rag, retrieval, benchmark]
---

## Overview

LoTTE (Long-Tail Topic-stratified Evaluation) is a retrieval benchmark introduced with ColBERTv2 at NAACL 2022. It contains 12 domain-specific test sets derived from StackExchange communities, spanning writing, recreation, science, technology, and lifestyle topics. Each topic has search-based queries drawn from GooAQ and forum-based queries written as StackExchange posts.

The benchmark targets retrieval on long-tail topics that are poorly covered by entity-centric knowledge bases such as Wikipedia. Each test set has a validation set with related but disjoint queries and passages, and the dev and test corpora are disjoint to discourage overfitting to test content.

## What it Measures (and what it doesn’t)

Measures: dense or lexical retrieval quality on domain-specific StackExchange passages for two query styles (short search queries and longer forum questions), including out-of-domain transfer and pooled retrieval across topics.

Does not measure: generative RAG answer quality, reasoning-intensive multi-step retrieval, or latency at production scale. Success@k does not capture ranking quality below the first relevant hit.

## Dataset & Protocol

- **Dataset:** 12 domain-specific topic sets with dev and test splits; each split includes a passage collection, search queries, forum queries, and answer-passage labels.
- **Dataset URL:** https://huggingface.co/datasets/colbertv2/lotte
- **Evaluation setup:** rank passages for each query type, write rankings as `qid`, `pid`, `rank`, `score`, then run the official evaluation script with `--split dev` or `--split test` and `--k 5`. Report per-domain, per-query-type, and pooled results.
- **Version:** ColBERTv2 release (NAACL 2022); Hugging Face `colbertv2/lotte` release.

## Metrics

- **Success@5:** higher is better; the fraction of queries for which at least one labeled answer passage appears in the top 5.
- **Success@k:** higher is better; the same hit-rate at other cutoffs, as supported by the official script.
- **per-domain and pooled scores:** higher is better; breakdowns by StackExchange topic, query type, and the combined pooled corpus.

## How to Run

The LoTTE archive and evaluation script are published by the ColBERT team. The script expects your ranking files for each domain and query type.

```bash
wget https://downloads.cs.stanford.edu/nlp/data/colbert/colbertv2/lotte.tar.gz
tar -xzf lotte.tar.gz -C downloads
git clone https://github.com/stanford-futuredata/ColBERT
cd ColBERT
python utility/evaluate/evaluate_lotte_rankings.py --split dev --k 5 \
  --data_dir ../downloads/lotte --rankings_dir ../rankings
```

## Known Issues, Leakage & Gaming Risks

- **Hit-rate ceiling:** Success@k only checks whether an answer appears in the top k. A model that ranks the answer at position 5 and one that ranks it at position 1 receive the same Success@5 credit.
- **Label noise:** StackExchange votes and accepted answers are community signals, not exhaustive relevance judgments. A useful answer without votes can be treated as wrong.
- **Corpus and split effects:** the 12 topics vary in size and style, and dev/test corpora are disjoint. Pooled scores reward models that generalize across topics, while per-domain scores reveal specialization.
- **No centralized leaderboard:** results are reported in papers and repositories with different retrieval configurations. Compare carefully and rely on the official script for scoring your own run.

## How to Interpret Scores

- Read per-domain results for both search and forum queries. A model that is strong on forum queries can be weak on short search queries.
- Report the split, k, and whether rankings cover every domain; a subset score is not a LoTTE result.
- Compare with the official evaluator using the same ranking depth and format.
- Use the gap between pooled and per-domain scores to judge whether a retriever generalizes or specializes.

## Recommended Usage

- Use LoTTE to test retrieval on long-tail technical and community content.
- Report per-domain Success@5 for search and forum query types, plus the pooled score.
- Use the official script and state the ranking depth and split.
- Pair with [BEIR](./beir.md) for broader zero-shot retrieval and [BRIGHT](./bright.md) for reasoning-heavy queries.

## Related Benchmarks

- [BEIR](./beir.md) — heterogeneous zero-shot retrieval across 18 datasets
- [BRIGHT](./bright.md) — reasoning-intensive retrieval benchmark
- [MS MARCO](./msmarco.md) — English web passage ranking
- [Natural Questions](./natural-questions.md) — open-domain retrieval and QA

## Relation to the Arsenal

LoTTE is the long-tail domain-retrieval benchmark in the retrieval set. It complements BEIR by testing topical and stylistic transfer across StackExchange communities and by separating short search queries from forum questions. Use it when your RAG corpus resembles technical Q&A or community content.

## Resources

- [LoTTE documentation and evaluation notes](https://github.com/stanford-futuredata/ColBERT/blob/main/LoTTE.md)
- [LoTTE dataset archive](https://downloads.cs.stanford.edu/nlp/data/colbert/colbertv2/lotte.tar.gz)
- [Dataset on Hugging Face](https://huggingface.co/datasets/colbertv2/lotte)
- [ColBERT GitHub repository](https://github.com/stanford-futuredata/ColBERT)
- [ColBERTv2 paper (arXiv:2112.01488)](https://arxiv.org/abs/2112.01488)
