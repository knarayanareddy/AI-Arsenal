---
id: mini-verl
name: mini-verl
version_tracked: "v0.18.0"
artifact_type: framework
category: llms
subcategory: fine-tuning
description: "Single-GPU verl runtime for PPO, GRPO, and on-policy distillation on consumer and datacenter NVIDIA GPUs"
github_url: "https://github.com/DaoyuanLi2816/mini-verl"
license: "Apache-2.0"
primary_language: Python
org_or_maintainer: "DaoyuanLi2816"
tags: [llm, fine-tuning, rlhf, training, efficiency]
maturity: beta
cost_model: open-source
github_stars: 316
trending_score: 0
last_commit: "2026-12-27"
docs_url: "https://github.com/DaoyuanLi2816/mini-verl/tree/main/docs"
demo_url: null
paper_url: null
paper_id: null
phase: training-and-alignment
domain: [language, reinforcement-learning]
relation_to_stack: [build-on-top, deploy-as-is, study-and-reference]
health_signals: [actively-maintained, community-driven]
ecosystem_role:
  - "Single-GPU development runtime that mirrors verl training workflows and exports checkpoints for multi-GPU scale-out."
best_for:
  - "You want to debug PPO, GRPO, or on-policy distillation on one consumer or datacenter NVIDIA GPU before paying for a multi-GPU cluster run."
  - "You need verl-shaped configs and checkpoint resume on a single machine, with export to Hugging Face adapters or merged weights."
  - "You are teaching or studying RL post-training and want the actor, critic, reference, reward, and teacher phases visible on one device."
avoid_if:
  - "You need multi-node training or high-throughput cluster serving; mini-verl deliberately targets a single GPU and points to verl for scale-out."
  - "You rely on non-NVIDIA accelerators, Apple MPS, or a model family outside the tested Qwen, Llama, Mistral, Gemma, and OLMoE coverage."
upstream_dependencies: []
downstream_consumers: []
alternatives: [verl, openrlhf, rllm]
integrates_with: [verl]
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Releases v0.17.0 on 2026-12-24 and v0.18.0 on 2026-12-25; repo pushed 2026-12-27 (316 stars, Apache-2.0, Python). Read README, docs and license on 2026-12-28; measured L4/A100 numbers are self-reported; no GPU run."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

mini-verl, published on PyPI as `miniverl`, is a single-GPU implementation of the verl reinforcement-learning workflow for language models. The project was created on 2026-07-27 and released v0.17.0 on 2026-12-24 and v0.18.0 on 2026-12-25. It supports PPO, GRPO, and on-policy distillation on consumer RTX and T4/L4 cards as well as datacenter A100 and H100 GPUs, with native SFT, DPO, and offline knowledge-distillation recipes also available. The README positions it as a local development and debugging path whose artifacts can later scale out to multi-GPU verl.

## Why it's in the Arsenal

Running a full verl cluster to find out that a reward function or rollout loop is broken is expensive. mini-verl reduces the feedback loop to one GPU: it keeps verl-style config fields, runs the actor, critic, reference, reward, and teacher roles in sequence on one device, and saves a resumable checkpoint with model, optimizer, data position, and random state. That makes it useful both as a practical debugging tool and as a readable reference for how RL post-training pipelines fit together. The v0.18.0 release also added managed localhost vLLM rollouts and chunked log-probability computation, making the local workflow a stronger bridge to cluster training.

## Architecture

The central constraint is a single device, so the runtime phases roles instead of colocating separate GPU groups. PPO trains an actor and a separate critic; GRPO uses grouped rewards; on-policy distillation (OPD) trains a student on its own rollouts with teacher feedback. Native recipes cover SFT, DPO, and offline distillation, and the CLI supports `miniverl run --example hydra-ppo` with Hydra bindings for reward provider and data settings. Exact resume restores model, optimizer, data position, and random state, and the export path produces adapters or merged Hugging Face weights; a `scale-out` bundle translates the local run into a multi-GPU verl launch. The v0.18.0 README reports L4 measurements for a managed localhost vLLM rollout path with sleep mode and chunked `selected_token_log_probs`, plus T4, L4, and A100 runs across Qwen2, Qwen3, Llama, Mistral, Gemma, and OLMoE models.

## Ecosystem Position

mini-verl is a companion to [verl](./verl.md) rather than a competing cluster framework: verl handles multi-GPU and multi-node RL with high-throughput rollout engines, while mini-verl narrows the same workflow to one NVIDIA GPU for development, testing, and small-scale experiments. It also overlaps with [OpenRLHF](./openrlhf.md) and [rLLM](./rllm.md) on RL post-training APIs. Its differentiator is the explicit single-GPU constraint and local runtime diagnostics; teams that outgrow one device use the export and scale-out path to move the same configuration into [verl](./verl.md).

## Getting Started

```bash
# Install a CUDA-enabled PyTorch build, then the local training extras
python -m pip install "miniverl[train,hydra]"

# Create a small prompt set and dry-run the PPO example
miniverl data sample --reward-profile target-length --rows 8 --out data/rl-prompts.parquet
miniverl run --example hydra-ppo --bind reward.provider=target_length --dry-run

# Run locally
miniverl run --example hydra-ppo --bind reward.provider=target_length --run-id local-ppo
```

## Key Use Cases

1. **Reward and rollout debugging**: validate a reward function, data loader, or chat template on one GPU before submitting a multi-node run.
2. **Single-GPU RLVR experiments**: train small Qwen or Llama models with GRPO or DAPO/GSPO recipes on a T4, L4, RTX, or A100 card.
3. **On-policy distillation**: run teacher-student rollouts on one device and export a merged student for serving.
4. **RL teaching and study**: inspect a compact implementation of PPO, GRPO, and OPD phases side by side.

## Strengths

- Makes verl-style RL runs possible on a single consumer or datacenter GPU, with no cluster scheduler required.
- Restores checkpoint, optimizer, data position, and random state, which reduces repeated work after an interrupted local run.
- Provides export to adapters or merged Hugging Face weights and a scale-out path to multi-GPU verl.
- Documents per-GPU memory and throughput measurements and includes a hardware-planning guide.

## Limitations

- The single-GPU constraint limits throughput and model size; large-scale RL still belongs on [verl](./verl.md) or another cluster trainer.
- Real training requires NVIDIA CUDA hardware and compatible PyTorch builds; Apple MPS is not supported.
- Published speed and memory improvements are self-reported from the maintainer's runs on specific L4, T4, and A100 configurations and were not reproduced in this review.
- Model coverage is concentrated on Qwen, Llama, Mistral, Gemma, and OLMoE; unusual architectures or quantisation combinations may need custom work, and the project has a small maintainer base.

## Relation to the Arsenal

mini-verl sits in the training-and-alignment phase as a local companion to [verl](./verl.md). Use [OpenRLHF](./openrlhf.md) or [rLLM](./rllm.md) when comparing RL post-training frameworks, and use mini-verl when the target is a debuggable single-GPU training loop that can export artifacts into a larger run.

## Resources

- [GitHub repository](https://github.com/DaoyuanLi2816/mini-verl)
- [Documentation directory](https://github.com/DaoyuanLi2816/mini-verl/tree/main/docs)
- [Verl user walkthrough](https://github.com/DaoyuanLi2816/mini-verl/blob/main/docs/for-verl-users.md)
- [v0.18.0 release](https://github.com/DaoyuanLi2816/mini-verl/releases/tag/v0.18.0)
- [PyPI package](https://pypi.org/project/miniverl/)

---
*Last reviewed: 2026-12-28 by @repo-maintainer — draft; source documents fetched 2026-12-28.*
