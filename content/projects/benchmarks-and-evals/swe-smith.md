---
id: swe-smith
name: SWE-smith
version_tracked: null
artifact_type: dataset
category: evaluation
subcategory: datasets
description: "Toolkit and 52k-instance dataset for generating synthetic SWE-agent training tasks from GitHub repositories"
github_url: "https://github.com/SWE-bench/SWE-smith"
license: MIT
primary_language: Python
org_or_maintainer: SWE-bench
tags: [evaluation, benchmark, agents, code-gen, data, training]
maturity: beta
cost_model: open-source
github_stars: 857
github_stars_last_30d: 2
trending_score: 30
last_commit: "2026-12-21"
docs_url: "https://swesmith.com/"
demo_url: null
paper_url: "https://arxiv.org/abs/2504.21798"
paper_id: null
phase: benchmark-and-eval
domain: [language, reasoning]
relation_to_stack: [build-on-top, study-and-reference]
health_signals: [actively-maintained, org-backed, research-origin]
ecosystem_role:
  - "A synthetic data and environment generator for software-engineering agents: turn a repository into a SWE-gym, produce test-breaking task instances, and fine-tune or reinforce agents on them."
best_for:
  - "You want to generate many training tasks from your own or public GitHub repositories instead of relying only on a fixed evaluation benchmark."
  - "You are fine-tuning or running RL on a SWE-agent and need Docker environments, task instances, and issue text at scale."
  - "You want to inspect the released SWE-smith dataset, trajectories, and environments for agent research."
avoid_if:
  - "You need a clean held-out benchmark for reporting final model quality; synthetic training tasks from SWE-smith are not a substitute for a held-out evaluation suite."
  - "You cannot run Docker or a Linux host; the README says environments were developed and tested on Ubuntu 22.04 and Windows and macOS are not planned."
  - "You need task diversity outside repository-level Python bug fixing; SWE-smith turns repositories into test-breaking code tasks, not general agent tasks."
