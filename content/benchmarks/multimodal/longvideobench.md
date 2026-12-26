---
id: longvideobench
title: "LongVideoBench"
entry_type: benchmark
category: multimodal
modality: [text, vision]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "Long-context interleaved video-language understanding, especially retrieving and reasoning over specific moments in videos up to an hour long."
metrics:
  - name: "accuracy"
    direction: higher
    notes: "Multiple-choice accuracy on the test split, with duration buckets reported"
  - name: "duration breakdown"
    direction: higher
    notes: "Scores by video length, from 8 seconds to 3600 seconds, exposing long-context degradation"
protocol:
  dataset: "LongVideoBench: 3,763 web videos with subtitles and 6,678 human-annotated multiple-choice questions across 17 categories"
  dataset_url: "https://huggingface.co/datasets/longvideobench/LongVideoBench"
  evaluation_setup: "Give the model a video with subtitles and a referring-reasoning question; it selects one of five options. Report overall accuracy and duration-bucket results; test predictions are submitted to the Hugging Face leaderboard."
  version: "NeurIPS 2024 Datasets and Benchmarks release"
leaderboards:
  - name: "LongVideoBench leaderboard"
    url: "https://huggingface.co/spaces/longvideobench/LongVideoBench"
    last_checked: '2026-12-25'
known_issues:
  - "Scores depend strongly on the number and sampling of frames; report frames-per-video and resolution"
  - "Videos are web-collected and may be removed or region-blocked, affecting reproducibility"
  - "The leaderboard has not been continuously refreshed in every category; check submission dates"
  - "The benchmark targets referring reasoning over long video, not full-length video understanding or video agents"
recommended_usage:
  - "Use LongVideoBench to compare long-context video models on retrieval and reasoning over specific moments"
  - "Report accuracy with duration buckets, frame sampling, and subtitle/audio settings"
  - "Pair with Video-MME for general video understanding and Video-MMMU for instructional video learning"
last_reviewed: '2026-12-25'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [video-mme, video-mmmu, mvbench]
enrichment_status: reviewed
enrichment_notes: "Verified against longvideobench.github.io, the Hugging Face dataset and leaderboard, the GitHub repository, and arXiv:2407.15754 on 2026-12-25. No hands-on run; counts come from the paper and dataset card."
tags: [evaluation, multimodal, benchmark]
---

## Overview

LongVideoBench evaluates video-language models on long videos with interleaved subtitles. The benchmark focuses on referring reasoning: the question names a specific context or moment, and the model must retrieve the relevant visual or subtitle evidence before answering.

It has 3,763 web-collected videos and 6,678 human-annotated multiple-choice questions across 17 categories. Video lengths range from seconds to an hour, and the benchmark reports duration buckets so long-context degradation is visible.

## What it Measures (and what it doesn’t)

Measures long-video retrieval, temporal grounding, and reasoning across visual and subtitle streams.

Does not measure open-ended video summarization, streaming response latency, or action execution. It also does not remove the effect of frame sampling, resolution, and audio use, which are critical for any video model.

## Dataset & Protocol

- **Dataset:** 3,763 videos with subtitles and 6,678 multiple-choice questions across 17 categories and five duration buckets.
- **Dataset URL:** https://huggingface.co/datasets/longvideobench/LongVideoBench
- **Evaluation setup:** provide the video, subtitles, and question; collect the selected option; report overall and duration-bucket accuracy. Submit test predictions to the Hugging Face leaderboard.
- **Version:** NeurIPS 2024 release.

## Metrics

- **accuracy:** multiple-choice accuracy on the test split.
- **duration-bucket accuracy:** 8–15s, 15–60s, 180–600s, and 900–3600s slices.

## How to Run

Download videos with the Hugging Face CLI and use the official dataloader and evaluation scripts from the LongVideoBench repository.

```bash
git clone https://github.com/longvideobench/LongVideoBench
cd LongVideoBench
# Follow the README to download videos and run evaluation; submit to the HF leaderboard.
```

## Known Issues, Leakage & Gaming Risks

- Frame count and resolution are dominant confounders; more frames can improve scores even without better reasoning.
- Web videos can become unavailable or change, which makes reruns difficult.
- Multiple-choice questions can be partially solved from subtitles alone for some categories.
- The benchmark is static; newer videos and tasks are not added continuously.

## How to Interpret Scores

Compare models at the same frame budget and resolution. Read the duration table: a strong short-video score with weak 15–60 minute accuracy means the model does not handle long context well. Check whether subtitles were included and inspected, because subtitle-only baselines can be competitive on some slices.

## Recommended Usage

Use LongVideoBench to select models for long-video search, meeting review, or video question answering. Pair it with Video-MME for broad video coverage and Video-MMMU for educational knowledge acquisition. For temporal action understanding, add MVBench.

## Related Benchmarks

- [Video-MME](../multimodal/video-mme.md) — general video multimodal evaluation
- [Video-MMMU](../multimodal/video-mmmu.md) — knowledge acquisition from lecture videos
- [MVBench](../multimodal/mvbench.md) — temporal video understanding tasks

## Relation to the Arsenal

LongVideoBench is the long-context video benchmark in the catalog. It complements video model projects, multimodal retrieval tips, and evaluation guidance on frame budgets and duration breakdowns.

## Resources

- [LongVideoBench website](https://longvideobench.github.io/)
- [Leaderboard (Hugging Face)](https://huggingface.co/spaces/longvideobench/LongVideoBench)
- [Dataset (Hugging Face)](https://huggingface.co/datasets/longvideobench/LongVideoBench)
- [GitHub repository](https://github.com/longvideobench/LongVideoBench)
- [Paper](https://arxiv.org/abs/2407.15754)
