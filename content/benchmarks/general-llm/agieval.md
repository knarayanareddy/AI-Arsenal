---
id: agieval
title: AGIEval
entry_type: benchmark
category: general-llm
modality:
  - text
status: active
protocol_confidence: ambiguous
score_interpretation: higher-is-better
what_it_measures: 'Human-centric exam reasoning in English and Chinese: more than 8,000 objective questions from 20 tasks, including Gaokao, SAT, LSAT, lawyer qualification, civil-service and math exams.'
metrics:
  - name: accuracy
    direction: higher
    notes: Multiple-choice accuracy across 18 tasks
  - name: exact match / F1
    direction: higher
    notes: Scores for the two cloze tasks, Gaokao-Math-Cloze and MATH
  - name: macro-average accuracy
    direction: higher
    notes: Unweighted mean across tasks; report with the per-task table
protocol:
  dataset: 'AGIEval v1.1: 20 bilingual exam tasks (18 multiple-choice and 2 cloze) with more than 8,000 objective questions from Gaokao, SAT, LSAT, JEC-QA, LogiQA, AQuA-RAT, MATH and related exams'
  dataset_url: https://github.com/ruixiangcui/AGIEval/tree/main/data/v1_1
  evaluation_setup: Run the tasks in zero-shot, zero-shot chain-of-thought, few-shot, or few-shot chain-of-thought and state which setting was used. Score multiple-choice answers by accuracy and the two cloze tasks by exact match and F1, then report each task and the macro average. Use version 1.1, where all multiple-choice tasks have a single answer.
  version: AGIEval v1.1; English datasets unchanged from v1.0, Chinese exam tasks updated
leaderboards:
  - name: AGIEval results tables (official GitHub README)
    url: https://github.com/ruixiangcui/AGIEval#leaderboard
    last_checked: '2026-12-26'
known_issues:
  - 'Version 1.0 and 1.1 are not interchangeable: v1.1 changed Chinese Gaokao science questions and made every multiple-choice task single-answer.'
  - Zero-shot, few-shot and chain-of-thought modes produce very different scores; the benchmark does not define one mandatory prompt.
  - The tasks come from public exams and existing datasets, so contamination and prior exposure are possible and source licenses vary by task.
  - The bilingual mix can hide a large English-Chinese gap in one aggregate, and individual task sizes range from about 100 to 1,000 questions.
recommended_usage:
  - Use AGIEval for broad exam-style reasoning in English and Chinese, especially when you need a bridge between knowledge tests and domain exams.
  - Report the version, prompt mode, shot count and per-task results; do not compare a v1.0 run with v1.1 or zero-shot with few-shot.
  - Pair it with C-Eval for Chinese subject coverage and with OlympiadBench or MATH-500 for harder math and physics.
last_reviewed: '2026-12-26'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks:
  - mmlu
  - c-eval
  - olympiadbench
  - musr
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: ruixiangcui/AGIEval README and v1.1 data, NAACL 2024 paper and arXiv:2304.06364; task structure and v1.1 changes confirmed. Independent: Benchmark Almanac profile (https://www.benchmarkalmanac.com/benchmarks/agieval) documents saturation and protocol variants. No hands-on run."
tags:
  - evaluation
  - llm
  - reasoning
  - benchmark
---

## Overview

AGIEval turns real admission and qualification exams into a benchmark for foundation models. It keeps objective questions from Chinese Gaokao, SAT, LSAT, lawyer qualification, civil-service and math competitions so that models can be compared with human test-takers on exam-style reasoning.

## What it Measures (and what it doesn’t)

Measures objective exam reasoning in English and Chinese, including multiple-choice knowledge, logical reasoning, reading comprehension, grammar and math.

Does not measure essays, interviews, open-ended writing, tool use or laboratory work. It also does not cover the full exam experience, because only automatically scorable items are included.

## Dataset & Protocol

- **Dataset:** AGIEval v1.1: 20 bilingual exam tasks (18 multiple-choice and 2 cloze) with more than 8,000 objective questions from Gaokao, SAT, LSAT, JEC-QA, LogiQA, AQuA-RAT, MATH and related exams
- **Dataset URL:** https://github.com/ruixiangcui/AGIEval/tree/main/data/v1_1
- **Evaluation setup:** Run the tasks in zero-shot, zero-shot chain-of-thought, few-shot, or few-shot chain-of-thought and state which setting was used. Score multiple-choice answers by accuracy and the two cloze tasks by exact match and F1, then report each task and the macro average. Use version 1.1, where all multiple-choice tasks have a single answer.
- **Version:** AGIEval v1.1; English datasets unchanged from v1.0, Chinese exam tasks updated

## Metrics

- **accuracy** — higher is better — Multiple-choice accuracy across 18 tasks
- **exact match / F1** — higher is better — Scores for the two cloze tasks, Gaokao-Math-Cloze and MATH
- **macro-average accuracy** — higher is better — Unweighted mean across tasks; report with the per-task table

## How to Run

```bash
git clone https://github.com/ruixiangcui/AGIEval
cd AGIEval
# Follow the README to run the official evaluation scripts on data/v1_1
```

The repository also documents the data format and the v1.1 release changes; load data from data/v1_1 rather than the older folder.

## Known Issues, Leakage & Gaming Risks

- Version 1.0 and 1.1 are not interchangeable: v1.1 changed Chinese Gaokao science questions and made every multiple-choice task single-answer.
- Zero-shot, few-shot and chain-of-thought modes produce very different scores; the benchmark does not define one mandatory prompt.
- The tasks come from public exams and existing datasets, so contamination and prior exposure are possible and source licenses vary by task.
- The bilingual mix can hide a large English-Chinese gap in one aggregate, and individual task sizes range from about 100 to 1,000 questions.

## How to Interpret Scores

- Compare runs with the same version, language set, prompt mode and shot count; the README results tables separate zero-shot, chain-of-thought and few-shot settings.
- Use per-task scores to see whether a model fails on Chinese Gaokao science, LSAT logic or math cloze; the macro average can mask an uneven profile.
- In v1.1 every multiple-choice task has one answer, so a scorer built for v1.0 multi-label questions will misread results.
- Source exams are public and reused, so treat a high score as evidence of exam-style capability, not proof of contamination-free reasoning.

## Recommended Usage

- Use AGIEval for broad exam-style reasoning in English and Chinese, especially when you need a bridge between knowledge tests and domain exams.
- Report the version, prompt mode, shot count and per-task results; do not compare a v1.0 run with v1.1 or zero-shot with few-shot.
- Pair it with C-Eval for Chinese subject coverage and with OlympiadBench or MATH-500 for harder math and physics.

## Related Benchmarks

- [MMLU](./mmlu.md) — broad English knowledge benchmark for comparison
- [C-Eval](./c-eval.md) — Chinese exam-style benchmark with subject coverage
- [OlympiadBench](./olympiadbench.md) — harder Olympiad-level math and physics benchmark
- [MuSR (Multistep Soft Reasoning)](./musr.md) — narrative multi-step reasoning benchmark, a different format

## Relation to the Arsenal

AGIEval is the bilingual human-exam benchmark in the general-LLM group. Connect it to MMLU, C-Eval and OlympiadBench and to reasoning-evaluation tips in content/tips-and-tricks/evaluation.

## Resources

- [GitHub repository](https://github.com/ruixiangcui/AGIEval)
- [AGIEval v1.1 data](https://github.com/ruixiangcui/AGIEval/tree/main/data/v1_1)
- [arXiv paper](https://arxiv.org/abs/2304.06364)
