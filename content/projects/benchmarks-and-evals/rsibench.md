---
id: rsibench
name: RSIBench
version_tracked: "2026-12"
artifact_type: framework
category: evaluation
subcategory: evaluation
description: "Benchmark that tests whether coding agents can rewrite their own harness from task trajectories and generalize gains to held-out tasks"
github_url: "https://github.com/AgentExams/RSIBench"
license: "Apache-2.0"
primary_language: Python
org_or_maintainer: "AgentExams"
tags: [evaluation, agents, benchmark, reasoning, tool-use]
maturity: experimental
cost_model: open-source
github_stars: 68
trending_score: 0
last_commit: "2026-12-26"
docs_url: "https://rsigym.org/"
demo_url: "https://rsigym.org/#results"
paper_url: "https://arxiv.org/abs/2612.41450"
paper_id: null
phase: benchmark-and-eval
domain: [language, reasoning, general-purpose]
relation_to_stack: [study-and-reference, build-on-top, deploy-as-is]
health_signals: [actively-maintained, research-origin, experimental, community-driven]
ecosystem_role:
  - "Harness-evolution benchmark that holds model weights fixed while measuring whether an agent can improve the scaffold around them."
best_for:
  - "You research agent scaffolds and need a controlled train/test protocol for measuring harness edits rather than prompt-only changes."
  - "You want to compare coding agents such as Pi, Claude Code, or Codex on the same containerised tasks while isolating harness evolution from weights."
  - "You need a reproducible evaluation for recursive self-improvement claims, with frozen splits and sealed held-out scoring."
avoid_if:
  - "You need a quick leaderboard score for a base model; the unit of evaluation is a model plus harness plus editing policy, and runs require container isolation and toolchain setup."
  - "Your agents cannot run in Docker or E2B, or your workflow depends on proprietary task environments not represented by the six included domains."
  - "You want to evaluate general chat quality or RAG; RSIBench measures task completion and harness transfer in coding and reasoning environments."
upstream_dependencies: []
downstream_consumers: []
alternatives: [terminal-bench, harbor]
integrates_with: [harbor]
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Paper arXiv:2612.41450 posted 2026-12-24; repo created 2026-12-25 (68 stars, Apache-2.0). Read README, rsigym.org and license on 2026-12-28; 168 tasks across six domains, 154 under defaults; no benchmark run. HF Daily Papers showed 16 upvotes."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

RSIBench is a benchmark and CLI from the AgentExams project for testing whether a coding agent can inspect its own trajectories, revise the harness that controls future rounds, and carry those revisions to held-out tasks while the model weights stay frozen. The repository was created on 2026-12-25, one day after the arXiv paper, and ships 168 curated tasks across six container-isolated domains with frozen train and test splits. The default protocol evaluates 154 tasks across Terminal-Bench 2.1, DeepSWE, Frontier-Bench, ScienceAgentBench, EdgeBench, and ProgramBench sources.

## Why it's in the Arsenal

Most agent evaluations hold both the model and the harness fixed, then compare model scores. That misses a practical question for 2026 agent engineering: how much of an agent's result comes from its scaffold, and can an agent improve that scaffold without changing its weights? RSIBench adds a measurement layer for harness edits, with editable-surface guards, a greedy selection rule on the training split, and a sealed test split. It is useful both as a benchmark for recursive self-improvement claims and as a template for teams that want to evaluate harness changes without leaking test tasks into the selection loop.

## Architecture

The harness separates six editable resource modules shared across agents (`Shared-6`: prompt, rules, skills, hooks, mcp, and workflow) from twelve path-owned TypeScript core modules exposed by the Pi agent (`Pi Source-12`). Static guards reject edits outside those surfaces. In the default `direct` selection loop, each candidate harness is evaluated on the full train split with `avg@3`; a revision is accepted only when mean reward strictly increases, at least two distinct tasks strictly improve, and no task falls from 3/3 to 1/3 or lower. The sealed test split never enters the meta-agent workspace or selection ledger: initial and final harnesses are scored once after search, and infrastructure failures are tracked separately instead of being recorded as zero. The CLI exposes `preflight`, `run`, `resume`, `results`, `report`, and `ood`, with Docker and E2B backends.

