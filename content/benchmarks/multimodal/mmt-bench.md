---
id: mmt-bench
title: "MMT-Bench"
entry_type: benchmark
category: multimodal
modality: [vision, text, multimodal]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "Multitask multimodal understanding across 32 meta-tasks and 162 subtasks, using 31,325 curated multiple-choice visual questions tied to a task taxonomy."
metrics:
  - name: "accuracy"
    direction: higher
    notes: "Multiple-choice accuracy; report overall and per-meta-task"
  - name: "average rank (R)"
    direction: lower
    notes: "Mean rank across meta-tasks, used on the official leaderboard"
protocol:
  dataset: "MMT-Bench: 31,325 multiple-choice visual questions covering 32 meta-tasks and 162 subtasks"
  dataset_url: "https://huggingface.co/datasets/OpenGVLab/MMT-Bench"
  evaluation_setup: "Zero-shot multiple-choice evaluation. Use the VAL split (10% of the samples) for local runs and the EvalAI ALL split for the official leaderboard. Single-image and multi-image variants exist; multi-image samples may be combined into one image (default) or kept as separate images (MI files). Run through VLMEvalKit or the official leaderboard server."
  version: "ICML 2024; VAL and ALL splits released June-July 2024"
leaderboards:
  - name: "MMT-Bench website and VAL leaderboard"
    url: "https://mmt-bench.github.io/"
    last_checked: "2026-12-26"
  - name: "MMT-Bench ALL split on EvalAI"
    url: "https://eval.ai/web/challenges/challenge-page/2328/overview"
    last_checked: "2026-12-26"
known_issues:
  - "Default files combine multiple images into one image, while the MI files keep them separate. The two input formats can produce different scores, so comparisons must state which variant was used."
  - "VAL is only 10% of the benchmark and has a different size from ALL; VAL and ALL scores are not directly comparable."
  - "The overall score excludes visual recognition in the published table (marked with an asterisk), so the headline number is not an average over every task."
  - "Broad task coverage means the benchmark mixes simple recognition with driving, GUI, and embodied questions; one aggregate hides which task families fail."
recommended_usage:
  - "Use MMT-Bench to profile a vision-language model across a wide task map before choosing specialized benchmarks."
  - "Report the input format (combined image or MI), split (VAL or ALL), and per-meta-task accuracy."
  - "Use VLMEvalKit for local runs when you need comparability with published results."
  - "Pair MMT-Bench with domain-deep benchmarks such as MMMU, MME-RealWorld, or ChartQA."
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [mmbench, mmmu, mega-bench, mme-realworld]
enrichment_status: reviewed
enrichment_notes: "Verified 2026-12-26 against the MMT-Bench website, GitHub Quickstart, Hugging Face dataset card, EvalAI overview, arXiv:2404.16006, and ICML 2024 paper. Checked dataset, leaderboard, and code URLs; no hands-on run. Independent: Benchmark Almanac profile (https://www.benchmarkalmanac.com/benchmarks/mmt-bench)."
tags: [evaluation, multimodal, vision, benchmark]
---

## Overview

MMT-Bench is a broad multimodal benchmark from the OpenGVLab team, published at ICML 2024. It contains 31,325 multiple-choice visual questions organized into 32 meta-tasks and 162 subtasks, with a task taxonomy that spans recognition, diagrams, driving scenes, embodied environments, GUI content, and other multimodal situations.

Its main design choice is coverage. Instead of focusing on one dimension such as expert knowledge or chart reading, MMT-Bench maps many task families and lets you see where a model's general multimodal ability breaks. The benchmark provides VAL and ALL splits, plus multi-image and combined-image variants, and the full ALL split is evaluated through EvalAI.

## What it Measures (and what it doesn’t)

Measures: breadth of multiple-choice multimodal understanding across 32 meta-tasks, including fine-grained recognition, visual reasoning, scene understanding, and multimodal task formats. It also measures how a model performs across a published task taxonomy rather than one narrow skill.

Does not measure: open-ended generation quality, long video or audio understanding, agentic tool use, or high-resolution perception on every item. Multiple-choice accuracy also does not show whether a model can explain its answer.

