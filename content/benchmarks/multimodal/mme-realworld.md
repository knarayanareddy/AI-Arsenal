---
id: mme-realworld
title: "MME-RealWorld"
entry_type: benchmark
category: multimodal
modality: [vision, text, multimodal]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "High-resolution, manually annotated multimodal perception and reasoning across real-world scenarios, measured by accuracy over 43 subtasks and five scenarios."
metrics:
  - name: "accuracy"
    direction: higher
    notes: "Per-subtask and overall answer accuracy on high-resolution images"
  - name: "scenario score"
    direction: higher
    notes: "Breakdown across Monitoring, OCR with Complex Context, Diagram and Table, Autonomous Driving, and Remote Sensing"
protocol:
  dataset: "MME-RealWorld: 13,366 high-resolution images and 29,429 manually annotated QA pairs across 43 subtasks and five real-world scenarios"
  dataset_url: "https://huggingface.co/datasets/yifanzhang114/MME-RealWorld"
  evaluation_setup: "Zero-shot multimodal question answering. Provide the high-resolution image and the benchmark question with its answer choices or instruction; extract the answer with the official evaluation scripts. Report the overall score and the per-scenario breakdown separately."
  version: "ICLR 2025 release; Chinese variant and Lite split exist separately"
leaderboards:
  - name: "MME-RealWorld leaderboard"
    url: "https://mme-realworld.github.io/home_page.html#leaderboard"
    last_checked: "2026-12-26"
  - name: "MME-RealWorld paper results"
    url: "https://arxiv.org/abs/2408.13257"
    last_checked: "2026-12-26"
known_issues:
  - "Image resolution and tiling policy dominate results: downscaling screenshots, diagrams, or remote-sensing images removes the evidence needed to answer."
  - "The five scenarios have very different difficulty and annotation profiles, so one aggregate score can hide a collapse in remote sensing, diagram, or OCR subtasks."
  - "MME-RealWorld-Lite is a faster subset and is not score-comparable with the full benchmark; do not mix them in one table."
  - "Most public questions are deliberately difficult for humans too; use per-subtask failures to diagnose perception limits rather than treating the score as a general ability index."
recommended_usage:
  - "Use MME-RealWorld when you need a hard test of high-resolution visual perception and instruction following in realistic settings."
  - "Pin the image preprocessing and resolution policy; record the model's maximum input resolution and any tiling configuration."
  - "Report all five scenario scores and the 43-subtask breakdown alongside the average."
  - "Use the Lite split for iteration, then run the full set for final comparisons."
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [mme, mmmu, mmmu-pro, chartqa]
enrichment_status: reviewed
enrichment_notes: "Verified 2026-12-26 against the MME-RealWorld GitHub repository, project page, Hugging Face dataset card, arXiv:2408.13257, and ICLR 2025 paper. Dataset and leaderboard URLs returned HTTP 200; no hands-on run. Independent: Benchmark Almanac profile (https://www.benchmarkalmanac.com/benchmarks/mme-realworld)."
tags: [evaluation, multimodal, vision, benchmark]
---

## Overview

MME-RealWorld is a large manually annotated multimodal benchmark built for high-resolution real-world images. It contains 13,366 images, with an average resolution of about 2,000 × 1,500 pixels, and 29,429 question-answer pairs across 43 subtasks. The five scenarios are monitoring, OCR with complex context, diagram and table understanding, autonomous driving, and remote sensing.

The benchmark was released at ICLR 2025 to address a common problem in multimodal evaluation: many benchmarks use small images or model-generated questions. MME-RealWorld instead asks annotators to write difficult questions over detailed images, including questions that humans also find hard.

## What it Measures (and what it doesn’t)

Measures: fine-grained perception and reasoning when the answer depends on small visual details, dense text, tables, diagrams, or scene layout; also measures whether the model follows a question format and reports uncertainty poorly.

Does not measure: video or audio understanding, general conversational quality, or tool use. It does not fully isolate perception from knowledge, because some diagram and remote-sensing questions require domain knowledge.

## Dataset & Protocol

