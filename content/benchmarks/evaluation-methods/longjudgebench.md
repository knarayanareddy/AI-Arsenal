---
id: longjudgebench
title: LongJudgeBench
entry_type: benchmark
category: evaluation-methods
modality:
  - text
status: active
protocol_confidence: ambiguous
score_interpretation: higher-is-better
what_it_measures: LLM-as-a-judge reliability on long-form outputs across deep research, scientific surveys, creative writing, long-chain analysis and systematic reviews, scored against expert reference judgments.
metrics:
  - name: agreement with expert judgments
    direction: higher
    notes: Agreement with expert pointwise scores, pairwise preferences or rankings, depending on the split
  - name: order consistency
    direction: higher
    notes: Stability of pairwise judgments when candidate responses are presented in both orders
  - name: per-setting reliability
    direction: higher
    notes: Agreement under vanilla, rubric, reference and reference-plus-rubric prompt settings
protocol:
  dataset: 'LongJudgeBench: 1,944 evaluation instances and 1,966 candidate outputs across six datasets and five scenarios, in Chinese and English; mean output length 9,249.7 tokens'
  dataset_url: https://github.com/cjj826/LongJudgeBench
  evaluation_setup: 'Give the judge the instruction, context or source material and the long-form candidate output(s). Follow each split protocol: pointwise scoring for deep research and verification, pairwise preference for writing and medical meta-analysis, and listwise ranking for survey generation. Evaluate with vanilla, rubric, reference, and combined guidance prompts; swap candidate order for pairwise items and average the two orders. Report agreement with the expert reference and per-setting deltas.'
  version: LongJudgeBench (EMNLP 2026); six datasets, five scenarios, pointwise/pairwise/listwise protocols
leaderboards:
  - name: LongJudgeBench paper results tables (no maintained public leaderboard)
    url: https://arxiv.org/abs/2606.01629
    last_checked: '2026-12-26'
known_issues:
  - The six datasets use different judgment protocols and expert scales, so a single pooled score mixes pointwise, pairwise and listwise tasks.
  - Reference judgments come from multiple expert annotation efforts with different quality controls, and the newly built RealDeepResearch split covers only 40 cross-disciplinary tasks.
  - Judges still struggle with long-form structure, coverage and cross-section consistency; rubrics and references help but do not remove scenario-to-scenario instability.
  - The benchmark covers Chinese and English only, includes mostly public data, and is expensive to run because outputs average about 9,250 tokens.
recommended_usage:
  - Use LongJudgeBench when production outputs are long reports, surveys or analyses and you need to know whether a judge can grade them reliably.
  - Report agreement per scenario and per prompt setting, with order-swapped pairwise results; do not compare a vanilla judge with a reference-guided judge as if they were one method.
  - Pair it with JudgeBench for short objective correctness and with ContextualJudgeBench for context-grounded RAG and summarization judging.
