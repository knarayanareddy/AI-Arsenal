---
id: benchleaking
title: BenchLeaking (Anti-Hack audit)
entry_type: benchmark
category: evaluation-methods
modality:
  - text
  - code
status: active
protocol_confidence: evolving
score_interpretation: mixed
what_it_measures: 'Test-set leakage in language models: measures whether a model will reproduce benchmark questions and answers without being prompted, and recomputes scores with leaked examples marked wrong (Anti-Hack score).'
metrics:
  - name: leakage rate
    direction: lower
    notes: Share of benchmark test items whose complete question, context or options and reference answer appear in the model continuation
  - name: Anti-Hack score
    direction: higher
    notes: Benchmark score recomputed with every detected leaked example marked wrong while keeping the denominator fixed
  - name: score drop
    direction: lower
    notes: Original score minus Anti-Hack score; shows how much a reported number depends on leaked items
protocol:
  dataset: 'BenchLeaking audit suite: 20 benchmarks probed across four public base models, with continuation outputs, strict match levels L1-L3 and Anti-Hack recomputation'
  dataset_url: https://github.com/GAIR-NLP/Benchleaking
  evaluation_setup: Run a few-shot continuation probe with the model stop conditions disabled, then match generated text against the benchmark test set using the published strict rules. L1 requires the complete question, L2 adds all options or context, and L3 adds the reference answer or implementation. Do not use a semantic judge. Recompute accuracy with every leaked example counted wrong and the original denominator unchanged. Report the leakage rate and Anti-Hack score for each benchmark and model.
  version: BenchLeaking audit report (arXiv 2611.21315, November 2026); 20-benchmark suite
leaderboards:
  - name: BenchLeaking probe results and Anti-Hack tables (paper)
    url: https://arxiv.org/abs/2611.21315
    last_checked: '2026-12-26'
known_issues:
  - The study covers four public base models and 20 benchmarks; it is an audit of those settings, not a universal contamination score for every model.
  - 'Literal matching is conservative: paraphrased leakage, answer memorization without the question, and other forms of contamination are missed, while formatting changes can cause false negatives.'
  - The method is not a static benchmark leaderboard; test sets and model versions change, so results must be rerun for new releases.
  - Post-training evidence uses modified tasks and probes that rely on judge evidence, which is weaker than direct base-model reproduction and should be read separately.
recommended_usage:
  - Use BenchLeaking as a contamination audit before trusting a high score on a long-standing public benchmark, especially for base models.
  - Report both the leakage rate and the Anti-Hack score, and name the match level and benchmark version used.
  - Pair it with MMLU-CF or a private benchmark when you need a contamination-controlled evaluation, not only a post-hoc audit.
last_reviewed: '2026-12-26'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks:
  - mmlu-cf
  - livebench-2
  - mmlu-redux
  - mmlu
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: GAIR-NLP/Benchleaking README/code and arXiv:2611.21315; leakage and Anti-Hack figures confirmed. Independent: Orange Tomato review (https://orange-tomato.com/articles/benchleaking-benchmark-contamination) notes the paper does not inspect training corpora. No hands-on run."
tags:
  - evaluation
  - llm
  - benchmark
---

## Overview

BenchLeaking asks a direct question: can a model recite a benchmark test item that was never placed in its prompt? It lets a base model continue after a few-shot prompt and then matches any benchmark question, options and reference answer that appear in the output. Leaked items can then be counted wrong to produce an Anti-Hack score.

## What it Measures (and what it doesn’t)

Measures test-set memorization and the amount of a reported benchmark score that depends on leaked examples, using strict literal matching.

Does not measure whether a model understands the task, whether its reasoning is sound, or all forms of contamination. Paraphrased leakage and contamination that does not produce a verbatim continuation are outside its scope.

## Dataset & Protocol

- **Dataset:** BenchLeaking audit suite: 20 benchmarks probed across four public base models, with continuation outputs, strict match levels L1-L3 and Anti-Hack recomputation
- **Dataset URL:** https://github.com/GAIR-NLP/Benchleaking
- **Evaluation setup:** Run a few-shot continuation probe with the model stop conditions disabled, then match generated text against the benchmark test set using the published strict rules. L1 requires the complete question, L2 adds all options or context, and L3 adds the reference answer or implementation. Do not use a semantic judge. Recompute accuracy with every leaked example counted wrong and the original denominator unchanged. Report the leakage rate and Anti-Hack score for each benchmark and model.
- **Version:** BenchLeaking audit report (arXiv 2611.21315, November 2026); 20-benchmark suite

## Metrics

- **leakage rate** — lower is better — Share of benchmark test items whose complete question, context or options and reference answer appear in the model continuation
- **Anti-Hack score** — higher is better — Benchmark score recomputed with every detected leaked example marked wrong while keeping the denominator fixed
- **score drop** — lower is better — Original score minus Anti-Hack score; shows how much a reported number depends on leaked items

## How to Run

```bash
git clone https://github.com/GAIR-NLP/Benchleaking
cd Benchleaking
# Follow the repository README to run the continuation probes and strict matching pipeline
```

The repository includes the matching specification and probe code; inspect code/docs/MATCHING.md before comparing results.

## Known Issues, Leakage & Gaming Risks

- The study covers four public base models and 20 benchmarks; it is an audit of those settings, not a universal contamination score for every model.
- Literal matching is conservative: paraphrased leakage, answer memorization without the question, and other forms of contamination are missed, while formatting changes can cause false negatives.
- The method is not a static benchmark leaderboard; test sets and model versions change, so results must be rerun for new releases.
- Post-training evidence uses modified tasks and probes that rely on judge evidence, which is weaker than direct base-model reproduction and should be read separately.

## How to Interpret Scores

- Use the match level explicitly: L3 (question, options/context and reference answer) is the strongest evidence and is the default for leakage rates in the paper.
- Compare Anti-Hack with the original score on the same benchmark version; a large drop means the original score is inflated, not that the model was retrained by this audit.
- Read per-benchmark rows; HumanEval and GSM8K can leak heavily while multiple-choice benchmarks barely move.
- Treat this as a diagnostic audit, not a permanent leaderboard; rerun after model or benchmark updates.

## Recommended Usage

- Use BenchLeaking as a contamination audit before trusting a high score on a long-standing public benchmark, especially for base models.
- Report both the leakage rate and the Anti-Hack score, and name the match level and benchmark version used.
- Pair it with MMLU-CF or a private benchmark when you need a contamination-controlled evaluation, not only a post-hoc audit.

## Related Benchmarks

- [MMLU-CF](../general-llm/mmlu-cf.md) — contamination-controlled multiple-choice benchmark
- [LiveBench 2.0](./livebench-2.md) — contamination-resistant live benchmark
- [MMLU-Redux](../general-llm/mmlu-redux.md) — cleaned MMLU subset that reduces known item errors
- [MMLU](../general-llm/mmlu.md) — frequently audited public benchmark in the probe suite

## Relation to the Arsenal

BenchLeaking is the contamination-audit method in evaluation-methods. It connects to MMLU-CF and LiveBench 2 for cleaner evaluation and to evaluation guidance in content/architectures/evaluation-strategy.

## Resources

- [GitHub repository](https://github.com/GAIR-NLP/Benchleaking)
- [arXiv paper](https://arxiv.org/abs/2611.21315)
