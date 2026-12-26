---
id: tempcompass
title: "TempCompass"
entry_type: benchmark
category: multimodal
modality: [vision, text, multimodal]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "Temporal perception of video LLMs across five temporal aspects (action, speed, direction, order, attribute change) and four task formats, using conflicting videos that share static content."
metrics:
  - name: "accuracy"
    direction: higher
    notes: "Per-task accuracy on multiple-choice, yes/no, and caption matching questions"
  - name: "captioning score"
    direction: higher
    notes: "LLM-based evaluation score for generated captions"
  - name: "dimension average"
    direction: higher
    notes: "Average across temporal aspects and task types"
protocol:
  dataset: "TempCompass: 410 videos and 500 meta-information annotations covering five temporal aspects and four task formats"
  dataset_url: "https://huggingface.co/datasets/lmms-lab/TempCompass"
  evaluation_setup: "Zero-shot video question answering. Use the official scripts for multiple-choice QA, yes/no QA, caption matching, and caption generation. Conflicting videos share static content but differ in one temporal aspect; report per-task and per-temporal-dimension scores."
  version: "ACL 2024 Findings release; test split only"
leaderboards:
  - name: "TempCompass leaderboard (Hugging Face Space)"
    url: "https://huggingface.co/spaces/lyx97/TempCompass"
    last_checked: "2026-12-26"
  - name: "TempCompass ACL 2024 Findings paper"
    url: "https://aclanthology.org/2024.findings-acl.517/"
    last_checked: "2026-12-26"
known_issues:
  - "The benchmark uses conflicting video pairs that share static content but differ in one temporal aspect. A model that relies on single frames or language priors gets near-random results, which is the point, but also means scores are low and differ sharply by dimension."
  - "Caption generation is graded by an LLM-based evaluator, adding judge-model variance; compare runs with the same evaluator setup."
  - "The dataset has 410 videos and a single test split. Sub-dimension scores are small-sample estimates and should not be overinterpreted."
  - "Processed videos are distributed separately from the Hugging Face annotations, and video frame sampling affects temporal perception; document the preprocessing."
recommended_usage:
  - "Use TempCompass when evaluating temporal perception, not just object recognition, in video-language models."
  - "Report scores for each temporal dimension and task format; do not collapse to one number when diagnosing failures."
  - "Pin the evaluator and judge model for captioning; keep frame-sampling settings fixed across models."
  - "Pair with MVBench, Video-MME, and LongVideoBench for a broader video understanding profile."
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [mvbench, video-mme, longvideobench, video-mmmu]
enrichment_status: reviewed
enrichment_notes: "Verified 2026-12-26 against the TempCompass project page, GitHub README, Hugging Face dataset card and leaderboard Space, ACL 2024 Findings paper, and arXiv:2403.00476. Checked dataset, leaderboard, code, and paper URLs; no hands-on run. Independent: Benchmark Almanac profile (https://www.benchmarkalmanac.com/benchmarks/tempcompass)."
tags: [evaluation, multimodal, vision, benchmark]
---

## Overview

TempCompass is a video-language benchmark focused on temporal perception, published at ACL 2024 Findings. It contains 410 videos and 500 pieces of meta-information annotations across nine content categories and five temporal aspects: action, speed, direction, order, and attribute change.

Its main design feature is the use of conflicting videos. Each pair shares the same static content but differs in one temporal detail, which prevents a model from answering by looking at a single frame or relying on language priors. The benchmark includes four task formats: multiple-choice QA, yes/no QA, caption matching, and caption generation.

## What it Measures (and what it doesn’t)

Measures: whether a video model perceives motion, speed, direction, event order, and attribute changes over time; whether it can compare a caption with the actual temporal content; and whether it can describe temporal events in its own words.

Does not measure: long-video narrative reasoning, audio understanding, spatial navigation, or video generation quality. It also does not measure general video knowledge or open-domain QA beyond what the curated clips contain.

## Dataset & Protocol

- **Dataset:** 410 videos, 500 meta-information annotations, five temporal aspects, and four task formats (multiple choice, yes/no, caption matching, caption generation).
- **Dataset URL:** https://huggingface.co/datasets/lmms-lab/TempCompass
- **Evaluation setup:** zero-shot. Run the official task-specific scripts; for caption generation, use the official LLM-based evaluator. Report per-task and per-temporal-dimension scores, and state the video frame sampling policy.
- **Version:** ACL 2024 Findings release; test split.

## Metrics

- **accuracy:** higher is better; correctness on multiple-choice, yes/no, and caption-matching tasks.
- **captioning score:** higher is better; LLM-based quality score for generated captions.
- **dimension average:** higher is better; aggregated score by temporal aspect, used to compare models across speed, direction, order, and other dimensions.

## How to Run

The official repository provides the evaluation prompts, scripts, and video preparation instructions. All processed videos are distributed separately from the annotations.

```bash
git clone https://github.com/llyx97/TempCompass.git
cd TempCompass
pip install -r requirements.txt
# Follow README.md to download the videos and run the task-specific evaluation scripts.
```

## Known Issues, Leakage & Gaming Risks

- **Conflicting pairs:** the test is explicitly hard for models that rely on static frames or language priors. Low absolute scores are expected; report per-dimension results rather than treating the average as a general video score.
- **LLM-based caption scoring:** the captioning task depends on a judge model and prompt. Changing the judge can change scores, so record the evaluator configuration.
- **Small single split:** 410 videos limit the precision of sub-dimension estimates. Treat small ranking gaps as noise and inspect examples.
- **Frame sampling and video availability:** temporal perception depends on how many frames the model sees. Report frame count and sampling rate; also verify that the processed videos are downloaded and matched to annotations.

## How to Interpret Scores

- Read the five temporal dimensions separately. A model can be strong on action recognition and weak on direction or event order.
- Compare only runs with the same task prompts, frame sampling, and captioning evaluator.
- Treat multiple-choice, yes/no, caption matching, and caption generation as separate capabilities; do not assume they move together.
- Inspect paired conflicting videos to see whether the model is actually using temporal information.

## Recommended Usage

- Use TempCompass to diagnose temporal perception failures in video-language models.
- Report accuracy for the structured tasks and the captioning score separately, along with frame-sampling settings.
- Pair with [MVBench](./mvbench.md), [Video-MME](./video-mme.md), and [LongVideoBench](./longvideobench.md) for broader video evaluation.
- Add the failing temporal dimension to your internal regression suite after selecting a model.

## Related Benchmarks

- [MVBench](./mvbench.md) — multi-task temporal video understanding benchmark
- [Video-MME](./video-mme.md) — comprehensive video understanding evaluation
- [LongVideoBench](./longvideobench.md) — long-video understanding and retrieval
- [Video-MMMU](./video-mmmu.md) — expert-level video reasoning and knowledge

## Relation to the Arsenal

TempCompass is the temporal-perception benchmark in the multimodal set. It complements broader video benchmarks by isolating motion, direction, speed, order, and attribute changes. Use it when a model must understand actions and event sequences, not just recognize objects in frames.

## Resources

- [TempCompass project page](https://llyx97.github.io/tempcompass/)
- [TempCompass GitHub repository](https://github.com/llyx97/TempCompass)
- [Dataset on Hugging Face](https://huggingface.co/datasets/lmms-lab/TempCompass)
- [TempCompass leaderboard](https://huggingface.co/spaces/lyx97/TempCompass)
- [TempCompass paper (ACL 2024 Findings)](https://aclanthology.org/2024.findings-acl.517/)
- [Paper on arXiv (2403.00476)](https://arxiv.org/abs/2403.00476)
