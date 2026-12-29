---
id: "omniparsebench"
title: "OmniParseBench (OPB)"
entry_type: benchmark
category: multimodal
modality:
  - text
  - vision
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "How accurately document parsers recover text, tables, and layout from 4,532 pages in 100 languages under 57,697 model-free pass/fail tests."
metrics:
  - name: "headline parse score"
    direction: higher
    notes: "Plain mean of the text, tables, and layout test-pass shares."
  - name: "family test-pass share"
    direction: higher
    notes: "Share of pass/fail tests passed in text, tables, or layout for a parser."
  - name: "USD per 1,000 pages"
    direction: lower
    notes: "Secondary cost column on the leaderboard; not part of the headline score."
protocol:
  dataset: "OmniParseBench v1.1: 57,697 pass/fail tests on 4,532 pages in 100 languages, organised into 29 suites across text, tables, and layout."
  dataset_url: "https://huggingface.co/datasets/datalab-to/omni_parse_bench"
  evaluation_setup: "Run a parser to produce output files, then grade with omni-parse-bench 1.13.2 against dataset v1.1. Each test checks one claim under a declared matching rule; a failed page counts all of its tests as failed. The headline is the plain mean of the text, tables, and layout pass shares. Report the scorer and dataset versions with every score."
  version: "OPB v1.1, scorer 1.13.2 (arXiv:2612.37952, posted 2026-12-22)"
leaderboards:
  - name: "OmniParseBench leaderboard and methodology"
    url: "https://github.com/datalab-to/omni_parse_bench/blob/main/docs/leaderboard.md"
    last_checked: "2026-12-28"
known_issues:
  - "The benchmark is built by Datalab, whose systems appear on the leaderboard and are marked; 18,651 of 37,963 text tests involved models that helped make or verify tests."
  - "Scores are not comparable between v1.0 and v1.1: the scorer and dataset changed, so old rows cannot be mixed with current ones."
  - "The README states that OPB measures recall of tested claims, is English-heavy, and has no multi-page structure; a high score does not certify full document fidelity."
  - "The leaderboard reports 95% document-cluster bootstrap intervals of about ±0.5 to ±1.5 points; only 13 of 53 adjacent gaps remain resolved after Holm correction, so many adjacent ranks overlap."
recommended_usage:
  - "Pin scorer 1.13.2 and dataset v1.1, and include both version numbers in any comparison table."
  - "Report the text, tables, and layout components plus the headline, and flag rows whose confidence intervals overlap instead of over-reading rank order."
  - "Inspect failed pages and high-weight tags such as tables, rotated text, or non-Latin scripts; the aggregate can hide a subsystem failure."
  - "Treat vendor-run rows and starred rows as interested evidence, and reproduce a sample locally with the public scorer."
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: []
last_reviewed: "2026-12-28"
enrichment_status: draft
enrichment_notes: "Reviewed 2026-12-28. Official: GitHub datalab-to/omni_parse_bench, HF dataset datalab-to/omni_parse_bench, arXiv:2612.37952 (posted 2026-12-22; 57,697 tests, 4,532 pages, 100 languages). README scoring rules, v1.1/1.13.2 versions, and leaderboard fetched. No hands-on run."
tags:
  - rag
  - retrieval
  - multimodal
  - evaluation
  - benchmark
  - data
---

## Overview

OmniParseBench treats a document-parsing scorer as a measuring instrument whose behaviour should be specified and tested. Posted on 2026-12-22, it replaces fuzzy edit-distance and model-judge comparisons with 57,697 deterministic pass/fail tests over 4,532 pages in 100 languages, covering text, tables, and layout. The paper reports that public document-parsing benchmarks disagree substantially and that reference answers can contain errors as large as the gaps between systems.

## What it Measures (and what it doesn’t)

- **Measures:** whether a parser preserves specific page claims about text, table cells, and layout, using a model-free scorer with explicit matching rules.
- **Does not measure:** multi-page document reasoning, retrieval or RAG answer quality, cost-efficiency by itself, or the readability of Markdown output; the score is a tested-claim recall measure.

## Dataset & Protocol

Dataset v1.1 contains 29 suites and 57,697 tests. Each test checks one claim, such as a present text span, a table-cell relationship, or a layout kind, under a declared matching rule; failed pages count every test on that page as failed. Tags never decide a verdict; they only slice results. The scorer is model-free and deterministic, and the repository includes a CHANGELOG and scoring rules so a test verdict can be audited.

- **Dataset:** OmniParseBench v1.1: 57,697 pass/fail tests on 4,532 pages in 100 languages, organised into 29 suites across text, tables, and layout.
- **Dataset URL:** https://huggingface.co/datasets/datalab-to/omni_parse_bench
- **Evaluation setup:** Run a parser to produce output files, then grade with omni-parse-bench 1.13.2 against dataset v1.1. Each test checks one claim under a declared matching rule; a failed page counts all of its tests as failed. The headline is the plain mean of the text, tables, and layout pass shares. Report the scorer and dataset versions with every score.
- **Version:** OPB v1.1, scorer 1.13.2 (arXiv:2612.37952, posted 2026-12-22)

