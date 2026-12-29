---
id: "fred-sembench"
title: "FRED-SemBench"
entry_type: benchmark
category: retrieval-rag
modality:
  - text
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "Whether LLM systems answer macroeconomic questions with the correct FRED series, transformation, unit, and temporal interpretation, separating retrieval failures from semantic data-access failures."
metrics:
  - name: "strict answer accuracy"
    direction: higher
    notes: "Share of questions answered with the semantically correct value from the right series, transformation, unit, and period."
  - name: "clarification accuracy"
    direction: higher
    notes: "Performance on underspecified questions where the correct behaviour is to ask for clarification rather than guess."
  - name: "boundary and coverage behaviour"
    direction: mixed
    notes: "Abstention and answered coverage on unsupported queries; higher coverage is not better when it suppresses justified abstention."
protocol:
  dataset: "FRED-SemBench: 200 questions over 50 independently selected FRED concepts, 100 verified derived fact records, and an ontology-backed Iris semantic layer with versioned concept contracts."
  dataset_url: "https://huggingface.co/datasets/wangjinh/FRED-SemBench"
  evaluation_setup: "Run the released prompts and evaluation scripts against an unaided model, FRED/Web access, and the Iris semantic layer. Separate retrieval failures from semantic data-access failures and report strict accuracy, abstention, clarification accuracy, coverage, and operational cost. Compare systems on the same question set and pre-declared support boundary."
  version: "FRED-SemBench benchmark candidate (arXiv:2612.38919, posted 2026-12-23; ACL Anthology 2026.finnlp-1.19)"
leaderboards:
  - name: "FRED-SemBench repository and reported pilot results (no live leaderboard)"
    url: "https://github.com/wjh19990923/fred-sembench"
    last_checked: "2026-12-28"
known_issues:
  - "The paper calls FRED-SemBench a 200-question benchmark candidate; it is a compact pilot set and not a broad macroeconomic reasoning suite."
  - "FRED observations are revised and vintages change; the README notes that live retrieval does not reconstruct the paper's byte-frozen historical responses unless the released snapshots are used."
  - "The Iris comparison is limited to a pre-declared support set, so its strict accuracy is not directly comparable to open-ended FRED or Web retrieval outside that boundary."
  - "The 100 derived fact records and semantic gold contracts are curated; a model can fail on transformations, units, or time periods even when retrieval returns a real FRED observation."
recommended_usage:
  - "Run `fred-sembench verify-hashes` and keep the frozen snapshots so results remain comparable as FRED data are revised."
  - "Report strict accuracy, clarification accuracy, abstention, coverage, and cost together; raw retrieval can improve numerical answers while suppressing abstention."
  - "Evaluate inside a declared concept-support boundary, and do not compare Iris-supported slice scores with unconstrained web retrieval as if they were the same task."
  - "Use the diagnostic slices to separate retrieval failure from semantic access failure before changing a model or tool."
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: []
last_reviewed: "2026-12-28"
enrichment_status: draft
enrichment_notes: "Reviewed 2026-12-28. Official: GitHub wjh19990923/fred-sembench, HF dataset wangjinh/FRED-SemBench, arXiv:2612.38919 (posted 2026-12-23; 200 questions, 50 concepts, 100 facts). README verification commands and reported slices fetched. No hands-on run."
tags:
  - rag
  - retrieval
  - evaluation
  - benchmark
  - data
  - llm
---

## Overview

FRED-SemBench tests a failure that retrieval benchmarks often miss: a system can fetch a real Federal Reserve Economic Data observation and still answer the wrong question because it chose the wrong series, transformation, unit, or time period. Posted on 2026-12-23, the benchmark has 200 questions over 50 independently selected FRED concepts and evaluates an unaided model, FRED/Web access, and an ontology-backed Iris semantic layer. The paper reports that raw retrieval raises numerical accuracy but suppresses abstention and reduces clarification accuracy, while Iris restores clarification within its declared support set.

## What it Measures (and what it doesn’t)

- **Measures:** semantic reliability of macroeconomic data access: numerical correctness, clarification on underspecified queries, abstention on unsupported queries, coverage, and cost.
- **Does not measure:** forecasting skill, causal economic reasoning, statistical modelling, or general web research; the task is to retrieve and interpret the right data series correctly.

## Dataset & Protocol

The repository contains 200 questions, 50 macroeconomic concepts, 100 verified derived fact records used to build numeric answers, and snapshot metadata with SHA-256 hashes. The ontology-backed Iris layer uses versioned concept contracts that bind user intent to provider series, transformations, units, temporal semantics, provenance, and declared coverage. Evaluation scripts reproduce the paper's slices, including an Iris-supported slice and a 48-question diagnostic slice, and can validate artifacts without third-party dependencies.

