---
id: muirbench
title: "MuirBench"
entry_type: benchmark
category: multimodal
modality: [vision, text, multimodal]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "Robust multi-image understanding across 12 tasks, using 2,600 multiple-choice questions over 11,264 images, with paired standard and unanswerable variants."
metrics:
  - name: "accuracy"
    direction: higher
    notes: "Multiple-choice accuracy over standard and unanswerable paired questions"
  - name: "unanswerable accuracy"
    direction: higher
    notes: "Accuracy on the unanswerable variant of each pair; exposes prior-driven guessing"
protocol:
  dataset: "MuirBench: 11,264 images and 2,600 multiple-choice questions across 12 multi-image tasks and 10 image-relation categories"
  dataset_url: "https://huggingface.co/datasets/MUIRBENCH/MUIRBENCH"
  evaluation_setup: "Zero-shot multi-image multiple choice. Each standard instance is paired with a minimally different unanswerable variant; models see multiple images (2-9 per example) and select an option. Use the official preprocessing and postprocessing utilities to build prompts and parse answers, then score accuracy on both variants."
  version: "ICLR 2025 release; evaluation utilities released September 2024"
leaderboards:
  - name: "MuirBench project page and results"
    url: "https://muirbench.github.io/"
    last_checked: "2026-12-26"
  - name: "MuirBench paper results"
    url: "https://arxiv.org/abs/2406.09411"
    last_checked: "2026-12-26"
known_issues:
  - "The paired unanswerable variants are designed to look almost identical to answerable questions, so a model can score well on standard items and still fail robustness; report both variants."
  - "Examples contain multiple images (typically 2-9). Models and harnesses built for single-image input may truncate or merge images, changing the result."
  - "The official prompt preprocessing and postprocessing scripts are part of the protocol; different option ordering or answer parsing can shift accuracy."
  - "The benchmark is public and released questions can leak into training data; inspect unanswerable errors and compare with later held-out evaluations."
recommended_usage:
  - "Use MuirBench when your application needs a model to compare, order, or jointly reason over several images in one prompt."
  - "Report standard accuracy and unanswerable accuracy separately; the gap is the robustness signal."
  - "Use the official preprocessing and postprocessing code, and record how many images fit inside the model's context."
  - "Pair with single-image benchmarks such as MMMU or MMBench to see whether multi-image ability is the bottleneck."
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [mmbench, mmstar, mmmu, mme]
enrichment_status: reviewed
enrichment_notes: "Verified 2026-12-26 against the MuirBench project page, GitHub README, Hugging Face dataset card, arXiv:2406.09411, and ICLR 2025 paper. Checked dataset, leaderboard, and code URLs; no hands-on run. Independent: Benchmark Almanac profile (https://www.benchmarkalmanac.com/benchmarks/muirbench)."
tags: [evaluation, multimodal, vision, reasoning, benchmark]
---

## Overview

MuirBench is a multi-image understanding benchmark from USC, UPenn, Microsoft Research, and collaborators, published at ICLR 2025. It contains 11,264 images and 2,600 multiple-choice questions across 12 tasks, including scene understanding, ordering, diagram understanding, visual retrieval, and geographic reasoning.

Its distinguishing design is the paired question format. Each standard instance has an unanswerable counterpart with minimal semantic differences, so a model cannot rely only on language priors or the first image. The benchmark therefore measures both whether a model can compare multiple images and whether it recognizes when the images do not support an answer.

## What it Measures (and what it doesn’t)

Measures: multi-image relation understanding across 10 relation categories, including multiview, temporal, narrative, and complementary relations; robustness to unanswerable variants; and the ability to ground an answer across several images.

Does not measure: video understanding, audio, open-ended generation quality, or tool use. It also does not measure production latency or long-context behavior beyond the number of images that fit in the model's context.

## Dataset & Protocol

- **Dataset:** 11,264 images and 2,600 multiple-choice questions across 12 multi-image tasks.
- **Dataset URL:** https://huggingface.co/datasets/MUIRBENCH/MUIRBENCH
- **Evaluation setup:** zero-shot multiple choice over 2-9 images per example. Pair each standard question with its unanswerable counterpart, use the official prompt preprocessing and answer postprocessing utilities, and report accuracy separately for standard and unanswerable variants.
- **Version:** ICLR 2025; preprocessing and postprocessing code released September 2024.

## Metrics

- **accuracy:** higher is better; percentage of correctly answered multiple-choice questions over the full set.
- **unanswerable accuracy:** higher is better; accuracy on the paired unanswerable variants, which reveals whether the model guesses from prior or single-image cues.
- **per-task and per-relation accuracy:** higher is better; breakdowns over the 12 tasks and 10 image-relation categories.

## How to Run

The official repository includes prompt preprocessing and prediction postprocessing code. The dataset is hosted on Hugging Face and is also available through LMMs-Eval.

```bash
git clone https://github.com/muirbench/MuirBench
cd MuirBench
# Follow the README to run eval/utils/preprocess.py, evaluate your model, and postprocess predictions.
```

## Known Issues, Leakage & Gaming Risks

- **Paired variants change the task:** a high overall score can hide poor unanswerable accuracy. Evaluate each pair together and report both sides.
- **Image count and downsampling:** each example contains several images. Resizing all images differently, dropping images, or merging them into one canvas can make results incomparable.
- **Prompt and parsing sensitivity:** option ordering is varied across examples, and the official scripts handle prompt formatting and extraction. Ad-hoc templates may change the measured accuracy.
- **Contamination:** questions and images are public. Models trained on web data may have seen some examples; check per-task outliers and keep a private internal set for deployment decisions.

## How to Interpret Scores

- Read standard and unanswerable accuracy together. A large gap means the model answers well when an answer exists but cannot reject unsupported questions.
- Compare models only with the same prompt preprocessing, image limits, and answer parser.
- Use the task and relation breakdowns to see whether failures cluster in ordering, retrieval, or geographic tasks.
- Treat small overall gaps as noise until you inspect paired examples and confidence intervals.

## Recommended Usage

- Use MuirBench for assistants that must compare product images, screenshots, diagrams, or multiple pages in one request.
- Report overall accuracy, unanswerable accuracy, and the per-task breakdown.
- Include the image-count limit and resolution settings for each model.
- Pair with [MMMU](./mmmu.md) for expert single-image knowledge and [MMBench](./mmbench.md) for broad multimodal coverage.

## Related Benchmarks

- [MMBench](./mmbench.md) — broad multimodal multiple-choice benchmark
- [MMStar](./mmstar.md) — vision-critical multimodal evaluation
- [MMMU](./mmmu.md) — college-level multimodal reasoning benchmark
- [MME](./mme.md) — lightweight perception and cognition sanity check

## Relation to the Arsenal

MuirBench is the multi-image reasoning and robustness benchmark in the multimodal set. It complements single-image benchmarks where a model can answer from one frame or from text alone. Use it when agents, research tools, or evaluation harnesses must reconcile evidence across several images before answering.

## Resources

- [MuirBench project page](https://muirbench.github.io/)
- [MuirBench GitHub repository](https://github.com/muirbench/MuirBench)
- [Dataset on Hugging Face](https://huggingface.co/datasets/MUIRBENCH/MUIRBENCH)
- [MuirBench paper (arXiv:2406.09411)](https://arxiv.org/abs/2406.09411)
- [ICLR 2025 paper abstract](https://proceedings.iclr.cc/paper_files/paper/2025/hash/9cf6139382f98623d08cc595622f3fb1-Abstract-Conference.html)
