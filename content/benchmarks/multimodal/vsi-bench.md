---
id: vsi-bench
title: "VSI-Bench"
entry_type: benchmark
category: multimodal
modality: [text, vision]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "Visual-spatial intelligence from egocentric videos: object counting, relative distance and direction, route planning, and other spatial reasoning tasks over indoor scenes."
metrics:
  - name: "average accuracy"
    direction: higher
    notes: "Mean accuracy across the spatial question types"
  - name: "task-type accuracy"
    direction: higher
    notes: "Breakdown by configurational, measurement-estimation, and spatiotemporal tasks"
protocol:
  dataset: "VSI-Bench: more than 5,000 question-answer pairs derived from 288 egocentric indoor videos, covering eight tasks"
  dataset_url: "https://huggingface.co/datasets/nyu-visionx/VSI-Bench"
  evaluation_setup: "Give the model an egocentric video and a spatial question, collect its answer, and score it with the official evaluator using the benchmark's distance and direction tolerances. Report accuracy by task type."
  version: "CVPR 2025 release"
leaderboards:
  - name: "VSI-Bench paper results tables"
    url: "https://arxiv.org/abs/2412.14171"
    last_checked: '2026-12-25'
known_issues:
  - "Videos come from ScanNet, ScanNet++, and ARKitScenes, so indoor scene composition and geography are limited"
  - "Distance and angle questions have tolerance rules that matter for comparability"
  - "VSI-Bench-Debiased is a separate, manually debiased artifact, not a drop-in replacement for the original benchmark"
  - "The release does not maintain a live public leaderboard; paper tables and local evaluation are the main comparison paths"
recommended_usage:
  - "Use VSI-Bench to evaluate spatial reasoning in video-language models for robotics, AR, and scene understanding"
  - "Report task-type accuracy and the evaluator's tolerance settings; keep VSI-Bench and VSI-Bench-Debiased separate"
  - "Pair with a video retrieval benchmark when the task is finding facts rather than reasoning about space"
last_reviewed: '2026-12-25'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [video-mme, video-mmmu, mvbench, longvideobench]
enrichment_status: reviewed
enrichment_notes: "Verified against the VSI-Bench Hugging Face dataset card, the project page, the GitHub repository, and arXiv:2412.14171 on 2026-12-25. No hands-on run; the 288-video and 5,000-plus QA counts come from the paper and dataset card."
tags: [evaluation, multimodal, reasoning, benchmark]
---

## Overview

VSI-Bench measures visual-spatial intelligence from egocentric video. Models watch indoor videos and answer questions about object count, relative distance, relative direction, route planning, and other spatial relations.

The benchmark has more than 5,000 question-answer pairs from 288 videos sourced from ScanNet, ScanNet++, and ARKitScenes. It also introduced VSI-Bench-Debiased, a separate proof-of-concept subset that removes some non-visual shortcuts, but the dataset card warns that it is not a drop-in replacement for the original.

## What it Measures (and what it doesn’t)

Measures spatial memory, mental mapping, distance and direction estimation, and route reasoning from sequential visual observations.

Does not measure general video understanding, language reasoning, or action execution. It also does not cover outdoor scenes, dynamic moving objects, or many geographic settings beyond the source indoor datasets.

## Dataset & Protocol

- **Dataset:** 288 egocentric indoor videos and more than 5,000 QA pairs across eight tasks and three task types.
- **Dataset URL:** https://huggingface.co/datasets/nyu-visionx/VSI-Bench
- **Evaluation setup:** provide the video and question, collect an answer, and score with the official evaluator and tolerance rules. Report overall and task-type accuracy.
- **Version:** CVPR 2025 release.

## Metrics

- **average accuracy:** mean across tasks.
- **task-type accuracy:** configurational, measurement-estimation, and spatiotemporal breakdowns.

## How to Run

Clone the vision-x-nyu/thinking-in-space repository and load VSI-Bench from Hugging Face. The evaluator handles numeric tolerance for distance and direction answers.

```bash
git clone https://github.com/vision-x-nyu/thinking-in-space
cd thinking-in-space
# Follow the README to load nyu-visionx/VSI-Bench and run the official evaluator.
```

## Known Issues, Leakage & Gaming Risks

- Some questions have non-visual shortcuts, which prompted the separate Debiased subset.
- Source videos come from public 3D scene datasets and may be in training corpora.
- The evaluator's tolerance settings can change scores; use the official defaults when comparing runs.
- Small per-task subsets mean a few examples can move the average.

## How to Interpret Scores

Read the task-type breakdown and the tolerance configuration. A strong overall score with weak route planning may still be inadequate for navigation. Treat VSI-Bench-Debiased as a separate diagnostic and check whether papers report the original or debiased variant.

## Recommended Usage

Use VSI-Bench for spatial-reasoning and embodied-video model evaluation. Pair it with MVBench for temporal understanding and LongVideoBench for long-video retrieval. For robotics, add task-specific simulation benchmarks.

## Related Benchmarks

- [Video-MME](../multimodal/video-mme.md) — general video multimodal evaluation
- [Video-MMMU](../multimodal/video-mmmu.md) — lecture-video knowledge acquisition
- [MVBench](../multimodal/mvbench.md) — temporal video understanding
- [LongVideoBench](../multimodal/longvideobench.md) — long-context video QA

## Relation to the Arsenal

VSI-Bench is the spatial-video benchmark in the catalog. It complements multimodal projects, robotics and AR applications, and tips about spatial memory and temporal context.

## Resources

- [VSI-Bench dataset (Hugging Face)](https://huggingface.co/datasets/nyu-visionx/VSI-Bench)
- [Thinking in Space project page](https://vision-x-nyu.github.io/thinking-in-space.github.io/)
- [GitHub repository](https://github.com/vision-x-nyu/thinking-in-space)
- [Paper](https://arxiv.org/abs/2412.14171)
- [VSI-Bench-Debiased dataset card](https://huggingface.co/datasets/nyu-visionx/VSI-Bench)
