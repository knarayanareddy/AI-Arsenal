---
id: inspect-evals
name: Inspect Evals
version_tracked: null
artifact_type: library
category: evaluation
subcategory: evaluation
description: "Curated collection of Inspect AI evaluations spanning safety, coding, reasoning, and domain benchmarks"
github_url: "https://github.com/UKGovernmentBEIS/inspect_evals"
license: MIT
primary_language: Python
org_or_maintainer: Generality Labs
tags: [evaluation, benchmark, agents, security, research]
maturity: beta
cost_model: open-source
github_stars: 796
trending_score: 0
last_commit: "2026-12-24"
docs_url: "https://ukgovernmentbeis.github.io/inspect_evals/"
demo_url: null
paper_url: null
paper_id: null
phase: benchmark-and-eval
domain: [language, reasoning, safety-and-alignment]
relation_to_stack: [build-on-top, study-and-reference]
health_signals: [actively-maintained, org-backed, community-driven]
ecosystem_role:
  - "The task library for Inspect AI, packaging maintained safety, capability, and domain evaluations so teams can run comparable Inspect logs without rebuilding each benchmark."
best_for:
  - "You already use Inspect AI and want a curated set of ready-to-run evals instead of implementing task definitions, scorers, and dataset loaders yourself."
  - "You need to compare safety, coding, reasoning, or domain performance across models with Inspect's logging and evaluation runner."
  - "You want an evaluation register that other teams can extend within a common Inspect task contract."
avoid_if:
  - "You need to add a new eval to this repository; the project now accepts PRs only from pre-approved contributors, so external authors should first publish through the register."
  - "You want a standalone evaluation platform with hosted dashboards, experiment tracking, and dataset versioning beyond Inspect logs."
  - "Your environment runs Python 3.13 or 3.14 and depends on every eval; the README notes that `sciknoweval` and some `sevenllm` tests require Python 3.12 or lower."
upstream_dependencies: [inspect-ai]
downstream_consumers: []
alternatives: [harbor, agentcompass, gbench]
integrates_with: [inspect-ai]
corresponding_tool_entry: null
enrichment_status: 'reviewed'
enrichment_notes: "Reviewed 2026-12-26. Official: UKGovernmentBEIS/inspect_evals README and docs; MIT library of evals for Inspect AI, 200+ tasks and Generality Labs maintenance confirmed (796 stars, push 2026-12-24). Independent: TestMu AI guide (https://www.testmuai.com/blog/inspect-ai) confirms catalogue scope and separate package. No eval run."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

Inspect Evals is a library of evaluations built on Inspect AI. It collects maintained tasks across areas such as safety, coding, reasoning, and domain benchmarks, with documentation, scoring code, and a register for sharing additional evals. The repository is maintained by Generality Labs and was founded in 2024 with contributions from the UK AI Security Institute and other partners. Evaluations run through the Inspect CLI or Python API, and results are stored as Inspect logs that can be browsed with `inspect view`.

## Why it's in the Arsenal

Inspect AI provides the evaluation engine; Inspect Evals supplies the tasks. That separation lets a team use one logging format and CLI while choosing from a broad library of tested evals. The collection is especially relevant to safety and capability evaluation, where benchmark implementations vary in prompt wording and scoring. The project also shows a governance model for a shared eval library: a register for external evals, approved contributors for the core repository, and a documented process for reporting issues with existing tasks. It is a practical starting point before building custom tasks.

## Architecture

Each eval is an Inspect AI task package under `inspect_evals/`, with dependencies, datasets, prompts, and a scorer. Users invoke tasks through `inspect eval inspect_evals/<task>` or load them as Python objects with `eval(task)`. `inspect eval-set` runs several tasks together, and `inspect view` displays logs. A `.env` file can set `INSPECT_EVAL_MODEL` and provider API keys. Some evaluations require extra dependencies or separate installation steps documented in their subdirectory. The README recommends Python 3.11 or 3.12 for full coverage; Python 3.13 and 3.14 work for most tasks but have known exceptions around `gensim` and `tf-keras` dependencies.

## Ecosystem Position

Inspect Evals overlaps with [Harbor](./harbor.md), which also runs agent and model evaluations but concentrates on containerised agent environments and cloud sandboxes, and with [AgentCompass](./agentcompass.md), which provides agent harness composition. Inspect Evals is more task-library-focused and relies on Inspect AI as its engine. Compared with [gBench](./gbench.md), which targets open-model serving performance plus capability suites, Inspect Evals is broader in safety and reasoning tasks and model-agnostic through Inspect providers. It complements Inspect AI and can sit alongside a custom harness when a team wants a maintained baseline suite.

## Getting Started

Install the package, then run an eval with the Inspect CLI. The README's quick examples use `uv run` inside the repository and `pip install inspect-evals` for dependency use:

```bash
pip install inspect-evals
inspect eval inspect_evals/arc_easy --model openai/gpt-5-nano
inspect eval-set inspect_evals/arc_easy inspect_evals/arc_challenge
inspect view
```

Choose a task from the documentation, follow any task-specific Usage notes, and set provider credentials before running.

## Key Use Cases

1. **Safety and capability baseline**: run a fixed set of Inspect Evals tasks against a model release and compare Inspect logs over time.
2. **Model selection**: compare candidate models on coding, reasoning, and safety tasks under one runner and logging format.
3. **Custom task development**: use an existing eval as a template, then publish the task through the register or contribute if approved.
4. **Reproducing published claims**: run named tasks with recorded model IDs and settings to check whether a reported result holds on your endpoint.

## Strengths

- Maintained library of tasks with a common Inspect AI runner, logging format, and documentation.
- Broad coverage of safety, coding, reasoning, and domain evaluations in one package.
- Works with hosted and local models through Inspect providers, and supports both CLI and Python API workflows.
- Clear contribution policy, register, maintainer structure, and documented Python version constraints.

## Limitations

- Core contributions are limited to pre-approved contributors; external authors cannot assume a PR adding a new eval will be accepted without prior coordination.
- Task coverage and dependencies vary; some evals need extra packages, external services, or Python 3.12 or lower.
- It is not a hosted platform: experiment dashboards, artifact storage, and dataset management are handled by other tools around Inspect logs.
- Running large suites against frontier models incurs API cost and time; start with a subset and record model IDs and settings.
- Scores are only comparable when the task version, Inspect AI version, and model configuration are recorded together.

## Relation to the Arsenal

Inspect Evals is the task library paired with [Inspect AI](../../tools/evaluation-and-observability/inspect-ai.md). Compare it with [Harbor](./harbor.md) for agent environments and [AgentCompass](./agentcompass.md) for composable harness evaluation. For serving benchmarks and open-model performance, see [gBench](./gbench.md).

## Resources

- [GitHub repository](https://github.com/UKGovernmentBEIS/inspect_evals)
- [Inspect Evals documentation](https://ukgovernmentbeis.github.io/inspect_evals/)
- [Inspect AI](https://inspect.aisi.org.uk/)
- [Eval register](https://ukgovernmentbeis.github.io/inspect_evals/register/)

---
*Last reviewed: 2026-12-26 by @repo-maintainer — draft; source documents fetched 2026-12-26.*