last_reviewed: '2026-12-26'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks:
  - judgebench
  - agentjudgebench
  - contextualjudgebench
  - llm-as-a-judge
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: cjj826/LongJudgeBench repo, EMNLP 2026 paper and arXiv:2606.01629; counts and scenarios confirmed. Independent: Cantara Labs analysis (https://usecantara.com/blog/ai-judges-and-human-readers-disagree) notes unstable judges; OpenAlex record (15 citations): https://openalex.org/W7163151432 Protocol ambiguous; no hands-on run."
tags:
  - evaluation
  - llm
  - reasoning
  - benchmark
---

## Overview

LongJudgeBench collects long-form outputs from six datasets and asks whether LLM judges can evaluate them the way human experts do. The scenarios range from deep-research reports and computer-science surveys to creative writing, long-chain verification and medical meta-analyses. It also tests whether rubrics and reference material make judges more reliable.

## What it Measures (and what it doesn’t)

Measures how well LLM judges agree with expert judgments on long documents, and how stable those judgments are under prompt guidance and candidate-order changes.

Does not measure whether the underlying document is factually true beyond the provided reference, or whether a judge is fast or cheap. It also does not cover agent trajectories or tool-call grading, which belong to separate judge benchmarks.

## Dataset & Protocol

- **Dataset:** LongJudgeBench: 1,944 evaluation instances and 1,966 candidate outputs across six datasets and five scenarios, in Chinese and English; mean output length 9,249.7 tokens
- **Dataset URL:** https://github.com/cjj826/LongJudgeBench
- **Evaluation setup:** Give the judge the instruction, context or source material and the long-form candidate output(s). Follow each split protocol: pointwise scoring for deep research and verification, pairwise preference for writing and medical meta-analysis, and listwise ranking for survey generation. Evaluate with vanilla, rubric, reference, and combined guidance prompts; swap candidate order for pairwise items and average the two orders. Report agreement with the expert reference and per-setting deltas.
- **Version:** LongJudgeBench (EMNLP 2026); six datasets, five scenarios, pointwise/pairwise/listwise protocols

## Metrics

- **agreement with expert judgments** — higher is better — Agreement with expert pointwise scores, pairwise preferences or rankings, depending on the split
- **order consistency** — higher is better — Stability of pairwise judgments when candidate responses are presented in both orders
- **per-setting reliability** — higher is better — Agreement under vanilla, rubric, reference and reference-plus-rubric prompt settings

## How to Run

```bash
git clone https://github.com/cjj826/LongJudgeBench
cd LongJudgeBench
# Follow the README to download the six datasets and run the official judge protocol
```

The repository lists the dataset table and evaluation settings; run one scenario at a time before comparing judges across all six.

## Known Issues, Leakage & Gaming Risks

- The six datasets use different judgment protocols and expert scales, so a single pooled score mixes pointwise, pairwise and listwise tasks.
- Reference judgments come from multiple expert annotation efforts with different quality controls, and the newly built RealDeepResearch split covers only 40 cross-disciplinary tasks.
- Judges still struggle with long-form structure, coverage and cross-section consistency; rubrics and references help but do not remove scenario-to-scenario instability.
- The benchmark covers Chinese and English only, includes mostly public data, and is expensive to run because outputs average about 9,250 tokens.

## How to Interpret Scores

- Read each scenario separately; a judge that ranks surveys well may fail pairwise medical meta-analysis or pointwise report scoring.
- Check both vanilla and guided settings. Reference or rubric prompts can help some models and over-anchor others.
- Treat pooled averages across protocols with caution: pointwise scores, pairwise preferences and listwise rankings are not the same quantity.
- Use paired order swaps for pairwise splits; a judge that changes preference when responses swap has a position bias that agreement averages can hide.

## Recommended Usage

- Use LongJudgeBench when production outputs are long reports, surveys or analyses and you need to know whether a judge can grade them reliably.
- Report agreement per scenario and per prompt setting, with order-swapped pairwise results; do not compare a vanilla judge with a reference-guided judge as if they were one method.
- Pair it with JudgeBench for short objective correctness and with ContextualJudgeBench for context-grounded RAG and summarization judging.

## Related Benchmarks

- [JudgeBench](./judgebench.md) — short-form objective-correctness judge benchmark
- [AgentJudgeBench](./agentjudgebench.md) — judge benchmark for agent tool-call plans
- [ContextualJudgeBench](./contextualjudgebench.md) — judge benchmark for context-grounded answers and summaries
- [LLM-as-a-Judge](./llm-as-a-judge.md) — methodology entry for judge design and calibration

## Relation to the Arsenal

LongJudgeBench is the long-form judge benchmark in evaluation-methods. It sits with JudgeBench, AgentJudgeBench and ContextualJudgeBench and supports evaluation guidance in content/architectures/evaluation-strategy and content/tips-and-tricks/evaluation.

## Resources

- [GitHub repository](https://github.com/cjj826/LongJudgeBench)
- [ACL Anthology paper](https://aclanthology.org/2026.emnlp-main.473)
- [arXiv paper](https://arxiv.org/abs/2606.01629)
