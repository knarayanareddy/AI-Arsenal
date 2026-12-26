---
id: miracl
title: "MIRACL"
entry_type: benchmark
category: retrieval-rag
modality: [text]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "Monolingual passage retrieval across 18 typologically diverse languages, measured by nDCG@10 with native-speaker relevance judgments on Wikipedia corpora."
metrics:
  - name: "nDCG@10"
    direction: higher
    notes: "Official leaderboard metric; reported per language and averaged across known languages"
  - name: "per-language nDCG@10"
    direction: higher
    notes: "Reveals whether an aggregate is carried by high-resource languages"
protocol:
  dataset: "MIRACL: 78k queries and over 726k native-speaker relevance judgments across 18 languages; 16 languages are public in v1.0, with 2 surprise languages withheld for the challenge"
  dataset_url: "https://huggingface.co/datasets/miracl/miracl"
  evaluation_setup: "Monolingual retrieval: queries and passages are in the same language. Rank the Wikipedia passage corpus and submit TREC-format run files with 100 hits per query. The official metric is nDCG@10, averaged over the 16 known languages; report dev and test-A runs as required by the EvalAI submission rules."
  version: "v1.0 public release (16 known languages; 2 surprise languages withheld)"
leaderboards:
  - name: "MIRACL leaderboard on EvalAI"
    url: "https://eval.ai/web/challenges/challenge-page/1881/leaderboard"
    last_checked: "2026-12-26"
  - name: "MIRACL paper (arXiv:2210.09984)"
    url: "https://arxiv.org/abs/2210.09984"
    last_checked: "2026-12-26"
known_issues:
  - "The headline score averages 16 languages with very different corpus sizes and resources. A strong average can hide a weak language, so per-language nDCG@10 is mandatory."
  - "Two surprise languages are withheld from the public data, which limits fully reproducible coverage of the full 18-language claim."
  - "The EvalAI leaderboard has been open since the WSDM 2023 Cup and does not reflect every recent retriever; paper-reported runs may use different indexing or preprocessing."
  - "Corpus files are large and gated on Hugging Face, and tokenization choices matter for Arabic, Chinese, Japanese, and other scripts; document these settings."
recommended_usage:
  - "Use MIRACL when selecting or evaluating a retriever for multilingual or non-English search."
  - "Report per-language nDCG@10 and the number of languages tested; do not present a 16-language average as proof of universal coverage."
  - "Keep the indexing, tokenization, and Pyserini version fixed when comparing models."
  - "Pair with BEIR for English zero-shot retrieval and with MS MARCO for English passage ranking."
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [beir, msmarco, bright, natural-questions]
enrichment_status: reviewed
enrichment_notes: "Verified 2026-12-26 against the MIRACL GitHub README, project page, Hugging Face dataset cards, EvalAI challenge and leaderboard pages, arXiv:2210.09984, and Pyserini reproduction commands. Checked dataset and leaderboard URLs; no hands-on run. Independent: Benchmark Almanac profile (https://www.benchmarkalmanac.com/benchmarks/miracl)."
tags: [evaluation, rag, retrieval, benchmark]
---

## Overview

MIRACL (Multilingual Information Retrieval Across a Continuum of Languages) is a multilingual passage retrieval benchmark built on Wikipedia. It covers 18 languages from 10 language families, with queries and relevance judgments created by native speakers. In total, the benchmark reports over 78,000 queries and more than 726,000 relevance judgments.

The public v1.0 data releases 16 "known" languages; two "surprise" languages were withheld for the WSDM 2023 Cup so teams could not hand-tune models for them. MIRACL is primarily a monolingual benchmark: the query and the corpus use the same language. It is a standard test of whether a retrieval system generalizes beyond English.

## What it Measures (and what it doesn’t)

Measures: monolingual passage retrieval quality across languages with different scripts, families, and resource levels, scored by nDCG@10 against human relevance labels.

Does not measure: cross-lingual retrieval where the query and document languages differ, generative answer quality, or end-to-end RAG faithfulness. It also does not measure latency or cost at production corpus scale.

## Dataset & Protocol