## Ecosystem Position

RSIBench overlaps with [Terminal-Bench](./terminal-bench.md) and [Harbor](./harbor.md) because it runs real coding-agent tasks in isolated containers and materialises Harbor task packages from pinned upstream commits. Its boundary is different: those projects compare agents on fixed tasks, while RSIBench treats the harness as the object under modification and requires a train/test separation for selection. Compared with [AgentCompass](./agentcompass.md), which focuses on modular evaluation infrastructure across tasks, environments, and harnesses, RSIBench fixes a narrower protocol for harness self-improvement. It is best used alongside those projects rather than as a substitute for general capability evaluation.

## Getting Started

```bash
# Install Python dependencies and verify the offline CLI
uv sync --extra dev
uv run --extra dev pytest tests/ -q

# Materialise the pinned benchmark tasks and check the frozen splits
uv run python scripts/materialize_benchmarks.py --bench all --check

# Dry-run a Docker evaluation before supplying model credentials
uv run --extra dev rsibench preflight --agent pi --model gpt-5 --backend docker --dry-run --json
```

For live runs, install `uv sync --extra full`, prefetch the agent toolchains with `rsibench toolchain install --agent all`, export the model API variables, and run `rsibench run --bench terminal --agent pi --model gpt-5 --backend docker --pi-evolution-mode source`.

## Key Use Cases

1. **Self-improvement research**: test whether a frozen-weight model can revise prompts, skills, hooks, MCP configuration, or core execution modules and keep gains on unseen tasks.
2. **Harness engineering ablation**: compare prompt-only edits against structural changes to the agent loop or tool runtime under the same train/test protocol.
3. **Cross-agent scaffold comparison**: run Pi, Claude Code, or Codex through one benchmark interface to separate agent scaffold effects from base-model capability.
4. **Evaluation design reference**: reuse the sealed held-out split and greedy acceptance rule when building an internal benchmark for agent-harness changes.

## Strengths

- Holds model weights fixed and measures harness changes directly, which makes it one of the clearer protocols for recursive self-improvement claims.
- Uses frozen train/test splits, container-isolated verifiers, and a final one-shot test evaluation to limit overfitting during harness search.
- Supports multiple agent surfaces and exposes a dry-run preflight plus resumable runs, which lowers the cost of debugging evaluation infrastructure.
- Apache-2.0 licensed and backed by a paper, a project page, and published task packages.

## Limitations

- The benchmark is new, with a small star count and an early CLI; backend interfaces, task manifests, and scoring details may change.
- Live runs require Docker or E2B, pinned agent toolchains, and model API credentials, so setup cost is higher than a static question-answering evaluation.
- Coverage is limited to six selected coding and reasoning environments; results do not establish general agent capability or transfer to arbitrary production harnesses.
- The selection rule and held-out protocol are research choices, not independently validated standards, and gains may depend on the specific agent adapter and baseline harness.

## Relation to the Arsenal

RSIBench sits in the benchmark-and-eval phase beside [Harbor](./harbor.md), the runner it uses for several task suites, and [Terminal-Bench](./terminal-bench.md), the source of its terminal tasks. Use [AgentCompass](./agentcompass.md) or [Inspect Evals](./inspect-evals.md) for broader task libraries and fixed-harness evaluation, and use RSIBench when the harness itself is the variable being tested.

## Resources

- [GitHub repository](https://github.com/AgentExams/RSIBench)
- [Project page and leaderboard](https://rsigym.org/)
- [Paper (arXiv:2612.41450)](https://arxiv.org/abs/2612.41450)
- [Hugging Face paper page](https://huggingface.co/papers/2612.41450)
- [Task browser](https://rsigym.org/tasks/)

---
*Last reviewed: 2026-12-28 by @repo-maintainer — draft; source documents fetched 2026-12-28.*