upstream_dependencies: []
downstream_consumers: []
alternatives: [swe-bench-swe-bench, swe-bench-pro-os, harbor]
integrates_with: [swe-agent-swe-agent]
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against SWE-bench/SWE-smith README, license and metadata (855 stars; push 2026-12-21). Independent: NeurIPS 2025 Datasets and Benchmarks paper (https://proceedings.neurips.cc/paper_files/paper/2025/hash/8b86cf5ace600c48fd188efbb8dedec8-Abstract-Datasets_and_Benchmarks_Track.html); no dataset run."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

SWE-smith is a toolkit and dataset for training software-engineering agents. It can turn a GitHub repository into a SWE-gym, synthesise task instances that break at least one unit test, generate issue text, and package containerised environments. The repository also releases a 52,000-instance SWE-smith dataset, 26,000 agent trajectories, and more than 250 Docker environments, with a companion SWE-agent-LM-32B model trained on a subset. The README notes it was developed and tested on Ubuntu 22.04 and does not plan Windows or macOS support.

## Why it's in the Arsenal

Evaluation benchmarks are fixed and scarce; training loops need fresh tasks. SWE-smith addresses that gap by generating executable tasks and environments from repositories, so teams can fine-tune or run RL on their own codebases rather than only on public benchmark tasks. It is included in the benchmark-and-eval phase because it supplies environments, graders, datasets, and trajectories, but its main use is training or data generation. That distinction matters for honest reporting: synthetic SWE-smith tasks are useful training data and diagnostic tasks, not a replacement for SWE-bench Verified as a held-out score.

## Architecture

The pipeline starts with a repository profile and builds a Docker execution environment. For each task, SWE-smith mutates source code to break one or more unit tests, stores the resulting task instance with its environment, and generates natural-language issue text for the change. The resulting tasks can target file localisation, program repair, or SWE-bench-style resolution. The package exposes a registry and dataset loaders: `load_dataset("SWE-bench/SWE-smith", split="train")` returns task rows, and the registry maps an instance to its repository profile and container. The README reports downstream use for fine-tuning Qwen 2.5 Coder into SWE-agent-LM-32B and for GRPO-style reinforcement learning with SkyRL. Dataset and environment generation are Docker-dependent and centralised on Linux workflows.

## Ecosystem Position

SWE-smith overlaps with [SWE-bench](./swe-bench-swe-bench.md) and [SWE-Bench Pro](./swe-bench-pro-os.md) because all three deal with software-engineering tasks and test-based grading. Its role is different: SWE-bench benchmarks agents, while SWE-smith generates training data and environments. It complements [SWE-agent](../agent-systems/swe-agent-swe-agent.md), which consumes its tasks and trajectories, and it compares with [Harbor](./harbor.md) as an environment runner, though Harbor orchestrates evaluation while SWE-smith focuses on synthetic instance creation. It is not a leaderboard or a held-out evaluation suite.

## Getting Started

The README shows how to load the released dataset. To build your own environments and task instances, follow the installation and environment-construction guides at swesmith.com and run Docker on Linux:

```python
from datasets import load_dataset
ds = load_dataset("SWE-bench/SWE-smith", split="train")
```

For a new repository, the workflow is: create an execution environment, synthesise task instances, keep tasks that break at least one unit test, and generate issue text.

## Key Use Cases

1. **Training a SWE-agent**: fine-tune a coding model on SWE-smith instances and trajectories for repository-level repair and localisation.
2. **Reinforcement learning**: generate tasks for your own repositories and use test outcomes as a reward signal.
3. **Private repository adaptation**: build environments for internal code so an agent can practise tasks that are not represented in public benchmarks.
4. **Benchmark debugging**: study synthetic task instances and environment setup as a way to understand test-based agent failure modes.

## Strengths

- Generates executable training tasks and environments from arbitrary repositories, rather than relying only on a static public dataset.
- Releases a 52k-task dataset, 26k trajectories, 250+ Docker environments, and a trained SWE-agent-LM-32B model.
- Uses test-breaking mutations as an objective task-validity check.
- MIT-licensed, backed by the SWE-bench organisation, and accepted at NeurIPS 2025 Datasets and Benchmarks as a spotlight (per README).

## Limitations

- Synthetic tasks come from programmatic mutations and generated issue text; they can differ from real user issues in ambiguity, scope, and distribution.
- Docker is required, and the project explicitly does not plan support for Windows or macOS, which restricts contributor and deployment environments.
- Turning a repository into environments and instances is a multi-step pipeline with per-repo debugging; it is not a one-command benchmark.
- The 40.2% pass@1 result for SWE-agent-LM-32B on SWE-bench Verified is project-reported, and overlap between training data and evaluation repositories must be checked.
- Repositories used to build environments carry their own licenses and may impose redistribution or usage constraints on generated datasets.

## Relation to the Arsenal

SWE-smith is the data-generation complement to [SWE-bench](./swe-bench-swe-bench.md) and [SWE-Bench Pro](./swe-bench-pro-os.md), and a task source for [SWE-agent](../agent-systems/swe-agent-swe-agent.md). Run held-out agent evaluations with [Harbor](./harbor.md) or SWE-bench itself; use SWE-smith to create fresh training or diagnostic tasks.

## Resources

- [GitHub repository](https://github.com/SWE-bench/SWE-smith)
- [SWE-smith documentation](https://swesmith.com/)
- [SWE-smith paper](https://arxiv.org/abs/2504.21798)
- [SWE-smith dataset](https://huggingface.co/datasets/SWE-bench/SWE-smith)
- [SWE-agent-LM-32B](https://huggingface.co/SWE-bench/SWE-agent-LM-32B)

---
*Last reviewed: 2026-12-26 by @repo-maintainer — enrichment_status: reviewed; source documents fetched 2026-12-26.*
