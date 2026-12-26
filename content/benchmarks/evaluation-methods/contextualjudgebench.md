---
id: contextualjudgebench
title: ContextualJudgeBench
entry_type: benchmark
category: evaluation-methods
modality:
  - text
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: 'LLM-as-a-judge in contextual settings: can a judge choose the better of two answers when it must check the supplied context for answerability, faithfulness, completeness and conciseness?'
metrics:
  - name: consistent accuracy
    direction: higher
    notes: Share of pairs where the judge selects the correct response in both presentation orders; random is 25%
  - name: outcome accuracy
    direction: higher
    notes: Accuracy on a single presentation order, reported separately
  - name: split accuracy
    direction: higher
    notes: Results on the eight refusal, faithfulness, completeness and conciseness splits
protocol:
  dataset: 'ContextualJudgeBench: 2,000 response pairs across eight splits and 1,537 distinct contexts, covering refusal (answered and unanswered), faithfulness, completeness and conciseness for QA and summarization'
  dataset_url: https://huggingface.co/datasets/Salesforce/ContextualJudgeBench
  evaluation_setup: 'Give the judge the user question, the source context and two candidate responses. Apply the paper conditional hierarchy: check refusal validity first, then faithfulness to the context, then completeness, then conciseness. Run each pair in both response orders and count a pair correct only when both orders agree. Report consistent accuracy overall and per split, plus verified accuracy that checks the judge reasoning.'
  version: ContextualJudgeBench (ACL 2025); 2,000 pairs across eight splits
leaderboards:
  - name: ContextualJudgeBench paper results tables (no maintained public leaderboard)
    url: https://arxiv.org/abs/2503.15620
    last_checked: '2026-12-26'
known_issues:
  - Pairs are built from existing annotated datasets and model perturbations, so coverage is constrained by the source datasets and primarily English.
  - The conditional hierarchy encodes priorities (answerability, faithfulness, completeness, conciseness) that may not match every product; a different order changes the gold labels.
  - The benchmark evaluates generative judges and does not cover contextual reward models, which the authors note are largely absent from the literature.
  - Consistent accuracy requires both orders to be correct; single-order accuracy is easier and should not be compared with it.
recommended_usage:
  - Use ContextualJudgeBench when your judge evaluates RAG answers or summaries against a supplied document, not just standalone answer quality.
  - Report consistent accuracy and the split breakdown; a judge that is good at faithfulness may still fail refusal or conciseness.
  - Pair it with JudgeBench for objective answer judging and with LongJudgeBench when outputs are long reports rather than context-grounded answers.
last_reviewed: '2026-12-26'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks:
  - judgebench
  - rm-bench
  - rewardbench
  - longjudgebench
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: Salesforce dataset, SalesforceAIResearch GitHub, ACL 2025 paper and arXiv:2503.15620; split counts and conditional hierarchy confirmed. Independent: Benchmark Almanac profile (https://www.benchmarkalmanac.com/benchmarks/contextualjudgebench). No hands-on run."
tags:
  - evaluation
  - llm
  - rag
  - benchmark
---

## Overview

ContextualJudgeBench tests judges on the kind of comparison a RAG or summarization evaluator faces: two answers, one context, and a required order for deciding which answer is better. It covers refusals, faithfulness, completeness and conciseness across eight splits, and requires a judge to be correct in both response orders for consistent accuracy.

## What it Measures (and what it doesn’t)

Measures contextual judging: answerability and refusal validity, faithfulness to a supplied context, coverage of the user request and conciseness, under a fixed priority hierarchy.

Does not measure open-ended preference for style, reward-model scoring or whether the context itself is true. It also does not cover agent trajectories or tool-call plans.

## Dataset & Protocol

- **Dataset:** ContextualJudgeBench: 2,000 response pairs across eight splits and 1,537 distinct contexts, covering refusal (answered and unanswered), faithfulness, completeness and conciseness for QA and summarization
- **Dataset URL:** https://huggingface.co/datasets/Salesforce/ContextualJudgeBench
- **Evaluation setup:** Give the judge the user question, the source context and two candidate responses. Apply the paper conditional hierarchy: check refusal validity first, then faithfulness to the context, then completeness, then conciseness. Run each pair in both response orders and count a pair correct only when both orders agree. Report consistent accuracy overall and per split, plus verified accuracy that checks the judge reasoning.
- **Version:** ContextualJudgeBench (ACL 2025); 2,000 pairs across eight splits

## Metrics

- **consistent accuracy** — higher is better — Share of pairs where the judge selects the correct response in both presentation orders; random is 25%
- **outcome accuracy** — higher is better — Accuracy on a single presentation order, reported separately
- **split accuracy** — higher is better — Results on the eight refusal, faithfulness, completeness and conciseness splits

## How to Run

```bash
pip install datasets
python -c "from datasets import load_dataset; d = load_dataset('Salesforce/ContextualJudgeBench'); print(d)"
```

The official GitHub repository contains the evaluation prompts and split definitions; run both response orders for consistent accuracy.

## Known Issues, Leakage & Gaming Risks

- Pairs are built from existing annotated datasets and model perturbations, so coverage is constrained by the source datasets and primarily English.
- The conditional hierarchy encodes priorities (answerability, faithfulness, completeness, conciseness) that may not match every product; a different order changes the gold labels.
- The benchmark evaluates generative judges and does not cover contextual reward models, which the authors note are largely absent from the literature.
- Consistent accuracy requires both orders to be correct; single-order accuracy is easier and should not be compared with it.

## How to Interpret Scores

- Report consistent accuracy, not single-order accuracy; the paper counts a pair correct only when both orders agree, and random is 25%.
- Use the split table to see whether a judge fails on refusal, faithfulness, completeness or conciseness, since aggregate accuracy can hide a split-specific collapse.
- Compare only with the same conditional hierarchy and prompt; changing the priority order changes the label for many pairs.
- Check judge reasoning when verified accuracy is reported; correct choices made for the wrong reason are a known failure mode.

## Recommended Usage

- Use ContextualJudgeBench when your judge evaluates RAG answers or summaries against a supplied document, not just standalone answer quality.
- Report consistent accuracy and the split breakdown; a judge that is good at faithfulness may still fail refusal or conciseness.
- Pair it with JudgeBench for objective answer judging and with LongJudgeBench when outputs are long reports rather than context-grounded answers.

## Related Benchmarks

- [JudgeBench](./judgebench.md) — objective-correctness judge benchmark for answer pairs
- [RM-Bench](./rm-bench.md) — reward-model benchmark for bias and subtle preference signals
- [RewardBench](./rewardbench.md) — reward-model evaluation across preference tasks
- [LongJudgeBench](./longjudgebench.md) — judge benchmark for long-form outputs

## Relation to the Arsenal

ContextualJudgeBench is the context-grounded judge benchmark in evaluation-methods. It links to JudgeBench, RM-Bench and RewardBench and supports RAG evaluation guidance in content/architectures/evaluation-strategy.

## Resources

- [Dataset (Hugging Face)](https://huggingface.co/datasets/Salesforce/ContextualJudgeBench)
- [GitHub repository](https://github.com/SalesforceAIResearch/ContextualJudgeBench)
- [ACL Anthology paper](https://aclanthology.org/2025.acl-long.470)
- [arXiv paper](https://arxiv.org/abs/2503.15620)
