---
id: mvbench
title: "MVBench"
entry_type: benchmark
category: multimodal
modality: [text, vision]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "Temporal video understanding through 20 tasks that cannot be solved from a single frame, covering action sequences, object interactions, scene transitions, and temporal reasoning."
metrics:
  - name: "accuracy"
    direction: higher
    notes: "Multiple-choice accuracy averaged across the 20 temporal tasks"
  - name: "per-task accuracy"
    direction: higher
    notes: "Task-level breakdown reveals whether a model handles ordering, counting, or interaction changes"
protocol:
  dataset: "MVBench: about 4,000 multiple-choice video QA instances across 20 temporal tasks, generated from public video annotations"
  dataset_url: "https://huggingface.co/datasets/OpenGVLab/MVBench"
  evaluation_setup: "Ask the model each multiple-choice video question and score against the ground-truth label. Report overall and task-level accuracy; note that some NTU RGB+D videos must be downloaded separately under their own licence."
  version: "CVPR 2024 release"
leaderboards:
  - name: "MVBench standings (dataset card)"
    url: "https://huggingface.co/datasets/OpenGVLab/MVBench"
    last_checked: '2026-12-25'
known_issues:
  - "There is no maintained online leaderboard; the dataset card points to standings as an image, which can age quickly"
  - "320 NTU RGB+D videos must be downloaded manually from the original source under a separate licence"
  - "Questions are generated from public annotations, so task templates and dataset bias shape the scores"
  - "A single-frame or text-only model can sometimes exploit question priors; per-task inspection is needed"
recommended_usage:
  - "Use MVBench to test temporal video understanding rather than static frame recognition"
  - "Report per-task accuracy and the frame-sampling configuration; note how the NTU RGB+D videos were obtained"
  - "Pair with Video-MME for general video tasks and LongVideoBench for long-context retrieval"
last_reviewed: '2026-12-25'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [video-mme, longvideobench, video-mmmu, seed-bench]
enrichment_status: reviewed
enrichment_notes: "Verified against the OpenGVLab/MVBench Hugging Face dataset card, the CVPR 2024 paper metadata, and arXiv:2311.17005 on 2026-12-25. No hands-on run; about-4,000 instances and 20 tasks come from the dataset card and paper."
tags: [evaluation, multimodal, reasoning, benchmark]
---

## Overview

MVBench targets temporal understanding in video-language models. Its 20 tasks are built from a static-to-dynamic transformation of existing video annotations, creating questions that require information from multiple frames rather than a single still image.

The benchmark covers about 4,000 multiple-choice instances. Tasks include action sequence understanding, object interaction changes, scene transitions, and temporal grounding, making it a useful diagnostic for models that look good on image benchmarks but weak on video.

## What it Measures (and what it doesn’t)

Measures temporal reasoning over video frames and events, including order, change, counting, and interaction.

Does not measure long-video retrieval beyond short clips, open-ended captioning, or video generation. It also does not provide a live, maintained leaderboard, so it is better for local comparison than for tracking the public frontier.

## Dataset & Protocol

- **Dataset:** about 4,000 multiple-choice video QA instances across 20 temporal tasks.
- **Dataset URL:** https://huggingface.co/datasets/OpenGVLab/MVBench
- **Evaluation setup:** run the model on each video question, collect the selected option, and score accuracy overall and per task. Some videos require separate manual download from NTU RGB+D.
- **Version:** CVPR 2024 release.

## Metrics

- **accuracy:** mean multiple-choice accuracy across tasks.
- **per-task accuracy:** breakdown across the 20 temporal tasks.

## How to Run

Load MVBench from Hugging Face and follow the GitHub instructions for video download and evaluation. Check the NTU RGB+D licence before using those videos.

```bash
git clone https://github.com/OpenGVLab/Ask-Anything
# See video_chat2/mvbench.ipynb and the MVBench dataset card for data setup and evaluation.
```

## Known Issues, Leakage & Gaming Risks

- Public source videos and annotation-derived questions may be in training data.
- The manual NTU RGB+D download creates a reproducibility gap if teams cannot obtain the videos.
- Frame sampling and clip cropping choices can change what temporal evidence the model sees.
- The dataset-card standings image is not a live leaderboard; compare runs on your own fixed harness.

## How to Interpret Scores

Read the per-task table and inspect which temporal skills fail. A model that scores well overall but fails on order or interaction tasks may be relying on single-frame cues. Report frame sampling, clip length, and which video sources were used.

## Recommended Usage

Use MVBench for local video-model regression tests and temporal diagnostics. Pair it with Video-MME for broader video evaluation and LongVideoBench for long-context retrieval. For educational video learning, use Video-MMMU.

## Related Benchmarks

- [Video-MME](../multimodal/video-mme.md) — general video multimodal evaluation
- [LongVideoBench](../multimodal/longvideobench.md) — long-context video QA
- [Video-MMMU](../multimodal/video-mmmu.md) — lecture-video knowledge acquisition
- [SEED-Bench](../multimodal/seed-bench.md) — multimodal comprehension and generation

## Relation to the Arsenal

MVBench is the temporal-video diagnostic in the catalog. It complements video understanding projects, evaluation tips, and guidance on frame sampling and dataset licensing.

## Resources

- [Dataset (Hugging Face)](https://huggingface.co/datasets/OpenGVLab/MVBench)
- [Paper](https://arxiv.org/abs/2311.17005)
- [Evaluation notebook](https://github.com/OpenGVLab/Ask-Anything/blob/main/video_chat2/mvbench.ipynb)
