---
id: multi-swe-bench
title: "Multi-SWE-bench"
entry_type: benchmark
category: code
modality: [code, text]
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "Multilingual repository-level issue resolution: 1,632 tasks in Java, TypeScript, JavaScript, Go, Rust, C and C++, built from real GitHub issues and verified by repository tests."
metrics:
  - name: "resolved rate"
    direction: higher
    notes: "Share of issue tasks solved by passing the task's tests"
  - name: "per-language resolved rate"
    direction: higher
    notes: "Resolved rate broken out by Java, TypeScript, JavaScript, Go, Rust, C and C++"
protocol:
  dataset: "Multi-SWE-bench: 1,632 tasks across seven languages (Java, TypeScript, JavaScript, Go, Rust, C, C++), with mini (400) and flash (300) subsets"
  dataset_url: "https://huggingface.co/datasets/ByteDance-Seed/Multi-SWE-bench"
  evaluation_setup: "Run the agent on the issue in the repository environment, apply the generated patch and execute the built-in tests. Compare test results with the post-PR reference behaviour. Report resolved rate by language and method; record the subset, harness and whether hints are available."
  version: "NeurIPS 2025 Datasets & Benchmarks release. The hints field was added to all instances in September 2025; Multi-SWE-bench mini (400 instances) and flash (300 instances) are separate subsets"
leaderboards:
  - name: "Multi-SWE-bench leaderboard"
    url: "https://multi-swe-bench.github.io/"
    last_checked: "2026-12-26"
known_issues:
  - "The paper covers seven languages, while later README updates describe mini as covering eight languages; subset composition and language lists have changed since release, so record the exact dataset revision"
  - "The hints field was added after the initial release and gives extra information about variables in the test and fix patches; runs with and without hints are not equivalent"
  - "Task difficulty and repository setup vary widely by language, and environment-build failures can look like agent failures"
  - "All tasks come from public repositories and issue/PR history may be present in model training data"
