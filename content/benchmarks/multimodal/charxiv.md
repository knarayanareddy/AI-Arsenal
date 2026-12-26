---
id: charxiv
title: "CharXiv"
entry_type: benchmark
category: multimodal
modality: [vision, text, multimodal]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "Realistic scientific chart understanding from arXiv papers, split into descriptive element-reading questions and higher-order reasoning questions."
metrics:
  - name: "descriptive accuracy"
    direction: higher
    notes: "Accuracy on four descriptive questions per chart"
  - name: "reasoning accuracy"
    direction: higher
    notes: "Accuracy on one open-ended reasoning question per chart"
  - name: "overall accuracy"
    direction: higher
    notes: "Combined score across descriptive and reasoning questions"
protocol:
  dataset: "CharXiv: 2,323 high-resolution charts sourced from arXiv preprints, with 1,000 validation charts (5,000 questions) and 1,323 test charts"
  dataset_url: "https://huggingface.co/datasets/princeton-nlp/CharXiv"
  evaluation_setup: "Zero-shot. Each chart has four descriptive questions and one reasoning question with short open-vocabulary answers. Use the official prompt and evaluator; test answers are withheld, so local evaluation uses the validation split. Report descriptive, reasoning, and overall accuracy separately."
  version: "v1.0 (NeurIPS 2024); leaderboard reports validation-split results"
leaderboards:
  - name: "CharXiv leaderboard (validation split)"
    url: "https://charxiv.github.io/#leaderboard"
    last_checked: "2026-12-26"
  - name: "CharXiv paper (NeurIPS 2024)"
    url: "https://arxiv.org/abs/2406.18521"
    last_checked: "2026-12-26"
known_issues:
  - "The public leaderboard and local evaluation use the 1,000-chart validation split; the 1,323-chart test set has private answers, so validation scores are not test scores."
  - "Answers are short but open-vocabulary, and evaluation depends on the official grading pipeline; changing normalization or the judge makes scores incomparable."
  - "Charts come from arXiv papers that may appear in model training corpora. Public question-answer pairs are also released for validation, creating contamination risk."
  - "Descriptive questions follow templates, while reasoning questions require synthesis. An overall score can hide a large gap between reading elements and reasoning over them."
