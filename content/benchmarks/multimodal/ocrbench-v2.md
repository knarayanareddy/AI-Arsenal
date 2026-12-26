---
id: ocrbench-v2
title: "OCRBench v2"
entry_type: benchmark
category: multimodal
modality: [vision, text, multimodal]
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "Text-centric multimodal understanding in English and Chinese: text recognition, localization, element parsing, and reasoning over documents, screens, scenes, and other text-rich images."
metrics:
  - name: "average score"
    direction: higher
    notes: "Overall 0-100 score averaged across tasks in the current v2.2 release"
  - name: "capability score"
    direction: higher
    notes: "Breakdown across English and Chinese OCR capabilities and task types"
protocol:
  dataset: "OCRBench v2: original 10,000 human-verified QA pairs across 31 scenarios and 23 tasks; v2.2 retains 3,027 challenging samples (2,605 public and 422 private)"
  dataset_url: "https://huggingface.co/datasets/ling99/OCRBench_v2_2"
  evaluation_setup: "Zero-shot image + question answering. Save predictions as a JSON file in the benchmark format, run the official per-sample scoring script (`eval.py`), then aggregate with `get_score.py`. Report the overall average and the English/Chinese capability breakdown; record the judge model, because v2.2 uses an LLM judge (default Qwen3.5-9B)."
  version: "v2.2 (upgraded from OCRBench v2 in 2026; original v2 had 10,000 pairs, v2.2 has 3,027)"
leaderboards:
  - name: "OCRBench v2.2 leaderboard"
    url: "https://99franklin.github.io/ocrbench_v2/"
    last_checked: "2026-12-26"
  - name: "OCRBench v2 legacy leaderboard (2025.06-2026.09)"
    url: "https://99franklin.github.io/ocrbench_v2/legacy_v2.html"
    last_checked: "2026-12-26"
known_issues:
  - "The v2 and v2.2 releases use different sample counts (10,000 versus 3,027) and scoring logic; scores and rankings from v2 cannot be compared with v2.2."
  - "v2.2 uses an LLM judge (default Qwen3.5-9B) for scoring. Judge model, prompt, and parsing changes can move per-task scores, especially on open-ended Chinese and formula answers."
  - "The private split (422 samples in v2.2) is not public, so self-run public scores and official leaderboard scores may use different evaluation subsets."
  - "English and Chinese capabilities are unevenly difficult. An overall average can hide failures in Chinese text recognition, localization, or element parsing."
recommended_usage:
  - "Use OCRBench v2.2 when evaluating models for document AI, screenshots, receipts, charts, or bilingual OCR workflows."
  - "Report the overall average, the English and Chinese capability breakdowns, and the scoring judge model."
  - "Label the release explicitly (v2 or v2.2) and never combine legacy v2 numbers in a v2.2 table."
  - "Use the official scoring scripts; do not replace the judge with exact match or a different LLM without publishing a separate table."
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [chartqa, screenspot-pro, mmbench, mmmu]
enrichment_status: reviewed
enrichment_notes: "Verified 2026-12-26 against the OCRBench v2.2 GitHub README, Hugging Face dataset card, v2.2 leaderboard page, legacy v2 leaderboard page, arXiv:2501.00321, and NeurIPS 2025 paper. Checked dataset, leaderboards, and code URLs; no hands-on run. Independent: Benchmark Almanac profile (https://www.benchmarkalmanac.com/benchmarks/ocrbench-v2)."
tags: [evaluation, multimodal, vision, benchmark]
---

## Overview

OCRBench v2 is a bilingual text-centric benchmark for large multimodal models. It tests whether a model can read and reason about text inside images across 31 scenarios and 23 tasks, including street scenes, receipts, formulas, charts, and documents. The original v2 release had 10,000 human-verified question-answer pairs. The current v2.2 upgrade filters the set to 3,027 harder samples: 2,605 public and 422 private.

Unlike OCR accuracy benchmarks that stop at transcription, OCRBench v2 includes text localization, element parsing, visual text understanding, and knowledge reasoning. The official repository also hosts OCRBench v1 and the v2.2 evaluation pipeline, so always check which version a reported score uses.

## What it Measures (and what it doesn’t)

Measures: text recognition, referring and spotting, relation extraction, element parsing, mathematical calculation, visual text understanding, and knowledge reasoning over images in English and Chinese. It also measures performance on difficult, layout-rich, and low-resource text cases.

