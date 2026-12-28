---
id: mle-bench
name: MLE-bench
version_tracked: null
artifact_type: dataset
category: evaluation
subcategory: evaluation
description: "Benchmark for machine-learning engineering agents built from 75 Kaggle competitions, with automated grading and medal-based scoring"
github_url: "https://github.com/openai/mle-bench"
license: MIT
primary_language: Python
org_or_maintainer: OpenAI
tags: [evaluation, benchmark, agents, data, code-gen]
maturity: beta
cost_model: open-source
github_stars: 1831
github_stars_last_30d: 2
trending_score: 30
last_commit: "2026-12-22"
docs_url: null
demo_url: null
paper_url: "https://arxiv.org/abs/2410.07095"
paper_id: null
phase: benchmark-and-eval
domain: [language, reasoning]
relation_to_stack: [study-and-reference, build-on-top]
health_signals: [actively-maintained, org-backed, research-origin]
ecosystem_role:
  - "A Kaggle-based benchmark for machine-learning engineering agents, scoring complete ML engineering attempts against medal thresholds rather than unit tests or chat preferences."
best_for:
  - "You want to test whether an AI agent can run an end-to-end machine-learning engineering workflow, from data exploration and training to submitting predictions."
  - "You need a benchmark with an automated grader and medal-based scoring across real Kaggle competitions."
  - "You want a cheaper iteration subset: the 22-competition low-complexity split uses 158 GB instead of 3.3 TB for the full set."
avoid_if:
  - "You want to submit a new result to the public leaderboard right now; the README says new submissions are paused as of 2026-04-24 while the process is revised."
  - "You do not have Docker, Kaggle API credentials, and substantial compute or storage; full MLE-bench runs are resource-heavy."
  - "You are evaluating chat quality, tool-call trajectories, or software maintenance; use another benchmark for those capabilities."
upstream_dependencies: []
downstream_consumers: []
alternatives: [swe-bench-swe-bench, harbor, terminal-bench]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against openai/mle-bench README, license, arXiv:2410.07095 and GitHub metadata (1,829 stars; push 2026-12-22). Independent: DeepLearning.AI The Batch coverage https://www.deeplearning.ai/the-batch/openais-mle-bench-tests-ai-coding-agents no benchmark run."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

MLE-bench evaluates AI agents on machine-learning engineering using 75 Kaggle competitions. Agents receive a competition and its data, must produce predictions, and are graded automatically against held-out labels and medal thresholds. The repository provides dataset construction code, grading scripts, baseline agents, and the code from the paper. The README notes that new leaderboard submissions are paused as of 2026-04-24 while a fairer submission process is developed.

## Why it's in the Arsenal

Most coding-agent benchmarks grade patches or terminal tasks; MLE-bench grades the full empirical loop of an ML engineering job. That makes it a distinct capability probe for agents that can plan experiments, write training code, manage data, iterate on validation, and produce a final submission. It also gives the catalog a Kaggle-based benchmark alongside repository-centric SWE-bench and Terminal-Bench. The resource warning matters: the README reports 158 GB for the 22-competition low-complexity split versus about 3.3 TB for the full set, so the benchmark is not a quick unit test.

## Architecture

The dataset is a collection of 75 Kaggle competitions with prepared task data and automated grading scripts. For each competition, agents work from a problem description and data directory; their submission is scored using the competition metric and compared with medal thresholds derived from the Kaggle leaderboard. The repository includes the evaluation logic, agents used in the paper, experiment aggregation scripts, and a `split75` option for the full set. A low-complexity split of 22 competitions is recommended for cheaper evaluation. Setup uses Python, the repository's package dependencies, Docker for some agent workflows, and Kaggle API credentials for data downloads. The README notes that some competition data is stored through Git LFS.

## Ecosystem Position

MLE-bench overlaps with [SWE-bench](./swe-bench-swe-bench.md) and [Terminal-Bench](./terminal-bench.md) as execution-based agent evaluation, but its unit of work is a Kaggle competition rather than a repository patch or shell task. It compares with general ML-agent benchmarks that use synthetic tasks; MLE-bench's differentiator is real competitions and medal-based scoring. It is not a replacement for [Harbor](./harbor.md), which supplies execution environments; MLE-bench is a benchmark and grading repository that can use its own runners. It complements evaluation platforms and agent traces by providing an outcome metric for long ML workflows.

## Getting Started

Clone the repository and install it in editable mode, then follow the README's setup for Kaggle credentials, data preparation, and an agent run:

```bash
git clone https://github.com/openai/mle-bench.git
cd mle-bench
pip install -e .
```

The README provides experiment and grading commands and recommends the low-complexity split for a cheaper start. Check the leaderboard notice before planning a submission.

## Key Use Cases

1. **ML-agent capability evaluation**: measure how far an agent gets on real Kaggle competitions and compare it with the paper's baseline agents.
2. **Cheap iteration subset**: use the low-complexity split during agent development before paying for the full 75-competition run.
3. **Training and RL research**: use outcome scores and grading feedback as a measurable signal for ML-engineering agent research.
4. **Benchmark methodology study**: examine grading scripts and medal thresholds to understand how end-to-end ML work can be scored automatically.

## Strengths

- Tests end-to-end machine-learning engineering on 75 real Kaggle competitions rather than synthetic or single-file tasks.
- Automated grading uses competition metrics and medal thresholds, with released grading scripts and dataset construction code.
- Provides baseline agents, paper code, and a smaller low-complexity split for iteration.
- OpenAI-maintained, MIT-licensed, and actively updated.

## Limitations

- New leaderboard submissions have been paused since 2026-04-24; a public ranking is not currently open for new entries.
- The full dataset is about 3.3 TB and even the low-complexity split is 158 GB, before model and agent compute costs.
- The agent environment and grading require setup, including Kaggle credentials, Docker for some workflows, and Git LFS storage.
- Results depend on the agent scaffold, time and compute limits, and competition selection; cross-paper comparisons need those settings stated.
- The benchmark covers Kaggle-style tabular, vision, NLP, and audio competitions, not interactive production software maintenance or safety behaviour.

## Relation to the Arsenal

MLE-bench is the Kaggle-centred benchmark beside [SWE-bench](./swe-bench-swe-bench.md), [Terminal-Bench](./terminal-bench.md), and [Harbor](./harbor.md). Use it with the agent frameworks in the agent-systems phase and pair the scores with trajectory tools such as [AgentEvals](./agentevals.md) to understand how an agent reached its result.

## Resources

- [GitHub repository](https://github.com/openai/mle-bench)
- [MLE-bench paper](https://arxiv.org/abs/2410.07095)
- [Low-complexity split](https://github.com/openai/mle-bench/blob/main/experiments/splits/low.txt)

---
*Last reviewed: 2026-12-26 by @repo-maintainer — enrichment_status: reviewed*
