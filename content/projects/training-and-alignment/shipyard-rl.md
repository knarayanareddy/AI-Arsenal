---
id: shipyard-rl
name: Shipyard
version_tracked: "v0.5.0"
artifact_type: framework
category: llms
subcategory: fine-tuning
description: "Harbor-native post-training framework for AI agents with configurable GRPO, DAPO, distillation recipes, and recorded tool-call data"
github_url: "https://github.com/ghidav/shipyard"
license: "Apache-2.0"
primary_language: Python
org_or_maintainer: "ghidav"
tags: [llm, fine-tuning, rlhf, training, tool-use]
maturity: experimental
cost_model: open-source
github_stars: 5
trending_score: 0
last_commit: "2026-12-22"
docs_url: "https://ghidav.github.io/shipyard/"
demo_url: null
paper_url: null
paper_id: null
phase: training-and-alignment
domain: [language, reinforcement-learning]
relation_to_stack: [build-on-top, deploy-as-is]
health_signals: [actively-maintained, community-driven, research-origin, experimental]
ecosystem_role:
  - "Harbor-native agent post-training framework that turns task trials into recorded rollouts, proxy-captured token data, and configurable RL recipes."
best_for:
  - "You already use Harbor tasks and want to post-train an agent on them with GRPO, DAPO, rejection-sampling fine-tuning, or on-policy distillation."
  - "You need a Trainer API where a recipe defines sampling, advantage computation, and update in one place, with every tool call recorded by a proxy."
  - "You want rules or rejection gates on tool calls during training without editing each agent harness."
avoid_if:
  - "You need a self-contained local cluster trainer with no managed model or sandbox dependency; the quickstart uses Tinker for training and Modal for sandboxes."
  - "You need a large, mature community and long-term API stability; the project has a small star count and an early v0.5.0 release."
upstream_dependencies: []
downstream_consumers: []
alternatives: [verl, openrlhf, rllm]
integrates_with: [harbor]
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Release v0.5.0 and PyPI shipyard-rl 0.5.0 published 2026-12-22; repo pushed 2026-12-22 (5 stars, Apache-2.0, Python). Read README, docs and license on 2026-12-28; quickstart needs Tinker, Modal and Harbor tasks; no training run."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

Shipyard, published on PyPI as `shipyard-rl`, is a post-training framework for AI agents built around Harbor tasks. Release v0.5.0 was published on 2026-12-22. The framework treats a config as the setup for a run and the run directory as its record: a harness proxy serves the model to agent harnesses, captures token IDs and logprobs, and stores the messages, replies, and rule evaluations each trial received. Recipes for GRPO, DAPO, rejection-sampling fine-tuning, on-policy distillation, and GEPA live in the repository, along with a Trainer API for writing custom loops.

## Why it's in the Arsenal

Agent post-training needs more than a text dataset: the trainer must serve the model to whatever harness runs the task, record what the agent actually saw and generated, and update on those exact tokens. Shipyard connects those pieces to [Harbor](../benchmarks-and-evals/harbor.md) task packages and includes a proxy that captures ATIF trajectory records beside Harbor's output. For teams already evaluating agents with Harbor, it offers a shorter path from task trials to RL updates and makes the training data auditable.

## Architecture

The core is a small `Trainer` API with `draw`, `rollout`, and `update` primitives; a recipe supplies a `trainer.py` that composes those primitives and defines its own advantage and loss logic. `harness-proxy` sits between the agent harness and the model provider, serving requests, recording every message and reply with token IDs, logprobs, and the model that produced them, and optionally applying rules to tool calls. Rules can be regex checks or a yes/no question answered by a decision model, and a blocking rule injects a failing command with the rule's reason when the threshold is crossed. Models can train and sample on Tinker, Together, Baseten, or Fireworks depending on the role and extras installed. Sandboxes run in Modal, with a Cloudflare tunnel connecting the sandbox to the local proxy. `shipyard init` copies recipes and `.env.example`; recipes such as `grpo` and `dapo` run from `run.toml` settings, with `--dry` showing the full resolved configuration before launch.

