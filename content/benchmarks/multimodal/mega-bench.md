---
id: mega-bench
title: "MEGA-Bench"
entry_type: benchmark
category: multimodal
modality: [vision, text, multimodal]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "Broad multimodal capability across 505 real-world tasks with heterogeneous outputs, scored by task-specific evaluators and aggregated into a macro score and skill breakdown."
metrics:
  - name: "overall score"
    direction: higher
    notes: "Mean task score across evaluated tasks; report it with the per-capability breakdown"
  - name: "task score"
    direction: higher
    notes: "Task-specific score produced by one of the benchmark's 45 metrics"
protocol:
  dataset: "MEGA-Bench: 505 real-world multimodal tasks with over 8,000 samples and 45 evaluation metrics, split into core and open-ended sets"
  dataset_url: "https://huggingface.co/datasets/TIGER-Lab/MEGA-Bench"
  evaluation_setup: "Run each task with the prompt and media provided, collect the response in the expected format (number, phrase, code, LaTeX, coordinates, JSON, or free-form), and score it with the official per-task evaluator. Report the overall score plus the capability and input/output-format breakdowns."
  version: "ICLR 2025 release; core set covers 440 tasks and the open-ended set covers 65 tasks"
leaderboards:
  - name: "MEGA-Bench leaderboard (Hugging Face Space)"
    url: "https://huggingface.co/spaces/TIGER-Lab/MEGA-Bench"
    last_checked: "2026-12-26"
  - name: "MEGA-Bench project page and results"
    url: "https://tiger-ai-lab.github.io/MEGA-Bench/"
    last_checked: "2026-12-26"
known_issues:
  - "MEGA-Bench uses 45 heterogeneous metrics across numbers, code, LaTeX, coordinates, JSON, and free-form text; one aggregate hides format-specific failures and evaluator edge cases."
  - "The Hugging Face dataset stores media paths rather than embedded media, so the data.zip archive must be downloaded and linked correctly before evaluation."
  - "Tasks come from diverse existing sources and expert annotations; some may overlap model training data, and task-level anomalies can dominate a small capability slice."
  - "The core and open-ended subsets test different output formats and are reported separately; do not compare a core-only run with a full leaderboard entry."
