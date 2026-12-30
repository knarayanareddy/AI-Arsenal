---
id: "raster-200k"
title: "Raster-200k"
entry_type: benchmark
category: multimodal
modality:
  - vision
  - text
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "How accurately multimodal models answer visually rendered questions across Chinese and English, six capabilities, and paired page layouts, and how much access to the question text changes accuracy."
metrics:
  - name: "overall accuracy"
    direction: higher
    notes: "Share of questions answered correctly; thirteen tested models ranged from 28.05% to 87.46% in the paper."
  - name: "per-capability accuracy"
    direction: higher
    notes: "Accuracy on General QA, Mathematics, Natural Science, Humanities & Social Sciences, Professional & Applied, and General Visual Understanding."
  - name: "question-text assistance gap"
    direction: lower
    notes: "Accuracy gain when question text is supplied alongside the image; a smaller gap means the model reads rendered questions better."
protocol:
  dataset: "Raster-200k: 206,889 question records across six capabilities, with paired Chinese-English versions, question-text access conditions, and single-question versus multi-question page layouts; the dataset contains 414k renderings."
  dataset_url: "https://huggingface.co/datasets/CNhow/Raster-200k"
  evaluation_setup: "Run the model on rendered page images with and without question text, using paired language, domain, and layout conditions. Score answers with the official evaluator and report overall and per-capability accuracy, the question-text assistance gap, and layout effects. Select a capability or source subset for debugging before running the full test split."
  version: "Raster-200k dataset (last modified 2026-12-21; paper arXiv:2612.38821, posted 2026-12-23)"
leaderboards:
  - name: "Raster-200k dataset card and reported results"
    url: "https://huggingface.co/datasets/CNhow/Raster-200k"
    last_checked: "2026-12-28"
known_issues:
  - "The benchmark covers Chinese and English only, with six chosen capabilities; results do not establish performance in other languages or open-ended visual reasoning."
  - "Pairing question-text access with image-only input is central to the design; a reported accuracy without stating which condition was used is ambiguous."
  - "The default evaluator loads Qwen3-VL-8B-Instruct and downloads data; changing model settings, prompts, or answer extraction can move scores."
  - "The dataset is public and large, so future models may train on rendered pages or question records; report the evaluation date and test split."
recommended_usage:
  - "Report image-only and question-text-assisted accuracy together, and do not describe a text-assisted score as visual reading ability."
  - "Break results down by capability, language, and single- versus multi-question layout; the paper reports layout effects vary by task."
  - "Use the official evaluator and keep the model, prompt, decoding, and answer-matching configuration fixed across comparisons."
  - "Start with a small capability subset such as MATH or GVU before spending the cost of the full test split."
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: []
last_reviewed: "2026-12-28"
enrichment_status: draft
enrichment_notes: "Reviewed 2026-12-28. Official: HF dataset CNhow/Raster-200k (modified 2026-12-21; 206,889 records), GitHub HonokaLLY/MP-OPD, arXiv:2612.38821 (posted 2026-12-23; 13 models, 28.05%–87.46%). README eval commands and dataset card fetched. No run."
tags:
  - multimodal
  - vision
  - benchmark
  - evaluation
  - data
  - reasoning
---

## Overview

Raster-200k tests how well multimodal models read questions that are rendered inside screenshots, documents, and examination pages. Posted on 2026-12-23, it contains 206,889 question records across six capabilities in Chinese and English, with paired page layouts and question-text access conditions. The paper reports a modality gap: giving the question text alongside the image improves accuracy by more than 15 percentage points for three representative models, and its MP-OPD training method reduces the gap without answer labels.

## What it Measures (and what it doesn’t)

- **Measures:** accuracy on visually rendered question answering across capabilities, languages, and layouts, plus the gap between image-only and question-text-assisted inputs.
- **Does not measure:** open-ended document understanding, multi-page reasoning, grounding of answers to regions, or general visual recognition; the benchmark focuses on reading and answering rendered questions.

## Dataset & Protocol

The dataset spans six capabilities: General QA, Mathematics, Natural Science, Humanities & Social Sciences, Professional & Applied, and General Visual Understanding. It includes question records, rendered page images, and paired conditions for language, page layout, and question-text access. The dataset card and evaluation guide provide a `raster-eval` command that can select capabilities and sources, run a model, and grade answers; the full test split is available on Hugging Face.

