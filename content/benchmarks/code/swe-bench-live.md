---
id: swe-bench-live
title: "SWE-bench-Live"
entry_type: benchmark
category: code
modality: [code, text]
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "Automatically updated issue-resolution tasks from real GitHub repositories, with Python, multi-language and Windows splits and frozen lite/verified subsets for comparable evaluation."
metrics:
  - name: "resolved rate"
    direction: higher
    notes: "Share of issue tasks resolved by the agent's patch under the task tests"
  - name: "valid instances"
    direction: higher
    notes: "Count of task instances included in a reported aggregate; record it with the score to make updates visible"
protocol:
  dataset: "SWE-bench-Live: live-updatable task instances from GitHub issues created since 2024, with Python, MultiLang and Windows splits. Paper's initial release: 1,319 tasks from 93 repositories"
  dataset_url: "https://huggingface.co/datasets/SWE-bench-Live/SWE-bench-Live"
  evaluation_setup: "Run the agent on a GitHub issue from a chosen split, apply the generated patch and run the task's tests inside its Docker image. Report resolved rate and the number of valid instances. Use the frozen lite or verified split for leaderboard comparisons and record the dataset date/snapshot; live and test splits receive new tasks."
  version: "Continuously updated. The initial paper release (May 2025) had 1,319 tasks; the README reports MultiLang and Windows additions in 2026 (MultiLang 1,077 instances across 431 repositories as of 2026-08-21; Windows 66 instances)"
leaderboards:
  - name: "SWE-bench-Live leaderboard"
    url: "https://swe-bench-live.github.io/"
    last_checked: "2026-12-26"
known_issues:
  - "The benchmark updates over time; live scores from different dates are not comparable. Use the frozen lite or verified splits for like-for-like comparisons"
  - "Tasks are produced by an automated curation pipeline (RepoLaunch), so instance validity and environment behaviour can vary"
  - "MultiLang and Windows splits have different sizes, languages and operating-system requirements than the Python split"
  - "Public GitHub issues created since 2024 can enter later training corpora, so freshness only reduces contamination risk rather than removing it"
