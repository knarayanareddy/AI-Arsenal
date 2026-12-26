---
id: mm-vet
title: "MM-Vet"
entry_type: benchmark
category: multimodal
modality: [vision, text, multimodal]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "Integrated vision-language capabilities on open-ended multimodal questions, requiring models to combine recognition, OCR, knowledge, language generation, spatial awareness, and math."
metrics:
  - name: "LLM-judge score"
    direction: higher
    notes: "0-100 score assigned by the official GPT-4-based evaluator over open-ended answers"
  - name: "capability breakdown"
    direction: higher
    notes: "Scores by core capability and by the 16 capability integrations"
protocol:
  dataset: "MM-Vet v1: 218 open-ended questions with images spanning 16 capability integrations built from six core vision-language capabilities"
  dataset_url: "https://huggingface.co/datasets/whyu/mm-vet"
  evaluation_setup: "Zero-shot open-ended answering. The model receives an image and question and produces a free-form answer. Score the answer with the official LLM-based evaluator; report the overall score and capability breakdown. Do not replace the judge with exact match."
  version: "v1 (ICML 2024); MM-Vet v2 is a separate release and is not mixed into this score"
leaderboards:
  - name: "MM-Vet online evaluator (Hugging Face Space)"
    url: "https://huggingface.co/spaces/whyu/MM-Vet_Evaluator"
    last_checked: "2026-12-26"
  - name: "MM-Vet paper results (ICML 2024)"
    url: "https://proceedings.mlr.press/v235/yu24o.html"
    last_checked: "2026-12-26"
known_issues:
  - "The score depends on an LLM judge: the judge model version, prompt, and retry policy can move scores by several points, so comparisons require the same evaluator setup."
  - "The v1 set has only 218 questions and 187 images, so subgroup results and small gaps have wide uncertainty."
  - "Answers are open-ended and receive partial credit, which makes the metric useful for integrated tasks but harder to reproduce than multiple-choice accuracy."
  - "MM-Vet v1 and v2 are distinct releases; scores are not interchangeable and should be labeled with the version."
recommended_usage:
  - "Use MM-Vet when you care about integrated multimodal tasks, such as reading a chart, doing arithmetic, and explaining the result in one answer."
  - "Use the official online evaluator or pin the same judge model and prompt as the comparison baseline."
  - "Report the overall score and the capability breakdown; inspect wrong answers to separate OCR, math, and knowledge failures."
  - "Pair MM-Vet with larger multiple-choice benchmarks such as MMMU or MMT-Bench before making a model-selection decision."
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [mmmu, mmbench, mathvista]
enrichment_status: reviewed
enrichment_notes: "Verified 2026-12-26 against the MM-Vet GitHub repository, Hugging Face dataset and evaluator, arXiv:2308.02490, and ICML 2024 paper page. Checked dataset and leaderboard URLs; no hands-on run. Independent: Benchmark Almanac profile (https://www.benchmarkalmanac.com/benchmarks/mm-vet)."
tags: [evaluation, multimodal, vision, reasoning, benchmark]
---

## Overview

MM-Vet evaluates whether a multimodal model can integrate several vision-language skills in one answer. It defines six core capabilities — recognition, OCR, knowledge, language generation, spatial awareness, and math — and builds questions from 16 combinations of those capabilities. For example, a question may require reading a price chart, doing arithmetic, and writing the result in a sentence.

MM-Vet was published at ICML 2024. Its open-ended format distinguishes it from multiple-choice benchmarks: the model must produce a usable answer rather than select an option. The released v1 dataset has 218 questions with images from 12 sources, and the official evaluator uses an LLM judge to score answers.

## What it Measures (and what it doesn’t)

Measures: integrated multimodal reasoning on realistic, open-ended questions, including the ability to combine OCR and math, recognition and knowledge, or spatial understanding and language generation.

Does not measure: exhaustive coverage of each individual capability, document parsing at scale, video understanding, or tool use. With 218 questions, it cannot support reliable fine-grained conclusions about a single rare capability.

## Dataset & Protocol

- **Dataset:** 218 open-ended questions and 187 images (v1), covering six core capabilities and 16 integrations.
- **Dataset URL:** https://huggingface.co/datasets/whyu/mm-vet
- **Evaluation setup:** zero-shot; the model receives an image and question and returns free-form text. The official evaluator uses an LLM judge to score correctness and quality against reference answers, producing a 0–100 overall score and per-capability scores.
- **Version:** MM-Vet v1 (ICML 2024). MM-Vet v2 is a later, separate release.

## Metrics

- **LLM-judge score:** higher is better; a normalized 0–100 score over the dataset, using the official evaluator rather than exact string match.
- **capability breakdown:** higher is better; scores for each of the six core capabilities and the 16 integration categories.

## How to Run

The official repository provides the dataset download, evaluation instructions, and the online evaluator link. The local evaluator uses an OpenAI-compatible judge.

```bash
git clone https://github.com/yuweihao/MM-Vet
cd MM-Vet
pip install "openai>=1"
# Follow the README to point the evaluator at your answers and the official judge.
```

## Known Issues, Leakage & Gaming Risks

- **Judge dependence:** the LLM judge is a model with its own version drift and prompt sensitivity. Reusing the same judge and prompt is required for comparisons; do not compare a GPT-4-judged score with a score graded by a different judge without labeling the change.
- **Small sample:** 218 questions make confidence intervals wide. A two-point difference is not evidence of a durable ranking.
- **Partial-credit scoring:** the evaluator rewards partially correct open-ended answers. This is useful, but it makes replication harder than binary exact match.
- **Version mixing:** MM-Vet v1 and v2 differ in content and size. Always state the version and do not merge their results.

## How to Interpret Scores

- Treat the overall score as a summary of integrated task performance, not as a measure of six independent capabilities; inspect the capability table for the failure mode that matters to your product.
- Always label the judge model, evaluator version, and prompt. A score without those details is not reproducible.
- Because the sample is small, use confidence intervals or paired question-level comparisons rather than rankings based on small differences.
- Inspect a sample of answers scored wrong to see whether the model failed perception, reasoning, or answer formatting.

## Recommended Usage

- Use MM-Vet when your use case needs multi-step, open-ended multimodal answers rather than single-token choices.
- Pin the official evaluator and judge model; save raw model outputs and judge responses for audit.
- Report the capability breakdown and at least one qualitative error example per weak capability.
- Pair MM-Vet with a larger benchmark such as [MMMU](./mmmu.md) or [MMT-Bench](./mmt-bench.md) for stable model comparisons.

## Related Benchmarks

- [MMMU](./mmmu.md) — large multiple-choice benchmark for expert multimodal reasoning
- [MathVista](./mathvista.md) — focused visual math reasoning
- [MMBench](./mmbench.md) — broad multimodal multiple-choice evaluation

## Relation to the Arsenal

MM-Vet is the integrated, open-ended benchmark in the multimodal set. It complements multiple-choice suites by testing whether a model can combine perception, knowledge, and generation in one answer. Use it alongside evaluation-methods guidance on LLM-as-judge calibration and keep raw outputs so a judge change does not erase your audit trail.

## Resources

- [MM-Vet GitHub repository](https://github.com/yuweihao/MM-Vet)
- [Dataset on Hugging Face](https://huggingface.co/datasets/whyu/mm-vet)
- [Official online evaluator](https://huggingface.co/spaces/whyu/MM-Vet_Evaluator)
- [MM-Vet paper (arXiv:2308.02490)](https://arxiv.org/abs/2308.02490)
- [ICML 2024 paper page](https://proceedings.mlr.press/v235/yu24o.html)