recommended_usage:
  - "Use CharXiv when evaluating models that read scientific charts, plots, and figures from papers or reports."
  - "Report descriptive and reasoning accuracy separately, and label the split (validation or test)."
  - "Use the official generation and evaluation scripts; do not compare a custom-prompt score with leaderboard numbers."
  - "Pair with ChartQA for general chart QA and MATH-Vision for mathematical reasoning over visual contexts."
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [chartqa, mathvista, mmmu, mmstar]
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: CharXiv project page, GitHub README, Hugging Face dataset card, NeurIPS 2024 paper and arXiv:2406.18521; validation/test counts and code/leaderboard URLs confirmed. Independent: Benchmark Almanac profile (https://www.benchmarkalmanac.com/benchmarks/charxiv). No hands-on run."
tags: [evaluation, multimodal, vision, reasoning, benchmark]
---

## Overview

CharXiv is a chart-understanding benchmark for multimodal models, published at NeurIPS 2024. It contains 2,323 high-resolution charts taken from arXiv preprints across scientific disciplines. Each chart is paired with four descriptive questions and one reasoning question, for more than 10,000 questions in total.

The benchmark separates two abilities that are often mixed together: reading basic chart elements such as titles, axes, legends, and values, and synthesizing information across the chart to answer a reasoning question. All questions are curated by human experts, and short-answer responses allow automatic grading.

## What it Measures (and what it doesn’t)

Measures: visual chart comprehension — locating values, comparing series, recognizing trends, and reasoning across plotted elements — on realistic scientific figures rather than synthetic charts.

Does not measure: table parsing, diagram understanding, video, or general world knowledge. It also does not test open-ended explanation quality; answers are short and graded for correctness.

## Dataset & Protocol

- **Dataset:** 2,323 charts; 1,000 validation charts (5,000 questions) and 1,323 test charts. Four descriptive questions and one reasoning question per chart.
- **Dataset URL:** https://huggingface.co/datasets/princeton-nlp/CharXiv
- **Evaluation setup:** zero-shot with the official prompts; each chart is sent with each question and the model returns a short answer. Use the official evaluation code for validation scoring; test answers are withheld.
- **Version:** v1.0 (NeurIPS 2024). The public leaderboard reports validation-split results.

## Metrics

- **descriptive accuracy:** higher is better; percentage of correct answers on the four descriptive questions per chart.
- **reasoning accuracy:** higher is better; percentage of correct answers on the open-ended reasoning question per chart.
- **overall accuracy:** higher is better; combined accuracy across both question types.

## How to Run

The official repository includes scripts for generating model answers and running the evaluation pipeline. The charts are distributed as `images.zip` and the questions as JSON files.

```bash
git clone https://github.com/princeton-nlp/CharXiv
cd CharXiv
# Download images.zip from the dataset card, then follow README to run generate.sh and evaluate.sh.
```

## Known Issues, Leakage & Gaming Risks

- **Validation versus test:** the leaderboard uses the 1,000-chart validation split, while test answers are private. Do not present a validation score as a hidden-test result.
- **Grading pipeline:** short-answer grading depends on the official evaluator and prompt format. Custom normalization can change scores and break comparability.
- **Contamination:** charts come from public arXiv papers, and validation QA pairs are public. Models trained on those papers or pairs may have an advantage; inspect examples that score unusually high.
- **Question-type gap:** descriptive questions can be answered by locating chart elements, while reasoning questions require synthesis. Always report both; an overall number can mask weak reasoning.

## How to Interpret Scores

- Compare models on the validation split with the official prompt and evaluation pipeline; label the split and version.
- Read descriptive and reasoning scores separately. A model with strong descriptive accuracy and weak reasoning accuracy cannot reliably answer analytical questions.
- Inspect wrong reasoning answers to see whether the model misread the chart or failed multi-step arithmetic or comparison.
- Treat small overall differences as noise unless they hold across chart types and question categories.

## Recommended Usage

- Use CharXiv for models that will read scientific plots, financial charts, or analytical reports.
- Report descriptive accuracy, reasoning accuracy, overall accuracy, and the split used.
- Keep the official evaluation scripts and label the commit or version.
- Pair with [ChartQA](./chartqa.md) for broader chart QA and [MATH-Vision](./math-vision.md) for visual mathematics.

## Related Benchmarks

- [ChartQA](./chartqa.md) — chart-based question answering and numerical reasoning
- [MathVista](./mathvista.md) — visual mathematical reasoning across figures
- [MMMU](./mmmu.md) — expert multimodal reasoning across disciplines
- [MMStar](./mmstar.md) — vision-critical multimodal evaluation

## Relation to the Arsenal

CharXiv is the scientific-chart understanding benchmark in the multimodal set. It sits alongside [ChartQA](./chartqa.md) for general chart QA and [MATH-Vision](./math-vision.md) for math with visual context. Use it when evaluating models for research assistants, data analysis UIs, or document pipelines that must read plots accurately.

## Resources

- [CharXiv project page and leaderboard](https://charxiv.github.io/)
- [CharXiv GitHub repository](https://github.com/princeton-nlp/CharXiv)
- [Dataset on Hugging Face](https://huggingface.co/datasets/princeton-nlp/CharXiv)
- [CharXiv paper (arXiv:2406.18521)](https://arxiv.org/abs/2406.18521)
- [NeurIPS 2024 paper (PDF)](https://proceedings.neurips.cc/paper_files/paper/2024/file/cdf6f8e9fd9aeaf79b6024caec24f15b-Paper-Datasets_and_Benchmarks_Track.pdf)