- **Dataset:** Raster-200k: 206,889 question records across six capabilities, with paired Chinese-English versions, question-text access conditions, and single-question versus multi-question page layouts; the dataset contains 414k renderings.
- **Dataset URL:** https://huggingface.co/datasets/CNhow/Raster-200k
- **Evaluation setup:** Run the model on rendered page images with and without question text, using paired language, domain, and layout conditions. Score answers with the official evaluator and report overall and per-capability accuracy, the question-text assistance gap, and layout effects. Select a capability or source subset for debugging before running the full test split.
- **Version:** Raster-200k dataset (last modified 2026-12-21; paper arXiv:2612.38821, posted 2026-12-23)

## Metrics

- **overall accuracy** — higher is better — Share of questions answered correctly; thirteen tested models ranged from 28.05% to 87.46% in the paper.
- **per-capability accuracy** — higher is better — Accuracy on General QA, Mathematics, Natural Science, Humanities & Social Sciences, Professional & Applied, and General Visual Understanding.
- **question-text assistance gap** — lower is better — Accuracy gain when question text is supplied alongside the image; a smaller gap means the model reads rendered questions better.

Overall accuracy is the main score, with per-capability breakdowns showing where a model struggles. The question-text assistance gap is the accuracy difference between image-only input and image-plus-question-text input; smaller is better for visual reading, while a large gap means the model relies on textual access to the question. The paper also reports paired language and layout comparisons rather than pooling all conditions.

## How to Run

Download the dataset and its evaluation examples, install the example evaluator, and run a small capability slice first. The commands below follow the official repository README and dataset card.

```bash
hf download CNhow/Raster-200k --repo-type dataset --include "examples/*" --local-dir raster
cd raster
python -m pip install ./examples
raster-eval --capabilities M --sources MATH --limit 5 --output runs/math
```

Use `--capabilities all` for the full test split or select one or more capability codes. The evaluation guide explains how to change models, use local files, and resume a run; keep the default Qwen3-VL-8B-Instruct setting or record any change.

## Known Issues, Leakage & Gaming Risks

- The benchmark covers Chinese and English only, with six chosen capabilities; results do not establish performance in other languages or open-ended visual reasoning.
- Pairing question-text access with image-only input is central to the design; a reported accuracy without stating which condition was used is ambiguous.
- The default evaluator loads Qwen3-VL-8B-Instruct and downloads data; changing model settings, prompts, or answer extraction can move scores.
- The dataset is public and large, so future models may train on rendered pages or question records; report the evaluation date and test split.

The benchmark's central caution is input leakage through the question text: an image-only score and a question-assisted score answer different questions. Layout also matters because the same question can appear alone or among several questions on a page. The dataset is large and public, and the evaluation code defaults to a specific model, so teams should pin the evaluator version and answer extraction rules before comparing numbers.

## How to Interpret Scores

- A large question-text assistance gap points to weak reading of rendered text rather than poor reasoning once the question is transcribed.
- Report per-capability results; math, humanities, and general visual understanding stress different vision and knowledge skills.
- Compare models only under the same input condition and page layout; image-only and text-assisted scores are not interchangeable.
- Treat the reported MP-OPD gain as a method result on top of its base model, not as evidence that all models close the modality gap.

## Recommended Usage

- Report image-only and question-text-assisted accuracy together, and do not describe a text-assisted score as visual reading ability.
- Break results down by capability, language, and single- versus multi-question layout; the paper reports layout effects vary by task.
- Use the official evaluator and keep the model, prompt, decoding, and answer-matching configuration fixed across comparisons.
- Start with a small capability subset such as MATH or GVU before spending the cost of the full test split.

Use Raster-200k to audit multimodal models for screenshot and document-reading reliability, especially when users paste a question as an image. Evaluate image-only performance as the deployment-relevant condition if the system cannot recover question text. Pair it with document-RAG benchmarks when the downstream task requires retrieval across pages.

## Related Benchmarks

Existing multimodal benchmarks such as MMMU, MathVista, and ChartQA test visual reasoning or chart reading, while Raster-200k varies question rendering, language, and question-text access in a paired design. It complements OCR and document-parsing benchmarks by scoring the answer after the rendered question is read.

## Relation to the Arsenal

Raster-200k belongs in the multimodal evaluation lane for visually rendered text and question answering. It connects OCR, layout effects, and reasoning in a single paired benchmark. Use it with the catalog's vision-language and RAG guidance, and record the input condition in any model comparison.

## Resources

- [Hugging Face dataset](https://huggingface.co/datasets/CNhow/Raster-200k)
- [GitHub repository (MP-OPD)](https://github.com/HonokaLLY/MP-OPD)
- [Paper (arXiv:2612.38821)](https://arxiv.org/abs/2612.38821)

---
*Last reviewed: 2026-12-28 by repo-maintainer*