## Ecosystem Position

Shipyard overlaps with [verl](./verl.md), [OpenRLHF](./openrlhf.md), and [rLLM](./rllm.md) on RL post-training for agents, but its boundary is the Harbor task environment and proxy-based trajectory capture. Those frameworks focus on large-scale distributed training loops and rollout engines; Shipyard focuses on connecting task trials, rule checks, and recipe-level updates, while delegating model training and sandbox capacity to providers. It is complementary to [Harbor](../benchmarks-and-evals/harbor.md): Harbor runs and evaluates tasks, while Shipyard adds post-training runs on the same task format.

## Getting Started

```bash
uv tool install shipyard-rl
shipyard init
cp .env.example .env    # set TINKER_API_KEY and provider credentials
uvx modal setup
uvx harbor@0.24.0 datasets download reasoning-gym-easy -o tasks
shipyard run recipes/grpo --recipe.steps 1
```

Use `--dry` to inspect the resolved settings and prerequisites without starting a run. The quickstart's single GRPO step wrote files under `runs/grpo__<id>/`; see `examples/quickstart-run/` for the output of one recorded run.

## Key Use Cases

1. **Harbor-task RL**: turn an existing Harbor benchmark dataset into GRPO or DAPO training runs without building a separate environment adapter.
2. **Tool-call rule enforcement during training**: attach regex or decision-model rules to tool calls so policy violations are flagged or blocked in the recorded trajectory.
3. **Recipe development**: subclass `Trainer` and write a custom step from sampling, rollout, and update primitives without adopting a full trainer framework.
4. **Prompt and skill co-evolution**: use the paper's GRPO-GEPA arm to rewrite an agent's prompt and skills alongside weight updates.

## Strengths

- Native integration with Harbor task packages and trajectories reduces the gap between evaluation and training environments.
- The harness proxy records exact token IDs, logprobs, messages, and tool-call rule outcomes for each trial, making training data inspectable.
- Recipes cover several common agent post-training patterns and expose a minimal Trainer API for custom algorithms.
- `--dry` mode checks configuration, credentials, and prerequisites before spending on a run.

## Limitations

- The project is early, with a small public star count and v0.5.0 APIs that may change; this review did not run a training job.
- The documented quickstart depends on external services (Tinker for training, Modal for sandboxes, Harbor datasets) and a local tunnel, so it is not a fully self-contained offline stack.
- The README notes that long runs should use a cloud VM near the provider because every model call traverses the local proxy; a laptop's network and sleep can stall training.
- The documented DAPO recipe cost and duration (about 1 hour 45 minutes and USD 20 in November 2026) are author-reported, and no independent comparison with other RL frameworks was found.

## Relation to the Arsenal

Shipyard sits in the training-and-alignment phase beside [verl](./verl.md), [OpenRLHF](./openrlhf.md), and [rLLM](./rllm.md), and pairs directly with [Harbor](../benchmarks-and-evals/harbor.md) in the benchmark-and-eval phase. Use Shipyard when task trials are already packaged as Harbor tasks and the missing layer is proxy-recorded rollouts plus configurable post-training recipes; use a cluster trainer when local proxy and provider dependencies do not fit.

## Resources

- [GitHub repository](https://github.com/ghidav/shipyard)
- [Shipyard documentation](https://ghidav.github.io/shipyard/)
- [Quickstart guide](https://ghidav.github.io/shipyard/quickstart/)
- [v0.5.0 release](https://github.com/ghidav/shipyard/releases/tag/v0.5.0)
- [PyPI package](https://pypi.org/project/shipyard-rl/)

---
*Last reviewed: 2026-12-28 by @repo-maintainer — draft; source documents fetched 2026-12-28.*
