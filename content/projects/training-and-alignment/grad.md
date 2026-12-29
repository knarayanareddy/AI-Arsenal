---
id: grad
name: Grad
version_tracked: "0.12.1"
artifact_type: platform
category: llms
subcategory: fine-tuning
description: "Open-source post-training stack with CLI and SDKs that turns traces and datasets into small task-specific models and deployable endpoints"
github_url: "https://github.com/Gradiated/grad"
license: "MIT"
primary_language: Python
org_or_maintainer: "Gradiated"
tags: [llm, fine-tuning, training, rlhf, evaluation, new-arrival]
maturity: beta
cost_model: open-source
github_stars: 1730
trending_score: 0
last_commit: "2026-12-28"
docs_url: "https://gradiated.com/docs/training/"
demo_url: null
paper_url: null
paper_id: null
phase: training-and-alignment
domain: [language, general-purpose]
relation_to_stack: [build-on-top, deploy-as-is]
health_signals: [actively-maintained, org-backed, community-driven]
ecosystem_role:
  - "Trace-to-model post-training workflow that joins dataset import, cost planning, training recipes, evaluation reports, and deployment in one CLI and SDK surface."
best_for:
  - "You have production traces or task-specific datasets and want to train a small router, classifier, decision model, or SFT adapter without assembling separate training and deployment scripts."
  - "You want to estimate training cost before a run and keep the option to use local execution, self-hosted Postgres and S3, or a managed service."
  - "Your team works across Python, TypeScript, Go, or Rust and needs a shared API for datasets, runs, and model deployment."
avoid_if:
  - "You need GRPO, DPO, cartridge, or distillation recipes today; the README marks those recipes as coming soon while SFT, router, decision-model, and embedding recipes are available."
  - "Your environment must be fully air-gapped or cannot run the CLI sign-in flow and Postgres plus S3 for self-hosting."
  - "You need a mature, API-stable platform for long-lived production training; the project is explicitly in beta with changing CLI flags and recipes."
upstream_dependencies: []
downstream_consumers: []
alternatives: [oumi, hiyouga-llamafactory, openrlhf]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Show HN 2026-12-14 (234 points); releases v0.12.0 on 2026-12-27 and v0.12.1 on 2026-12-28; 1,730 stars, MIT, Python. Read README, docs links and license on 2026-12-28; beta APIs; no training run."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

Grad is an open-source post-training stack from Gradiated for turning datasets and production traces into small task-specific models. The repository was created on 2026-11-26, gained attention through a Show HN post on 2026-12-14 with 234 points, and shipped releases v0.12.0 on 2026-12-27 and v0.12.1 on 2026-12-28. It provides a CLI, SDKs for Python, TypeScript, Go, and Rust, and a workflow for importing data, planning cost, training a model, reviewing an evaluation report, and deploying or downloading weights.

## Why it's in the Arsenal

Many teams want a small model for a narrow job such as routing prompts, classifying support tickets, extracting decisions, or embedding a domain corpus, but the path from production traces to a deployed checkpoint crosses dataset formatting, training configuration, cost estimation, evaluation, and serving. Grad puts those steps behind one CLI and API while keeping a self-hosted path. The recent Show HN discussion and fast release cadence make it a useful 2026 example of trace-to-model tooling that sits between low-level trainers and managed fine-tuning services.

## Architecture

The `grad` CLI manages datasets, runs, trainers, integrations, and artifacts. Datasets can be imported from JSONL or Parquet, Hugging Face, or trace sources such as Langfuse, LangSmith, Braintrust, and PostHog. Recipes define preconfigured training jobs: `SFTRecipe` for supervised LoRA fine-tuning, `RouterRecipe` for selecting the cheapest model that meets a quality bar, `DecisionModelRecipe` for calibrated structured decisions, and `EmbeddingRecipe` for dense retrieval encoders. The README lists DPO, GRPO, Cartridge, and Distill recipes as coming soon. A plan call returns configuration and estimated cost before submission, and `grad train` accepts a maximum cost cap and can wait for completion. Runs expose evaluation reports, and trained models can be deployed through Gradiated Cloud or downloaded for vLLM and SGLang. The platform can run locally through `grad ui`, self-hosted on Kubernetes with Helm and Postgres plus S3 storage, or on the hosted service; all commands support `--json` for agent and CI use.

