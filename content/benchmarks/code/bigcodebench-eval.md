---
id: bigcodebench-eval
title: "BigCodeBench"
entry_type: benchmark
category: code
modality: [code, text]
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "Practical Python code generation that requires composing multiple function calls from 139 libraries across 7 domains, with 1,140 tasks, 5.6 tests per task on average and calibrated Pass@1."
metrics:
  - name: "calibrated Pass@1"
    direction: higher
    notes: "Greedy-decoding pass rate after calibration; the leaderboard's primary ranking metric"
  - name: "per-domain Pass@1"
    direction: higher
    notes: "Pass@1 broken out across data analysis, web development, file handling and other domains"
protocol:
  dataset: "BigCodeBench: 1,140 tasks using 139 libraries across 7 domains, plus BigCodeBench-Hard (148 tasks) and BigCodeBench-Instruct"
  dataset_url: "https://huggingface.co/datasets/bigcode/bigcodebench"
  evaluation_setup: "Generate Python code from the docstring (complete split) or the natural-language instruction (instruct split), then execute it against the task tests. Report calibrated Pass@1 with greedy decoding, specifying backend, temperature and subset (full or Hard). Pin the annotation release and use the documented evaluator; batch size can affect vLLM results."
  version: "BigCodeBench v0.1.x (annotation release v0.1.0); BigCodeBench-Hard (148 tasks) added July 2024; leaderboard uses the Hard and Full tabs"
leaderboards:
  - name: "BigCodeBench leaderboard"
    url: "https://bigcode-bench.github.io/"
    last_checked: "2026-12-26"
known_issues:
  - "The official leaderboard appears stale: the entries viewed on 2026-12-26 are 2025-era models, so it does not reflect 2026 systems"
  - "Scores depend on completion vs instruct split, reasoning settings, temperature, backend and batch size; the README warns that vLLM batch inference can vary across batch sizes and versions"
  - "The Hard subset has only 148 tasks, so small changes can move Hard scores more than Full scores"
  - "Public tasks and library calls may be in training data; library version changes can also alter execution results"