- **Dataset:** 13,366 high-resolution images and 29,429 manually annotated question-answer pairs.
- **Dataset URL:** https://huggingface.co/datasets/yifanzhang114/MME-RealWorld
- **Evaluation setup:** zero-shot answering on each question and image; parse answers with the official evaluation scripts; report overall accuracy and scenario/subtask breakdowns. The Base64 dataset variant and evaluation scripts are published in the official repository.
- **Version:** ICLR 2025. A Chinese variant and a Lite subset are also published; this entry describes the main English full set.

## Metrics

- **accuracy:** higher is better; the percentage of correct answers on each question and across the benchmark.
- **scenario score:** higher is better; accuracy within each of the five real-world scenarios.
- **subtask score:** higher is better; fine-grained accuracy over the 43 annotation subtasks.

## How to Run

The repository includes data preparation and evaluation utilities. Download the dataset from Hugging Face and follow the repository instructions for image extraction and scoring.

```bash
git clone https://github.com/MME-Benchmarks/MME-RealWorld
cd MME-RealWorld
# Follow the README to download yifanzhang114/MME-RealWorld and run the evaluation scripts.
```

## Known Issues, Leakage & Gaming Risks

- **Resolution sensitivity:** the benchmark tests high-resolution images. Any downsampling, aggressive tiling, or token limit that drops fine details changes the measured capability, so compare only configurations with documented preprocessing.
- **Task imbalance:** the 43 subtasks are not equally hard or equally represented in the aggregate; a single overall score hides failures in specific scenarios.
- **Subset confusion:** MME-RealWorld-Lite and the Chinese variant are separate releases. Mixing Lite, translated, or older versions with the main set breaks comparability.
- **Leakage risk from public images and questions:** public web images and released QA pairs can enter training corpora over time; track release dates and treat unusually high scores on individual subtasks with suspicion.

## How to Interpret Scores

- Read the five scenario scores first. A model that is strong on charts but weak on remote sensing is not interchangeable with a model that has the same overall average.
- Record the input resolution and image-token budget. A lower score may mean the image was resized, not that the model cannot reason.
- Use the subtask breakdown to separate OCR, counting, diagram, and spatial failures before attributing errors to the language backbone.
- Compare against results collected with the same evaluation code and full set; do not rank against Lite scores.

## Recommended Usage

- Use MME-RealWorld as a high-resolution perception stress test for vision-language models that will read screenshots, diagrams, scans, or remote-sensing imagery.
- Fix and report the image preprocessing pipeline; run at the highest resolution the model supports.
- Report all five scenarios and the subtask table; include sample failures where the model missed small text or visual relations.
- Pair with [MME](./mme.md) for a cheap sanity check and [MMMU](./mmmu.md) for expert knowledge.

## Related Benchmarks

- [MME](./mme.md) — lightweight yes/no sanity check for broad MLLM abilities
- [MMMU](./mmmu.md) — multi-discipline expert reasoning with text and images
- [MMMU-Pro](./mmmu-pro.md) — filtered variant that forces models to use the image
- [ChartQA](./chartqa.md) — focused chart reading and reasoning

## Relation to the Arsenal

MME-RealWorld fills the high-resolution, real-world perception gap in the multimodal benchmark set. Pair it with [MME](./mme.md) for a quick baseline and with document-parsing and OCR evaluations when the workload is dense text rather than scenes. Use the results to decide whether a model needs a larger vision encoder, higher input resolution, or better tiling rather than simply a larger language model.

## Resources

- [MME-RealWorld project page and leaderboard](https://mme-realworld.github.io/home_page.html)
- [MME-RealWorld paper (arXiv:2408.13257)](https://arxiv.org/abs/2408.13257)
- [Dataset on Hugging Face](https://huggingface.co/datasets/yifanzhang114/MME-RealWorld)
- [Official GitHub repository](https://github.com/MME-Benchmarks/MME-RealWorld)
- [ICLR 2025 paper (PDF)](https://proceedings.iclr.cc/paper_files/paper/2025/file/df29d63af05cb91d705cf06ba5945b9d-Paper-Conference.pdf)