recommended_usage:
  - "Use SWE-bench-Live to evaluate coding agents on recent GitHub issues and to check whether performance holds outside static benchmarks"
  - "Report the split, snapshot date, valid-instance count, harness and tool policy; never compare live snapshots across dates without qualification"
  - "Pair it with SWE-rebench for a second time-windowed benchmark and SWE-bench Verified for a fixed reference point"
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [swe-bench, swe-bench-multilingual, swe-rebench, swe-bench-pro]
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: swe-bench-live.github.io, microsoft/SWE-bench-Live, Hugging Face datasets, arXiv:2505.23419 (1,319 initial tasks, 93 repos; lite/verified; MultiLang/Windows). Independent: Evals Review comparison (https://evalsreview.com/compare/swe-bench-vs-swe-bench-live) confirms contamination and split caveats. No hands-on run."
tags: [evaluation, code-gen, agents, benchmark]
---

## Overview

SWE-bench-Live is an automatically updating version of the SWE-bench idea. It mines recent GitHub issues, builds Docker environments for them and publishes task sets for benchmarking coding agents. The 2025 paper described an initial release of 1,319 tasks from 93 repositories, all derived from issues created since 2024.

The benchmark addresses staleness in static SWE benchmarks. Rather than freezing a task list forever, its pipeline (RepoLaunch) can add new issues, while separate lite and verified splits stay frozen so teams can compare results over time. MultiLang and Windows splits extend the evaluation beyond Python and Linux.

## What it Measures (and what it doesn’t)

- **Measures:** whether an agent can resolve recent real-world GitHub issues by producing a patch that passes the repository's tests in a reproducible Docker environment.
- **Does not measure:** code review quality, long-horizon feature design, production reliability, or non-test-verifiable maintenance work.
- It does not produce a stable model ranking independent of time. The task distribution, snapshot and harness all change what the score means.

## Dataset & Protocol

- **Dataset:** GitHub issue-resolution tasks with dedicated Docker images, split into Python, MultiLang and Windows sets. The Python dataset is on Hugging Face; the README reports the MultiLang split at 1,077 instances across 431 repositories and the Windows split at 66 instances as of 2026-08-21.
- **Dataset URL:** https://huggingface.co/datasets/SWE-bench-Live/SWE-bench-Live
- **Evaluation setup:** run the agent on each issue, capture the patch, apply it in the task image and execute the tests. Report resolved rate and valid-instance count for one split and snapshot. Use the frozen lite/verified split for leaderboard comparisons; record the dataset revision, harness, network policy and step budget.
- **Version:** continuously updated; the initial paper release was May 2025 (1,319 tasks, 93 repositories). MultiLang and Windows expansions were added in 2026. Check the repository news and dataset card for the current snapshot.

## Metrics

- **resolved rate:** higher is better; share of issue tasks whose generated patch passes the evaluation tests.
- **valid instances:** count, not a quality score; record it because the leaderboard's denominator changes as instances are added or repaired. A resolved rate on 300 valid instances is not comparable to one on 1,500.

## How to Run

The official evaluation script lives in the repository, with the public datasets on Hugging Face. Clone with submodules and install the package and RepoLaunch dependencies before running evaluation.

```bash
git clone https://github.com/microsoft/SWE-bench-Live --recursive
cd SWE-bench-Live
pip install -e . ./launch/
```

## Known Issues, Leakage & Gaming Risks

- Live snapshots change. Re-running the same model months later can produce a different resolved rate because the task set, Docker images or test runners changed.
- Automated curation can include tasks with weak tests, flaky environments or ambiguous issue statements. Inspect valid-instance counts and failed setup logs.
- MultiLang and Windows results are not comparable with Python-only results; language and OS distributions differ substantially.
- Public issues created since 2024 can be scraped and used in training after release. Time-based freshness is a mitigation, not a guarantee.
- The leaderboard is a static site fed by submitted data; the displayed rows can lag the dataset news. Record the retrieval date.

## How to Interpret Scores

- State the split, snapshot date, valid-instance count and harness. Without them the number has little comparative meaning.
- Prefer lite or verified scores for longitudinal comparisons; use live/test scores only alongside the snapshot metadata.
- Read language and OS breakdowns for MultiLang and Windows. Aggregate rates hide large per-language gaps.
- A resolved rate is binary per task; inspect failed patches for wrong-file edits, test overfitting and environment failures.

## Recommended Usage

- Use SWE-bench-Live to check coding agents on recent issues and to monitor whether a model's advantage survives fresher tasks.
- Report split, snapshot date, valid-instance count, harness and tool policy; keep the exact evaluation command.
- Pair it with SWE-rebench for a second fresh-task benchmark and SWE-bench Verified or SWE-bench Pro for fixed reference points.

## Related Benchmarks

- [SWE-bench](./swe-bench.md) — original static Python issue-resolution benchmark
- [SWE-bench Multilingual](./swe-bench-multilingual.md) — fixed multi-language issue-resolution benchmark
- [SWE-rebench](./swe-rebench.md) — time-windowed, continuously collected SWE tasks
- [SWE-bench Pro](./swe-bench-pro.md) — harder repository-level benchmark with refreshed public split

## Relation to the Arsenal

SWE-bench-Live is the continuously updated member of the SWE benchmark family. It complements SWE-rebench and connects to catalog entries for coding agents, Docker-based evaluation and repository tooling.

## Resources

- [Official site and leaderboard](https://swe-bench-live.github.io/)
- [GitHub repository](https://github.com/microsoft/SWE-bench-Live)
- [Dataset (Hugging Face)](https://huggingface.co/datasets/SWE-bench-Live/SWE-bench-Live)
- [Hugging Face collection](https://huggingface.co/collections/SWE-bench-Live/swe-bench-live)
- [Paper (arXiv:2505.23419)](https://arxiv.org/abs/2505.23419)
- [NeurIPS 2025 D&B paper (PDF)](https://proceedings.neurips.cc/paper_files/paper/2025/file/d83c4a745789690f82e86d0ef752ae7c-Paper-Datasets_and_Benchmarks_Track.pdf)

---
*Last reviewed: 2026-12-26 by repo-maintainer*