## Metrics

- **headline parse score** — higher is better — Plain mean of the text, tables, and layout test-pass shares.
- **family test-pass share** — higher is better — Share of pass/fail tests passed in text, tables, or layout for a parser.
- **USD per 1,000 pages** — lower is better — Secondary cost column on the leaderboard; not part of the headline score.

A family's score is the share of its tests that pass. The headline score is the plain mean of the text, tables, and layout scores. The leaderboard also lists cost per 1,000 pages as a secondary column. Because scoring is deterministic, repeated grades of the same saved outputs should match; differences come from parser output, version changes, or failed pages.

## How to Run

Install the scorer and benchmark extra, inspect registered systems, initialise a small configuration, run a sample, and grade the saved outputs. The commands below follow the official quickstart; replace the API key with your own environment value.

```bash
git clone https://github.com/datalab-to/omni_parse_bench.git
cd omni_parse_bench
uv pip install 'omni-parse-bench[benchmark]==1.13.2'
export DATALAB_API_KEY=...
opb systems
opb init datalab > datalab.yaml
opb run --config datalab.yaml --set rows.sample=5 --out runs/
opb grade runs/<run>
```

The README documents open-model serving, resuming runs, and using the scorer in code. A sample run is for harness checking; report full-dataset results only after grading all pages with the pinned scorer and dataset revision.

## Known Issues, Leakage & Gaming Risks

- The benchmark is built by Datalab, whose systems appear on the leaderboard and are marked; 18,651 of 37,963 text tests involved models that helped make or verify tests.
- Scores are not comparable between v1.0 and v1.1: the scorer and dataset changed, so old rows cannot be mixed with current ones.
- The README states that OPB measures recall of tested claims, is English-heavy, and has no multi-page structure; a high score does not certify full document fidelity.
- The leaderboard reports 95% document-cluster bootstrap intervals of about ±0.5 to ±1.5 points; only 13 of 53 adjacent gaps remain resolved after Holm correction, so many adjacent ranks overlap.

The benchmark's deterministic scorer removes judge drift, but it does not remove selection bias in the tests: Datalab built the suite and appears on the leaderboard, and nearly half of the text tests involved models that helped derive or verify them. The English-heavy scope and absence of multi-page structure also limit extrapolation. When pages fail to parse or the output format is wrong, all tests on that page fail, which can amplify a small number of bad pages.

## How to Interpret Scores

- Use the component scores to see whether a parser loses tables or layout even when its overall headline is close to a rival.
- Do not rank parsers whose confidence intervals overlap; the leaderboard itself reports many unresolved adjacent gaps.
- Compare cost only after parsing quality is close; a cheap parser with weak table preservation can cost more downstream in retrieval quality.
- Check whether a starred row involved test derivation by a model family similar to the evaluated parser, and reproduce a sample with your own documents.

## Recommended Usage

- Pin scorer 1.13.2 and dataset v1.1, and include both version numbers in any comparison table.
- Report the text, tables, and layout components plus the headline, and flag rows whose confidence intervals overlap instead of over-reading rank order.
- Inspect failed pages and high-weight tags such as tables, rotated text, or non-Latin scripts; the aggregate can hide a subsystem failure.
- Treat vendor-run rows and starred rows as interested evidence, and reproduce a sample locally with the public scorer.

Use OmniParseBench when selecting a parser for RAG ingestion, document QA, or structured extraction. Add an end-to-end retrieval evaluation on your own PDFs, because passing page-level text and table tests does not guarantee that retrieval will find the right evidence. Keep the scoring version in your ingestion pipeline tests so a parser upgrade can be compared on the same ruler.

## Related Benchmarks

Existing document and RAG benchmarks such as RAGBench, CRAG, and RULER evaluate retrieval or answer quality at a different layer. OmniParseBench sits below them as a parser-scoring benchmark; DocLayout-MM-RAG Bench connects parsing to evidence-linked QA, which makes the two complementary.

## Relation to the Arsenal

OmniParseBench belongs in the multimodal document-understanding lane, where parser output feeds data-ingestion and retrieval-rag pipelines. It provides a reproducible gate for parser changes before they reach a RAG index. Pair it with RAG answer-quality benchmarks, traceable ingestion pipelines, and the catalog's document-processing tool entries so a parser regression can be caught at the source.

## Resources

- [GitHub repository](https://github.com/datalab-to/omni_parse_bench)
- [Leaderboard and methodology](https://github.com/datalab-to/omni_parse_bench/blob/main/docs/leaderboard.md)
- [Hugging Face dataset](https://huggingface.co/datasets/datalab-to/omni_parse_bench)
- [Paper (arXiv:2612.37952)](https://arxiv.org/abs/2612.37952)

---
*Last reviewed: 2026-12-28 by repo-maintainer*