recommended_usage:
  - "Use BigCodeBench to evaluate practical Python composition of real library calls, not just algorithmic snippets"
  - "Report split, subset, backend, decoding settings, annotation release and calibration; treat the public leaderboard as a 2025 snapshot"
  - "Pair it with HumanEval and MBPP for function-level baselines, LiveCodeBench for fresh competitive tasks and FullStackBench for multi-language coverage"
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: bigcodebench
harness_tools: []
related_benchmarks: [humaneval, mbpp, crux-eval, livecodebench]
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: bigcode-bench.github.io, bigcode-project/bigcodebench, Hugging Face datasets, arXiv:2406.15877 (1,140 tasks; 148 hard). Independent: Inspect Evals (UKGovernmentBEIS, https://ukgovernmentbeis.github.io/inspect_evals/evals/coding/bigcodebench) reports gpt-4o-mini at 55.4% vs 57.4% official. Repository archived July 2026; no hands-on run."
tags: [evaluation, code-gen, benchmark]
---

## Overview

BigCodeBench evaluates language models on practical Python tasks that require calling multiple functions from real libraries. It contains 1,140 tasks using 139 libraries across seven domains, with an average of 5.6 test cases per task and about 99% branch coverage. A natural-language Instruct variant and a 148-task Hard subset make it useful at different difficulty levels.

The benchmark is designed to test composition, not isolated function writing. A task may require data analysis, file handling, web requests and library-specific APIs at once. Each solution is executed against generated tests, and the leaderboard ranks models by calibrated Pass@1. The suite is also represented as a project entry (`bigcodebench`) in the repository.

## What it Measures (and what it doesn’t)

- **Measures:** whether a model can compose real Python library calls to satisfy complex, practical instructions and pass execution-based tests.
- **Does not measure:** repository-level software engineering, code efficiency, non-Python languages or tool-use behaviour.
- It does not measure a stable 2026 ranking: the public leaderboard has not been refreshed with newer releases and the fetched view contains 2025-era models.

## Dataset & Protocol

- **Dataset:** 1,140 tasks over 139 libraries in seven domains, with an average of 5.6 tests per task. Variants include BigCodeBench-Instruct, BigCodeBench-Hard (148 tasks) and the v0.1 annotation release.
- **Dataset URL:** https://huggingface.co/datasets/bigcode/bigcodebench
- **Evaluation setup:** prompt with a docstring for the complete split or a natural-language instruction for instruct, generate Python, execute against tests and compute calibrated Pass@1. For the leaderboard use greedy decoding and report backend, temperature, batch size, subset (Full or Hard) and release version. Keep completion and instruct results separate.
- **Version:** BigCodeBench v0.1.x; annotation release v0.1.0. The Hard subset was announced in July 2024. The leaderboard has Full and Hard tabs and separate complete/instruct views.

## Metrics

- **calibrated Pass@1:** higher is better; greedy pass rate after calibration, used for the main leaderboard ranking.
- **per-domain Pass@1:** higher is better; scores split across domains such as data analysis, web development and file handling.

## How to Run

The package is available from PyPI and exposes `bigcodebench.evaluate` with choices for execution backend, split, subset and model backend. The command below follows the README example; replace the model and backend with your setup.

```bash
pip install bigcodebench --upgrade
bigcodebench.evaluate \
  --model meta-llama/Meta-Llama-3.1-8B-Instruct \
  --execution local \
  --split instruct \
  --subset full \
  --backend vllm
```

## Known Issues, Leakage & Gaming Risks

- The leaderboard is not current: when checked on 2026-12-26, the top visible entries were 2025 models. Treat it as a historical snapshot, not a live 2026 ranking.
- Scores are sensitive to decoding and backend settings. The README warns that batch inference results vary by batch size and version; use batch size 1 for deterministic greedy runs.
- The Hard subset has only 148 tasks. Small score differences there can be noise and should not drive major conclusions.
- Public tasks and library APIs may be in training data. Library version drift can also make tests pass or fail differently.
- Completion and Instruct results are not interchangeable; the prompt style changes the task.

## How to Interpret Scores

- Report complete vs instruct and Full vs Hard separately. A Hard score is not a drop-in replacement for the full benchmark.
- State the calibrated Pass@1 setup: model, backend, temperature, reasoning budget and batch size.
- Inspect per-domain results for library-specific weakness; data-analysis and web tasks fail for different reasons.
- Treat the public leaderboard as a 2025-era reference unless it has been refreshed.

## Recommended Usage

- Use BigCodeBench to evaluate practical Python library composition and complex instruction following in code models.
- Report split, subset, annotation release, backend and decoding settings; run local comparisons for 2026 models instead of relying on the stale board.
- Pair it with HumanEval or MBPP for function-level baselines, LiveCodeBench for fresh competitive programming and FullStackBench for multi-language coverage.

## Related Benchmarks

- [HumanEval](./humaneval.md) — function-level Python code generation
- [MBPP](./mbpp.md) — introductory Python programming tasks
- [CRUXEval](./crux-eval.md) — code reasoning and execution prediction
- [LiveCodeBench](./livecodebench.md) — contamination-aware competitive programming benchmark

## Relation to the Arsenal

BigCodeBench is the practical Python composition benchmark in the catalog. It complements the `bigcodebench` project entry, HumanEval and MBPP, and connects to tips on execution-based evaluation, library-version pinning and contamination checks.

## Resources

- [Leaderboard](https://bigcode-bench.github.io/)
- [GitHub repository](https://github.com/bigcode-project/bigcodebench)
- [Dataset (Hugging Face)](https://huggingface.co/datasets/bigcode/bigcodebench)
- [Paper (arXiv:2406.15877)](https://arxiv.org/abs/2406.15877)
- [BigCodeBench-Hard dataset](https://huggingface.co/datasets/bigcode/bigcodebench-hard)
- [BigCodeBench project entry](../../projects/benchmarks-and-evals/bigcodebench.md)

---
*Last reviewed: 2026-12-26 by repo-maintainer*
