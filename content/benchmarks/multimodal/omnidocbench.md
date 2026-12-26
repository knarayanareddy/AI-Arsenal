---
id: omnidocbench
title: "OmniDocBench"
entry_type: benchmark
category: multimodal
modality: [vision, text, multimodal]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "PDF document parsing quality across diverse document types, using page-level layout and recognition annotations for text, tables, formulas, and reading order."
metrics:
  - name: "overall end-to-end score"
    direction: higher
    notes: "Composite of text edit distance, table TEDS, and formula CDM, computed by the official evaluator"
  - name: "text edit distance"
    direction: lower
    notes: "Character error on recognized text; lower is better"
  - name: "table TEDS / formula CDM"
    direction: higher
    notes: "Table structure similarity and formula matching quality"
protocol:
  dataset: "OmniDocBench v1.6: 1,651 annotated PDF pages covering 10 document types, 5 layout types, and 5 language types"
  dataset_url: "https://huggingface.co/datasets/opendatalab/OmniDocBench"
  evaluation_setup: "Convert each page image or PDF to Markdown with tables as HTML and formulas as LaTeX, following the benchmark prompt. Score with the official end-to-end evaluator and single-module tools; report text edit distance, table TEDS, formula CDM, reading order, and the composite overall score. Report page-level attribute breakdowns for document type and language."
  version: "v1.6 (current Hugging Face dataset); v1.0 and v1.5 are older releases"
leaderboards:
  - name: "OmniDocBench on OpenDataLab"
    url: "https://opendatalab.com/omnidocbench"
    last_checked: "2026-12-26"
  - name: "OmniDocBench GitHub evaluation suite"
    url: "https://github.com/opendatalab/OmniDocBench"
    last_checked: "2026-12-26"
known_issues:
  - "The dataset grew across versions: the CVPR 2025 paper describes 981 pages, while v1.6 has 1,651 pages. Scores from different dataset versions are not comparable."
  - "End-to-end scores depend on output normalization: Markdown table HTML, LaTeX delimiters, reading order, and whitespace choices must follow the official prompt and evaluator."
  - "Pipeline systems and end-to-end vision-language models have different failure profiles; aggregate scores can hide formula, table, or CJK text failures."
  - "Formula CDM and table TEDS are model-based or structure-sensitive metrics with known edge cases; inspect raw predictions when a score changes unexpectedly."
recommended_usage:
  - "Use OmniDocBench when evaluating document parsers for PDFs, scans, reports, or mixed-layout documents."
  - "Pin the dataset version and official evaluator; state the prompt and output format used for Markdown tables and formulas."
  - "Report per-document-type and per-language breakdowns in addition to the overall score."
  - "Pair with OCRBench v2 for text-in-image capabilities and with the document-ingestion tools in the tool catalog for production choices."
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [chartqa, mmbench, mmmu]
enrichment_status: reviewed
enrichment_notes: "Verified 2026-12-26 against the OmniDocBench GitHub README, Hugging Face dataset card, OpenDataLab site, CVPR 2025 paper, and arXiv:2412.07626. Checked dataset, leaderboard, and code URLs; v1.6 page count from dataset card; no hands-on run. Independent: Benchmark Almanac profile (https://www.benchmarkalmanac.com/benchmarks/omnidocbench)."
tags: [evaluation, multimodal, vision, benchmark]
---

## Overview

OmniDocBench is a document-parsing benchmark from OpenDataLab, published at CVPR 2025. It evaluates how well systems convert diverse PDF pages into structured Markdown. The v1.6 release contains 1,651 annotated pages covering 10 document types, including academic papers, textbooks, financial reports, newspapers, handwritten notes, and historical documents.

The benchmark includes page-level layout annotations and fine-grained recognition annotations for text, tables, formulas, and reading order. The open-source evaluation suite supports both end-to-end scoring and single-module evaluation, which makes it useful for comparing pipeline parsers and end-to-end vision-language models.

## What it Measures (and what it doesn’t)

Measures: layout analysis, text recognition, table parsing, formula recognition, reading order, and their combined effect on end-to-end Markdown conversion quality across real document types and languages.

