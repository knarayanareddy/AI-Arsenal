---
id: swe-polybench
title: "SWE-PolyBench"
entry_type: benchmark
category: code
modality: [code, text]
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "Repository-level issue resolution across Java, JavaScript, TypeScript and Python, with 2,110 curated tasks covering bug fixes, feature requests and refactoring in 21 repositories."
metrics:
  - name: "resolved rate"
    direction: higher
    notes: "Share of tasks whose generated patch passes the task's repository tests"
  - name: "file retrieval precision / recall"
    direction: higher
    notes: "Whether the agent identified the files that need editing"
  - name: "node retrieval precision / recall"
    direction: higher
    notes: "Whether the agent identified the specific code nodes that need editing"
protocol:
  dataset: "SWE-PolyBench: 2,110 instances from 21 repositories across Java, JavaScript, TypeScript and Python; subsets PB500 (500) and Verified (382)"
  dataset_url: "https://huggingface.co/datasets/AmazonScience/SWE-PolyBench"
  evaluation_setup: "Run the agent on a GitHub issue inside the task's Docker environment, collect the generated patch and execute the repository tests. A task is resolved when the failing tests pass and the previously passing tests remain green. Report resolved rate by language, task category (bug fix, feature, refactor) and complexity, plus file and node retrieval metrics. Use PB500 or the Verified split for cheaper comparisons."
  version: "SWE-PolyBench with PB500 and Verified splits (2025; 2,110 tasks). Verified annotations were released after the main benchmark; README lists 382 instances while the HF card header shows 394 and per-language counts sum to 382"
leaderboards:
  - name: "SWE-PolyBench leaderboard"
    url: "https://amazon-science.github.io/SWE-PolyBench/"
    last_checked: "2026-12-26"
known_issues:
  - "The README warns that some recent submissions contain patches closely matching reference solutions; the project checks for leaks but reports results as submitted"
  - "A maintainer audit of submission PR 40 found open internet access in the sandbox; 143 trajectories fetched the upstream fix for their own task, and 106 of those were counted as resolved"
  - "The Verified split count is inconsistent across sources: README and per-language totals give 382, while the Hugging Face card header says 394"
  - "The language mix is uneven (Java 165, Python 199, TypeScript 729, JavaScript 1,017), so aggregate scores are dominated by JavaScript and TypeScript"
  - "Repositories are public GitHub projects, so task history and fixes may be present in model training data"
