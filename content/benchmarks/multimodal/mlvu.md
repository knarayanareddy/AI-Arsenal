---
id: mlvu
title: "MLVU"
entry_type: benchmark
category: multimodal
modality: [vision, text, multimodal]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "Multi-task long-video understanding across 3,102 questions, including topic reasoning, needle QA, ego reasoning, plot QA, action ordering, anomaly recognition, and video summarization/captioning."
metrics:
  - name: "multiple-choice accuracy (M-Avg)"
    direction: higher
    notes: "Average accuracy across multiple-choice long-video tasks"
  - name: "generation score (G-Avg)"
    direction: higher
    notes: "Average score on open-ended sub-scene captioning and video summarization tasks"
  - name: "overall accuracy"
    direction: higher
    notes: "Average of the multiple-choice and generation task groups as reported by the benchmark"
protocol:
  dataset: "MLVU: 3,102 questions across long-video understanding tasks, split into a dev set of 2,593 questions and a test set of 509 questions"
  dataset_url: "https://huggingface.co/datasets/MLVU/MVLU"
  evaluation_setup: "Zero-shot video question answering. Run multiple-choice tasks with the official scripts and generation tasks (sub-scene captioning and video summarization) with their LLM-based evaluators. Report M-Avg, G-Avg, and the per-category breakdown. Record frame sampling or frame-count settings."
  version: "CVPR 2025; test annotations and two new test tasks (Tutorial QA and Sports QA) released March 2025"
leaderboards:
  - name: "MLVU repository and results"
    url: "https://github.com/JUNJIE99/MLVU"
    last_checked: "2026-12-26"
  - name: "MLVU paper (CVPR 2025)"
    url: "https://arxiv.org/abs/2406.04264"
    last_checked: "2026-12-26"
known_issues:
  - "Multiple-choice accuracy (M-Avg) and generation scores (G-Avg) use different evaluators and scales. The combined average hides which capability is weak."
  - "The dev and test sets differ in size and difficulty, and the 2025 test update added two tasks. Scores collected before and after that update are not strictly comparable."
  - "Long-video results depend heavily on frame sampling, frame budget, and how the video is segmented. Always report the frame-count and sampling policy."
  - "Video content and QA pairs are public; models trained on YouTube or similar sources may have seen parts of the videos, and test labels from the paper era may have leaked."
recommended_usage:
  - "Use MLVU when evaluating models on long videos that require reasoning beyond a few frames."
  - "Report M-Avg, G-Avg, and per-task results; include the frame sampling policy and model context limit."
  - "State whether you used the dev or test split and the benchmark release date."
  - "Pair with LongVideoBench and Video-MME for broader long-video coverage and with VBench when generation quality also matters."
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [longvideobench, video-mme, video-mmmu, mvbench]
enrichment_status: reviewed
enrichment_notes: "Verified 2026-12-26 against the MLVU GitHub README, Hugging Face dataset cards, CVPR 2025 paper, arXiv:2406.04264, and supplementary material. Checked dataset, code, and paper URLs; no hands-on run. Independent: Benchmark Almanac profile (https://www.benchmarkalmanac.com/benchmarks/mlvu)."
tags: [evaluation, multimodal, vision, benchmark]
---

## Overview

MLVU is a long-video understanding benchmark published at CVPR 2025. It contains 3,102 questions split into a 2,593-question dev set and a 509-question test set. The tasks cover holistic understanding (topic reasoning, anomaly recognition, video summarization), single-detail retrieval (needle QA, ego reasoning, plot QA), and multi-detail understanding (sub-scene captioning, action order, action count).

The benchmark is designed to evaluate models on videos that last minutes to hours, where a few sampled frames may not contain the evidence. It supports both multiple-choice scoring and open-ended generation tasks, and its evaluation code is integrated with LMMs-Eval and VLMEvalKit.

## What it Measures (and what it doesn’t)

Measures: long-video comprehension across perceptual, temporal, and narrative tasks; the ability to find details distributed across a video; and summarization or captioning of video segments.

