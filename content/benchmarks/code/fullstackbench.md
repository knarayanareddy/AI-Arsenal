---
id: fullstackbench
title: "FullStack Bench"
entry_type: benchmark
category: code
modality: [code, text]
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "Full-stack code generation across 16 programming languages and 11 application domains, with 3,374 problems and unit tests executed in the SandboxFusion sandbox."
metrics:
  - name: "Pass@1"
    direction: higher
    notes: "Share of problems whose generated code passes the unit tests"
  - name: "per-domain pass@1"
    direction: higher
    notes: "Pass@1 broken out across basic programming, data analysis, software engineering, ML and other domains"
protocol:
  dataset: "FullStack Bench: 3,374 problems across 16 programming languages and 11 domains, with a Chinese/English split of 1,687 problems each"
  dataset_url: "https://huggingface.co/datasets/ByteDance/FullStackBench"
  evaluation_setup: "Prompt the model with a problem statement, extract the generated code and run it in the SandboxFusion sandbox against the task's unit tests. Score Pass@1 overall and by programming language and application domain. Record the SandboxFusion version, prompt template and whether Chinese or English prompts were used."
  version: "FullStack Bench (2024; arXiv:2412.00535; paper v6 in May 2025). The README quickstart uses SandboxFusion server-20241204"
leaderboards:
  - name: "FullStack Bench reported results (official repository; no live interactive leaderboard)"
    url: "https://github.com/bytedance/FullStackBench"
    last_checked: "2026-12-26"
known_issues:
  - "There is no continuously maintained public leaderboard; the repository and paper are the reference, so new model comparisons are not centrally tracked"
  - "Scores depend on SandboxFusion and the execution image; the README quickstart pins an older server tag, and newer images or languages may behave differently"
  - "The benchmark is static and public, so newer models may have seen problems or solutions in training data"
  - "Pass@1 hides differences between domains and languages; aggregate scores are dominated by the most frequent domains and difficulty mix"
recommended_usage:
  - "Use FullStack Bench to evaluate broad code-generation coverage across application domains and 16 languages, with a reproducible sandbox"
  - "Report the prompt language, template, SandboxFusion version and per-domain/per-language results; state that no live leaderboard exists"
  - "Pair it with BigCodeBench for practical library composition, McEval for 40-language breadth and SWE-bench Pro for repository editing"
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [bigcodebench-eval, mceval, humaneval, mbpp]
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: bytedance/FullStackBench, Hugging Face dataset, arXiv:2412.00535 (3,374 problems, 16 languages, SandboxFusion). Independent: Benchmark Almanac record (https://www.benchmarkalmanac.com/benchmarks/fullstackbench) confirms task counts and reported score range. No hands-on run."
tags: [evaluation, code-gen, benchmark]
---

## Overview

FullStack Bench evaluates code models on full-stack programming across 11 application domains and 16 programming languages. It contains 3,374 problems with natural-language instructions, reference solutions and unit tests. The dataset was built by the ByteDance Seed Foundation Code team and released with SandboxFusion, an execution sandbox that supports many languages and packages.

The benchmark aims to cover tasks developers actually face, such as data analysis, software engineering, machine learning, database work and operating-system tasks, instead of only short algorithmic puzzles. It is organised as a single multi-language evaluation suite with domain and language labels, and it supplies a standardised runner for the sandbox.

## What it Measures (and what it doesn’t)

- **Measures:** whether a model can generate correct code for varied full-stack programming tasks in 16 languages, measured by unit-test Pass@1.
- **Does not measure:** repository-scale editing, system design, debugging multi-file projects or code efficiency.
- It does not measure a live ranking: the official repository provides reported results, not an interactive leaderboard. Sandbox and prompt choices also affect the score.

## Dataset & Protocol

- **Dataset:** 3,374 problems across 16 programming languages and 11 application domains, with Chinese and English versions (1,687 problems each), reference solutions, unit tests and domain/language labels.
- **Dataset URL:** https://huggingface.co/datasets/ByteDance/FullStackBench
- **Evaluation setup:** generate code from each problem statement, run it in SandboxFusion against the task's unit tests and compute Pass@1. Report per-domain and per-language results, the prompt template, language version and SandboxFusion image. Use the provided runner and Docker sandbox for comparability.
- **Version:** FullStack Bench (arXiv:2412.00535; 2024, revised May 2025). The quickstart in the repository uses SandboxFusion image `server-20241204`.

## Metrics

- **Pass@1:** higher is better; share of problems whose generated solution passes all unit tests.
- **per-domain pass@1:** higher is better; Pass@1 for each domain such as data analysis, software engineering or machine learning.

## How to Run

The official quickstart starts a SandboxFusion server container, then runs the benchmark script after installing requirements and configuring a model in `src/main.py`.

```bash
docker run -d --rm -p 8080:8080 volcengine/sandbox-fusion:server-20241204
git clone https://github.com/bytedance/FullStackBench.git
cd FullStackBench
pip install -r requirements.txt
python src/main.py
```

## Known Issues, Leakage & Gaming Risks

- FullStack Bench has no continuously updated public leaderboard. Results are scattered across the paper, model cards and README images, which makes 2026 comparisons hard to verify.
- Evaluation runs in SandboxFusion. The pinned `server-20241204` image and package set affect which solutions execute; newer sandbox versions may produce different results.
- The benchmark is static and public. Later models may have seen problem statements, solutions or tests in training corpora.
- The dataset has Chinese and English prompts. Choosing one language or mixing them changes the benchmark; report the language.
- Pass@1 over the whole set hides domain and language weaknesses; one hard domain can pull down an otherwise strong result.

## How to Interpret Scores

- Read per-domain and per-language results. Strong overall performance can still hide failures in SQL, front-end or machine-learning tasks.
- State the prompt language, template, SandboxFusion version and whether the score comes from the paper or a local run.
- Treat the score as code-generation accuracy on unit tests, not as full-stack engineering ability.
- Inspect failed tests for import/package issues, timeout problems and wrong language assumptions before blaming the model.

## Recommended Usage

- Use FullStack Bench to compare code models across broad application domains and 16 languages with a standard execution sandbox.
- Report prompt language, template, sandbox version and per-domain scores; note that no live leaderboard exists.
- Pair it with BigCodeBench for practical Python library composition, McEval for 40-language breadth and SWE-bench Pro for repository-level tasks.

## Related Benchmarks

- [BigCodeBench](./bigcodebench-eval.md) — practical Python tasks combining library calls
- [McEval](./mceval.md) — human-written multilingual code tasks across 40 languages
- [HumanEval](./humaneval.md) — original function-level Python code-generation benchmark
- [MBPP](./mbpp.md) — short Python programming problems with tests

## Relation to the Arsenal

FullStack Bench belongs with the broad code-generation benchmarks. It complements BigCodeBench and McEval and connects to catalog entries for code sandboxes, multi-language execution and model evaluation.

## Resources

- [GitHub repository](https://github.com/bytedance/FullStackBench)
- [Dataset (Hugging Face)](https://huggingface.co/datasets/ByteDance/FullStackBench)
- [SandboxFusion](https://github.com/bytedance/SandboxFusion)
- [Paper (arXiv:2412.00535)](https://arxiv.org/abs/2412.00535)
- [ByteDance Seed announcement](https://seed.bytedance.com/en/blog/the-doubao-seed-team-open-sources-new-benchmark-for-code-large-models-covering-over-11-real-world-programming-scenarios-for-the-first-time)

---
*Last reviewed: 2026-12-26 by repo-maintainer*
