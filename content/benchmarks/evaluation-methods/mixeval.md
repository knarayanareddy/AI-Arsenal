---
id: mixeval
title: "MixEval"
entry_type: benchmark
category: evaluation-methods
modality: [text]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "A ground-truth-based dynamic benchmark mixing real user queries with matching items from existing benchmarks, designed to correlate with human preference while running cheaply."
metrics:
  - name: "overall accuracy"
    direction: higher
    notes: "Accuracy on the mixed benchmark in free-form or multiple-choice format"
  - name: "MixEval-Hard accuracy"
    direction: higher
    notes: "Score on the harder subset used to separate strong models"
protocol:
  dataset: "MixEval and MixEval-Hard, each with free-form and multiple-choice splits, updated through a query-matching pipeline"
  dataset_url: "https://huggingface.co/datasets/MixEval/MixEval"
  evaluation_setup: "Run the model on each mixed query from the current dataset version and grade against ground-truth answers. Report the dataset version, split, and free-form versus multiple-choice setting."
  version: "Dynamic version 2024-06-01 in the original release; check repository for newer updates"
leaderboards:
  - name: "MixEval leaderboard"
    url: "https://mixeval.github.io/"
    last_checked: '2026-12-25'
known_issues:
  - "The dynamic version is a snapshot; scores from different update versions are not directly comparable"
  - "Matching web queries to benchmark questions can introduce distribution mismatches or benchmark-pool bias"
  - "The benchmark's correlation with Chatbot Arena was reported on 2024-era models and may not hold for newer models"
  - "Public datasets and prompts can enter training data; periodic updates mitigate but do not eliminate contamination"
recommended_usage:
  - "Use MixEval as a fast, low-cost general-purpose preference proxy when running a full arena or large eval is not practical"
  - "Report the dataset version, split, and evaluation format, and do not mix free-form and multiple-choice scores"
  - "Pair with task-specific benchmarks for the capability you actually deploy"
last_reviewed: '2026-12-25'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [lmarena, arena-hard, alpacaeval, mt-bench]
enrichment_status: reviewed
enrichment_notes: "Verified against mixeval.github.io, the Psycoy/MixEval repository, the Hugging Face dataset, and arXiv:2406.06565 on 2026-12-25. No hands-on run; dataset structure and the 2024-06-01 version come from the project page and paper."
tags: [evaluation, llm, benchmark]
---

## Overview

MixEval is a ground-truth-based benchmark assembled by matching real user queries to similar questions from existing benchmarks. The result is a compact evaluation that is much cheaper than a full arena and was designed to correlate with human preference rankings.

It includes MixEval and a harder MixEval-Hard subset, each with free-form and multiple-choice formats. The original release described a dynamic update pipeline, though the public version has a dated snapshot that needs checking before use.

## What it Measures (and what it doesn’t)

Measures general-purpose model accuracy on a distribution matched to web user queries, with ground-truth answers rather than LLM judges.

Does not measure safety, tool use, coding ability, or domain expertise. It also does not guarantee that the query-matching process captures the current distribution of user requests.

## Dataset & Protocol

- **Dataset:** MixEval and MixEval-Hard in free-form and multiple-choice formats.
- **Dataset URL:** https://huggingface.co/datasets/MixEval/MixEval
- **Evaluation setup:** run the model on the chosen split, grade against reference answers, and report accuracy. Record the dataset version and formatting.
- **Version:** original release shows the dynamic 2024-06-01 version; check the repository for current files.

## Metrics

- **overall accuracy:** score on the selected MixEval split.
- **MixEval-Hard accuracy:** harder-subset score for strong-model separation.
- **format and version:** free-form vs multiple-choice and dataset update date.

## How to Run

Clone the MixEval repository or load the dataset from Hugging Face, then run the official evaluation code with a model adapter.

```bash
git clone https://github.com/Psycoy/MixEval
cd MixEval
# Follow the README to select a version/split and evaluate a model.
```

## Known Issues, Leakage & Gaming Risks

- The public snapshot is dated; verify that the leaderboard and dataset versions match before comparing.
- Query matching can bias the mixture toward particular benchmark sources or question styles.
- Ground-truth labels are public and could enter training data.
- The claimed correlation with human preference is empirical and model-era dependent; do not assume it holds for every new model.

## How to Interpret Scores

Read the dataset version and format first. Compare free-form with free-form and multiple-choice with multiple-choice. Treat MixEval as a quick preference-aligned proxy, not a substitute for a task benchmark or a current human evaluation.

## Recommended Usage

Use MixEval for rapid model triage and as a lower-cost signal alongside human preference data. Pair it with LMArena for human preference and with a domain benchmark such as SWE-bench or IFBench for specific capabilities.

## Related Benchmarks

- [LMArena](../evaluation-methods/lmarena.md) — human-preference arena
- [Arena-Hard-Auto](../evaluation-methods/arena-hard.md) — automated arena-style evaluation
- [AlpacaEval 2.0](../evaluation-methods/alpacaeval.md) — pairwise preference benchmark
- [MT-Bench](../evaluation-methods/mt-bench.md) — multi-turn judge evaluation

## Relation to the Arsenal

MixEval is the preference-aligned benchmark mixture in the catalog. It complements evaluation projects, LLM-judge tips, and guidance on benchmark contamination and versioning.

## Resources

- [MixEval project page and leaderboard](https://mixeval.github.io/)
- [GitHub repository](https://github.com/Psycoy/MixEval/)
- [Dataset (Hugging Face)](https://huggingface.co/datasets/MixEval/MixEval)
- [Paper](https://arxiv.org/abs/2406.06565)
