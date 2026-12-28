---
id: agentcompass
name: AgentCompass
version_tracked: null
artifact_type: framework
category: evaluation
subcategory: evaluation
description: "Agent evaluation infrastructure that decouples model, benchmark, harness, and environment into composable modules"
github_url: "https://github.com/open-compass/AgentCompass"
license: Apache-2.0
primary_language: Python
org_or_maintainer: OpenCompass
tags: [evaluation, agents, benchmark, tool-use, research]
maturity: beta
cost_model: open-source
github_stars: 245
github_stars_last_30d: 1
trending_score: 27
last_commit: "2026-12-28"
docs_url: "https://agent-compass.mintlify.app/"
demo_url: null
paper_url: "https://arxiv.org/abs/2607.13705"
paper_id: null
phase: benchmark-and-eval
domain: [language, reasoning, multimodal]
relation_to_stack: [build-on-top, study-and-reference]
health_signals: [actively-maintained, org-backed, community-driven, research-origin]
ecosystem_role:
  - "A composable agent-evaluation runtime that treats model, benchmark, agent harness, and execution environment as interchangeable parts, with resumable runs and trace capture."
best_for:
  - "You want to compare the same model with different agent harnesses, or the same benchmark with different execution environments, under one evaluation process."
  - "You need 50+ public agent benchmarks and 10+ harnesses, including Claude Code, Codex, OpenHands, and OpenClaw, behind a common interface."
  - "You want concurrent runs with local, Docker, or remote sandboxes, retry and resume, and trajectory, tool-call, usage, and latency records."
avoid_if:
  - "You need a single-turn QA evaluator or a lightweight library for final-answer checks; OpenEvals is much smaller."
  - "You need a production-grade hosted evaluation platform with long-term support; AgentCompass is a research-oriented framework still in beta."
  - "You require every integrated benchmark or harness to be continuously verified; coverage and adapter behaviour vary by integration."
upstream_dependencies: []
downstream_consumers: []
alternatives: [harbor, inspect-evals, terminal-bench]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: 'reviewed'
enrichment_notes: "Reviewed 2026-12-26. Official: open-compass/AgentCompass README, docs and arXiv:2607.13705; composable benchmark/harness/environment design and 50+ benchmarks confirmed. Independent: AI Weekly alert (https://aiweekly.co/alerts/agentcompass-unifies-20-agent-benchmarks-under-one-runtime) confirms modular design and scope. No evaluation was run; metadata via ungh 2026-12-26."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

AgentCompass is an open-source evaluation framework for agents from the OpenCompass project. It decouples four components, model, benchmark, harness, and environment, so users can combine a model with different agent workflows, tasks, and execution backends in one run. The README lists 50+ public benchmarks and 10+ agent harnesses, including direct model calls plus Claude Code, Codex, OpenHands, and OpenClaw. It was accepted to the EMNLP 2026 Demo Track and released version 1.0.0 on PyPI.

## Why it's in the Arsenal

Agent evaluation often mixes model quality with scaffold quality, making comparisons hard to interpret. AgentCompass makes the harness and environment explicit variables. That is useful when a team wants to ask whether a score changed because of the model, the agent loop, the tool policy, or the sandbox. The framework also records trajectories, tool calls, usage, and latency, and supports resumable concurrent runs. It sits between lightweight evaluator libraries and full hosted platforms, and it gives the catalog a composable harness for comparing agent scaffolds.

## Architecture

AgentCompass defines stable interfaces for Model, Benchmark, Harness, and Environment, then composes them in a single evaluation runner. A model adapter connects to an OpenAI-compatible or other provider; a harness defines the agent loop and tools; a benchmark supplies tasks and scoring; an environment runs the work locally, in Docker, or in a remote sandbox. The runtime handles concurrent scheduling, incremental persistence, retry on failure, and resumable evaluation. Artifacts include trajectories, tool calls, token usage, and latency, with pluggable analyzers for failure and abnormal-behaviour review. The README's quick-start example runs the `swebench_verified` benchmark with a documented agent and previews results; full command-builder settings are in the docs.

## Ecosystem Position

AgentCompass overlaps with [Harbor](./harbor.md), which also runs agents in sandboxed environments and supports cloud parallelism, and with [Inspect Evals](./inspect-evals.md), which supplies a task library on the Inspect AI runner. Its distinguishing idea is the explicit four-part model, benchmark, harness, environment composition and its resumable evaluation runtime. Compared with [Terminal-Bench](./terminal-bench.md), AgentCompass is harness- and benchmark-agnostic rather than a single terminal-task dataset. It complements [AgentEvals](./agentevals.md) and [OpenEvals](./openevals.md): those grade captured outputs and trajectories, while AgentCompass executes agents and produces the traces.

## Getting Started

The README recommends Python 3.12 or newer and `uv`; it also publishes a PyPI package. The repository quick start is:

```bash
git clone https://github.com/open-compass/AgentCompass.git
cd AgentCompass
uv venv --python 3.12
source .venv/bin/activate
uv pip install -e .
python examples/run_swebench_verified.py
```

Use the documentation's Installation and Quick Start guides for sandbox setup, model credentials, and complete evaluation commands.

## Key Use Cases

1. **Harness comparison**: evaluate the same model under a direct-call harness and a coding-agent harness on a shared benchmark.
2. **Benchmark matrix runs**: run one agent across several benchmarks with a consistent executor and artifact format.
3. **Long-running evaluations**: resume interrupted runs and retry failed tasks without restarting the whole sweep.
4. **Failure analysis**: inspect recorded trajectories, tool calls, and latency to identify why an agent failed a task.

## Strengths

- Composable interfaces make model, benchmark, harness, and environment explicit and replaceable.
- Broad integration list: 50+ benchmarks and 10+ harnesses, including popular coding agents.
- Resumable execution, concurrency, incremental persistence, and retry support for long evaluation sweeps.
- Records trajectories, tool calls, usage, and latency, with analyzers for failure inspection.
- Open source under Apache-2.0, active development, documentation, and a published technical report.

## Limitations

- The project is young and still beta; interfaces, integrations, and documentation can change, so pin versions for published comparisons.
- Adapter quality varies across the 50+ benchmarks and 10+ harnesses; a listed integration is not a guarantee of parity or upkeep.
- Running agents in Docker or remote sandboxes adds provider configuration, credentials, cost, and environment drift.
- It is an execution and trace framework, not a hosted dashboard; teams still need external storage and reporting for long-term experiment history.
- Most available benchmarks are English-language agent tasks; coverage of other domains and languages depends on community contributions.

## Relation to the Arsenal

AgentCompass is the composable harness beside [Harbor](./harbor.md) and [Inspect Evals](./inspect-evals.md). Pair it with [AgentEvals](./agentevals.md) for custom trajectory assertions and [OpenEvals](./openevals.md) for final-answer checks. For specific benchmark datasets, see [SWE-Bench Pro](./swe-bench-pro-os.md) and [Terminal-Bench](./terminal-bench.md).

## Resources

- [GitHub repository](https://github.com/open-compass/AgentCompass)
- [AgentCompass documentation](https://agent-compass.mintlify.app/)
- [Quick Start guide](https://agent-compass.mintlify.app/en/get_started/quick_start)
- [AgentCompass technical report](https://arxiv.org/abs/2607.13705)

---
*Last reviewed: 2026-12-26 by @repo-maintainer; source documents fetched 2026-12-26.*