Does not measure: retrieval quality, question answering over parsed documents, or production latency. It also does not fully measure downstream RAG accuracy; a lower edit distance does not automatically mean a better retrieval pipeline.

## Dataset & Protocol

- **Dataset:** 1,651 annotated PDF pages (v1.6) spanning 10 document types, 5 layout types, and 5 language types.
- **Dataset URL:** https://huggingface.co/datasets/opendatalab/OmniDocBench
- **Evaluation setup:** render each page or PDF, convert it to Markdown following the benchmark prompt (tables as HTML, formulas as LaTeX), and run the official end-to-end evaluator and module-level checks. Report overall, text edit distance, table TEDS, formula CDM, and attribute breakdowns.
- **Version:** v1.6 on Hugging Face and OpenDataLab. The CVPR 2025 paper reported the earlier 981-page release; v1.6 added 296 pages and fixed annotations.

## Metrics

- **overall end-to-end score:** higher is better; composite `((1 - text edit distance) * 100 + table TEDS + formula CDM) / 3` computed by the official evaluator.
- **text edit distance:** lower is better; edit distance between predicted and reference text.
- **table TEDS:** higher is better; tree-edit-distance similarity for table structure and content.
- **formula CDM:** higher is better; character-detection matching quality for formulas.
- **reading order and attribute scores:** higher is better; page-level and block-level diagnostics from the evaluation suite.

## How to Run

The official repository provides the evaluation suite, data preparation instructions, and prompt examples.

```bash
git clone https://github.com/opendatalab/OmniDocBench
cd OmniDocBench
# Follow README.md to download opendatalab/OmniDocBench and run the end-to-end evaluation.
```

## Known Issues, Leakage & Gaming Risks

- **Version mismatch:** page counts changed from the paper's 981-page release to 1,651 pages in v1.6. Pin the version in every result table.
- **Format sensitivity:** the evaluator expects specific Markdown table HTML and LaTeX conventions. A model that recognizes content correctly but emits a different table format can still score low.
- **Metric blind spots:** table TEDS and formula CDM do not capture every semantic error, and text edit distance weights short and long spans differently. Review predictions on the document types you care about.
- **Public test pages and contamination:** the pages and annotations are public; models trained on the same documents may do better on familiar layouts. Use a private sample of your own PDFs for final procurement decisions.

## How to Interpret Scores

- Read text, table, and formula scores separately before looking at the composite; a strong overall can hide a weak formula or table parser.
- Check the document-type and language breakdowns. A model that leads on English papers may fail on handwritten notes or CJK reports.
- Confirm the output format and evaluator version, especially when comparing pipeline tools with vision-language models.
- Use the per-page errors to decide whether a document pipeline needs a dedicated OCR model, table extractor, or layout stage.

## Recommended Usage

- Use OmniDocBench when choosing a parser for PDFs, scans, reports, or documents with tables and formulas.
- Pin the v1.6 dataset and official evaluator; record the prompt and normalization settings.
- Report per-document-type and per-language scores and inspect a sample of real pages.
- Validate the top candidates on an internal sample of your own documents before deployment.

## Related Benchmarks

- [ChartQA](./chartqa.md) — focused chart reading and reasoning
- [MMBench](./mmbench.md) — broad multimodal multiple-choice understanding
- [MMMU](./mmmu.md) — expert multimodal reasoning over figures and text
- [OCRBench v2](./ocrbench-v2.md) — text recognition, localization, and reasoning in images

## Relation to the Arsenal

OmniDocBench is the document-parsing benchmark in the multimodal set. It complements [OCRBench v2](./ocrbench-v2.md), which tests text-heavy image understanding, by evaluating the full structure of document conversion. Use it alongside document-ingestion tools and RAG build examples to check whether better parsing actually improves retrieval and answer quality.

## Resources

- [OmniDocBench on OpenDataLab](https://opendatalab.com/omnidocbench)
- [OmniDocBench GitHub repository](https://github.com/opendatalab/OmniDocBench)
- [Dataset on Hugging Face](https://huggingface.co/datasets/opendatalab/OmniDocBench)
- [OmniDocBench paper (arXiv:2412.07626)](https://arxiv.org/abs/2412.07626)
