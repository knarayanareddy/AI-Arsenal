---
id: financebench
title: "FinanceBench"
entry_type: benchmark
category: retrieval-rag
modality: [text]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "Open-book financial question answering over public company filings, where the model must find figures and compute answers from 10-K, 10-Q, 8-K, and earnings documents."
metrics:
  - name: "answer accuracy"
    direction: higher
    notes: "Share of questions answered correctly under human or automated grading"
  - name: "closed-book vs open-book delta"
    direction: higher
    notes: "Difference between answering from filings and answering without them, useful for measuring grounding"
protocol:
  dataset: "FinanceBench: 10,231 questions over 361 public filings; 150 annotated questions are publicly released with source PDFs"
  dataset_url: "https://huggingface.co/datasets/PatronusAI/financebench"
  evaluation_setup: "Give the system the filing documents and question, collect an answer, and grade it against the reference answer with the benchmark rubric. Report retrieval/no-retrieval settings separately."
  version: "2023 release; public 150-case subset"
leaderboards:
  - name: "FinanceBench leaderboard (benchmarks.finance)"
    url: "https://benchmarks.finance/leaderboards/financebench/"
    last_checked: '2026-12-25'
known_issues:
  - "Only 150 annotated cases are public; the full 10,231-question set is not openly distributed, limiting independent evaluation"
  - "Answers often require numeric calculations and unit/rounding conventions; small formatting differences can be judged wrong"
  - "Retrieval quality, chunking, and long-context setup vary widely across systems, so scores are not purely model comparisons"
  - "Filings and accounting standards change over time; static questions may age"
recommended_usage:
  - "Use FinanceBench to test document-grounded financial QA, especially table retrieval and numerical reasoning"
  - "Report the public subset, retrieval setup, and grading rubric; separate retrieval failures from arithmetic errors"
  - "Build an internal finance QA set from current filings for production decisions"
last_reviewed: '2026-12-25'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [frames, crag, natural-questions, loft]
enrichment_status: reviewed
enrichment_notes: "Verified against the Patronus AI FinanceBench page, the Hugging Face dataset, the GitHub repository, benchmarks.finance leaderboard, and arXiv:2311.11944 on 2026-12-25. No hands-on run; 10,231 questions, 361 filings, and the 150-case public sample come from the paper and benchmark directory."
tags: [evaluation, retrieval, rag, benchmark]
---

## Overview

FinanceBench evaluates open-book question answering over financial filings. Questions ask about figures and facts in 10-K, 10-Q, 8-K, and earnings documents, and correct answers often require locating a value in a table and performing a small calculation.

The full set has 10,231 questions over 361 public filings, but only 150 annotated cases are publicly released. It is useful for testing document retrieval and numerical grounding in a high-stakes domain where approximate answers are not acceptable.

## What it Measures (and what it doesn’t)

Measures retrieval of relevant filing content, table and text comprehension, and numerical answer accuracy in an open-book setting.

Does not measure investment judgement, forecast quality, or regulatory compliance. It also does not provide a full public test set, so outside evaluations are limited to the released sample unless given access.

## Dataset & Protocol

- **Dataset:** 10,231 questions over 361 public filings; 150 annotated cases are public with source documents and model outputs.
- **Dataset URL:** https://huggingface.co/datasets/PatronusAI/financebench
- **Evaluation setup:** give the system the filing and question, collect the answer, and grade with the benchmark rubric. Compare closed-book and open-book runs to measure grounding.
- **Version:** 2023 release; public 150-case annotated subset.

## Metrics

- **answer accuracy:** correctness under the FinanceBench grading rubric.
- **open-book vs closed-book:** grounding gain from filing access.
- **manual error categories:** retrieval, table extraction, arithmetic, and unit errors.

## How to Run

Download the public subset from Hugging Face and use the evaluation code in the FinanceBench repository. You must provide the retrieval and generation pipeline.

```bash
git clone https://github.com/patronus-ai/financebench
cd financebench
# Follow the README to load PatronusAI/financebench and evaluate answers.
```

## Known Issues, Leakage & Gaming Risks

- The public subset is small and may not represent the full filing and question mix.
- Numeric grading is sensitive to rounding, units, and whether a short answer includes extra explanation.
- Long PDFs and tables challenge chunking and retrieval; many failures are pipeline failures rather than reasoning failures.
- Some filings are old; accounting rules and company facts change.

## How to Interpret Scores

Read accuracy with the retrieval configuration and error analysis. Separate retrieval misses from arithmetic mistakes. A high closed-book score can indicate memorized facts rather than grounding, so compare open-book and closed-book runs.

## Recommended Usage

Use FinanceBench to evaluate document RAG on financial filings and to test table-aware parsers. Pair it with FRAMES for factual retrieval and with CRAG for broader question types. For production, build an internal evaluation from current filings and your own grading policy.

## Related Benchmarks

- [FRAMES](../retrieval-rag/frames.md) — factuality, retrieval, and reasoning
- [CRAG](../retrieval-rag/crag.md) — comprehensive RAG factuality benchmark
- [Natural Questions](../retrieval-rag/natural-questions.md) — open-domain QA
- [LOFT](../retrieval-rag/loft.md) — long-context retrieval and reasoning frontiers

## Relation to the Arsenal

FinanceBench is the financial-document RAG benchmark in the catalog. It complements document-parsing projects, retrieval tips, and guidance on table extraction and numeric validation.

## Resources

- [FinanceBench research page](https://www.patronus.ai/research/financebench)
- [Dataset (Hugging Face)](https://huggingface.co/datasets/PatronusAI/financebench)
- [GitHub repository](https://github.com/patronus-ai/financebench)
- [benchmarks.finance leaderboard](https://benchmarks.finance/leaderboards/financebench/)
- [Paper](https://arxiv.org/abs/2311.11944)
