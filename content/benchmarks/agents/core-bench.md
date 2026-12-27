---
id: core-bench
title: "CORE-Bench"
entry_type: benchmark
category: agents
modality: [text, vision]
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "Computational reproducibility: whether agents can read, run and answer questions about 270 tasks from 90 scientific papers across computer science, social science and medicine."
metrics:
  - name: "task accuracy"
    direction: higher
    notes: "Share of tasks answered correctly after reproducing the paper's results"
  - name: "accuracy by difficulty"
    direction: higher
    notes: "Reported for the benchmark's three task difficulty levels, including the Hard split"
protocol:
  dataset: "CORE-Bench: 270 tasks based on 90 papers across computer science, social science and medicine, with language-only and vision-language variants"
  dataset_url: "https://huggingface.co/datasets/siegelz/core-bench"
  evaluation_setup: "Give the agent a task prompt, questions and access to a paper's code repository and data. The agent must install dependencies, run the code, inspect results and answer the questions. Score answers against the task key; report accuracy overall and by difficulty. New evaluations are recommended through the Holistic Agent Leaderboard harness."
  version: "CORE-Bench (NeurIPS 2024; arXiv:2409.11363). Original harness is no longer actively maintained; HAL is the recommended evaluation path"
leaderboards:
  - name: "Holistic Agent Leaderboard (HAL) — CORE-Bench"
    url: "https://hal.cs.princeton.edu/"
    last_checked: "2026-12-26"
known_issues:
  - "The repository states that the original CORE-Bench harness is no longer actively maintained and recommends the HAL harness instead"
  - "Tasks download external code capsules (capsule-XXXXXXX.tar.gz) and install historical dependencies; package removal, Python version changes and broken environments can make tasks fail for reasons unrelated to the agent"
  - "The benchmark includes language-only and vision-language variants; mixing them without reporting the split obscures what was tested"
  - "Papers and repositories are public and may be in model training data; strong scores can reflect memorised results rather than reliable reproduction"
recommended_usage:
  - "Use CORE-Bench to test whether an agent can reproduce published results by operating real repositories, environments and experiment code"
  - "Report accuracy by difficulty and modality, the harness revision and environment settings; keep failed task logs because environment problems are common"
  - "Pair it with ScienceAgentBench for data-driven scientific tasks and SWE-bench Pro for repository-level issue resolution"
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [theagentcompany, gaia2, appworld]
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: siegelz/core-bench, HAL site, Hugging Face dataset, arXiv:2409.11363 (270 tasks from 90 papers; three difficulty levels). Independent: CausaMind BI-2026-044 (https://causamind.com/benchmark-issues/BI-2026-044) records grading errors and a dead-URL task; the team acknowledged them and moved to CORE-Bench v1.1. No hands-on run."
tags: [evaluation, agents, research, benchmark]
---

## Overview

CORE-Bench, the Computational Reproducibility Agent Benchmark, tests whether an agent can reproduce results from scientific papers. It contains 270 tasks derived from 90 papers across computer science, social science and medicine. Each task asks the agent to work with a paper's code repository and data, then answer questions about the reproduced results.

Computational reproducibility is a practical scientific workflow: install dependencies, resolve environment errors, run experiments and read outputs. The benchmark has three difficulty levels and includes both language-only and vision-language tasks. In the 2024 paper, the strongest tested agent reached 21% accuracy on the hardest tasks, which shows how much workflow failure remains.

## What it Measures (and what it doesn’t)

- **Measures:** an agent's ability to set up and run real research repositories, extract results and answer task questions accurately.
- **Does not measure:** novelty of research, statistical reasoning beyond the task questions, writing quality, or the agent's ability to design a new experiment.
- It does not produce a pure model score: container setup, network access to code capsules, package mirrors and harness configuration all affect outcomes.

## Dataset & Protocol

- **Dataset:** 270 tasks from 90 papers in three disciplines and three difficulty levels, with language-only and vision-language variants. The dataset card is on Hugging Face; task capsules are downloaded by the evaluation harness.
- **Dataset URL:** https://huggingface.co/datasets/siegelz/core-bench
- **Evaluation setup:** run the agent in an isolated container or VM with the task's repository and data. The agent installs dependencies, executes code and answers the task questions. Compare answers with the task key and report accuracy overall, by difficulty and by variant. Use the HAL harness for current leaderboard submissions.
- **Version:** CORE-Bench as published at NeurIPS 2024 (arXiv:2409.11363). The original `siegelz/core-bench` harness is marked as no longer actively maintained; the Holistic Agent Leaderboard is the recommended route.

## Metrics

- **task accuracy:** higher is better; share of tasks whose answers match the task key after reproduction.
- **accuracy by difficulty:** higher is better; the benchmark reports results separately for its difficulty levels, including Hard. Do not report only the easiest split.

## How to Run

The recommended path is the Holistic Agent Leaderboard harness. The original repository also documents a legacy harness with task capsules and GPG-encrypted test metadata; prefer HAL for new work.

```bash
git clone https://github.com/princeton-pli/hal-harness.git
cd hal-harness
# Select the CORE-Bench suite and configure model and container settings per the README.
```

## Known Issues, Leakage & Gaming Risks

- The original harness is no longer actively maintained. Running a stale fork can produce failures that are harness bugs rather than agent mistakes.
- Tasks rely on external code capsules and historical package versions. Broken links, removed packages or changed system libraries can cause failures independent of model quality.
- Language-only and vision-language variants test different abilities. Mixing them without reporting the split makes results hard to interpret.
- The underlying papers and repositories are public. Models may have seen the papers, repositories or answers during pretraining, so high accuracy is not proof of general reproduction skill.
- Long installation and execution steps make runs expensive, and partial runs must state which tasks were attempted.

## How to Interpret Scores

- Read accuracy by difficulty, especially the Hard split. An average lifted by easier tasks says little about real repository reproduction.
- Check the harness version, container setup and network policy. A run with preinstalled dependencies is easier than one that resolves them from scratch.
- Separate language-only from vision-language results. Vision tasks add OCR and figure-reading failures that are distinct from code execution failures.
- Treat failures as diagnostic: environment setup, execution and answer extraction fail for different reasons and need different fixes.

## Recommended Usage

- Use CORE-Bench to evaluate agents for scientific reproducibility and research-engineering support, where running existing code is the core task.
- Report accuracy by difficulty and modality, harness revision, container settings and network policy; keep failed trajectories and environment logs.
- Pair it with ScienceAgentBench for data-driven scientific analysis, SWE-bench Pro for repository-level issue fixes and GAIA2 for asynchronous long-horizon tasks.

## Related Benchmarks

- [TheAgentCompany](./theagentcompany.md) — long-horizon simulated company tasks with checkpointed scoring
- [GAIA2](./gaia2.md) — long-horizon general-agent tasks with dynamic events
- [AppWorld](./appworld.md) — stateful app interactions with programmatic verification

## Relation to the Arsenal

CORE-Bench is the reproducibility-oriented benchmark in the agent set. It connects to the catalog's sandbox and container tools, research-agent projects and evaluation tips on environment pinning, trajectory inspection and compute-budget tracking.

## Resources

- [GitHub repository](https://github.com/siegelz/core-bench)
- [Dataset (Hugging Face)](https://huggingface.co/datasets/siegelz/core-bench)
- [Holistic Agent Leaderboard](https://hal.cs.princeton.edu/)
- [HAL harness](https://github.com/princeton-pli/hal-harness)
- [Paper (arXiv:2409.11363)](https://arxiv.org/abs/2409.11363)

---
*Last reviewed: 2026-12-26 by repo-maintainer*
