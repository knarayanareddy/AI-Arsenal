---
id: mmlu-cf
title: MMLU-CF
entry_type: benchmark
category: general-llm
modality:
  - text
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: 'Contamination-controlled multiple-choice knowledge: questions collected from a broad web pool, rewritten with three decontamination rules, and split into a public validation set and a closed test set.'
metrics:
  - name: accuracy
    direction: higher
    notes: Five-shot multiple-choice accuracy on the public validation split or the closed test split
  - name: subject accuracy
    direction: higher
    notes: Per-subject breakdown across the benchmark subjects
protocol:
  dataset: 'MMLU-CF: 10,000 public validation questions and 10,000 closed-source test questions, built from a pool of more than 200 billion webpages'
  dataset_url: https://huggingface.co/datasets/microsoft/MMLU-CF
  evaluation_setup: Use the paper five-shot multiple-choice protocol and score accuracy. The validation split is public and can be run locally; the test split is held by the authors and requires submission through the project process. State whether the result is validation or test and which decontamination rules were enabled when the questions were constructed.
  version: MMLU-CF (ACL 2025); public validation split and closed test split
leaderboards:
  - name: MMLU-CF project page and results (test set by submission)
    url: https://microsoft.github.io/MMLU-CF/
    last_checked: '2026-12-26'
known_issues:
  - The test set is closed, so a local validation score is only a proxy; validation and test are matched in difficulty and subject distribution but are not identical.
  - Rephrasing questions, shuffling choices and replacing an option with "None of the other choices" changes the task, so a lower score on MMLU-CF is not a direct count of memorized MMLU answers.
  - The "contamination-free" label describes the construction pipeline; the public validation split will not stay unseen for every future model.
  - Model-based quality checks and LLM-reviewed rewriting can still leave ambiguous or unevenly difficult items across subjects.
recommended_usage:
  - Use MMLU-CF when you need a multiple-choice knowledge check that is less exposed to MMLU answer memorization than the original benchmark.
  - Report validation versus closed-test scores separately and include the five-shot prompt and answer-matching setup.
  - Pair it with MMLU-Redux for a cleaned original-MMLU control and with a reasoning benchmark such as BBEH to separate knowledge from logic.
last_reviewed: '2026-12-26'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks:
  - mmlu
  - mmlu-pro
  - mmlu-redux
  - bbeh
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: microsoft/MMLU-CF README, dataset card, project page, ACL 2025 paper and arXiv:2412.15194; public/closed split counts confirmed. Independent: Benchmark Almanac profile (https://www.benchmarkalmanac.com/benchmarks/mmlu-cf). No hands-on run."
tags:
  - evaluation
  - llm
  - benchmark
---

## Overview

MMLU-CF rebuilds an MMLU-style knowledge test from a much broader web pool and applies three rewriting rules: rephrase the question, shuffle the choices, and sometimes replace one choice with "None of the other choices." The authors also keep a closed test split so that the main score is not measured only on public questions.

## What it Measures (and what it doesn’t)

Measures multiple-choice knowledge across academic and professional subjects under a contamination-controlled construction pipeline.

Does not measure open-ended reasoning, tool use, long-context ability or whether a model can explain an answer. It also does not prove that a model has not memorized any question, because only the construction pipeline is controlled.

## Dataset & Protocol

- **Dataset:** MMLU-CF: 10,000 public validation questions and 10,000 closed-source test questions, built from a pool of more than 200 billion webpages
- **Dataset URL:** https://huggingface.co/datasets/microsoft/MMLU-CF
- **Evaluation setup:** Use the paper five-shot multiple-choice protocol and score accuracy. The validation split is public and can be run locally; the test split is held by the authors and requires submission through the project process. State whether the result is validation or test and which decontamination rules were enabled when the questions were constructed.
- **Version:** MMLU-CF (ACL 2025); public validation split and closed test split

## Metrics

- **accuracy** — higher is better — Five-shot multiple-choice accuracy on the public validation split or the closed test split
- **subject accuracy** — higher is better — Per-subject breakdown across the benchmark subjects

## How to Run

```bash
pip install datasets
python -c "from datasets import load_dataset; d = load_dataset('microsoft/MMLU-CF'); print(d)"
```

Run the public validation split locally with the paper prompt; follow the GitHub repository for the closed-test submission process.

## Known Issues, Leakage & Gaming Risks

- The test set is closed, so a local validation score is only a proxy; validation and test are matched in difficulty and subject distribution but are not identical.
- Rephrasing questions, shuffling choices and replacing an option with "None of the other choices" changes the task, so a lower score on MMLU-CF is not a direct count of memorized MMLU answers.
- The "contamination-free" label describes the construction pipeline; the public validation split will not stay unseen for every future model.
- Model-based quality checks and LLM-reviewed rewriting can still leave ambiguous or unevenly difficult items across subjects.

## How to Interpret Scores

- Keep validation and closed-test scores separate; validation is useful for development but is not the leaderboard-level test.
- Read the ablations: each decontamination rule changes difficulty, so a drop relative to MMLU can reflect the new format rather than lost memorization.
- Use subject-level results to catch gaps hidden by the aggregate, and check whether an evaluator drops or keeps unusual "None of the other choices" items.
- Compare with the same shot count and extraction method; five-shot scores from the paper are not comparable with zero-shot harness defaults.

## Recommended Usage

- Use MMLU-CF when you need a multiple-choice knowledge check that is less exposed to MMLU answer memorization than the original benchmark.
- Report validation versus closed-test scores separately and include the five-shot prompt and answer-matching setup.
- Pair it with MMLU-Redux for a cleaned original-MMLU control and with a reasoning benchmark such as BBEH to separate knowledge from logic.

## Related Benchmarks

- [MMLU](./mmlu.md) — original benchmark whose questions MMLU-CF rewrites and filters
- [MMLU-Pro](./mmlu-pro.md) — harder multiple-choice benchmark with ten options
- [MMLU-Redux](./mmlu-redux.md) — cleaned MMLU subset for error-controlled comparison
- [BIG-Bench Extra Hard (BBEH)](./bbeh.md) — reasoning-focused benchmark that complements knowledge tests

## Relation to the Arsenal

MMLU-CF is the contamination-controlled knowledge benchmark in the general-LLM group. It works with MMLU-Redux as a control and connects to evaluation-method guidance in content/architectures/evaluation-strategy.

## Resources

- [Dataset (Hugging Face)](https://huggingface.co/datasets/microsoft/MMLU-CF)
- [GitHub repository](https://github.com/microsoft/MMLU-CF)
- [Project page](https://microsoft.github.io/MMLU-CF/)
- [ACL Anthology paper](https://aclanthology.org/2025.acl-long.656)
- [arXiv paper](https://arxiv.org/abs/2412.15194)
