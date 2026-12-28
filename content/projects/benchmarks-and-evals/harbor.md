---
id: harbor
name: Harbor
version_tracked: null
artifact_type: framework
category: evaluation
subcategory: evaluation
description: "Framework from the Terminal-Bench creators for running, building, and scaling agent benchmarks across local Docker and cloud sandboxes"
github_url: "https://github.com/laude-institute/harbor"
license: Apache-2.0
primary_language: Python
org_or_maintainer: Laude Institute
tags: [evaluation, agents, benchmark, tool-use, docker, kubernetes]
maturity: beta
cost_model: open-source
github_stars: 8485
github_stars_last_30d: 63
trending_score: 35
last_commit: "2026-12-28"
docs_url: "https://harborframework.com/docs"
demo_url: null
paper_url: null
paper_id: null
phase: benchmark-and-eval
domain: [language, reasoning, general-purpose]
relation_to_stack: [deploy-as-is, build-on-top]
health_signals: [actively-maintained, org-backed, community-driven]
ecosystem_role:
  - "The successor harness to Terminal-Bench 1.x and the official runner for Terminal-Bench 2.0, adding shareable environments, multi-provider sandboxes, and parallel rollouts for agent evaluation."
best_for:
  - "You need to evaluate coding agents such as Claude Code, Codex CLI, or OpenHands in reproducible containerised tasks."
  - "You want to run Terminal-Bench 2.0 or other Harbor-format benchmarks locally in Docker or across many parallel cloud sandboxes."
  - "You are building a custom benchmark or environment and want a standard task format, CLI, and cookbook for sharing it."
avoid_if:
  - "You need a stable, long-frozen benchmark number; task versions and supported agents change, so record the dataset version and harness commit."
  - "You cannot use Docker or a remote sandbox provider, or you need a purely static question-answering eval without an execution environment."
  - "You want a library of prebuilt safety and capability tasks rather than an execution harness; Inspect Evals is the closer fit."
upstream_dependencies: []
downstream_consumers: []
alternatives: [terminal-bench, inspect-evals, agentcompass]
integrates_with: [terminal-bench, swe-bench-pro-os]
corresponding_tool_entry: null
enrichment_status: 'reviewed'
enrichment_notes: "Reviewed 2026-12-26. Official: repo README and harborframework.com/docs; Apache-2.0, Terminal-Bench 2.0 role and agent/sandbox adapters confirmed (8.4k stars, push 2026-12-25). Independent: Robin Moffatt hands-on (https://rmoff.net/2026/04/09/kicking-the-tyres-on-harbor-for-agent-evals) confirms multi-agent/multi-model tasks and notes prompt/skill limits. No benchmark run."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

Harbor is a framework from the creators of Terminal-Bench for evaluating and optimising agents and language models. It runs arbitrary agents such as Claude Code, OpenHands, and Codex CLI against containerised tasks, lets users build and share their own benchmarks and environments, and can execute rollouts across local Docker or remote sandbox providers. Harbor is the official harness for Terminal-Bench 2.0 and supports Harbor-format datasets, including the V2 tasks for SWE-Bench Pro.

## Why it's in the Arsenal

The existing Terminal-Bench entry documents the 1.x repository, which is now the legacy line; Harbor is where the harness and Terminal-Bench 2.0 effort moved. That makes Harbor the current reference point for execution-based agent evaluation: tasks are environments with verifiers, agents are adapters, and runs produce transcripts and scores. It also matters for teams that need more than a single-machine script. Harbor adds parallel execution across cloud sandbox providers and rollout generation for reinforcement learning, which connects benchmark evaluation to training workflows.

## Architecture

