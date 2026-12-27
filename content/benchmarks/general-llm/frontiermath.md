---
id: frontiermath
title: "FrontierMath"
entry_type: benchmark
category: general-llm
modality: [text]
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "Exceptionally hard, original mathematics problems written and vetted by expert mathematicians, aimed at frontier reasoning systems."
metrics:
  - name: "problem accuracy"
    direction: higher
    notes: "Share of problems solved, with final answers checked against reference solutions"
  - name: "tier breakdown"
    direction: higher
    notes: "Reported separately for Tiers 1–3 and the harder Tier 4 expansion"
protocol:
  dataset: "FrontierMath v2: 338 private problems, split into 295 Tiers 1–3 and 43 Tier 4; 12 problems are public"
  dataset_url: "https://epoch.ai/frontiermath/tiers-1-4/benchmark-problems"
  evaluation_setup: "Send each problem to the model or system, collect the final answer, and compare it with the reference answer. Most problems and solutions are private; Epoch AI runs evaluations and publishes results on its benchmark hub."
  version: "FrontierMath v2 (June 2026 update); v1 had more problems and a large error-correction pass"
leaderboards:
  - name: "Epoch AI FrontierMath benchmark page"
    url: "https://epoch.ai/benchmarks/frontiermath-tier-4-v2?tab=leaderboard&view=table"
    last_checked: '2026-12-25'
known_issues:
  - "Most problems are private, so independent teams cannot fully reproduce the benchmark or audit every answer"
  - "The benchmark's creation involved OpenAI commissioning a large part of the problem set, raising transparency concerns documented by Epoch AI"
  - "V2 corrected 135 problems and removed 12 after review; pre-v2 scores are not comparable"
  - "FrontierMath problems are extremely hard and expensive to attempt; small sample sizes and model access conditions can swing results"
  - "Epoch's about page still cites v1 counts (350 problems: 300 Tiers 1-3 plus 50 Tier 4) and an older ~1-in-20 error estimate; use the v2 hub and changelog for current counts and corrections"
recommended_usage:
  - "Use FrontierMath as a frontier mathematics stress test, not as a routine model-selection metric"
  - "Report the v2 tier breakdown, attempt budget, tool access, and whether the evaluation was run by Epoch or by the model provider"
  - "Treat provider-reported FrontierMath scores with extra caution because the private set is not independently checkable"
last_reviewed: '2026-12-26'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [math-500, gpqa-diamond, arc-agi-2, supergpqa]
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: Epoch AI FrontierMath hub, v2 notes, public problems, arXiv:2411.04872; v2 338=295+43 confirmed, about page cites v1. Independent: TechCrunch report (https://techcrunch.com/2025/01/19/ai-benchmarking-organization-criticized-for-waiting-to-disclose-funding-from-openai/) covers the OpenAI funding and access disclosure. No hands-on run."
tags: [evaluation, reasoning, llm, benchmark]
---

## Overview

FrontierMath is a benchmark of original, research-level mathematics problems written and vetted by expert mathematicians. The problems cover branches from number theory and analysis to algebraic geometry and category theory, and many require hours of expert effort.

The benchmark's v2 update in June 2026 corrected a large share of problems, removed a small number, and split the set into Tiers 1–3 and a harder Tier 4 expansion. It is intended to measure frontier reasoning on problems that cannot be solved by recalling textbook exercises.

## What it Measures (and what it doesn’t)

Measures mathematical reasoning, proof construction, and final-answer correctness on original problems. Problems are designed to resist lookup and benchmark memorization.

Does not measure applied software engineering, scientific experimental design, or general assistant quality. It also does not provide a fully public dataset for third-party verification, because most problems and solutions remain private.

## Dataset & Protocol

- **Dataset:** v2 has 338 problems: 295 in Tiers 1–3 and 43 in Tier 4; 12 problems are public.
- **Dataset URL:** https://epoch.ai/frontiermath/tiers-1-4/benchmark-problems
- **Evaluation setup:** submit each problem to the model or system, collect a final answer, and compare with the reference. Epoch AI runs evaluations on the private set and publishes results by tier.
- **Version:** FrontierMath v2 (June 2026).

## Metrics

- **problem accuracy:** share of problems answered correctly.
- **tier breakdown:** separate Tiers 1–3 and Tier 4 results.
- **attempt and tool conditions:** whether the model had code execution, extra attempts, or human help must be stated.

## How to Run

The public problems are available for inspection and local testing, but a score on them is not a FrontierMath leaderboard score. Epoch AI runs the private evaluation; consult its benchmark page for evaluation access and reporting policy.

```text
Public problems: https://epoch.ai/frontiermath/tiers-1-4/benchmark-problems
Evaluation hub: https://epoch.ai/benchmarks/frontiermath-tier-4-v2
```

## Known Issues, Leakage & Gaming Risks

- Private problems limit independent verification and make leaderboard claims harder to audit.
- Epoch AI has disclosed that OpenAI commissioned part of the original problem set and had access to many problems and solutions; this is relevant when interpreting comparisons.
- The v2 correction pass shows that v1 had material errors, so old scores are not a clean baseline.
- Supply-chain and access asymmetry: providers with early access may tune models or evaluation settings before publishing a score.
- Epoch's about page still cites v1 counts (350 problems: 300 Tiers 1–3 plus 50 Tier 4) and an older ~1-in-20 error estimate; use the v2 hub and changelog for current counts and corrections.

## How to Interpret Scores

Read the version (v1 or v2), tier split, tool access, and who ran the evaluation. A provider-run score with code execution is not the same protocol as an Epoch-run text-only evaluation. Because the set is private, treat FrontierMath as a strong but non-auditable signal and look for third-party corroboration.

## Recommended Usage

Use FrontierMath to track frontier mathematical reasoning, and pair it with public math benchmarks such as MATH-500 or MathArena for reproducible checks. It is not a good everyday regression benchmark because of cost, privacy, and limited problem availability.

## Related Benchmarks

- [MATH-500](../general-llm/math-500.md) — public competition-style math problems
- [GPQA Diamond](../general-llm/gpqa-diamond.md) — graduate-level science questions
- [ARC-AGI-2](../general-llm/arc-agi-2.md) — abstract reasoning puzzles
- [SuperGPQA](../general-llm/supergpqa.md) — graduate-level knowledge across disciplines

## Relation to the Arsenal

FrontierMath is the hardest mathematics benchmark in the catalog. It complements reasoning-model projects, evaluation transparency guidance, and tips about private evaluation and contamination.

## Resources

- [FrontierMath hub](https://epoch.ai/frontiermath)
- [FrontierMath Tier 4 v2 leaderboard](https://epoch.ai/benchmarks/frontiermath-tier-4-v2?tab=leaderboard&view=table)
- [Public benchmark problems](https://epoch.ai/frontiermath/tiers-1-4/benchmark-problems)
- [Paper](https://arxiv.org/abs/2411.04872)
- [Epoch AI transparency note on OpenAI and FrontierMath](https://epoch.ai/blog/openai-and-frontiermath)
- [Our World in Data: FrontierMath indicator](https://ourworldindata.org/grapher/ai-frontiermath-over-time)
- [TechCrunch: Epoch AI criticized for delayed disclosure of OpenAI funding](https://techcrunch.com/2025/01/19/ai-benchmarking-organization-criticized-for-waiting-to-disclose-funding-from-openai/)
