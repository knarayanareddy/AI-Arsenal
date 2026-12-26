---
id: owe-bench
title: "OWE-Bench (OpenWorldEngineer)"
entry_type: benchmark
category: agents
modality: [text, code]
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "Long-horizon engineering and research tasks scored with continuous expert-anchored metrics and hidden tests across software, physical engineering, machine learning and scientific computing."
metrics:
  - name: "mean normalized task score"
    direction: higher
    notes: "Mean over 26 tasks; each task rescales raw performance between expert baseline and ceiling"
  - name: "Elo rating"
    direction: higher
    notes: "Ranking metric derived from the same task results; shown alongside the mean score"
protocol:
  dataset: "OWE-Bench: 26 long-horizon tasks with held-out verifiers and expert-set scoring anchors"
  dataset_url: "https://huggingface.co/datasets/mercor/OpenWorldEngineer"
  evaluation_setup: "Run each task in its supplied environment. A deterministic verifier in a separate container uses held-out tests and no network or LLM judge. Raw task metrics are rescaled as (raw - baseline) / (ceiling - baseline), so the untouched baseline scores 0% and the expert ceiling scores 100%. Report the mean of 8 attempts per task and the mean over all 26 tasks; an Elo leaderboard is also published."
  version: "OWE-Bench paper v3 (arXiv:2611.30017, December 2026); 26 tasks, 8 attempts per task"
leaderboards:
  - name: "OpenWorldEngineer leaderboard"
    url: "https://openworldengineer.mercor.com/"
    last_checked: "2026-12-26"
known_issues:
  - "The benchmark has only 26 tasks and is authored by Mercor with domain experts; individual tasks carry a large share of the aggregate score"
  - "Full evaluation requires 8 attempts per task in long-horizon environments, so cost and runtime are high and partial coverage is common"
  - "Mean normalized score and Elo are different aggregations of the same runs and need not order systems identically"
  - "Task images pin dependencies that may age; the repository warns that some pinned versions have published vulnerabilities, so run only in isolated sandboxes"
