---
id: "tinker"
name: "Tinker"
type: "tool"
job: ["fine-tuning"]
description: "Managed fine-tuning and sampling API for open models from Thinking Machines with token-based pricing"
url: "https://thinkingmachines.ai/tinker/"
cost_model: "usage-based"
pricing_detail: "Per-token prefill, cached prefill, sampling and training rates by model; Inkling 2 Mini has a free tier with 64K context and rate limits; checkpoint storage billed separately."
tags: ["fine-tuning","cloud","training"]
maturity: "production"
stack: ["python"]
free_tier: true
free_tier_limits: "Inkling 2 Mini training and sampling are free with a 64K context limit and rate limits; prepaid accounts must keep a positive balance to use the free tier."
self_hostable: false
open_source: false
source_url: null
docs_url: "https://tinker-docs.thinkingmachines.ai"
github_url: null
alternatives: ["openpipe-art","axolotl","trl","peft"]
integrates_with: ["hugging-face-hub","peft","trl"]
added_date: "2026-12-25"
last_reviewed: "2026-12-25"
added_by: "repo-maintainer"
reviewed_by: null
verdict: "solid-choice"
verdict_rationale: "Convenient managed LoRA training and sampling for supported models; model catalog limits and token-based training bills make it complementary to self-hosted stacks."
status: "active"
phase: "model-layer"
audience: ["production","research"]
best_when: ["You want to run post-training and sampling experiments on supported open models without provisioning GPU clusters or writing a distributed training stack.","You prefer a request-style API with per-token prefill, sample and train pricing and a free small-model tier for initial experiments."]
avoid_when: ["You need to train arbitrary architectures or keep the whole training stack on your own GPUs, because Tinker is a managed API over a supported model catalog.","You require full-parameter training control and custom kernels, since the SDK shown in the docs exposes LoRA training clients rather than a general training framework."]
version_tracked: null
enrichment_status: "draft"
enrichment_notes: "Sources checked 2026-12-25: tinker-docs.thinkingmachines.ai model and pricing page (prefill/cached prefill/sample/train token rates, 64K free tier for Inkling 2 Mini with rate limits and positive prepaid balance, MoE active-parameter pricing, vision input, checkpoint storage billing), thinkingmachines.ai/tinker, and model docs with create_lora_training_client/create_sampling_client APIs."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

Tinker is Thinking Machines' managed post-training and sampling API for open models. Its SDK exposes LoRA training and sampling clients, and the service bills prefill, cached prefill, sampling and training tokens per model. The documentation includes a free tier for Inkling 2 Mini with a 64K context limit and rate limits.

## Why It's in the Arsenal

Post-training a model still requires GPU capacity, orchestration and inference plumbing. Tinker turns fine-tuning and sampling into SDK calls with published token rates, which lets small teams run targeted experiments without owning a training cluster.

## Key Features

- Python SDK with `create_lora_training_client` and `create_sampling_client` entry points.
- Per-token pricing for prefill, cached prefill, sampling and training.
- Mixture-of-experts models priced by active parameters.
- Vision-capable models accept images through the SDK.
- Free Inkling 2 Mini tier with 64K context for initial training and sampling.

## Architecture / How It Works

Training calls submit LoRA training work for a supported base model and return checkpoints; sampling calls run inference against a base model or trained checkpoint. The service manages GPU scheduling and request batching. Billing counts training forward/backward passes and sampling prefill, cached prefill and output tokens at per-model rates, and checkpoint storage is charged separately. Customers choose models from the documented catalog rather than uploading arbitrary training code.

## Getting Started

Install the Tinker SDK, create an API key and follow the quickstart to train a small LoRA adapter on Inkling 2 Mini or another supported model. Sample from the resulting checkpoint, inspect quality and token usage, and add a positive prepaid balance before relying on the free tier. Budget training and storage costs before scaling to larger models or datasets.

## Use Cases

- Teaching a model a narrow response format or domain behavior with a small LoRA experiment.
- Comparing post-training methods on the same base model using hosted training and sampling.
- Serving a fine-tuned adapter for an agent or research evaluation without managing GPU deployment.

## Strengths

- Lower infrastructure overhead than running a full fine-tuning framework.
- Pricing separates prefill, cached prefill, sampling and training costs, making trade-offs visible.
- Vision-model support extends the API beyond text-only tuning.
- Free Inkling 2 Mini tier makes early experiments accessible.

## Limitations / When NOT to Use

Tinker is a managed, proprietary service limited to its supported model catalog; you cannot bring an arbitrary architecture or custom training loop. The documented SDK path uses LoRA training clients, so teams needing full-parameter control or custom kernels should use Axolotl, TRL or their own stack. Training costs scale with tokens and model size, and checkpoint storage adds another charge. The free tier is limited to a 64K context and rate limits, and model availability follows the vendor's release schedule, so production plans should confirm lifecycle guarantees.

## Integration Patterns

- Use Tinker for rapid adapter experiments and move stable recipes to a self-hosted training stack if volume grows.
- Keep datasets and evaluation sets outside the provider so you can compare checkpoints consistently.
- Track training token spend and checkpoint storage per experiment.
- Export or document the adapter recipe so a future migration does not depend on one provider's checkpoint format.

## Resources

- [Tinker product page](https://thinkingmachines.ai/tinker/)
- [Tinker documentation](https://tinker-docs.thinkingmachines.ai)
- [Model and pricing table](https://tinker-docs.thinkingmachines.ai/tinker/models/models_and_pricing)

## Buzz & Reception

Thinking Machines publishes model pricing and SDK examples for Tinker. This review used the docs and product page only; no training run was performed. Validate convergence and cost on your own dataset before committing.
