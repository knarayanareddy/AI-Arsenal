---
id: video-mmmu
title: "Video-MMMU"
entry_type: benchmark
category: multimodal
modality: [text, vision]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "Knowledge acquisition from educational videos: can a multimodal model perceive, comprehend, and apply ideas taught in multi-discipline lecture videos?"
metrics:
  - name: "overall accuracy"
    direction: higher
    notes: "Average accuracy across the 900 question-answer pairs"
  - name: "knowledge gain (Δknowledge)"
    direction: higher
    notes: "Improvement after watching the relevant video compared with a no-video baseline"
protocol:
  dataset: "Video-MMMU: 300 lecture-style videos across 6 disciplines and 30 subjects, with 900 question-answer pairs at perception, comprehension, and adaptation stages"
  dataset_url: "https://huggingface.co/datasets/lmms-lab/VideoMMMU"
  evaluation_setup: "Give the model the video and stage-aligned questions; score perception, comprehension, and adaptation accuracy and compute knowledge gain relative to a baseline without the video. Report each stage separately."
  version: "ACL 2026 release; dataset access on Hugging Face requires accepting terms"
leaderboards:
  - name: "Video-MMMU leaderboard"
    url: "https://videommmu.github.io/"
    last_checked: '2026-12-25'
known_issues:
  - "The corpus is lecture-style educational video; results do not necessarily transfer to short-form, surveillance, or entertainment video"
  - "Dataset access requires accepting Hugging Face terms, and the videos themselves may be hosted externally"
  - "The knowledge-gain metric depends on the chosen no-video baseline and question design"
  - "With 300 videos and 900 questions, per-discipline slices are small and sensitive to individual examples"
recommended_usage:
  - "Use Video-MMMU to evaluate whether a multimodal model can learn from long instructional videos rather than just describe frames"
  - "Report overall, perception, comprehension, adaptation, and knowledge-gain scores with the baseline protocol"
  - "Inspect whether failures come from missed visual content, weak reasoning, or inability to use the video context"
last_reviewed: '2026-12-25'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [video-mme, longvideobench, mvbench, mmmu-pro]
enrichment_status: reviewed
enrichment_notes: "Verified against videommmu.github.io, the VideoMMMU Hugging Face dataset, the EvolvingLMMs-Lab repository, and arXiv:2501.13826 on 2026-12-25. No hands-on run; counts and stages come from the project page and paper."
tags: [evaluation, multimodal, benchmark]
---

## Overview

Video-MMMU tests whether a multimodal model can learn from educational videos. It contains 300 lecture-style videos from six disciplines and 30 subjects, with 900 human-annotated questions split into perception, comprehension, and adaptation stages.

The benchmark's knowledge-gain metric compares performance with and without the relevant video. That makes it a test of video-based learning rather than only frame recognition or caption matching.

## What it Measures (and what it doesn’t)

Measures visual and audio-visual comprehension of lecture content, understanding of concepts, and application to new scenarios. The knowledge-gain metric captures the value of the video relative to a baseline.

Does not measure open-ended tutoring quality, long-form video summarization, or real-time lecture interaction. It also does not cover all video genres, since the corpus is deliberately educational.

## Dataset & Protocol

- **Dataset:** 300 lecture videos, 6 disciplines, 30 subjects, 900 QA pairs at perception, comprehension, and adaptation stages.
- **Dataset URL:** https://huggingface.co/datasets/lmms-lab/VideoMMMU
- **Evaluation setup:** run the model with the video and questions, score each stage, and compute Δknowledge against the declared no-video baseline. Report stage-level and overall accuracy.
- **Version:** ACL 2026 release.

## Metrics

- **overall accuracy:** mean score across the 900 questions.
- **knowledge gain:** improvement attributable to the video context.
- **stage scores:** perception, comprehension, and adaptation.

## How to Run

Load the dataset from Hugging Face after accepting its terms, and use a multimodal evaluation harness that supports video input. The VideoMMMU repository has inference and judging instructions.

```bash
git clone https://github.com/EvolvingLMMs-Lab/VideoMMMU
cd VideoMMMU
# Follow the README for video loading, prompts, and leaderboard submission.
```

## Known Issues, Leakage & Gaming Risks

- Video frames and questions may appear in training data; public tasks are vulnerable to memorization.
- Sampling strategy (frames per second, resolution, audio inclusion) strongly affects what the model can learn from the video.
- The knowledge-gain baseline can be chosen in more than one way; report the protocol.
- External video hosting and dataset terms can limit reproducibility.

## How to Interpret Scores

Read the stage breakdown and knowledge-gain score together. A model that scores well on perception but poorly on adaptation may see the video without understanding the concept. Check frame/audio settings before comparing numbers, and inspect a few failures for transcription or visual-read errors.

## Recommended Usage

Use Video-MMMU when evaluating multimodal models for education, training, or long-form instructional content. Pair it with Video-MME for general video understanding and LongVideoBench for long-context video retrieval. For frame-level perception, add a temporal video benchmark.

## Related Benchmarks

- [Video-MME](../multimodal/video-mme.md) — general video multimodal evaluation
- [LongVideoBench](../multimodal/longvideobench.md) — long-context video QA
- [MVBench](../multimodal/mvbench.md) — temporal video understanding
- [MMMU-Pro](../multimodal/mmmu-pro.md) — multimodal academic reasoning

## Relation to the Arsenal

Video-MMMU is the video-learning benchmark in the catalog. It complements multimodal and video-generation projects, evaluation tips, and guidance on frame sampling and video context.

## Resources

- [Video-MMMU website and leaderboard](https://videommmu.github.io/)
- [Dataset (Hugging Face)](https://huggingface.co/datasets/lmms-lab/VideoMMMU)
- [GitHub repository](https://github.com/EvolvingLMMs-Lab/VideoMMMU)
- [Paper](https://arxiv.org/abs/2501.13826)
