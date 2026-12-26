---
id: nolima
title: NoLiMa
entry_type: benchmark
category: general-llm
modality:
  - text
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: Long-context retrieval when the question and the hidden needle share little or no literal wording, measuring whether a model can infer latent associations instead of matching keywords.
metrics:
  - name: accuracy
    direction: higher
    notes: Share of question-needle tests answered correctly at each context length
  - name: effective context length
    direction: higher
    notes: Longest tested context where accuracy stays at or above 85% of the short-context baseline
  - name: short-context baseline accuracy
    direction: higher
    notes: Accuracy below 1K tokens; used as the reference for the 85% threshold
protocol:
  dataset: 'NoLiMa: 58 question-needle pairs from ten open-license books, with contexts from 250 tokens through 32K in the standard configs and extended results to 128K in the repository'
  dataset_url: https://huggingface.co/datasets/amodaresi/NoLiMa
  evaluation_setup: Insert each needle into book haystacks at multiple depths and context lengths. Ask the one-hop or two-hop question, collect the answer, and score exact-match accuracy. Compare each context length with the under-1K baseline and report both raw accuracy and the 85%-of-baseline effective length; state whether the run uses the base needle set or a variant such as hard or multiple-choice needles.
  version: NoLiMa (ICML 2025); standard needle set and repository variants
leaderboards:
  - name: NoLiMa results table (official GitHub README)
    url: https://github.com/adobe-research/NoLiMa#results
    last_checked: '2026-12-26'
known_issues:
  - 'The benchmark uses one narrow task family: 58 question-needle pairs hidden in ten public-domain books, not open-ended long-document reasoning.'
  - Effective context length depends on the chosen threshold (the paper uses 85% of the short-context baseline), so report the threshold with the number.
  - Different context lengths are tokenizer-dependent; a claimed 128K window can mean different text sizes for different models.
  - The paper reports 13 models in the final ICML version and earlier versions report 12; public data and book haystacks also create contamination risk.
recommended_usage:
  - Use NoLiMa to check whether long-context retrieval survives without literal keyword overlap, not as a general long-document QA score.
  - Report accuracy at each context length, the short-context baseline, and the effective-length threshold; do not report only one headline number.
  - Pair NoLiMa with RULER for synthetic retrieval and BABILong for reasoning-in-a-haystack, because the three stress different long-context skills.
last_reviewed: '2026-12-26'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks:
  - ruler
  - babilong
  - longbench-v2
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: adobe-research/NoLiMa results table, amodaresi/NoLiMa dataset, ICML 2025 paper and arXiv:2502.05167; model-count/threshold details confirmed. Independent: Benchmark Almanac profile (https://www.benchmarkalmanac.com/benchmarks/nolima). No hands-on run."
tags:
  - evaluation
  - llm
  - reasoning
  - benchmark
---

## Overview

NoLiMa extends needle-in-a-haystack evaluation by removing the lexical shortcut. The question and the hidden statement share little wording, so a model has to retrieve the right passage and infer the relation between two facts. The paper shows sharp degradation at long contexts even for models that advertise 128K or larger windows.

## What it Measures (and what it doesn’t)

Measures long-context retrieval with latent, non-literal associations, using one-hop and two-hop questions placed inside book haystacks.

Does not measure summarization, multi-document synthesis, code understanding, or general reasoning over long inputs. It also does not test whether a model can answer without a matching fact hidden in the context.

## Dataset & Protocol

- **Dataset:** NoLiMa: 58 question-needle pairs from ten open-license books, with contexts from 250 tokens through 32K in the standard configs and extended results to 128K in the repository
- **Dataset URL:** https://huggingface.co/datasets/amodaresi/NoLiMa
- **Evaluation setup:** Insert each needle into book haystacks at multiple depths and context lengths. Ask the one-hop or two-hop question, collect the answer, and score exact-match accuracy. Compare each context length with the under-1K baseline and report both raw accuracy and the 85%-of-baseline effective length; state whether the run uses the base needle set or a variant such as hard or multiple-choice needles.
- **Version:** NoLiMa (ICML 2025); standard needle set and repository variants

## Metrics

- **accuracy** — higher is better — Share of question-needle tests answered correctly at each context length
- **effective context length** — higher is better — Longest tested context where accuracy stays at or above 85% of the short-context baseline
- **short-context baseline accuracy** — higher is better — Accuracy below 1K tokens; used as the reference for the 85% threshold

## How to Run

```bash
git clone https://github.com/adobe-research/NoLiMa
cd NoLiMa
# Follow the README to download data and run evaluation/run_tests.sh for your model config
```

The repository provides run configs for context lengths and needle variants; start with one short config before launching a full sweep.

## Known Issues, Leakage & Gaming Risks

- The benchmark uses one narrow task family: 58 question-needle pairs hidden in ten public-domain books, not open-ended long-document reasoning.
- Effective context length depends on the chosen threshold (the paper uses 85% of the short-context baseline), so report the threshold with the number.
- Different context lengths are tokenizer-dependent; a claimed 128K window can mean different text sizes for different models.
- The paper reports 13 models in the final ICML version and earlier versions report 12; public data and book haystacks also create contamination risk.

## How to Interpret Scores

- Report a curve, not a single number: accuracy at 1K, 8K, 32K and beyond shows where the model stops using the context.
- Effective context length is thresholded at 85% of the short-context baseline in the paper; changing the threshold changes the headline.
- Compare only with runs that use the same needle variant, depth sampling and answer-extraction method.
- A model can look strong on standard needle benchmarks and fail here because it relies on keyword matching; do not treat those scores as interchangeable.

## Recommended Usage

- Use NoLiMa to check whether long-context retrieval survives without literal keyword overlap, not as a general long-document QA score.
- Report accuracy at each context length, the short-context baseline, and the effective-length threshold; do not report only one headline number.
- Pair NoLiMa with RULER for synthetic retrieval and BABILong for reasoning-in-a-haystack, because the three stress different long-context skills.

## Related Benchmarks

- [RULER](../retrieval-rag/ruler.md) — synthetic multi-needle long-context retrieval benchmark
- [BABILong](./babilong.md) — long-context reasoning with facts hidden in books
- [LongBench v2](../retrieval-rag/longbench-v2.md) — broader long-context multitask benchmark

## Relation to the Arsenal

NoLiMa is the non-literal long-context retrieval benchmark in general-LLM evaluation. It pairs with RULER and BABILong and with context-engineering guidance in content/architectures and content/tips-and-tricks.

## Resources

- [GitHub repository and results](https://github.com/adobe-research/NoLiMa)
- [Dataset (Hugging Face)](https://huggingface.co/datasets/amodaresi/NoLiMa)
- [ICML 2025 paper page](https://proceedings.mlr.press/v267/modarressi25a.html)
- [arXiv paper](https://arxiv.org/abs/2502.05167)