A Harbor task packages an instruction, an environment, and a verifier, with versioned datasets such as `terminal-bench@2.0`. The `harbor` CLI selects a dataset, an agent adapter, a model, and an execution environment. Locally, it launches Docker containers; with `--env` it delegates to a sandbox provider such as Daytona or Modal, and the README lists additional providers. `harbor datasets list` shows supported third-party benchmarks. The harness supports concurrent runs, cloud-scale parallelism, and rollouts for RL optimisation. Results and logs are managed by Harbor and the selected provider; teams should record the dataset version, agent, model, and harness revision alongside any reported score.

## Ecosystem Position

Harbor overlaps with [Terminal-Bench](./terminal-bench.md), whose 2.0 tasks it runs, and with [Inspect Evals](./inspect-evals.md) and [AgentCompass](./agentcompass.md), which also evaluate models and agents. Compared with Inspect Evals, Harbor is environment-first and agent-focused, while Inspect Evals supplies a task library for the Inspect engine. Compared with AgentCompass, Harbor emphasises sandboxed terminal environments and cloud parallelism. It complements [SWE-Bench Pro](./swe-bench-pro-os.md), whose V2 split ships in Harbor format, and it is not a replacement for a simple evaluator library such as OpenEvals or AgentEvals.

## Getting Started

Install with `uv tool install harbor` or `pip install harbor`, then run Terminal-Bench 2.0 or list available datasets:

```bash
uv tool install harbor
harbor run --dataset terminal-bench@2.0 --agent claude-code --model anthropic/claude-opus-5-5 --n-concurrent 4
harbor datasets list
```

Add `--env daytona` or another supported provider to run on cloud sandboxes. See the Harbor Cookbook and documentation for custom task authoring and authentication details.

## Key Use Cases

1. **Terminal-Bench 2.0 runs**: compare coding agents on the official current Terminal-Bench dataset with local Docker or cloud parallelism.
2. **Custom benchmark authoring**: package a recurring failure as a task environment with a verifier, then share it with the team.
3. **Cross-agent comparison**: run Claude Code, Codex CLI, OpenHands, or a custom adapter against the same dataset version to compare outcomes.
4. **RL rollout generation**: generate agent rollouts for optimisation work when evaluation and training data share the same environment format.

## Strengths

- Official harness for Terminal-Bench 2.0 and a natural continuation for users of the older terminal-bench repository.
- Supports local Docker and multiple cloud sandbox providers for high-concurrency evaluation.
- Agent-agnostic adapters let different coding agents run against the same task environment and verifier.
- Includes a cookbook, documentation, dataset listing, and support for generating RL rollouts.
- Apache-2.0 license, active development, and maintainers with a track record on Terminal-Bench.

## Limitations

- Task versions, supported agents, and provider integrations change; a score is meaningful only with the dataset version, harness revision, model, and agent configuration recorded.
- Docker or a remote sandbox provider is required, which adds setup cost and makes air-gapped evaluation harder.
- Cloud sandbox runs incur provider costs and depend on external authentication and availability.
- The framework is still beta and its command surface may evolve; pin versions for reproducible evaluation.
- Harbor runs tasks but does not itself provide a broad library of safety or academic evals; pair it with other suites for that coverage.

## Relation to the Arsenal

Harbor is the current harness beside [Terminal-Bench](./terminal-bench.md) (the legacy 1.x line) and [AgentCompass](./agentcompass.md). It runs [SWE-Bench Pro](./swe-bench-pro-os.md) V2 tasks in Harbor format. For prebuilt Inspect tasks, see [Inspect Evals](./inspect-evals.md), and for lightweight unit-style checks, see [OpenEvals](./openevals.md) and [AgentEvals](./agentevals.md).

## Resources

- [GitHub repository](https://github.com/laude-institute/harbor)
- [Harbor documentation](https://harborframework.com/docs)
- [Harbor Cookbook](https://github.com/harbor-framework/harbor-cookbook)
- [Terminal-Bench 2.0](https://github.com/laude-institute/terminal-bench-2)

---
*Last reviewed: 2026-12-26 by @repo-maintainer — draft; source documents fetched 2026-12-26.*
