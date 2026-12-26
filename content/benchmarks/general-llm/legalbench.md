---
id: legalbench
title: "LegalBench"
entry_type: benchmark
category: general-llm
modality: [text]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "Legal reasoning across 162 collaboratively built tasks, grouped into six types of legal reasoning such as issue spotting, rule recall, rule application, and interpretation."
metrics:
  - name: "task accuracy"
    direction: higher
    notes: "Per-task accuracy; tasks vary in format and chance baseline"
  - name: "aggregate score"
    direction: higher
    notes: "Average over tasks, useful only when reported with task-level detail and baseline"
protocol:
  dataset: "LegalBench: 162 tasks from 40 contributors, with input-output pairs and six legal reasoning categories"
  dataset_url: "https://huggingface.co/datasets/nguha/legalbench"
  evaluation_setup: "Run the model on each task with the task's prompt format and score against the task's labels. Report per-task accuracy alongside a task-appropriate baseline."
  version: "LegalBench release (2023); third-party leaderboard results updated by Vals AI"
leaderboards:
  - name: "LegalBench leaderboard (Vals AI)"
    url: "https://www.vals.ai/benchmarks/legal_bench"
    last_checked: '2026-12-25'
known_issues:
  - "The 162 tasks are heterogeneous; a single average mixes classification, retrieval-like, and reasoning tasks with different chance baselines"
  - "English and U.S.-centric legal sources dominate; cross-jurisdiction transfer is not established"
  - "The official project is a task collection rather than a continuously maintained leaderboard; the Vals AI board is third-party"
  - "LegalBench is not a substitute for licensed legal advice or professional liability review"
recommended_usage:
  - "Use LegalBench to test legal reasoning breadth and to compare models on specific task families"
  - "Report per-task and per-category accuracy with baselines; do not rely on the aggregate alone"
  - "Validate on your jurisdiction's statutes and documents, because LegalBench is English and largely U.S.-oriented"
last_reviewed: '2026-12-25'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [healthbench, mmlu, supergpqa]
enrichment_status: reviewed
enrichment_notes: "Verified against the LegalBench project page, the nguha/legalbench dataset, the Vals AI leaderboard, and arXiv:2308.11462 on 2026-12-25. No hands-on run.\n\nPromoted draft→reviewed on 2026-12-25 by scripts/promote-drafts.js (review record complete, third-party signal present, coupling rules passed). Batch report: docs/reports/draft-promotion-2026-12-25.md"
tags: [evaluation, reasoning, llm, benchmark]
---

## Overview

LegalBench is a collaborative benchmark for legal reasoning in language models. It consists of 162 tasks contributed by 40 people, spanning six categories of legal reasoning, from issue spotting and rule recall to rule application and interpretation.

Each task has its own input-output format and labels. Some tasks ask whether a fact pattern satisfies a rule, others classify evidence or interpret contract language. The benchmark is designed as a broad diagnostic, not a single pass/fail exam.

## What it Measures (and what it doesn’t)

Measures legal reasoning and classification on task-specific datasets, including rule application, issue spotting, and legal interpretation.

Does not measure jurisdiction-specific legal practice, client communication, document drafting quality, or legal research accuracy. It also does not establish competence to give legal advice.

## Dataset & Protocol

- **Dataset:** 162 tasks with input-output pairs from 40 contributors, organized into six legal reasoning categories.
- **Dataset URL:** https://huggingface.co/datasets/nguha/legalbench
- **Evaluation setup:** use each task's prompt and label format, score per-task accuracy, and report category-level results with chance baselines. The third-party Vals AI leaderboard runs a fixed collection of tasks.
- **Version:** original LegalBench release; live leaderboard maintained by Vals AI.

## Metrics

- **task accuracy:** accuracy on each task's labels.
- **category aggregate:** average by legal reasoning type, with task-level detail.

## How to Run

Load the dataset from Hugging Face and use the task-specific prompt templates. The LegalBench repository provides prompts for different task formats.

```python
from datasets import load_dataset
# Each LegalBench task has its own config; run task-specific prompts and score labels.
# See https://github.com/HazyResearch/legalbench for prompt templates.
```

## Known Issues, Leakage & Gaming Risks

- Aggregate accuracy across heterogeneous tasks can be misleading; always include per-task results and baselines.
- Task labels can be noisy or reflect one contributor's interpretive judgment.
- Public tasks and legal source texts may be in training data.
- The Vals AI leaderboard is a third-party evaluation whose model set and prompt handling may not match the original project.

## How to Interpret Scores

Read the category and task breakdown, not just the average. A model that does well on rule recall may fail on rule application. Check chance baselines for classification tasks and compare results on the same task subset. Treat a high score as evidence of task performance, not legal competence.

## Recommended Usage

Use LegalBench to explore model capability on structured legal reasoning tasks and to select models for legal-information products with human review. Pair it with supervised validation on your jurisdiction's documents. Do not use it as a legal-compliance gate by itself.

## Related Benchmarks

- [HealthBench](../general-llm/healthbench.md) — physician-rubric health responses
- [MMLU](../general-llm/mmlu.md) — broad academic knowledge
- [SuperGPQA](../general-llm/supergpqa.md) — specialist graduate knowledge

## Relation to the Arsenal

LegalBench is the legal-reasoning benchmark in the catalog. It complements evaluation guidance, domain-specific safety tips, and the catalog's responsible-use framing for high-stakes assistants.

## Resources

- [LegalBench project page](https://hazyresearch.stanford.edu/legalbench)
- [Dataset (Hugging Face)](https://huggingface.co/datasets/nguha/legalbench)
- [GitHub repository](https://github.com/HazyResearch/legalbench)
- [Vals AI leaderboard](https://www.vals.ai/benchmarks/legal_bench)
- [Paper](https://arxiv.org/abs/2308.11462)
