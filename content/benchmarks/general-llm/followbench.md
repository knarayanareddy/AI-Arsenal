---
id: followbench
title: FollowBench
entry_type: benchmark
category: general-llm
modality:
  - text
status: active
protocol_confidence: ambiguous
score_interpretation: higher-is-better
what_it_measures: 'Multi-level fine-grained constraint following: how many of five stacked constraint levels a model can satisfy across content, situation, style, format and example constraints.'
metrics:
  - name: Hard Satisfaction Rate (HSR)
    direction: higher
    notes: Share of instructions where all constraints are satisfied at a level
  - name: Soft Satisfaction Rate (SSR)
    direction: higher
    notes: Average share of individual constraints satisfied across instructions
  - name: Consistent Satisfaction Level (CSL)
    direction: higher
    notes: Number of consecutive levels satisfied starting from level 1
protocol:
  dataset: 'FollowBench: 820 curated instructions from more than 50 NLP tasks, each expanded through up to five incremental constraint levels, plus a Mixed category'
  dataset_url: https://huggingface.co/datasets/YuxinJiang/FollowBench
  evaluation_setup: Evaluate each instruction at levels 1 through 5. Closed-ended constraints use rule-based checks; open-ended constraints use an LLM judge that receives the constraint-evolution path and returns a yes/no verdict per constraint. Report HSR, SSR and CSL by constraint category, with the judge model and prompt version named.
  version: FollowBench (ACL 2024); English release and separate FollowBench-zh
leaderboards:
  - name: FollowBench leaderboard (official GitHub README)
    url: https://github.com/YJiangcm/FollowBench#-leaderboard
    last_checked: '2026-12-26'
known_issues:
  - Nearly half the instructions are open-ended and depend on an LLM judge; changing the judge or prompt moves the score, and the authors report different human agreement for path-aware versus simpler prompts.
  - Levels are nested within one instruction, not independent samples; a model that fails level 1 can still pass a later level, so CSL and HSR answer different questions.
  - The small set of 820 instructions makes category-level slices noisy, and Mixed constraints are a separate composition category.
  - The benchmark is static and public, and the Chinese FollowBench-zh is a separate dataset that should not be merged with English results.
recommended_usage:
  - Use FollowBench when you need to know where a model starts dropping constraints as complexity increases, not only whether it passes simple instructions.
  - Report HSR, SSR and CSL together, with judge details, and avoid comparing runs that use different judge prompts.
  - Pair it with IFBench for out-of-domain single-turn constraints and with ComplexBench for composed structural constraints.
last_reviewed: '2026-12-26'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks:
  - ifeval
  - ifbench
  - multi-if
  - complexbench
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: YJiangcm/FollowBench README/leaderboard, YuxinJiang dataset card, ACL 2024 paper and arXiv:2310.20410; instruction count confirmed. Independent: Benchmark Almanac profile (https://www.benchmarkalmanac.com/benchmarks/followbench). No hands-on run."
tags:
  - evaluation
  - llm
  - benchmark
---

## Overview

FollowBench asks how a model fails when constraints accumulate. Starting from one instruction, the benchmark adds one fine-grained constraint at each level, up to five levels, across five categories plus mixed compositions. The authors also provide a path-aware judge prompt so an evaluator can tell which added constraint was missed.

## What it Measures (and what it doesn’t)

Measures fine-grained constraint following and degradation across levels, with separate views for all-or-nothing instruction success, per-constraint satisfaction and consecutive-level progress.

Does not measure answer correctness on an open-ended task, factual accuracy or tool use. The quality of an unconstrained answer is not scored; only whether stated constraints are met.

## Dataset & Protocol

- **Dataset:** FollowBench: 820 curated instructions from more than 50 NLP tasks, each expanded through up to five incremental constraint levels, plus a Mixed category
- **Dataset URL:** https://huggingface.co/datasets/YuxinJiang/FollowBench
- **Evaluation setup:** Evaluate each instruction at levels 1 through 5. Closed-ended constraints use rule-based checks; open-ended constraints use an LLM judge that receives the constraint-evolution path and returns a yes/no verdict per constraint. Report HSR, SSR and CSL by constraint category, with the judge model and prompt version named.
- **Version:** FollowBench (ACL 2024); English release and separate FollowBench-zh

## Metrics

- **Hard Satisfaction Rate (HSR)** — higher is better — Share of instructions where all constraints are satisfied at a level
- **Soft Satisfaction Rate (SSR)** — higher is better — Average share of individual constraints satisfied across instructions
- **Consistent Satisfaction Level (CSL)** — higher is better — Number of consecutive levels satisfied starting from level 1

## How to Run

```bash
pip install datasets
python -c "from datasets import load_dataset; d = load_dataset('YuxinJiang/FollowBench'); print(d)"
```

The official GitHub repository contains the evaluation prompts, judge setup and leaderboard tables.

## Known Issues, Leakage & Gaming Risks

- Nearly half the instructions are open-ended and depend on an LLM judge; changing the judge or prompt moves the score, and the authors report different human agreement for path-aware versus simpler prompts.
- Levels are nested within one instruction, not independent samples; a model that fails level 1 can still pass a later level, so CSL and HSR answer different questions.
- The small set of 820 instructions makes category-level slices noisy, and Mixed constraints are a separate composition category.
- The benchmark is static and public, and the Chinese FollowBench-zh is a separate dataset that should not be merged with English results.

## How to Interpret Scores

- HSR is strict (all constraints at a level), SSR is per-constraint, and CSL counts consecutive levels from level 1; a high SSR with low HSR means the model satisfies some constraints but misses at least one per instruction.
- Read results by constraint category and level; content, format and style constraints fail at different points.
- State the judge model and prompt: open-ended items are graded by an LLM, so a judge change can look like a model change.
- Do not combine English and Chinese results, and do not treat the five levels as independent samples in significance tests.

## Recommended Usage

- Use FollowBench when you need to know where a model starts dropping constraints as complexity increases, not only whether it passes simple instructions.
- Report HSR, SSR and CSL together, with judge details, and avoid comparing runs that use different judge prompts.
- Pair it with IFBench for out-of-domain single-turn constraints and with ComplexBench for composed structural constraints.

## Related Benchmarks

- [IFEval](./ifeval.md) — single-turn rule-checkable instruction baseline
- [IFBench](../evaluation-methods/ifbench.md) — out-of-domain instruction-following benchmark
- [Multi-IF](./multi-if.md) — multi-turn multilingual instruction benchmark
- [ComplexBench](./complexbench.md) — composed-constraint instruction benchmark

## Relation to the Arsenal

FollowBench sits in the instruction-following cluster of general-LLM evaluation. It links to IFEval, IFBench, Multi-IF and ComplexBench and supports prompt-constraint tips in content/tips-and-tricks/prompting.

## Resources

- [GitHub repository and leaderboard](https://github.com/YJiangcm/FollowBench)
- [Dataset (Hugging Face)](https://huggingface.co/datasets/YuxinJiang/FollowBench)
- [ACL Anthology paper](https://aclanthology.org/2024.acl-long.257)
- [arXiv paper](https://arxiv.org/abs/2310.20410)