Does not measure: video generation quality, audio understanding, or live-stream processing. It also does not measure real-time latency, even though frame sampling and context budget strongly affect the scores.

## Dataset & Protocol

- **Dataset:** 3,102 questions across long-video tasks; dev set 2,593 questions, test set 509 questions.
- **Dataset URL:** https://huggingface.co/datasets/MLVU/MVLU
- **Evaluation setup:** zero-shot on video plus question input. Multiple-choice tasks use the official scripts; generation tasks use the benchmark's captioning and summary evaluators. Report M-Avg, G-Avg, and per-task accuracy. Record frame sampling and frame budget.
- **Version:** CVPR 2025. The March 2025 update added ground truth for the test set and two test tasks, Tutorial QA and Sports QA.

## Metrics

- **multiple-choice accuracy (M-Avg):** higher is better; average accuracy across the multiple-choice video tasks.
- **generation score (G-Avg):** higher is better; average score for sub-scene captioning and video summarization.
- **per-task accuracy:** higher is better; scores for each task category, which show whether failures are in retrieval, reasoning, or generation.

## How to Run

The official repository includes multiple-choice and generation evaluation scripts. The test multiple-choice set is also supported by LMMs-Eval.

```bash
git clone https://github.com/JUNJIE99/MLVU
cd MLVU/evaluation
# Follow README.md and adapt multiple_choice_evaluation/choice_bench.py to your model.
python multiple_choice_evaluation/choice_bench.py
```

## Known Issues, Leakage & Gaming Risks

- **Metric split:** M-Avg (multiple choice) and G-Avg (generation) use different scoring methods. A combined average is not enough to describe long-video capability.
- **Version drift:** the 2025 test update added two tasks and released test labels. Results before and after that update are not strictly comparable.
- **Frame budget effects:** feeding more frames or longer clips changes accuracy and cost. A model that looks weak may simply have received fewer frames; a model that looks strong may have consumed a very large image budget.
- **Public video leakage:** long videos and QA pairs come from public sources. A model may have memorized content from pretraining; unusual per-video scores deserve manual review.

## How to Interpret Scores

- Read M-Avg and G-Avg separately, then check the per-task table for the capabilities that matter to your product.
- Always report the frame sampling method and count, video resolution, and context budget.
- Label dev or test split and the benchmark release date; do not compare pre-update and post-update test results without a note.
- Inspect failures in needle QA and plot QA to distinguish retrieval failures from temporal reasoning failures.

## Recommended Usage

- Use MLVU when evaluating long-video assistants, meeting recorders, lecture tools, or video search systems.
- Report M-Avg, G-Avg, per-task accuracy, and the frame-sampling configuration.
- Use the dev set for iteration and the test set for final comparisons, with the current release noted.
- Pair with [LongVideoBench](./longvideobench.md) and [Video-MME](./video-mme.md) for broader coverage.

## Related Benchmarks

- [LongVideoBench](./longvideobench.md) — long-video understanding and retrieval
- [Video-MME](./video-mme.md) — comprehensive video understanding evaluation
- [Video-MMMU](./video-mmmu.md) — expert-level video reasoning
- [MVBench](./mvbench.md) — temporal video understanding tasks

## Relation to the Arsenal

MLVU is the multi-task long-video benchmark in the multimodal set. It complements [LongVideoBench](./longvideobench.md) and [Video-MME](./video-mme.md) by covering summarization and captioning alongside multiple-choice questions. Use it when a model's context window and frame-sampling policy are part of the system design, not just the model choice.

## Resources

- [MLVU GitHub repository](https://github.com/JUNJIE99/MLVU)
- [MLVU evaluation README](https://github.com/JUNJIE99/MLVU/blob/main/evaluation/README.md)
- [Dev dataset on Hugging Face](https://huggingface.co/datasets/MLVU/MVLU)
- [Test dataset on Hugging Face](https://huggingface.co/datasets/MLVU/MLVU_Test)
- [MLVU paper (arXiv:2406.04264)](https://arxiv.org/abs/2406.04264)
