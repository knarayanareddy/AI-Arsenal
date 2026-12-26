---
id: spider-2
title: "Spider 2.0"
entry_type: benchmark
category: code
modality: [text, code]
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "Enterprise text-to-SQL workflows: can a coding agent explore large databases and produce working SQL across multi-query, cloud-hosted tasks?"
metrics:
  - name: "execution accuracy"
    direction: higher
    notes: "Share of tasks whose SQL or workflow produces the expected result on the test database"
  - name: "subset scores"
    direction: higher
    notes: "Separate results for Spider 2.0-Snow, Spider 2.0-Lite, and Spider 2.0-DBT"
protocol:
  dataset: "Spider 2.0: 632 real-world enterprise text-to-SQL workflow problems; Spider 2.0-Snow has 547 tasks, Lite has 547 tasks across BigQuery, Snowflake, and SQLite, and DBT has 68 tasks"
  dataset_url: "https://github.com/xlang-ai/Spider2"
  evaluation_setup: "Give the agent the database context, schemas, and a workflow question; it can inspect the database and submit SQL or a database agent workflow. Execution accuracy is checked on the target database."
  version: "ICLR 2025 release; see repository update log for data changes"
leaderboards:
  - name: "Spider 2.0 leaderboard"
    url: "https://spider2-sql.github.io/"
    last_checked: '2026-12-25'
known_issues:
  - "Spider 2.0-Snow and Spider 2.0-Lite differ in database platform and access; results depend on cloud credentials and query queueing"
  - "Some databases or gold answers are only partially released to protect benchmark integrity, limiting independent checks"
  - "The benchmark has been updated since release; a score may refer to a different data snapshot"
  - "SQL-dialect differences and hosted database costs can cause failures unrelated to reasoning"
recommended_usage:
  - "Use Spider 2.0 when evaluating text-to-SQL or database agents on enterprise-scale schemas and real workflows"
  - "Report the subset (Snow, Lite, or DBT), exact data snapshot, and database platform"
  - "Inspect syntax and execution errors separately from semantic query errors"
last_reviewed: '2026-12-25'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [bird-sql, ds-1000, bigcodebench, swe-bench]
enrichment_status: reviewed
enrichment_notes: "Verified against spider2-sql.github.io, the xlang-ai/Spider2 repository, and arXiv:2411.07763 on 2026-12-25. No hands-on run; task counts and subsets come from the repository README.\n\nPromoted draft→reviewed on 2026-12-25 by scripts/promote-drafts.js (review record complete, third-party signal present, coupling rules passed). Batch report: docs/reports/draft-promotion-2026-12-25.md"
tags: [evaluation, code-gen, data, benchmark]
---

## Overview

Spider 2.0 moves text-to-SQL evaluation from small textbook schemas to enterprise workflows. Its 632 problems are derived from real data applications, often with databases exceeding a thousand columns and hosted on BigQuery, Snowflake, or SQLite.

The benchmark offers several settings: Spider 2.0-Snow with 547 tasks, Spider 2.0-Lite with 547 tasks across multiple database systems, and Spider 2.0-DBT with 68 code-agent tasks. Agents may need to inspect schemas, run queries, and produce multi-statement SQL.

## What it Measures (and what it doesn’t)

Measures schema exploration, SQL dialect knowledge, multi-query workflow execution, and tool use in database environments.

Does not measure natural-language conversation quality, report design, or business correctness beyond the execution result. It also does not remove the effect of hosting choices, database permissions, and query timeouts.

## Dataset & Protocol

- **Dataset:** 632 enterprise text-to-SQL workflow problems across Snowflake, BigQuery, SQLite, and DBT settings.
- **Dataset URL:** https://github.com/xlang-ai/Spider2
- **Evaluation setup:** provide the question and database context, let the agent explore and write SQL, then execute against the target database and compare results. Use the official evaluator for the chosen subset.
- **Version:** ICLR 2025 release; the repository maintains a data update log.

## Metrics

- **execution accuracy:** result correctness after running the submitted SQL or workflow.
- **subset scores:** Snow, Lite, and DBT results, which should be reported separately.

## How to Run

The repository includes the dataset files and evaluator. Cloud databases require credentials and may incur query costs.

```bash
git clone https://github.com/xlang-ai/Spider2
cd Spider2
# Follow the README for spider2-lite, spider2-snow, or spider2-dbt evaluation.
```

## Known Issues, Leakage & Gaming Risks

- Hosted database costs and queue limits are part of the setup; a fair comparison includes the same database plan and timeouts.
- Only partial gold SQL is released, which protects the benchmark but limits deep error analysis by outsiders.
- Data updates can change scores, so record the snapshot date.
- SQL dialect and warehouse-specific functions make cross-platform comparisons tricky.

## How to Interpret Scores

Read the subset and database platform first. Snowflake, Lite, and DBT results are not interchangeable. Separate syntax failures from semantic result mismatches and from infrastructure timeouts. A high score on Spider 1.0 or BIRD does not predict Spider 2.0 success, because the schema size and workflow complexity are materially higher.

## Recommended Usage

Use Spider 2.0 for database-copilot and analytics-agent evaluation. It is the natural companion to BIRD for text-to-SQL and to DS-1000 for Python data work. For repository-level code agents, use SWE-bench Pro.

## Related Benchmarks

- [BIRD (Big Bench for Large-Scale Database Grounded Text-to-SQL)](../code/bird-sql.md) — large-scale text-to-SQL benchmark
- [DS-1000](./ds-1000.md) — data-science code generation
- [BigCodeBench](../../projects/benchmarks-and-evals/bigcodebench.md) — library-composition code tasks
- [SWE-bench](./swe-bench.md) — repository issue resolution

## Relation to the Arsenal

Spider 2.0 is the enterprise database-agent benchmark in the catalog. It connects to data-pipeline projects, SQL tools, and tips about schema exploration and query validation.

## Resources

- [Spider 2.0 website and leaderboard](https://spider2-sql.github.io/)
- [GitHub repository](https://github.com/xlang-ai/Spider2)
- [Paper](https://arxiv.org/abs/2411.07763)
- [Data update log](https://docs.google.com/document/d/1a69mxO7m1nMndXp8H_-aggvYDbcbiS3rV9GPXEw-DeM/edit)
