---
id: apps
title: "APPS"
entry_type: benchmark
category: code
modality: [code, text]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "Code generation from natural-language specifications: 10,000 Python problems ranging from one-line tasks to competition-level algorithms, scored by running generated code on test cases."
metrics:
  - name: "pass@1"
    direction: higher
    notes: "Share of problems where the generated program passes all provided test cases"
  - name: "test-case pass rate"
    direction: higher
    notes: "Share of individual test cases passed; gives partial credit for programs that fail some cases"
protocol:
  dataset: "APPS: 10,000 Python programming problems with natural-language statements and test cases"
  dataset_url: "https://huggingface.co/datasets/codeparrot/apps"
  evaluation_setup: "Given a natural-language problem specification, generate a Python program and execute it against the problem's test cases. Report pass@1 (all tests pass) and test-case pass rate. Use a sandbox with time and memory limits, and record the decoding settings and prompt format."
  version: "APPS (2021; arXiv:2105.09938). The dataset is also distributed through Hugging Face; the original archive is about 1.3 GB"
leaderboards:
  - name: "APPS evaluation code and reported baselines (official repository; no live leaderboard)"
    url: "https://github.com/hendrycks/apps"
    last_checked: "2026-12-26"
known_issues:
  - "There is no maintained public leaderboard; the 2021 paper and original repository are the reference, and new models are rarely compared on APPS in a standardised way"
  - "The dataset includes solutions and test cases from public sources; training and test contamination is a significant risk"
  - "APPS is Python-only and static since 2021, so it measures older problem styles and cannot represent current repository-level coding work"
  - "Test-case pass rate gives partial credit even when a program fails the cases that matter, and hidden test coverage may be incomplete"
recommended_usage:
  - "Use APPS as a historical Python code-generation baseline or for broad algorithmic practice, not as a current state-of-the-art ranking"
  - "Report pass@1 and test-case pass rate separately, with prompt format, sandbox limits and dataset version"
  - "Pair it with HumanEval or MBPP for small function-level comparisons and LiveCodeBench or BigCodeBench for more current evaluation"
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [humaneval, mbpp, livecodebench, bigcodebench-eval]
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: hendrycks/apps repo, Hugging Face dataset, arXiv:2105.09938 (10,000 problems, three difficulty levels). Independent: UK AI Security Institute Inspect Evals implementation (https://ukgovernmentbeis.github.io/inspect_evals/evals/coding/apps) confirms task structure and split. No hands-on run."
tags: [evaluation, code-gen, benchmark]
---

## Overview

APPS is a code-generation benchmark of 10,000 programming problems with natural-language specifications and test cases. Released in 2021, it ranges from simple one-line exercises to substantial algorithmic challenges and evaluates generated Python by executing it against tests rather than comparing text similarity.

APPS helped establish execution-based evaluation for code models. The 2021 paper reported that models at the time passed roughly 20% of test cases on introductory problems. The benchmark is now mainly useful as a historical baseline and a broad test of program synthesis, since it predates modern repository-level coding agents and has no actively maintained leaderboard.

## What it Measures (and what it doesn’t)

- **Measures:** whether a model can turn a natural-language programming problem into Python code that passes test cases, including edge cases and algorithmic constraints.
- **Does not measure:** repository-level software engineering, tool use, multi-language ability, code efficiency or software design.
- It does not measure current model capability in a contamination-free way. Problems and solutions are public and old, so memorisation can inflate scores.

## Dataset & Protocol

- **Dataset:** 10,000 Python programming problems with statements and test cases. The official repository distributes a roughly 1.3 GB archive, and the dataset is also available through Hugging Face.
- **Dataset URL:** https://huggingface.co/datasets/codeparrot/apps
- **Evaluation setup:** prompt the model with the problem statement, extract Python code and run it against the problem test cases in a sandbox with time and memory limits. Report pass@1 and test-case pass rate, plus prompt format, decoding settings and sandbox configuration.
- **Version:** APPS (2021; arXiv:2105.09938). There is no versioned public leaderboard; treat paper results and later model-card numbers as non-comparable unless the evaluation setup is reported.

## Metrics

- **pass@1:** higher is better; share of problems where the generated program passes every test case.
- **test-case pass rate:** higher is better; share of individual test cases passed. It is useful for partial-credit analysis but can overstate correctness when failing cases are the hard ones.

## How to Run

The original repository provides training and evaluation code and links the official dataset archive. Download the data and clone the repository, then follow `eval/README` for the evaluation harness.

```bash
wget https://people.eecs.berkeley.edu/~hendrycks/APPS.tar.gz
git clone https://github.com/hendrycks/apps.git
cd apps
# Follow eval/README to run the evaluation script and configure dataset paths.
```

## Known Issues, Leakage & Gaming Risks

- APPS is static and public since 2021. Problem statements, solutions and tests may be in the training data of newer models.
- There is no live, maintained leaderboard. Published numbers vary in prompt format, evaluation script, timeout and sandbox, so cross-paper comparisons are unreliable.
- Test-case pass rate provides partial credit that can hide fundamental errors; pass@1 is the stricter measure and should be reported too.
- Python-only evaluation does not reflect multi-language repository work.
- Sandbox configuration matters: timeouts and memory limits can reject correct but slower solutions.

## How to Interpret Scores

- Report both pass@1 and test-case pass rate; their gap shows how often a solution is almost correct.
- Treat scores as a historical baseline unless the evaluation script version, prompt and sandbox limits are supplied.
- Inspect failures by problem difficulty and type; simple syntax issues and algorithmic failures need different fixes.
- Avoid using APPS alone to claim current coding capability; pair it with newer benchmarks.

## Recommended Usage

- Use APPS to compare against older papers or to test broad Python program-synthesis ability under execution-based grading.
- Report pass@1, test-case pass rate, prompt format, decoding settings and sandbox limits; state that no live leaderboard exists.
- Pair it with HumanEval or MBPP for short function-level comparisons, LiveCodeBench for fresher competitive-programming tasks and BigCodeBench for practical library composition.

## Related Benchmarks

- [HumanEval](./humaneval.md) — short Python function-completion benchmark
- [MBPP](./mbpp.md) — crowd-sourced introductory Python programming tasks
- [LiveCodeBench](./livecodebench.md) — contamination-aware competitive programming benchmark
- [BigCodeBench](./bigcodebench-eval.md) — practical Python tasks requiring multiple library calls

## Relation to the Arsenal

APPS is the historical program-synthesis benchmark in the code set. It connects to catalog entries for code-generation models, sandboxed evaluation and tips on execution-based grading and contamination checks.

## Resources

- [GitHub repository](https://github.com/hendrycks/apps)
- [Dataset (Hugging Face)](https://huggingface.co/datasets/codeparrot/apps)
- [Paper (arXiv:2105.09938)](https://arxiv.org/abs/2105.09938)
- [Official dataset archive](https://people.eecs.berkeley.edu/~hendrycks/APPS.tar.gz)

---
*Last reviewed: 2026-12-26 by repo-maintainer*
