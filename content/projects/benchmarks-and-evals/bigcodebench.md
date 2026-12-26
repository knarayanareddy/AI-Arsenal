---
id: bigcodebench
name: "BigCodeBench"
version_tracked: null
artifact_type: dataset
category: evaluation
subcategory: evaluation
description: "Code-generation benchmark testing diverse function calls and complex instructions across 139 libraries — the harder successor to HumanEval"
github_url: "https://github.com/bigcode-project/bigcodebench"
license: "Apache-2.0"
primary_language: Python
org_or_maintainer: "BigCode"
tags: [evaluation, code-gen, llm]
maturity: production
cost_model: open-source
github_stars: 519
github_stars_last_30d: 3
trending_score: 14
last_commit: "2026-01-03"
docs_url: "https://bigcode-bench.github.io/"
demo_url: null
paper_url: "https://arxiv.org/abs/2406.15877"
paper_id: null
phase: benchmark-and-eval
domain: [language, reasoning]
relation_to_stack: [study-and-reference]
health_signals: [research-origin, org-backed, actively-maintained]
ecosystem_role:
  - "The 'HumanEval is saturated' answer for practical code generation: 1,140 tasks requiring real library usage (pandas, requests, matplotlib across 139 libraries) with branch-coverage test suites, measuring whether models can compose APIs rather than write algorithmic toy functions."
best_for:
  - "You are comparing code models on realistic library-composition tasks — average 5.6 test cases per task with ~99% branch coverage makes pass@k scores far more meaningful than HumanEval's"
  - "You want both completion and instruction-following variants — BigCodeBench-Complete (docstring-driven) and -Instruct (NL-driven) separate raw coding ability from instruction alignment"
avoid_if:
  - "You need repo-scale, multi-file evaluation — tasks are single-function; SWE-bench and Terminal-Bench cover repository and operational settings"
  - "You need contamination-proof scoring for the newest models — the dataset is public and static; LiveCodeBench's rolling problems address recency better"
upstream_dependencies: []
downstream_consumers: []
alternatives: [swe-bench, livecodebench]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: 'reviewed'
enrichment_notes: "Reviewed 2026-12-26. Official: bigcode-project/bigcodebench README, site and arXiv:2406.15877; 1,140 Python tasks, 139 libraries and Complete/Instruct/Hard splits confirmed; repo archived. Independent: HoneyHive explainer (https://www.honeyhive.ai/learn/bigcodebench) confirms task structure and scoring. No benchmark run."
added_date: "2026-07-08"
last_reviewed: "2026-12-26"
added_by: maintainer
reviewed_by: ai-assisted
buzz_sources: [{"source": "github-trending", "url": "https://github.com/bigcode-project/bigcodebench", "date": "2026-07-08", "description": "513 stars on GitHub as of 2026-07-08 (GitHub API)"}]
featured: false
status: archived
---

## Overview

A benchmark for code generation with diverse function calls and complex instructions: 1,140 Python tasks that require composing calls across 139 libraries and 7 domains, each verified by rigorous test suites. It was built by the BigCode community (the org behind StarCoder and The Stack) explicitly to replace saturated algorithm-puzzle benchmarks with practically-flavored tasks.

## Why it's in the Arsenal

BigCodeBench appears in this catalog as a reference point for the benchmark-and-eval phase; the useful question is whether the number it produces would change a decision you are actually facing. The sections below state what it claims to do and what adopting it would commit you to.

## Architecture

Each task couples a natural-language-rich prompt (Complete: full docstring; Instruct: terse instruction; Hard: a curated difficult subset) with a hidden test suite averaging 5.6 cases at ~99% branch coverage, executed in a sandboxed evaluation harness. Scoring is calibrated pass@k; an Evaluation-as-a-Service leaderboard (with Hugging Face-hosted execution) keeps results comparable across submissions.

## Ecosystem Position

Upstream: BigCode's open-governance data/model ecosystem. Competing/complementary: HumanEval/MBPP (predecessors, now saturated), LiveCodeBench (contamination-resistant rolling problems), SWE-bench (repo-level fixes). Model releases from Qwen, DeepSeek and Meta routinely cite BigCodeBench-Hard scores, making it part of the standard code-model report card.

## Getting Started

```bash
pip install bigcodebench
bigcodebench.generate --model <model-id> --split complete --subset hard --backend vllm
bigcodebench.evaluate --split complete --subset hard --samples <generated>.jsonl
```

## Key Use Cases

1. **Running BigCodeBench on your own workload**: the published score conditions on someone else's tasks, harness and prompt, so reproduce it on a slice of your data before treating it as a decision input.
2. **What the BigCodeBench scenarios have in common**: each describes a measurement that would change a decision rather than a number that is merely interesting.
3. **Choosing between candidates**: compare BigCodeBench against `swe-bench`, `livecodebench` on the same task with the same data, and record which you would abandon first — that decision, not the feature list, is what this entry should inform.

## Strengths

- Beyond the headline description, BigCodeBench's architecture section is the honest source: each task couples a natural-language-rich prompt (Complete: full docstring; Instruct: terse instruction; Hard: a curated difficult subset) with a hidden test suite averaging 5.6 cases at ~99% branch coverage, executed in a sandboxed evaluation harness. Scoring is calibrated pass@k; an Evaluation-as-a-Service leaderboard (with Hugging Face-hosted execution) keeps results comparable across submissions.
- Sits in the benchmark-and-eval phase alongside the alternatives named in its Ecosystem Position section; cross-phase comparison is usually a category error rather than a useful alternative.
- Maturity is recorded as production, so the interface is treated as stable enough to build against — which still says nothing about behaviour at your load, and that is the gap to measure.

## Limitations

- Adoption risk for BigCodeBench is mostly operational rather than technical — resource cost at your scale, dependency failure behaviour, and the upgrade path when interfaces move.
- Nothing in this entry substitutes for running BigCodeBench against your own data; the specifics that decide adoption — your corpus, your latency budget, your ops capacity — are not represented here.
- Where BigCodeBench overlaps `swe-bench`, `livecodebench`, the overlap is real and choosing between them on feature lists alone is the mistake; the deciding axis is usually operational.
- The repository is archived, so the dataset and harness are frozen: fine for reproducing a published number, not for tracking a model released after that date.

## Relation to the Arsenal

This is the practical-coding benchmark in content/projects/benchmarks-and-evals, and the number to read it alongside is HumanEval for self-contained single-function tasks and SWE-Bench for repository-scale work: the unit of evaluation here is a generated function graded by executing it against unit tests, not a merged patch. Where you want to grade your own product instead of a public model, the evaluation tooling in content/tools/evaluation-and-observability is the place to look.

## Resources

- [GitHub](https://github.com/bigcode-project/bigcodebench)
- [Documentation](https://bigcode-bench.github.io/)

---
*Last reviewed: 2026-07-08 by @maintainer; github_stars 513 as of 2026-07-08; last commit 2026-01-03; both verified via the GitHub API.*