recommended_usage:
  - "Use MEGA-Bench when you need a single suite that spans many real-world multimodal task types and output formats."
  - "Report the overall score, per-capability breakdown, and a few task-level outputs; a single number is not actionable."
  - "Pin the official evaluator and data.zip version; check format parsing when a task score looks unexpectedly low."
  - "Pair MEGA-Bench with focused benchmarks such as MMMU, MathVista, or ChartQA for deeper diagnosis."
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [mmmu, mmt-bench, chartqa, mathvista]
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: MEGA-Bench project page, GitHub README, Hugging Face dataset card and leaderboard Space, arXiv:2410.10563 and ICLR 2025 paper; dataset/leaderboard/code URLs confirmed. Independent: Benchmark Almanac profile (https://www.benchmarkalmanac.com/benchmarks/mega-bench). No hands-on run."
tags: [evaluation, multimodal, vision, reasoning, benchmark]
---

## Overview

MEGA-Bench is a large multimodal evaluation suite from TIGER-Lab, published at ICLR 2025. It collects 505 real-world tasks with over 8,000 samples, annotated by 16 experts to cover a wide range of multimodal skills. The tasks include multiple-choice questions, but also numbers, phrases, code, LaTeX, coordinates, JSON, and free-form text.

The benchmark is split into a core set of 440 tasks and an open-ended set of 65 tasks. Because the outputs are heterogeneous, MEGA-Bench ships 45 task-specific evaluation metrics and reports an overall score with capability and format breakdowns. It is designed for breadth rather than for a single clean capability signal.

## What it Measures (and what it doesn’t)

Measures: breadth of multimodal understanding and generation across realistic task types, including document, chart, spatial, counting, and open-ended tasks; performance with structured outputs and code-like formats; and the ability to produce answers in the format a task requests.

Does not measure: production latency, cost, safety, or agentic tool use. It also does not provide a single interpretable unit across tasks: the overall score is an average over different metrics.

## Dataset & Protocol

- **Dataset:** 505 tasks, over 8,000 samples, split into a 440-task core set and a 65-task open-ended set.
- **Dataset URL:** https://huggingface.co/datasets/TIGER-Lab/MEGA-Bench
- **Evaluation setup:** score each task with its format-specific evaluator from the official codebase, then aggregate per-capability and overall. Download `data.zip` and place the media where the evaluator can resolve the paths in the dataset.
- **Version:** ICLR 2025 (arXiv:2410.10563). The dataset card notes acceptance in January 2025 and the evaluation code release in October 2024.

## Metrics

- **overall score:** higher is better; average task score over the evaluated set, best read with the breakdown.
- **task score:** higher is better; computed by the task-specific metric, which may be accuracy, exact match, numeric tolerance, code execution, or a rubric judge.
- **capability and format breakdowns:** higher is better; scores by task category and by output format, which expose where a model's errors cluster.

## How to Run

The official repository includes the evaluation pipeline and points to the Hugging Face dataset. Download the media archive, then follow the repository's evaluation instructions for the core and open-ended sets.

```bash
git clone https://github.com/TIGER-AI-Lab/MEGA-Bench
cd MEGA-Bench
pip install -r requirements.txt
wget https://huggingface.co/datasets/TIGER-Lab/MEGA-Bench/resolve/main/data.zip?download=true -O data.zip
unzip data.zip -d megabench
```

## Known Issues, Leakage & Gaming Risks

- **Metric heterogeneity:** 45 metrics mean that one task's score is not directly comparable to another's. The overall number is a summary, not an absolute capability unit.
- **Parsing and evaluator edge cases:** tasks with code, LaTeX, JSON, or coordinates can fail because of formatting rather than reasoning. Inspect low-scoring outputs before drawing conclusions.
- **Data and contamination risk:** tasks drawn from existing datasets or public examples may overlap training corpora. A high score on one small category can be a memorization effect.
- **Subset and media handling:** the core set and open-ended set use different formats and are reported separately; missing media paths or a stale `data.zip` can silently invalidate a run.

## How to Interpret Scores

- Treat the overall score as a broad screen. Look at the capability and output-format breakdown to find real weaknesses.
- Compare runs only with the same data release, evaluator version, and task subset. Record the core versus open-ended split.
- Inspect the lowest-scoring tasks and check whether the model failed the task or just failed to match the expected format.
- Use focused benchmarks to confirm a suspected weakness before changing a model or prompt.

## Recommended Usage

- Use MEGA-Bench for broad multimodal model triage when you need one suite across many tasks.
- Report the overall score with the capability breakdown and sample task-level outputs.
- Include the evaluator commit or version and the data archive version in every result table.
- Pair with [MMMU](./mmmu.md), [MMT-Bench](./mmt-bench.md), or [ChartQA](./chartqa.md) for a deeper look at a specific weakness.

## Related Benchmarks

- [MMMU](./mmmu.md) — expert multimodal reasoning with multiple-choice scoring
- [MMT-Bench](./mmt-bench.md) — 32-task multimodal breadth benchmark
- [ChartQA](./chartqa.md) — chart reading and numerical reasoning
- [MathVista](./mathvista.md) — visual mathematical reasoning

## Relation to the Arsenal

MEGA-Bench is the broad, output-diverse suite in the multimodal set. It complements task maps such as MMT-Bench and expert benchmarks such as MMMU. Its 45 evaluators also make it a useful stress test for evaluation pipelines: if your scoring harness cannot handle code, LaTeX, and structured answers, MEGA-Bench will expose that gap.

## Resources

- [MEGA-Bench project page](https://tiger-ai-lab.github.io/MEGA-Bench/)
- [MEGA-Bench GitHub repository](https://github.com/TIGER-AI-Lab/MEGA-Bench)
- [Dataset on Hugging Face](https://huggingface.co/datasets/TIGER-Lab/MEGA-Bench)
- [Leaderboard on Hugging Face Spaces](https://huggingface.co/spaces/TIGER-Lab/MEGA-Bench)
- [MEGA-Bench paper (arXiv:2410.10563)](https://arxiv.org/abs/2410.10563)
- [ICLR 2025 paper abstract](https://proceedings.iclr.cc/paper_files/paper/2025/hash/461f1fd5f92e5ca95764a88304dc39f7-Abstract-Conference.html)
