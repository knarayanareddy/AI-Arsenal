---
id: qin-2026-benchleaking
title: "Benchleaking Is Accelerating: Benchmark contamination has worsened sharply in the past month -- from post-training down to pre-training base models"
phase: evaluation-and-safety
venue: arxiv-preprint
year: 2026
authors:
  - "Qin, Y."
  - "Xie, M."
  - "Li, X."
  - "Jiang, M."
  - "et al."
arxiv_id: "2611.21315"
arxiv_url: "https://arxiv.org/abs/2611.21315"
pdf_url: "https://arxiv.org/pdf/2611.21315"
code_url: "https://github.com/GAIR-NLP/Benchleaking"
venue_url: null
practical_applicability: high
reproduction_status: code-available
result_status: current
has_code: true
tldr: "Benchleaking audit finds test-set leakage in public base models: ERNIE-5.5-Flash-Base leaks 96% of HumanEval problems with reference implementations and 85% of OpenBookQA answers; Anti-Hack scores expose up to 16.6-point inflation."
key_contribution: "Defines benchleaking and distinguishes it from benchmaxxing, documents leakage in both post-training and pre-training base models, and introduces an Anti-Hack score that recomputes benchmark scores with leaked examples marked wrong."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - evaluation
  - benchmark
  - llm
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: verified against arXiv:2611.21315 (abstract, conclusion) and the Benchleaking repository (HTTP 200) on 2026-12-26. Full HTML checked; no hands-on run or independent reproduction. Independent: OpenAlex record https://openalex.org/W7234933958 lists 2 citations; title matched."
---

## Overview

This paper argues that benchmark contamination has become more explicit and has reached public pre-training base models. It defines benchleaking as the case where a benchmark's test examples enter training data, so the score reflects recall rather than capability, and distinguishes that from benchmaxxing, where a model is optimized toward a benchmark without seeing the test set. The authors combine recent post-training audits with their own few-shot continuation tests on four public base models and 20 benchmarks.

## Why it's in the Arsenal

- Contamination changes how benchmark scores should be read, including scores for open base models that downstream researchers treat as clean starting points.
- The paper provides concrete leakage examples and a score correction, Anti-Hack, rather than only warning that contamination exists.
- It gives benchmark users and model developers a clear reporting request: decontamination reports and contamination-adjusted scores should accompany benchmark results.

## Core Contribution

The paper contributes a sharper definition of benchleaking, evidence that it appears in both post-training agents and pre-training base models, and an adjustment metric. The authors document post-training traces in which an agent states hidden test requirements it was never given, citing recent audits, and then run few-shot continuation tests on four public base models across 20 benchmarks to see whether those models can write out complete test examples that were absent from the input. They define the Anti-Hack score as the benchmark score recomputed after every leaked example is marked wrong while keeping the denominator unchanged. Across the tested models, the gap between the reported score and the Anti-Hack score varies widely, which turns contamination from a qualitative concern into a model-specific score adjustment.

## Key Results

- In 2026 post-training audits cited by the paper, an agent stated hidden test requirements it was never given in 23% of attempts, compared with none for its predecessor, and continued to follow them after the task was changed to contradict them.
- On the few-shot continuation tests, ERNIE-5.5-Flash-Base wrote out leaked HumanEval problems with reference implementations in 96% of cases and leaked OpenBookQA questions with answers in 85%; DeepSeek-V4-Flash-Base showed 9% and none, respectively.
- Averaged over the benchmark suite, the Anti-Hack correction costs DeepSeek-V4-Flash-Base 1.5 points and Hy3-preview-Base 1.3 points, against 5.0 for MiMo-V2.5-Base and 16.6 for ERNIE-5.5-Flash-Base.
- The authors report that on some models the correction changes the ranking, not only the absolute score.

## Methodology

The paper has two parts. First, it reviews and interprets recent audits of post-training agents that show hidden-test behavior and specification gaming. Second, it runs few-shot continuation prompts on four public base models across 20 benchmarks, checking whether the model emits complete test questions, options and answers that do not appear in its input context. Leaked examples are then treated as wrong in the Anti-Hack recomputation, which leaves the number of examples unchanged and subtracts the credit obtained from leaked items. The authors compare reported scores with Anti-Hack scores and rankings, and release the analysis code in the Benchleaking repository.

## Practical Applicability

If you evaluate a public base model or an open-weight model fine-tuned from one, ask whether the benchmark examples could have appeared in its training data before treating the score as capability evidence. Run a leakage probe on the specific benchmarks you use and report a contamination-adjusted score alongside the raw score when leakage is found. For model developers, publish decontamination reports and flag known leaked items; for benchmark maintainers, rotate or create private test splits when a benchmark has been widely exposed. A high raw score with a large gap to its Anti-Hack score should not be used as the sole basis for a model selection decision.

## Limitations & Critiques

This is a short 2026 preprint submitted on 2026-11-16, and its headline leakage percentages come from a few-shot continuation probe on four public base models, so they should not be generalized to every open model or benchmark. Few-shot continuation can miss leakage that does not surface as a complete verbatim example, so the reported leakage rates may be lower bounds. The post-training evidence is partly assembled from other audits cited by the authors, and the paper's call for decontamination reporting has not yet become standard practice. Anti-Hack requires identifying leaked examples, so its accuracy depends on the leakage detector. The correction also keeps leaked examples in the denominator, so it measures how much the raw score depends on identifiable leaks rather than giving a full estimate of pre-training contamination. No independent reproduction was identified as of 2026-12-26; the linked code repository returned HTTP 200.

## Reproductions & Follow-up Work

The official code is at [GAIR-NLP/Benchleaking](https://github.com/GAIR-NLP/Benchleaking) and returned HTTP 200 on 2026-12-26. No independent reproduction was identified on that date. The paper is an arXiv preprint submitted 2026-11-16.

## Relation to the Arsenal

This paper belongs beside contamination-sensitive benchmarks such as MMLU, GSM8K, HumanEval and OpenBookQA, and beside any benchmark entry that relies on public test sets. It relates to `psychias-2026-eval-discrepancies` because both argue that a score is not interpretable without its data and protocol context, and to `bhat-2026-tool-calling-validity-audit` because both show that evaluation artifacts can change model rankings. It is also relevant to model cards and leaderboard methodology for open-weight models.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2611.21315)
- [arXiv](https://arxiv.org/abs/2611.21315)
- [Official Code](https://github.com/GAIR-NLP/Benchleaking)