- **Dataset:** FRED-SemBench: 200 questions over 50 independently selected FRED concepts, 100 verified derived fact records, and an ontology-backed Iris semantic layer with versioned concept contracts.
- **Dataset URL:** https://huggingface.co/datasets/wangjinh/FRED-SemBench
- **Evaluation setup:** Run the released prompts and evaluation scripts against an unaided model, FRED/Web access, and the Iris semantic layer. Separate retrieval failures from semantic data-access failures and report strict accuracy, abstention, clarification accuracy, coverage, and operational cost. Compare systems on the same question set and pre-declared support boundary.
- **Version:** FRED-SemBench benchmark candidate (arXiv:2612.38919, posted 2026-12-23; ACL Anthology 2026.finnlp-1.19)

## Metrics

- **strict answer accuracy** — higher is better — Share of questions answered with the semantically correct value from the right series, transformation, unit, and period.
- **clarification accuracy** — higher is better — Performance on underspecified questions where the correct behaviour is to ask for clarification rather than guess.
- **boundary and coverage behaviour** — mixed direction is better — Abstention and answered coverage on unsupported queries; higher coverage is not better when it suppresses justified abstention.

Strict accuracy requires the right value and semantic contract, not just a real FRED number. Clarification accuracy scores whether the system asks for missing details, such as a time period or unit, instead of guessing. Coverage and abstention are reported together because a system can raise answered accuracy by refusing uncertain queries; the paper's trade-off analysis shows why those numbers must be read as a set.

## How to Run

Clone the repository, install the package, and run the validation, hash, paper-reproduction, and manifest commands. These commands come from the official README and require Python 3.10 or newer.

```bash
git clone https://github.com/wjh19990923/fred-sembench.git
cd fred-sembench
python -m pip install .
fred-sembench validate
fred-sembench verify-hashes
fred-sembench reproduce-paper
fred-sembench manifest
```

Current FRED observations can be fetched with `fred-sembench fetch-fred SERIES_ID` after setting `FRED_API_KEY`; this live path does not reproduce the historical frozen responses. Keep API keys in environment variables and out of logs.

## Known Issues, Leakage & Gaming Risks

- The paper calls FRED-SemBench a 200-question benchmark candidate; it is a compact pilot set and not a broad macroeconomic reasoning suite.
- FRED observations are revised and vintages change; the README notes that live retrieval does not reconstruct the paper's byte-frozen historical responses unless the released snapshots are used.
- The Iris comparison is limited to a pre-declared support set, so its strict accuracy is not directly comparable to open-ended FRED or Web retrieval outside that boundary.
- The 100 derived fact records and semantic gold contracts are curated; a model can fail on transformations, units, or time periods even when retrieval returns a real FRED observation.

Data access is not the same as semantic access: a retrieved number can be valid and still refer to a different series, a year-over-year versus level transformation, or a different unit. The benchmark is deliberately small and uses curated gold contracts, so per-question failures are more informative than one aggregate. Time sensitivity is another risk: revisions, rebenchmarking, and provider schema changes can alter answers, which is why frozen snapshots and hash verification matter.

## How to Interpret Scores

- A system with higher numerical accuracy but lower clarification accuracy may be answering underspecified questions confidently and wrongly.
- Read the Iris-supported slice separately from the 48-question diagnostic slice; the support boundary changes which questions count.
- Treat abstention as a legitimate boundary behaviour, not a failure to hide; report coverage beside accuracy.
- Use the hash manifest to confirm the data snapshot before comparing a new run with the paper's reported numbers.

## Recommended Usage

- Run `fred-sembench verify-hashes` and keep the frozen snapshots so results remain comparable as FRED data are revised.
- Report strict accuracy, clarification accuracy, abstention, coverage, and cost together; raw retrieval can improve numerical answers while suppressing abstention.
- Evaluate inside a declared concept-support boundary, and do not compare Iris-supported slice scores with unconstrained web retrieval as if they were the same task.
- Use the diagnostic slices to separate retrieval failure from semantic access failure before changing a model or tool.

Use FRED-SemBench when building agents that query economic or financial APIs. It is a useful template for other data-series benchmarks because it evaluates semantic contracts and clarification, not just retrieval hit rate. Pair it with your own licensed data provider, frozen snapshots, and a human check for high-stakes financial analysis.

## Related Benchmarks

Existing retrieval benchmarks such as FinanceBench and Natural Questions test document QA or retrieval, while FRED-SemBench targets semantic data access over structured economic time series. It is closer to a tool-use and data-interpretation evaluation than to a document-RAG benchmark, so it should be paired with both.

## Relation to the Arsenal

FRED-SemBench belongs in the retrieval-rag and tool-use evaluation lane for structured data. It shows why RAG quality must be measured at the semantic-contract layer, not only at document retrieval. Use it with the catalog's data-ingestion and structured-output guidance, and with traces that record the series, transformation, unit, and time range used.

## Resources

- [GitHub repository](https://github.com/wjh19990923/fred-sembench)
- [Hugging Face dataset](https://huggingface.co/datasets/wangjinh/FRED-SemBench)
- [Paper (arXiv:2612.38919)](https://arxiv.org/abs/2612.38919)
- [ACL Anthology record](https://aclanthology.org/2026.finnlp-1.19/)

---
*Last reviewed: 2026-12-28 by repo-maintainer*