- **Dataset:** MIRACL v1.0 topics and qrels for 16 known languages, plus Wikipedia passage corpora for each language.
- **Dataset URL:** https://huggingface.co/datasets/miracl/miracl
- **Evaluation setup:** index each language's passage collection, retrieve 100 hits per query, and evaluate with trec_eval. The official metric is nDCG@10, averaged across the known languages. Submit dev and test-A run files in TREC format to the leaderboard.
- **Version:** v1.0 public release (16 known languages). The full benchmark design describes 18 languages, including two withheld surprise languages.

## Metrics

- **nDCG@10:** higher is better; normalized discounted cumulative gain at rank 10, the official leaderboard metric.
- **per-language nDCG@10:** higher is better; language-level retrieval quality, needed to detect low-resource failures.
- **average nDCG@10:** higher is better; the mean over the evaluated known languages.

## How to Run

Pyserini provides prebuilt indexes and command-line reproductions for MIRACL. The example below reproduces a BM25 run on Arabic dev queries and evaluates nDCG@10.

```bash
python -m pyserini.search.lucene \
  --threads 16 --batch-size 128 \
  --language ar \
  --topics miracl-v1.0-ar-dev \
  --index miracl-v1.0-ar \
  --output run.miracl.bm25.ar.dev.txt \
  --hits 1000 --bm25

python -m pyserini.eval.trec_eval \
  -c -M 100 -m ndcg_cut.10 miracl-v1.0-ar-dev \
  run.miracl.bm25.ar.dev.txt
```

## Known Issues, Leakage & Gaming Risks

- **Language aggregation:** the average gives each language equal weight, but language difficulty and corpus sizes vary widely. Always publish the per-language table.
- **Withheld languages:** two of the 18 languages are surprise languages, so the public 16-language benchmark does not fully cover the original design.
- **Leaderboard freshness:** the EvalAI competition leaderboard does not track every new retriever, and submissions use specific tokenization and indexing setups. Paper scores may not be directly comparable.
- **Data access and preprocessing:** the Hugging Face topics and corpora require access acceptance, and scripts such as Arabic and Chinese need language-specific analyzers. Indexing choices can dominate results.

## How to Interpret Scores

- Compare per-language nDCG@10, not only the average. A system can lead overall while failing on several scripts.
- State how many languages and which split (dev or test-A) were evaluated; do not call a subset score a full MIRACL result.
- Keep the tokenizer, stemming, and Pyserini or retriever version fixed when measuring model changes.
- Use the same run format and hit depth (100 hits per query) as the official evaluator.

## Recommended Usage

- Use MIRACL when evaluating retrievers for multilingual search or non-English RAG.
- Report the per-language table, average nDCG@10, and the list of covered languages.
- Pair MIRACL with [BEIR](./beir.md) for English zero-shot retrieval and [MS MARCO](./msmarco.md) for English passage ranking.
- Check the target language's results first; the aggregate can hide a deployment-blocking weakness.

## Related Benchmarks

- [BEIR](./beir.md) — heterogeneous zero-shot retrieval benchmark
- [MS MARCO](./msmarco.md) — English passage ranking at web scale
- [BRIGHT](./bright.md) — reasoning-intensive retrieval across domains
- [Natural Questions](./natural-questions.md) — open-domain retrieval and question answering

## Relation to the Arsenal

MIRACL is the multilingual retrieval benchmark in the retrieval set. It complements English-focused benchmarks such as BEIR and MS MARCO and connects to multilingual embedding and reranker choices. Use it before trusting a retriever in a non-English market, and use the per-language results to decide whether to add a language-specific model or analyzer.

## Resources

- [MIRACL GitHub repository](https://github.com/project-miracl/miracl)
- [MIRACL project page](https://project-miracl.github.io/)
- [Dataset on Hugging Face (topics and qrels)](https://huggingface.co/datasets/miracl/miracl)
- [Corpus on Hugging Face](https://huggingface.co/datasets/miracl/miracl-corpus)
- [EvalAI leaderboard](https://eval.ai/web/challenges/challenge-page/1881/leaderboard)
- [MIRACL paper (arXiv:2210.09984)](https://arxiv.org/abs/2210.09984)