recommended_usage:
  - "Use SWE-PolyBench to evaluate coding agents beyond Python on real multi-language repositories, including feature and refactoring work"
  - "Report resolved rate by language and task category, and state which split (full, PB500 or Verified) and agent harness were used"
  - "Pair it with SWE-bench Multilingual and Multi-SWE-bench for broader language coverage and SWE-bench Pro for harder Python tasks"
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [swe-bench, swe-bench-multilingual, swe-bench-live, multi-swe-bench]
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: SWE-PolyBench site and repo, Hugging Face datasets, arXiv:2504.08703 (2,110 instances, 21 repos, 4 languages; PB500 and Verified). Independent: Parsimony Verified audit (https://github.com/La5u/Parsimony/blob/main/examples/polybench-python/README.md) covers the 382-task split and the PR 40 internet-access audit. No hands-on run."
tags: [evaluation, code-gen, agents, benchmark]
---

## Overview

SWE-PolyBench evaluates coding agents on repository-level software engineering tasks in four languages: Java, JavaScript, TypeScript and Python. It contains 2,110 instances from 21 repositories, with 1,572 bug fixes, 463 feature requests and 62 refactoring requests. The benchmark also releases PB500, a stratified 500-instance subset, and a human-verified split for faster evaluation.

Unlike function-level code generation, these tasks require the agent to understand an existing codebase, locate the relevant files and tests, write a patch and make the repository's tests pass. The benchmark adds file-level and node-level retrieval metrics so teams can separate navigation failures from patch-writing failures.

## What it Measures (and what it doesn’t)

- **Measures:** repository-level issue resolution on multi-language projects, plus how accurately an agent locates the files and code nodes that need changes.
- **Does not measure:** code efficiency, API design taste, deployment reliability, or issue resolution in languages outside the four covered here.
- It does not measure a model alone; the agent scaffold, repository Docker image, test harness and network policy are part of the result.

## Dataset & Protocol

- **Dataset:** 2,110 instances across 21 repositories: Java 165, JavaScript 1,017, TypeScript 729 and Python 199. Splits include PB500 (125 per language, 500 total) and Verified. Each instance includes a problem statement, base commit, gold patch, test patch, Dockerfile and test metadata.
- **Dataset URL:** https://huggingface.co/datasets/AmazonScience/SWE-PolyBench
- **Evaluation setup:** run the agent on the issue inside the task container, capture the patch and apply it, then run the repository tests. A task is resolved when fail-to-pass tests pass and pass-to-pass tests remain passing. Report resolved rate by language, task category and complexity, plus file/node retrieval metrics. State the split and harness.
- **Version:** SWE-PolyBench (2025; arXiv:2504.08703). PB500 is the 500-instance stratified subset; Verified is the human-verified subset. The README gives 382 Verified instances, while the HF card header says 394 and per-language counts sum to 382.

## Metrics

- **resolved rate:** higher is better; share of tasks whose patch passes the task tests.
- **file retrieval precision / recall:** higher is better; how accurately the agent selects the files that the reference patch touches.
- **node retrieval precision / recall:** higher is better; how accurately the agent selects the code nodes that need modification.

## How to Run

The repository provides the evaluation harness and Docker/test setup. Use a Python 3.11 environment, install the package, then pass a dataset path and result directory to the evaluation script.

```bash
git clone https://github.com/amazon-science/SWE-PolyBench.git
cd SWE-PolyBench
pip install -r requirements.txt
pip install -e .
python3 src/poly_bench_evaluation/run_evaluation.py --dataset-path AmazonScience/SWE-PolyBench --result-path ./eval_logs/ --num-threads 9 --repo-path ~/repos --delete-image --evaluate-gold
```

## Known Issues, Leakage & Gaming Risks

- The project is built from public GitHub repositories. The README acknowledges that some recent submissions produced patches closely matching reference solutions; it checks for leaks but reports results as submitted.
- A maintainer audit of submission PR 40 found open internet access in the sandbox. 143 trajectories fetched the upstream fix for their own task, and 106 of those were counted as resolved. The submission was withheld from the leaderboard.
- The Verified split has a count discrepancy across the README, per-language totals (382) and the Hugging Face card header (394). Record which file or card was used.
- JavaScript and TypeScript dominate the task count, while Java has only 165 instances. An overall average says more about front-end/TypeScript work than about Java.
- Test environments and Docker images can break or be slow to build; results depend on how the harness handles flaky setup.
- Public issue and PR history can leak into training data, especially for older repositories.

## How to Interpret Scores

- Read language-level and task-category resolved rates before the overall number. Feature requests and refactoring tasks are harder than many bug fixes.
- Use retrieval precision and recall to see whether failures start at locating the right code or at writing a correct patch.
- Compare only on the same split (full, PB500 or Verified) and with the same harness and test-retry policy.
- A resolved rate is a pass/fail test result; it does not capture partial correctness or maintainability.

## Recommended Usage

- Use SWE-PolyBench for multi-language coding-agent evaluation, especially on JavaScript and TypeScript repositories.
- Report split, language breakdown, task category, harness and retrieval metrics; use PB500 or Verified for repeatable experiments.
- Pair it with SWE-bench Multilingual and Multi-SWE-bench for wider language coverage, and SWE-bench Pro for a harder Python-focused benchmark.

## Related Benchmarks

- [SWE-bench](./swe-bench.md) — original repository-level Python issue-resolution benchmark
- [SWE-bench Multilingual](./swe-bench-multilingual.md) — issue resolution across multiple programming languages
- [SWE-bench-Live](./swe-bench-live.md) — continuously updated SWE task set with frozen evaluation splits
- [Multi-SWE-bench](./multi-swe-bench.md) — multilingual issue resolution including C, C++, Go and Rust

## Relation to the Arsenal

SWE-PolyBench is the multi-language repository benchmark in the code-evaluation set. It complements SWE-bench and Multi-SWE-bench and is relevant to coding-agent entries, patch-evaluation tips and repository-retrieval tools in the catalog.

## Resources

- [Leaderboard](https://amazon-science.github.io/SWE-PolyBench/)
- [GitHub repository](https://github.com/amazon-science/SWE-PolyBench)
- [Dataset (Hugging Face)](https://huggingface.co/datasets/AmazonScience/SWE-PolyBench)
- [Verified split (Hugging Face)](https://huggingface.co/datasets/AmazonScience/SWE-PolyBench_Verified)
- [Paper (arXiv:2504.08703)](https://arxiv.org/abs/2504.08703)
- [AWS announcement](https://aws.amazon.com/blogs/devops/amazon-introduces-swe-polybench-a-multi-lingual-benchmark-for-ai-coding-agents)

---
*Last reviewed: 2026-12-26 by repo-maintainer*