recommended_usage:
  - "Use OWE-Bench to test continuous progress on open-ended engineering work where partial progress matters more than a pass/fail outcome"
  - "Report per-task scores, attempt count, prompt budget and harness version; do not present the mean without the task-level spread"
  - "Pair it with CORE-Bench for reproducibility tasks, SWE-bench Pro for repository issue resolution and LHTB for terminal work"
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [core-bench, long-horizon-terminal-bench, swe-bench-pro]
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: openworldengineer.mercor.com, Mercor-Intelligence/OpenWorldEngineer, Hugging Face dataset, arXiv:2611.30017 (26 tasks, hidden verifiers, 8 attempts). Independent: Open Benchmark Review audit (https://openbenchmarkreview.org/benchmarks/openworldengineer.html) rated it Verified with 1 of 26 tasks flawed. No hands-on run."
tags: [evaluation, agents, code-gen, benchmark]
---

## Overview

OWE-Bench, or OpenWorldEngineer-Bench, measures whether an agent can make meaningful progress on long-horizon engineering and research problems. Its 26 expert-authored tasks cover machine-learning systems, software performance, CAD, structural and aerospace design, scientific forecasting and related domains.

Tasks are not graded as binary pass or fail. Each has a continuous metric, such as kernel speed, forecast error or geometric error, and a deterministic verifier checks it in a separate container using held-out tests. Expert-set anchors map the raw metric from 0 at the untouched baseline to 100% at the expert ceiling. The agent's task score is the mean of 8 attempts, which reduces the effect of single-run luck.

## What it Measures (and what it doesn’t)

- **Measures:** how far an agent can improve a concrete engineering artifact relative to a provided baseline, with partial credit for real progress on hidden tests.
- **Does not measure:** code style, maintainability, safety, team collaboration, or the ability to choose a project and define requirements from scratch.
- It does not produce a single universal engineering score: the 26 task metrics are different units and are normalized separately by expert anchors.

## Dataset & Protocol

- **Dataset:** 26 tasks with prompts, Docker environments, scoring anchors and held-out verifier tests. Task definitions live in the GitHub repository; the dataset is mirrored on Hugging Face.
- **Dataset URL:** https://huggingface.co/datasets/mercor/OpenWorldEngineer
- **Evaluation setup:** run the agent in each task's Harbor-format environment, then let the separate verifier container score the submission without network or an LLM judge. Rescale each raw score between the task baseline and ceiling. Report the mean of 8 attempts per task and the mean across all 26 tasks; record the harness and task revision.
- **Version:** OWE-Bench v1, described in arXiv:2611.30017 (paper v3, December 2026). Use the repository's pinned environment versions for comparability.

## Metrics

- **mean normalized task score:** higher is better; the average of the 26 task scores after baseline/ceiling normalization, with each task counted once.
- **Elo rating:** higher is better; a ranking-oriented aggregation of the same results, shown on the leaderboard alongside the mean.

## How to Run

The tasks use the Harbor task format. Clone the benchmark repository and the OpenWorld harness, then follow the reproduction guide to run a task in an isolated container.

```bash
git clone https://github.com/Mercor-Intelligence/OpenWorldEngineer.git
git clone https://github.com/mercor-intelligence/OpenWorld-harness.git
# Follow the harness reproduction guide for environment setup and task selection.
```

## Known Issues, Leakage & Gaming Risks

- With only 26 tasks, one easy or one unusually hard task can move the aggregate. Always inspect the per-task spread and which tasks were completed.
- The benchmark is vendor-authored and the task ceilings and baselines are set by the task experts. They are not an independent measure of what a perfect solution could achieve.
- Held-out tests and anchors are public in the repository. Agents or training pipelines that read the verifier code can optimise for the grading script rather than the engineering goal.
- Long runs and 8 attempts per task make full evaluation expensive. Partial runs must state which tasks and attempts were included.
- The repository notes that some pinned dependencies have known vulnerabilities. Use isolated sandboxes and do not expose real credentials.

## How to Interpret Scores

- Read the task-level scores before the mean. A system at 0.4 may be strong on software tasks and near baseline on physical-engineering tasks, or the reverse.
- A normalized score of 0 means the submission matched the untouched starting point; below 0 means it regressed relative to baseline. Do not read it as a conventional accuracy.
- Elo and mean score can rank systems differently because of how attempts and task results are aggregated. State which one a table uses.
- Compare only runs with the same task version, attempt count, budgets and environment pins.

## Recommended Usage

- Use OWE-Bench for continuous engineering progress on tasks where partial improvement is meaningful, not for pass/fail capability screening.
- Report per-task results, attempt count, time and token budgets, harness and environment revision; keep failed verifier logs.
- Pair it with CORE-Bench for scientific reproducibility, SWE-bench Pro for repository issue resolution and LHTB for long-horizon terminal work.

## Related Benchmarks

- [CORE-Bench](./core-bench.md) — computational reproducibility tasks verified by running code
- [Long-Horizon Terminal Bench](./long-horizon-terminal-bench.md) — long-horizon terminal tasks with dense reward grading
- [SWE-bench Pro](../code/swe-bench-pro.md) — repository-level issue resolution with harder held-out coding tasks

## Relation to the Arsenal

OWE-Bench is the continuous-scoring member of the long-horizon benchmark group. It connects to the catalog's GPU-kernel, ML-engineering and CAD/science tools, and to evaluation tips on hidden tests, grader hardening and attempt-level variance.

## Resources

- [OpenWorldEngineer leaderboard](https://openworldengineer.mercor.com/)
- [How it works and scoring](https://openworldengineer.mercor.com/how-it-works)
- [GitHub repository](https://github.com/Mercor-Intelligence/OpenWorldEngineer)
- [Dataset (Hugging Face)](https://huggingface.co/datasets/mercor/OpenWorldEngineer)
- [Agent harness](https://github.com/mercor-intelligence/OpenWorld-harness)
- [Paper (arXiv:2611.30017)](https://arxiv.org/abs/2611.30017)

---
*Last reviewed: 2026-12-26 by repo-maintainer*
