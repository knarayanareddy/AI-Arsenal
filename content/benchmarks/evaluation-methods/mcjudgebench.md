---
id: mcjudgebench
title: MCJudgeBench
entry_type: benchmark
category: evaluation-methods
modality:
  - text
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: 'Constraint-level LLM judge evaluation: can a judge label each constraint in a multi-constraint instruction as yes, partial or no, and stay consistent under prompt and response perturbations?'
metrics:
  - name: Constraint-level Judge Accuracy Ratio (CJAR)
    direction: higher
    notes: Agreement between judge labels and human per-constraint gold labels
  - name: macro-F1
    direction: higher
    notes: Macro-averaged F1 across the yes, partial and no labels
  - name: constraint-level inconsistency rate
    direction: lower
    notes: Share of constraints whose judge labels change under repeated sampling or label-preserving perturbations
protocol:
  dataset: 'MCJudgeBench: 141 instructions and 653 constraints in the GEM 2026 paper subset, with an expanded Hugging Face release of 219 instances; each instance has per-constraint labels and response perturbations'
  dataset_url: https://huggingface.co/datasets/jaelly/MCJudgeBench
  evaluation_setup: Give the judge the instruction, the candidate response and the explicit constraint list, then ask for a label of yes, partial or no for each constraint. Score correctness under deterministic decoding with CJAR and macro-F1. Measure intrinsic inconsistency by repeated sampling at temperature 1.0 and procedural inconsistency by applying label-preserving perturbations to the prompt or response at temperature 0. Report the original paper subset or the expanded 219-instance release separately.
  version: MCJudgeBench (GEM 2026); 141-instance paper subset and 219-instance expanded dataset release
leaderboards:
  - name: MCJudgeBench paper results tables (no maintained public leaderboard)
    url: https://aclanthology.org/2026.gem-main.23/
    last_checked: '2026-12-26'
known_issues:
  - The paper evaluates 141 instructions with 653 constraints, while the Hugging Face release adds 78 annotated instances for 219 total; results on the two versions are not identical.
  - Instances are filtered from ComplexBench and InFoBench, so coverage is limited to those source styles and to English.
  - Partial satisfaction is a three-way human label that can be subjective, and judge accuracy depends on the label guidelines and prompt variant used.
  - Response perturbations are generated with LLM help and then human-reviewed; they are designed to preserve labels, but some may still change task difficulty.
recommended_usage:
  - Use MCJudgeBench when you need a judge to grade individual constraints in a long instruction, not only the overall answer.
  - Report CJAR, macro-F1 and inconsistency rates together; a judge that is accurate once but unstable across prompt variants is risky for automated pipelines.
  - Pair it with ComplexBench for model instruction-following and with AgentJudgeBench for tool-call plan judging.
last_reviewed: '2026-12-26'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks:
  - complexbench
  - followbench
  - judgebench
  - agentjudgebench
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: jaelly/MCJudgeBench dataset, ACL GEM 2026 paper and arXiv:2605.03858; original and expanded counts confirmed. Independent: Emergent Mind summary (https://www.emergentmind.com/papers/2605.03858) confirms 141 instructions/653 constraints and limitations. No hands-on run."
tags:
  - evaluation
  - llm
  - benchmark
---

## Overview

MCJudgeBench tests judges at the constraint level. Each item has an instruction, a candidate response, an explicit list of constraints and human labels saying whether each constraint is satisfied, partially satisfied or violated. It also adds label-preserving response variants and prompt variants so that stability, not just one-shot accuracy, can be measured.

## What it Measures (and what it doesn’t)

Measures per-constraint judge accuracy and consistency under stochastic decoding, prompt changes and response paraphrases.

Does not measure whether the response is factually correct beyond the listed constraints, or whether the judge handles tool calls or long documents. It also does not cover languages other than English or source instructions outside ComplexBench and InFoBench.

## Dataset & Protocol

- **Dataset:** MCJudgeBench: 141 instructions and 653 constraints in the GEM 2026 paper subset, with an expanded Hugging Face release of 219 instances; each instance has per-constraint labels and response perturbations
- **Dataset URL:** https://huggingface.co/datasets/jaelly/MCJudgeBench
- **Evaluation setup:** Give the judge the instruction, the candidate response and the explicit constraint list, then ask for a label of yes, partial or no for each constraint. Score correctness under deterministic decoding with CJAR and macro-F1. Measure intrinsic inconsistency by repeated sampling at temperature 1.0 and procedural inconsistency by applying label-preserving perturbations to the prompt or response at temperature 0. Report the original paper subset or the expanded 219-instance release separately.
- **Version:** MCJudgeBench (GEM 2026); 141-instance paper subset and 219-instance expanded dataset release

## Metrics

- **Constraint-level Judge Accuracy Ratio (CJAR)** — higher is better — Agreement between judge labels and human per-constraint gold labels
- **macro-F1** — higher is better — Macro-averaged F1 across the yes, partial and no labels
- **constraint-level inconsistency rate** — lower is better — Share of constraints whose judge labels change under repeated sampling or label-preserving perturbations

## How to Run

```bash
pip install datasets
python -c "from datasets import load_dataset; d = load_dataset('jaelly/MCJudgeBench'); print(d)"
```

The dataset card documents the constraint labels and perturbation fields; the paper gives the prompt variants and metrics.

## Known Issues, Leakage & Gaming Risks

- The paper evaluates 141 instructions with 653 constraints, while the Hugging Face release adds 78 annotated instances for 219 total; results on the two versions are not identical.
- Instances are filtered from ComplexBench and InFoBench, so coverage is limited to those source styles and to English.
- Partial satisfaction is a three-way human label that can be subjective, and judge accuracy depends on the label guidelines and prompt variant used.
- Response perturbations are generated with LLM help and then human-reviewed; they are designed to preserve labels, but some may still change task difficulty.

## How to Interpret Scores

- Read CJAR and macro-F1 together; macro-F1 exposes collapse on the minority partial or no labels that accuracy can hide.
- Separate intrinsic inconsistency from procedural inconsistency: repeated sampling at temperature 1.0 and deterministic perturbation tests answer different reliability questions.
- Name the dataset version: the GEM 2026 paper subset has 141 instructions and 653 constraints, while the HF release has 219 instances.
- Do not compare judges evaluated with different prompt templates or label orderings; those are part of the test.

## Recommended Usage

- Use MCJudgeBench when you need a judge to grade individual constraints in a long instruction, not only the overall answer.
- Report CJAR, macro-F1 and inconsistency rates together; a judge that is accurate once but unstable across prompt variants is risky for automated pipelines.
- Pair it with ComplexBench for model instruction-following and with AgentJudgeBench for tool-call plan judging.

## Related Benchmarks

- [ComplexBench](../general-llm/complexbench.md) — source of composed multi-constraint instructions
- [FollowBench](../general-llm/followbench.md) — multi-level constraint-following benchmark for models
- [JudgeBench](./judgebench.md) — objective-correctness judge benchmark
- [AgentJudgeBench](./agentjudgebench.md) — judge benchmark for agentic tool-call plans

## Relation to the Arsenal

MCJudgeBench is the constraint-level judge benchmark in evaluation-methods. It connects to ComplexBench and FollowBench for instruction following and to AgentJudgeBench for another judge domain.

## Resources

- [Dataset (Hugging Face)](https://huggingface.co/datasets/jaelly/MCJudgeBench)
- [ACL Anthology paper](https://aclanthology.org/2026.gem-main.23)
- [arXiv paper](https://arxiv.org/abs/2605.03858)
