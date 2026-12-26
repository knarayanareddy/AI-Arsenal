---
id: commit0
title: "Commit0"
entry_type: benchmark
category: code
modality: [code, text]
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "Library generation from scratch: agents receive API specifications and unit tests, then implement Python libraries and are scored by how many repositories are resolved and tests pass."
metrics:
  - name: "repositories resolved"
    direction: higher
    notes: "Number of libraries whose full test suite passes; leaderboard reports the denominator for the all and lite splits"
  - name: "tests passed"
    direction: higher
    notes: "Percentage of the library test suite passed"
  - name: "test duration"
    direction: lower
    notes: "Reported runtime for the test suite; not a quality score but useful for cost comparisons"
protocol:
  dataset: "Commit0: Python libraries with specification documents, starter repositories, unit tests and lint/type checks; all and lite splits"
  dataset_url: "https://huggingface.co/datasets/commit0/commit0"
  evaluation_setup: "Give the agent the API specification and starter repository for each library. It implements the library, can run the provided tests for feedback and submits a final repository. Evaluate with the supplied unit tests plus lint and type checks. Report repositories fully resolved and percentage of tests passed for the chosen split and dataset snapshot."
  version: "Commit0 all and lite splits (ICLR 2025; arXiv:2412.01769). The paper describes 54 core libraries, the repository README says 57, and the leaderboard uses denominators of 56 (all) and 16 (lite)"
leaderboards:
  - name: "Commit0 leaderboard"
    url: "https://commit-0.github.io/analysis/"
    last_checked: "2026-12-26"
known_issues:
  - "The library count differs across sources: 54 in the paper, 57 in the repository README, and 56/16 denominators on the leaderboard; state which snapshot and split a score uses"
  - "The public leaderboard's latest visible entries are from 2024 and it has not tracked 2025–2026 models, so it is a historical reference rather than a live ranking"
  - "Passing unit tests does not guarantee a complete, idiomatic library; lint and type checks and hidden tests matter"
  - "Starting repositories, tests and feedback tools are public, so agents can overfit to test cases or copy from public library implementations"
recommended_usage:
  - "Use Commit0 to evaluate long-horizon library implementation and use of test feedback, not just single-function code generation"
  - "Report the split, library count, dataset snapshot and whether lint/type checks are included alongside test pass percentage"
  - "Pair it with HumanEval or MBPP for function-level generation and SWE-bench Pro for repository editing"
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [humaneval, mbpp, bigcodebench-eval, swe-bench-pro]
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: commit-0.github.io leaderboard, commit-0/commit0 repo, Hugging Face dataset, arXiv:2412.01769 (ICLR 2025; all and lite splits). Independent: OpenHands audit (https://www.openhands.dev/blog/analyzing-and-improving-openhands-index) confirmed a git-history leak and score changes after the fix. No hands-on run."
tags: [evaluation, code-gen, agents, benchmark]
---

## Overview

Commit0 challenges an agent to build Python libraries from scratch. For each library, the agent receives a specification describing the API, a starter repository with stubs and unit tests, and an interactive environment for running tests and static analysis. The target is a working implementation that passes the library's test suite and checks.

This is a step beyond function-level code generation. The agent must hold a larger API in context, implement multiple modules and use failure feedback over many iterations. The 2025 paper and leaderboard show that agents can pass some tests but none have come close to fully reproducing all libraries.

## What it Measures (and what it doesn’t)

- **Measures:** whether an agent can implement a whole library from a specification with test-driven feedback, and how much of the test suite it can satisfy.
- **Does not measure:** code review skill, long-term maintainability, performance optimisation, or library generation in languages outside Python.
- It does not measure a single-shot capability: interactive feedback, repository state and available tools are part of the task.

## Dataset & Protocol

- **Dataset:** Python libraries with specifications, starter repositories, tests and lint/type checks. Two splits are used: `all` and `lite`. The paper describes 54 core libraries; the README lists 57 and the leaderboard denominators are 56 (all) and 16 (lite).
- **Dataset URL:** https://huggingface.co/datasets/commit0/commit0
- **Evaluation setup:** run the agent on each library with the specification and starter repo. After the agent finishes, evaluate with the library's unit tests plus lint and type checks. Report repositories fully resolved, percentage of tests passed and test duration for the split.
- **Version:** Commit0 (ICLR 2025; arXiv:2412.01769). The leaderboard's visible results are from 2024; dataset release and library counts have changed since the paper, so state the snapshot.

## Metrics

- **repositories resolved:** higher is better; count of libraries whose entire test suite passes, shown against the split denominator (56 all or 16 lite).
- **tests passed:** higher is better; percentage of total tests passed, giving partial credit when a library is incomplete.
- **test duration:** lower is better for cost, not quality; report it when comparing agent runs that iterate heavily on test feedback.

## How to Run

The package is available from PyPI and exposes a `commit0 setup` command that clones the dataset split and prepares repositories. Run it inside a suitable isolated environment and follow the repository docs for the agent loop and evaluation.

```bash
pip install commit0
commit0 setup lite
```

## Known Issues, Leakage & Gaming Risks

- The library count is inconsistent across sources (54 in the paper, 57 in the README, 56/16 on the leaderboard). Use the actual dataset snapshot and split when reporting.
- The leaderboard has not been refreshed with 2025–2026 models; its last visible entries are from late 2024.
- Passing tests is not the same as a faithful library. Agents can special-case test inputs, and the benchmark's lint and type checks are meant to catch some, not all, shortcuts.
- Public library names, documents and tests may be in training data, and the starter repositories expose tests to the agent for feedback.
- Interactive test execution makes results sensitive to time, step and tool budgets.

## How to Interpret Scores

- Read repositories resolved and tests passed together. A high test pass percentage with zero resolved libraries means broad partial implementation, not a finished library.
- State the split (all or lite) and denominator; the lite split is much smaller and easier to finish.
- Check whether lint and type checks were enforced. Test-only runs can overstate quality.
- Compare runs with the same tool budget, test-feedback policy and dataset snapshot.

## Recommended Usage

- Use Commit0 to evaluate agents on long-horizon implementation from a specification, especially their ability to use failing tests as feedback.
- Report split, dataset version, repositories resolved, tests passed, check configuration and budget; keep failed repositories for diagnosis.
- Pair it with HumanEval or MBPP for function-level coding, BigCodeBench for library-composition tasks and SWE-bench Pro for repository editing.

## Related Benchmarks

- [HumanEval](./humaneval.md) — function-level Python code generation with unit tests
- [MBPP](./mbpp.md) — short Python programming problems with tests
- [BigCodeBench](./bigcodebench-eval.md) — practical composition of multiple library calls
- [SWE-bench Pro](./swe-bench-pro.md) — repository-level issue resolution

## Relation to the Arsenal

Commit0 belongs with agentic coding benchmarks. It connects to catalog entries for coding agents and sandboxes, and to tips on using test feedback, bounded iteration and preventing test overfitting in agent loops.

## Resources

- [Official site](https://commit-0.github.io/)
- [Leaderboard](https://commit-0.github.io/analysis/)
- [GitHub repository](https://github.com/commit-0/commit0)
- [Dataset (Hugging Face)](https://huggingface.co/datasets/commit0/commit0)
- [Paper (arXiv:2412.01769)](https://arxiv.org/abs/2412.01769)
- [ICLR 2025 paper (PDF)](https://proceedings.iclr.cc/paper_files/paper/2025/file/1fcefa894924bb1688041b7a26fb8aea-Paper-Conference.pdf)

---
*Last reviewed: 2026-12-26 by repo-maintainer*