recommended_usage:
  - "Use Multi-SWE-bench to evaluate agents on non-Python issue resolution and to check per-language transfer"
  - "Report resolved rate by language, subset (full, mini or flash), harness and hints policy; do not report a single mean without the language breakdown"
  - "Pair it with SWE-PolyBench and SWE-bench Multilingual for overlapping language coverage and SWE-bench Pro for harder Python tasks"
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [swe-bench, swe-bench-multilingual, swe-polybench, swe-bench-live]
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: multi-swe-bench.github.io, multi-swe-bench/multi-swe-bench, Hugging Face dataset, arXiv:2504.02605 (1,632 tasks, seven languages, NeurIPS 2025 D&B). Independent: Dry Erase Benchmarks audit (https://www.dryerasebenchmarks.com/benchmark/multi-swebench) grades trust B with contamination caveats. No hands-on run."
tags: [evaluation, code-gen, agents, benchmark]
---

## Overview

Multi-SWE-bench extends repository-level issue resolution beyond Python. It contains 1,632 tasks across Java, TypeScript, JavaScript, Go, Rust, C and C++, each derived from a real GitHub issue and a merged pull request. The paper reports that 68 expert annotators selected the tasks from 2,456 candidates.

The evaluation is execution-based. An agent receives the issue and repository, generates a patch and is scored by running the repository's built-in tests against the patch. Later releases added a `hints` field to every instance, plus smaller mini and flash subsets for cheaper iteration.

## What it Measures (and what it doesn’t)

- **Measures:** whether a coding agent can resolve real issues in several non-Python languages by editing the right files and passing the repository's tests.
- **Does not measure:** code maintainability, runtime efficiency, security or task success in languages outside the seven covered here.
- It does not measure a base model alone; the agent scaffold, language-specific tooling, build environment and hints policy are all part of the measured system.

## Dataset & Protocol

- **Dataset:** 1,632 curated issue-resolution tasks across seven languages, with per-instance Docker/environment definitions and tests. Mini contains 400 instances; flash contains 300 instances. The paper's 4,723-instance Multi-SWE-RL collection is separate training data.
- **Dataset URL:** https://huggingface.co/datasets/ByteDance-Seed/Multi-SWE-bench
- **Evaluation setup:** run the agent on the issue in the repository environment, apply its patch and run the repository's tests. A task passes when the test outcome matches the post-PR reference. Report resolved rate per language and overall, record the subset (full, mini or flash), harness and hints setting.
- **Version:** NeurIPS 2025 Datasets & Benchmarks release; the hints field was added in September 2025. Mini covers 400 instances in eight languages per the README, while the paper's main benchmark covers seven languages; treat the subset definitions as versioned.

## Metrics

- **resolved rate:** higher is better; share of issue tasks whose generated patch passes the required tests.
- **per-language resolved rate:** higher is better; resolved rate broken down by Java, TypeScript, JavaScript, Go, Rust, C and C++. Report it alongside the overall mean.

## How to Run

The repository includes data-format documentation and evaluation scripts. Clone it, download the dataset JSONL from Hugging Face and follow the README for Docker-based evaluation of the selected language subset.

```bash
git clone https://github.com/multi-swe-bench/multi-swe-bench.git
cd multi-swe-bench
# Download the selected split from Hugging Face and follow the README evaluation setup.
```

## Known Issues, Leakage & Gaming Risks

- The language list and subset definitions changed after the paper: mini is described as covering eight languages, while the paper's core benchmark has seven. Always pin the dataset revision and subset.
- The `hints` field was added after the first release and describes new variables in the test and fix patches. Comparing a hints run with a no-hints run is invalid.
- Repository environments differ by language and build system; a failure to compile or install dependencies can be mistaken for an agent error.
- The tasks are built from public GitHub repositories. Issue text, fixes and tests may be in training data.
- Aggregating across languages hides large per-language gaps and unequal task counts.

## How to Interpret Scores

- Read language-level resolved rates. Strong Python performance does not imply strong C, C++ or Rust repository editing.
- State the subset: the full 1,632-task benchmark, 400-task mini and 300-task flash are different evaluation sets.
- Record the hints policy and agent harness; both can move scores more than a model change.
- Inspect failed tasks for wrong-file navigation, compile errors, test failures and environment problems.

## Recommended Usage

- Use Multi-SWE-bench to evaluate coding agents on issue resolution outside Python and to track language-specific progress.
- Report per-language scores, subset, hints policy, harness and dataset revision; include failed setup counts.
- Pair it with SWE-PolyBench for overlapping multi-language coverage, SWE-bench Multilingual for a fixed language set and SWE-bench Pro for harder Python tasks.

## Related Benchmarks

- [SWE-bench](./swe-bench.md) — original Python issue-resolution benchmark
- [SWE-bench Multilingual](./swe-bench-multilingual.md) — fixed nine-language SWE benchmark
- [SWE-PolyBench](./swe-polybench.md) — multi-language benchmark with retrieval metrics
- [SWE-bench-Live](./swe-bench-live.md) — continuously updated multi-language SWE tasks

## Relation to the Arsenal

Multi-SWE-bench is the multilingual, non-Python member of the code-agent benchmark group. It connects to catalog entries for coding agents, repository sandboxes and language-specific developer tools, and to tips on building evaluation harnesses.

## Resources

- [Official site and leaderboard](https://multi-swe-bench.github.io/)
- [GitHub repository](https://github.com/multi-swe-bench/multi-swe-bench)
- [Dataset (Hugging Face)](https://huggingface.co/datasets/ByteDance-Seed/Multi-SWE-bench)
- [Paper (arXiv:2504.02605)](https://arxiv.org/abs/2504.02605)
- [NeurIPS 2025 D&B listing](https://proceedings.neurips.cc/paper_files/paper/2025/hash/5afa9cb1e917b898ad418216dc726fbd-Abstract-Datasets_and_Benchmarks_Track.html)

---
*Last reviewed: 2026-12-26 by repo-maintainer*
