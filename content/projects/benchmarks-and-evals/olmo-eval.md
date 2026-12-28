---
id: olmo-eval
name: olmo-eval
version_tracked: null
artifact_type: framework
category: evaluation
subcategory: evaluation
description: "Evaluation workbench for language models with composable tasks, suites, harnesses, and vLLM, SGLang, or LiteLLM backends"
github_url: "https://github.com/allenai/olmo-eval"
license: Apache-2.0
primary_language: Python
org_or_maintainer: Allen Institute for AI (Ai2)
tags: [evaluation, benchmark, llm, agents, research]
maturity: beta
cost_model: open-source
github_stars: 84
github_stars_last_30d: 0
trending_score: 25
last_commit: "2026-12-27"
docs_url: null
demo_url: null
paper_url: null
paper_id: null
phase: benchmark-and-eval
domain: [language, reasoning, vision]
relation_to_stack: [build-on-top, study-and-reference]
health_signals: [actively-maintained, org-backed]
ecosystem_role:
  - "Ai2's evaluation workbench for the model-development loop, composing named task variants, scoring regimes, harnesses, and multi-turn agent sandboxes behind one CLI."
best_for:
  - "You are developing or fine-tuning a language model and want a consistent harness over the whole development loop, not only a final benchmark run."
  - "You want composable suites with named variants such as few-shot count, prompt format, or scoring metric, plus a mock provider for dry runs."
  - "You need multi-turn tool-calling evaluation with Docker, Podman, or Modal sandboxes and optional LLM-as-judge scoring."
avoid_if:
  - "You want a large maintained library of safety and capability evals with hosted docs; Inspect Evals or gBench are broader."
  - "You need a hosted dashboard or experiment-tracking platform; olmo-eval stores predictions and offers inspection tools, not a managed service."
  - "You want a no-dependency single-command benchmark; olmo-eval is a development workbench with uv-based Python packaging and optional extras."
upstream_dependencies: []
downstream_consumers: []
alternatives: [inspect-evals, harbor, gbench]
integrates_with: [vllm, sglang]
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against allenai/olmo-eval README, license and metadata (84 stars; push 2026-12-25). Independent: Data Today analysis (https://data-today.net/olmo-eval-model-loop) confirms the OLMES successor, task registry/composable suites and statistical comparison workflow; no eval run."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

olmo-eval is a unified workbench from the Allen Institute for AI for evaluating language models during development. It provides a registry of benchmark tasks and composable suites with named variants, inference providers including vLLM, SGLang, LiteLLM, and a mock provider, and a harness abstraction that separates execution policy from task definition. It supports multi-turn agentic evaluation with tool calling and Docker, Podman, or Modal sandboxes, plus LLM-as-judge scoring and inspection tools for prompts, tokens, and model responses.

## Why it's in the Arsenal

Model developers often need more than a final leaderboard number: they need to run the same task with different few-shot counts, prompt formats, scoring metrics, or harness policies and compare results. olmo-eval models that explicitly with Task, Suite, Harness, Formatter, Scorer, and Metric abstractions, and includes a mock provider for validating a pipeline without loading a model. That makes it a useful reference for evaluation design as well as a working tool for Ai2's OLMo development loop. Its focus on model-development iteration differentiates it from evaluation libraries aimed only at application outputs.

## Architecture

A Task defines a dataset slice, request construction, and scoring logic; a Suite composes tasks or nested suites and defines aggregation; a Harness wraps the inference provider with tools, scaffolds, and runtime behaviour; a Formatter renders prompts from instances and few-shot context; a Scorer maps model outputs to scores or judgments; and a Metric aggregates per-example scores. Named variants let one task run as, for example, `humaneval:3shot:bpb`. Providers include vLLM, SGLang, LiteLLM, and a mock backend. The framework records aggregate and instance-level predictions with inspection tooling for formatted prompts, token arrays, and responses. Agentic extras support multi-turn tool calling and sandboxed execution through Docker, Podman, or Modal, and LLM-as-judge scoring can use an auxiliary provider, including a locally served judge model.

## Ecosystem Position

olmo-eval overlaps with [Inspect Evals](./inspect-evals.md), which supplies tasks for the Inspect AI runner, and with [gBench](./gbench.md), which combines open-model serving performance with capability tiers. Its differentiator is the named-variant, development-loop design and Ai2's OLMo-centric workflow. Compared with [Harbor](./harbor.md), olmo-eval is less focused on terminal-agent environments and more on model evaluation across task, prompt, and scoring variants. It complements [vLLM](../inference-engines/vllm.md) and [SGLang](../inference-engines/sglang.md) as inference providers, and it is not a hosted platform or leaderboard.

## Getting Started

The README uses `uv` with a checked-in lockfile. Sync the environment, inspect a suite, and preview a run with the mock provider:

```bash
uv sync --frozen
uv run olmo-eval suite inspect mmlu
uv run olmo-eval run -m mock -t gsm8k --dry-run
```

Add optional extras such as `--extra agents` or `--extra litellm` as needed; the README warns that OpenHands conflicts with the default vLLM group, so opt out of that group when using OpenHands. See `docs/design.md` for the framework rationale and CONTRIBUTING.md for extension guidance.

## Key Use Cases

1. **Development-loop regression**: compare checkpoints across named task variants and suites before committing to a final benchmark run.
2. **Prompt and few-shot ablation**: use Formatter variants such as different shot counts or scoring modes to isolate their effect on results.
3. **Tool-augmented agent evaluation**: run multi-turn tool-calling tasks with an execution harness and sandboxed environments.
4. **Pipeline debugging**: use the mock provider and dry-run mode to validate a new task or scorer without spending model compute.

## Strengths

- Clear Task, Suite, Harness, Formatter, Scorer, and Metric abstractions designed for model-development iteration.
- Named variants make prompt, few-shot, and scoring ablations first-class rather than ad hoc scripts.
- Supports vLLM, SGLang, LiteLLM, and a mock provider, plus optional agent and sandbox extras.
- Stores aggregate and instance-level predictions with inspection tooling for prompts, tokens, and responses.
- Apache-2.0 license, active development, and Ai2 backing.

## Limitations

- The project is young and relatively small, with 84 stars; documentation is mostly the README, design notes, and repository docs rather than a large hosted manual.
- No reference documentation site is recorded in this entry; users must work from the repository and code.
- Optional extras have dependency conflicts, such as OpenHands versus the default vLLM group, and agentic sandboxes require Docker, Podman, or Modal setup.
- Provider behaviour and available tasks evolve; pin commits or lockfile state for reproducible comparisons.
- It is not a hosted experiment tracker or leaderboard; long-term result management must be added around it.

## Relation to the Arsenal

olmo-eval is the development-loop evaluation workbench beside [Inspect Evals](./inspect-evals.md) and [gBench](./gbench.md). Use it with [vLLM](../inference-engines/vllm.md) or [SGLang](../inference-engines/sglang.md) as backends, and with [Harbor](./harbor.md) when sandboxed multi-turn agent runs become the primary workload.

## Resources

- [GitHub repository](https://github.com/allenai/olmo-eval)
- [olmo-eval README](https://github.com/allenai/olmo-eval#readme)
- [Design notes](https://github.com/allenai/olmo-eval/blob/main/docs/design.md)

---
*Last reviewed: 2026-12-26 by @repo-maintainer — draft; source documents fetched 2026-12-26.*
