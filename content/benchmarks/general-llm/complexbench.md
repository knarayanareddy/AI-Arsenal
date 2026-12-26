---
id: complexbench
title: ComplexBench
entry_type: benchmark
category: general-llm
modality:
  - text
status: active
protocol_confidence: ambiguous
score_interpretation: higher-is-better
what_it_measures: 'Compositional instruction following: 1,150 instructions that combine lexical, format, semantic and utility constraints through And, Chain, Selection and nested structures.'
metrics:
  - name: constraint satisfaction score
    direction: higher
    notes: Share of scoring questions satisfied after dependency aggregation
  - name: composition-type score
    direction: higher
    notes: Breakdown for And, Chain, Selection and nested compositions
protocol:
  dataset: 'ComplexBench: 1,150 curated instructions with 4 constraint types, 19 constraint dimensions and 4 composition types, with English and Chinese versions'
  dataset_url: https://github.com/thu-coai/ComplexBench
  evaluation_setup: 'Decompose each instruction into yes/no scoring questions for its constraints and composition rules. Use the rule-enhanced LLM evaluator (RAL) for open-ended checks, then apply dependency aggregation: if a prerequisite question fails, mark dependent questions as failed. Report the average satisfied-constraint score and break it down by composition type and nesting depth. State the language version and evaluator prompt.'
  version: ComplexBench (NeurIPS 2024); Chinese release with English translation added in January 2025
leaderboards:
  - name: ComplexBench results tables (official GitHub README)
    url: https://github.com/thu-coai/ComplexBench
    last_checked: '2026-12-26'
known_issues:
  - Evaluation combines rule checks with an LLM judge for constraints that cannot be checked by code, so the score is sensitive to the evaluator and prompt design.
  - 'Dependency aggregation makes failures cascade: one missed prerequisite constraint can zero several dependent constraints and amplify small errors.'
  - Published analyses report variance across repeated judge runs and two-to-four-point gaps between the English and Chinese versions of the same items.
  - The instructions are manually rewritten from reference tasks and are public; style and translation choices can affect both model answers and judge decisions.
recommended_usage:
  - Use ComplexBench when you need to test how models handle multiple constraints that depend on each other, not just a flat list of rules.
  - Report composition-type and depth breakdowns, name the language and evaluator prompt, and run repeated judge trials for stability.
  - Pair it with FollowBench for incremental constraint levels and with MCJudgeBench for constraint-level judge evaluation.
last_reviewed: '2026-12-26'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks:
  - followbench
  - ifeval
  - multi-if
  - mcjudgebench
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: thu-coai/ComplexBench README and data, NeurIPS 2024 paper and arXiv:2407.03978; counts and composition types confirmed. Independent: Benchmark Almanac profile (https://www.benchmarkalmanac.com/benchmarks/complexbench). No hands-on run."
tags:
  - evaluation
  - llm
  - reasoning
  - benchmark
---

## Overview

ComplexBench tests instructions whose requirements are nested or composed, such as choosing between two branches of a task or chaining a format rule with a content rule. The authors built a taxonomy of constraint types and composition operations, then converted each instruction into scoring questions that can be checked individually.

## What it Measures (and what it doesn’t)

Measures whether a model can satisfy a set of related constraints and preserve dependencies between them across a composed instruction.

Does not measure factual correctness of the answer unless a constraint checks it, nor tool use, long-context ability or multi-turn state. It also does not measure judges themselves; it scores the model response with a rule-plus-judge pipeline.

## Dataset & Protocol

- **Dataset:** ComplexBench: 1,150 curated instructions with 4 constraint types, 19 constraint dimensions and 4 composition types, with English and Chinese versions
- **Dataset URL:** https://github.com/thu-coai/ComplexBench
- **Evaluation setup:** Decompose each instruction into yes/no scoring questions for its constraints and composition rules. Use the rule-enhanced LLM evaluator (RAL) for open-ended checks, then apply dependency aggregation: if a prerequisite question fails, mark dependent questions as failed. Report the average satisfied-constraint score and break it down by composition type and nesting depth. State the language version and evaluator prompt.
- **Version:** ComplexBench (NeurIPS 2024); Chinese release with English translation added in January 2025

## Metrics

- **constraint satisfaction score** — higher is better — Share of scoring questions satisfied after dependency aggregation
- **composition-type score** — higher is better — Breakdown for And, Chain, Selection and nested compositions

## How to Run

```bash
git clone https://github.com/thu-coai/ComplexBench
cd ComplexBench
# Follow the README to run the official evaluation on data/data_final.json
```

The repository includes the English translation and the bilingual evaluation scripts; check the language flag before running.

## Known Issues, Leakage & Gaming Risks

- Evaluation combines rule checks with an LLM judge for constraints that cannot be checked by code, so the score is sensitive to the evaluator and prompt design.
- Dependency aggregation makes failures cascade: one missed prerequisite constraint can zero several dependent constraints and amplify small errors.
- Published analyses report variance across repeated judge runs and two-to-four-point gaps between the English and Chinese versions of the same items.
- The instructions are manually rewritten from reference tasks and are public; style and translation choices can affect both model answers and judge decisions.

## How to Interpret Scores

- Compare overall scores only after matching the language version, evaluator prompt and dependency rule; these choices change results.
- Look at Chain and nested compositions, which are harder than flat And lists and expose where constraints are dropped.
- A single failure can lower several dependent scores; inspect scoring-question traces before concluding the model missed every constraint.
- Report repeated-run variance for the judge; a small gap over one run may be noise.

## Recommended Usage

- Use ComplexBench when you need to test how models handle multiple constraints that depend on each other, not just a flat list of rules.
- Report composition-type and depth breakdowns, name the language and evaluator prompt, and run repeated judge trials for stability.
- Pair it with FollowBench for incremental constraint levels and with MCJudgeBench for constraint-level judge evaluation.

## Related Benchmarks

- [FollowBench](./followbench.md) — incremental multi-level constraint benchmark
- [IFEval](./ifeval.md) — single-turn verifiable instruction baseline
- [Multi-IF](./multi-if.md) — multi-turn multilingual instruction benchmark
- [MCJudgeBench](../evaluation-methods/mcjudgebench.md) — constraint-level evaluation benchmark for judges

## Relation to the Arsenal

ComplexBench is the composed-constraint instruction benchmark in the general-LLM group. Connect it to FollowBench, Multi-IF and MCJudgeBench and to prompt-decomposition tips in content/tips-and-tricks/prompting.

## Resources

- [GitHub repository](https://github.com/thu-coai/ComplexBench)
- [arXiv paper](https://arxiv.org/abs/2407.03978)