Does not measure: general visual reasoning without text, video OCR, latency, or production throughput. It does not measure open-ended document-to-Markdown conversion quality in the same way as document-parsing benchmarks.

## Dataset & Protocol

- **Dataset:** original v2 has 10,000 human-verified pairs across 31 scenarios and 23 tasks; v2.2 retains 3,027 challenging samples (2,605 public, 422 private).
- **Dataset URL:** https://huggingface.co/datasets/ling99/OCRBench_v2_2
- **Evaluation setup:** zero-shot image + question answering. Write predictions in the benchmark JSON format, run the official per-sample scoring script, then aggregate with the capability aggregation script. For v2.2, report the judge model and the public/private split.
- **Version:** OCRBench v2.2 (2026 upgrade), replacing the OCRBench v2 release (2025, NeurIPS 2025).

## Metrics

- **average score:** higher is better; a 0–100 overall average across evaluated tasks in v2.2.
- **capability score:** higher is better; per-capability scores across English and Chinese task groups.
- **per-task score:** higher is better; task-specific scoring (for example recognition, grounding, parsing, and reasoning) produced by the official script.

## How to Run

The official repository contains the v2.2 evaluation scripts, prediction format, and leaderboard links. The dataset is on Hugging Face.

```bash
git clone https://github.com/Yuliang-Liu/MultimodalOCR
cd MultimodalOCR/OCRBench_v2_2
# Follow README.md to format predictions and run eval.py followed by get_score.py.
```

## Known Issues, Leakage & Gaming Risks

- **Version drift:** v2 and v2.2 change both the sample set and scoring. Always state the version and never compare legacy v2 and v2.2 numbers directly.
- **LLM judge:** v2.2 uses an LLM judge (default Qwen3.5-9B) for scoring. Different judges or prompts can shift scores, especially for free-form answers, so record the full judge configuration.
- **Public versus private split:** the leaderboard reports scores on private data while local runs use public data. A public-only score is not a direct leaderboard rank.
- **Language and layout imbalance:** Chinese tasks, rare scripts, dense layouts, and formulas are harder than clean English text. Report the capability breakdown instead of hiding failures in the average.

## How to Interpret Scores

- Report the version first (v2.2), then the split (public or private), judge model, and overall score.
- Read the English and Chinese capability tables separately; an aggregate near the top can coexist with weak localization or element parsing.
- Compare only runs that use the official scoring pipeline and the same judge. Re-score old outputs if the judge changes.
- Inspect a sample of low-scoring items to separate OCR errors from answer-format and reasoning errors.

## Recommended Usage

- Use OCRBench v2.2 for models that will read screenshots, scanned documents, receipts, charts, or bilingual text-heavy images.
- Use the provided scripts and state the judge model; do not use ad-hoc string matching for v2.2 scores.
- Report capability-level results and keep a small internal failure set from your own documents.
- Pair with [ChartQA](./chartqa.md) for chart reasoning and [ScreenSpot-Pro](./screenspot-pro.md) for GUI grounding.

## Related Benchmarks

- [ChartQA](./chartqa.md) — chart reading and numerical reasoning
- [ScreenSpot-Pro](./screenspot-pro.md) — GUI element grounding at high resolution
- [MMBench](./mmbench.md) — broad multimodal multiple-choice evaluation
- [MMMU](./mmmu.md) — expert-level multimodal reasoning

## Relation to the Arsenal

OCRBench v2 is the text-in-image benchmark in the multimodal set. It fills the gap between general visual QA and document-parsing evaluation. Use it when a model's OCR claims matter for a product, then follow with document-parsing and grounding evaluations for the specific document or screen workflow.

## Resources

- [OCRBench v2.2 leaderboard](https://99franklin.github.io/ocrbench_v2/)
- [OCRBench v2 legacy leaderboard](https://99franklin.github.io/ocrbench_v2/legacy_v2.html)
- [Official GitHub repository](https://github.com/Yuliang-Liu/MultimodalOCR)
- [Dataset on Hugging Face (OCRBench_v2_2)](https://huggingface.co/datasets/ling99/OCRBench_v2_2)
- [OCRBench v2 paper (arXiv:2501.00321)](https://arxiv.org/abs/2501.00321)
- [NeurIPS 2025 Datasets & Benchmarks paper](https://proceedings.neurips.cc/paper_files/paper/2025/file/8c2e6bb15be1894b8fb4e0f9bcad1739-Paper-Datasets_and_Benchmarks_Track.pdf)