## Ecosystem Position

Grad overlaps with [Oumi](./oumi.md), [LLaMA-Factory](./hiyouga-llamafactory.md), and [OpenRLHF](./openrlhf.md) in post-training, but its boundary is workflow integration rather than the size of its algorithm library. LLaMA-Factory and OpenRLHF expose broad training methods and cluster configurations; Grad emphasises trace import, cost planning, recipes, and deployment for small models. It is closer to an end-to-end platform than a research trainer and is complementary to low-level libraries such as Unsloth or Axolotl when a team needs a hosted or self-hosted job layer rather than direct script control.

## Getting Started

```bash
brew install gradiated/tap/grad
grad login

# Import a sample dataset, inspect the plan and cost, then train
grad datasets import hf gradiated/yoda --split train
grad train --plan
grad train --max-cost-usd 1 --wait

# Deploy the latest model or pull weights for your own serving stack
grad deploy yoda@latest
```

SDKs are available as `grad-sdk` on PyPI, `@gradiated/grad` on npm, `grad-sdk` on crates.io, and the Go module from `github.com/Gradiated/grad/sdks/go`.

## Key Use Cases

1. **Trace-to-router training**: import prompts with quality scores or a judge result, train a router that selects the cheapest adequate model, and inspect the evaluation report before deployment.
2. **Task-specific decision models**: train compact classifiers or structured decision models from state, question, and expected-output records.
3. **Supervised fine-tuning from chat logs**: convert curated messages or prompt-completion pairs into a LoRA adapter and deploy it or download weights.
4. **Self-hosted training platform**: run the CLI against a local UI or a Kubernetes deployment with Postgres and S3 when data cannot leave the organisation's infrastructure.

## Strengths

- Connects trace sources, datasets, cost planning, training recipes, evaluation, and deployment in one workflow instead of requiring a custom glue layer.
- Offers Python, TypeScript, Go, and Rust SDKs plus a JSON-friendly CLI, which suits automation and mixed-language teams.
- Keeps data and model ownership options open with local execution, self-hosted Kubernetes, and hosted service paths.
- The README documents explicit cost caps, recipe inputs, and a trainer API for custom sampling, RL losses, distillation, and checkpoints.

## Limitations

- The project is in beta; APIs, CLI flags, and recipes may change between releases, and the newest 0.12.x releases landed at the end of the review window.
- GRPO, DPO, Cartridge, and Distill recipes are labelled coming soon, so today's open-source workflow is narrower than the long-term roadmap.
- The hosted quickstart relies on `grad login`, and self-hosting requires Postgres, S3, and Kubernetes operations; neither path was exercised during this review.
- No independent benchmark compares Grad's cost, model quality, or training throughput with established trainers, and the README's cost claims are product examples rather than reproduced measurements.

## Relation to the Arsenal

Grad sits in the training-and-alignment phase beside [Oumi](./oumi.md), [LLaMA-Factory](./hiyouga-llamafactory.md), and [OpenRLHF](./openrlhf.md). Use it when the missing layer is an opinionated trace-to-model workflow with cost planning and deployment; use [verl](./verl.md) or [OpenRLHF](./openrlhf.md) when you need advanced RL algorithms and multi-node control, and use a dedicated evaluation project when the question is model quality rather than workflow integration.

## Resources

- [GitHub repository](https://github.com/Gradiated/grad)
- [Grad training documentation](https://gradiated.com/docs/training/)
- [v0.12.1 release](https://github.com/Gradiated/grad/releases/tag/v0.12.1)
- [Trainer API](https://gradiated.com/docs/training/trainer-api/)
- [Self-hosting guide](https://gradiated.com/docs/training/self-hosting/)

---
*Last reviewed: 2026-12-28 by @repo-maintainer — draft; source documents fetched 2026-12-28.*
