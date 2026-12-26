---
id: blink
title: "BLINK"
entry_type: benchmark
category: multimodal
modality: [text, vision]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "Core visual perception abilities that are easy for humans but hard to mediate through language, across 14 tasks such as relative depth, visual correspondence, multi-view reasoning, and forensics."
metrics:
  - name: "accuracy"
    direction: higher
    notes: "Multiple-choice accuracy across the 14 perception tasks"
  - name: "task breakdown"
    direction: higher
    notes: "Per-task accuracy is essential because the suite covers distinct visual skills"
protocol:
  dataset: "BLINK: 3,807 multiple-choice questions from 14 visual perception tasks, with single or multiple images and visual prompts"
  dataset_url: "https://huggingface.co/datasets/BLINK-Benchmark/BLINK"
  evaluation_setup: "Ask the model each multiple-choice question with the image(s) and visual prompt, then score the selected option. The public leaderboard evaluates the validation split; test labels are submitted through EvalAI."
  version: "ECCV 2024 release"
leaderboards:
  - name: "BLINK leaderboard (EvalAI)"
    url: "https://eval.ai/web/challenges/challenge-page/2287/overview"
    last_checked: '2026-12-25'
  - name: "BLINK project page and mini-leaderboard"
    url: "https://zeyofu.github.io/blink"
    last_checked: '2026-12-25'
known_issues:
  - "The public validation leaderboard and hidden test leaderboard are different protocols; do not merge them"
  - "Many tasks are multiple-choice and use visual prompting such as circles or masks, which affects difficulty and prompt sensitivity"
  - "BLINK uses images from existing datasets; coverage is broad but not exhaustive, and some tasks have fewer examples"
  - "The benchmark isolates perception, not end-to-end visual reasoning or action"
recommended_usage:
  - "Use BLINK to diagnose whether a multimodal model can perceive spatial and visual relations before moving to reasoning-heavy benchmarks"
  - "Report the task breakdown, validation or test split, and image-resolution settings"
  - "Pair with MMMU-Pro for academic multimodal reasoning and with HallusionBench for visual-illusion failures"
last_reviewed: '2026-12-25'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [mmmu-pro, hallusionbench, pope, seed-bench]
enrichment_status: reviewed
enrichment_notes: "Verified against the BLINK project page, the BLINK-Benchmark Hugging Face dataset, the GitHub repository, and arXiv:2404.12390 on 2026-12-25. No hands-on run; task count and question count come from the paper."
tags: [evaluation, multimodal, vision, benchmark]
---

## Overview

BLINK is a multimodal benchmark focused on visual perception rather than language-heavy reasoning. It reformats 14 classic computer-vision tasks into 3,807 multiple-choice questions with images and visual prompts such as circles, boxes, and masks.

The tasks are designed to be easy for humans but difficult for models that rely on language priors. Examples include relative depth, visual correspondence, multi-view reasoning, forensics detection, and visual similarity.

## What it Measures (and what it doesn’t)

Measures core visual perception, spatial reasoning from images, and the ability to use visual prompts.

Does not measure open-ended captioning, OCR-heavy document understanding, or long-horizon visual agents. It also does not measure whether a model can explain its perception in natural language.

## Dataset & Protocol

- **Dataset:** 3,807 multiple-choice questions across 14 visual perception tasks, with single or multiple images and prompt marks.
- **Dataset URL:** https://huggingface.co/datasets/BLINK-Benchmark/BLINK
- **Evaluation setup:** evaluate zero-shot with the provided prompts and score multiple-choice accuracy per task. Use validation for local work and EvalAI for test submissions.
- **Version:** ECCV 2024 release.

## Metrics

- **accuracy:** overall multiple-choice accuracy.
- **per-task accuracy:** the 14 task scores, which reveal specific perceptual weaknesses.

## How to Run

Load the dataset from Hugging Face and use the evaluation code in the BLINK repository. The dataset includes the visual prompt images and question metadata.

```bash
git clone https://github.com/zeyofu/BLINK_Benchmark
cd BLINK_Benchmark
# Follow the README to load BLINK-Benchmark/BLINK and score validation or test predictions.
```

## Known Issues, Leakage & Gaming Risks

- Validation and test leaderboards are separate; mixing them can overstate or confuse results.
- Visual prompts may be more informative than the image alone, so an agent without them is at a disadvantage.
- Some images come from public datasets that may be in pretraining data.
- Multiple-choice accuracy can be affected by answer-position balance and prompt formatting.

## How to Interpret Scores

Read the task table instead of the aggregate. A high score on object recognition with poor depth or correspondence accuracy means the model sees content but does not perceive spatial structure. Check whether image resizing removed small prompt marks, and use the same split and prompt format before comparing numbers.

## Recommended Usage

Use BLINK as a perception gate before evaluating multimodal reasoning or document work. Pair it with MMMU-Pro for discipline reasoning, HallusionBench for visual illusions, and ScreenSpot-Pro for GUI grounding. For video perception, add a temporal benchmark.

## Related Benchmarks

- [MMMU-Pro](../multimodal/mmmu-pro.md) — robust multimodal reasoning
- [HallusionBench](../multimodal/hallusionbench.md) — visual illusion and language hallucination diagnostics
- [POPE](../multimodal/pope.md) — object hallucination probing
- [SEED-Bench](../multimodal/seed-bench.md) — multimodal comprehension and generation

## Relation to the Arsenal

BLINK is the perception-focused multimodal benchmark in the catalog. It complements vision-language projects, image-token tips, and evaluation guidance on separating seeing from reasoning.

## Resources

- [BLINK project page](https://zeyofu.github.io/blink)
- [Leaderboard (EvalAI)](https://eval.ai/web/challenges/challenge-page/2287/overview)
- [Dataset (Hugging Face)](https://huggingface.co/datasets/BLINK-Benchmark/BLINK)
- [GitHub repository](https://github.com/zeyofu/BLINK_Benchmark)
- [Paper](https://arxiv.org/abs/2404.12390)