## Dataset & Protocol

- **Dataset:** 31,325 curated multiple-choice questions across 32 core meta-tasks and 162 subtasks.
- **Dataset URL:** https://huggingface.co/datasets/OpenGVLab/MMT-Bench
- **Evaluation setup:** zero-shot multiple choice. Local evaluation uses the VAL split (10% of the data); the full ALL split is scored on EvalAI. Models that handle multiple images can use the `_MI` files; the default files combine multi-image samples into one image.
- **Version:** ICML 2024; VAL and ALL splits were released in mid-2024.

## Metrics

- **accuracy:** higher is better; multiple-choice accuracy overall and for each meta-task.
- **average rank (R):** lower is better; mean rank across meta-tasks, as reported in the official leaderboard tables.

## How to Run

The official Quickstart recommends VLMEvalKit, which can download the data and run supported models. For the ALL split, submit predictions to the EvalAI challenge.

```bash
git clone https://github.com/OpenGVLab/MMT-Bench
cd MMT-Bench
# Follow Quickstart.md to load the VAL or MI files and run through VLMEvalKit.
```

## Known Issues, Leakage & Gaming Risks

- **Input-format split:** the default TSV combines multiple images into one image; the `_MI` files keep images separate. Scores from these formats answer different questions about multi-image ability.
- **VAL versus ALL:** VAL covers 10% of the samples and is meant for local iteration. ALL is the official leaderboard split; mixing them produces misleading comparisons.
- **Headline scope:** the published Overall score excludes the visual-recognition meta-task in the paper table, so the number is not the mean of all 32 tasks.
- **Question and task leakage:** public questions and annotations can be included in training data. Treat unusually high accuracy on specific meta-tasks as a signal to inspect examples and contamination, not as proof of transfer.

## How to Interpret Scores

- Start with the per-meta-task table and the task map. A model with the same overall accuracy can have very different strengths in OCR, diagrams, driving, and embodied tasks.
- Note whether the run used VAL or ALL, and whether multi-image tasks were combined or kept separate.
- Do not compare average rank with accuracy as if they were the same metric; rank depends on the comparison set of models.
- Use error samples from the weakest meta-tasks to choose a focused benchmark for deeper analysis.

## Recommended Usage

- Use MMT-Bench as a breadth screen when selecting a general vision-language model.
- Run local iteration with VLMEvalKit on VAL, then use ALL for leaderboard comparisons.
- Report the split, image-combination mode, and per-meta-task results.
- Follow with [MMMU](./mmmu.md) for expert reasoning, [MME-RealWorld](./mme-realworld.md) for high-resolution perception, or [ChartQA](./chartqa.md) for charts.

## Related Benchmarks

- [MMBench](./mmbench.md) — broad multimodal multiple-choice benchmark with a circular evaluation protocol
- [MMMU](./mmmu.md) — expert-level multimodal reasoning across 30 subjects
- [MEGA-Bench](./mega-bench.md) — 505 real-world tasks with heterogeneous output formats
- [MME-RealWorld](./mme-realworld.md) — high-resolution perception in real-world scenarios

## Relation to the Arsenal

MMT-Bench is the breadth benchmark in the multimodal set. Where MMMU stresses expert knowledge and ChartQA stresses chart reading, MMT-Bench maps the task space. Use it to find weak task families before committing to a deeper benchmark or an architecture change.

## Resources

- [MMT-Bench website and leaderboard](https://mmt-bench.github.io/)
- [MMT-Bench GitHub repository](https://github.com/OpenGVLab/MMT-Bench)
- [MMT-Bench Quickstart](https://github.com/OpenGVLab/MMT-Bench/blob/master/Quickstart.md)
- [Dataset on Hugging Face](https://huggingface.co/datasets/OpenGVLab/MMT-Bench)
- [MMT-Bench paper (arXiv:2404.16006)](https://arxiv.org/abs/2404.16006)
- [ICML 2024 paper page](https://proceedings.mlr.press/v235/ying24a.html)
