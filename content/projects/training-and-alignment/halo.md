---
id: halo
name: Halo
version_tracked: "1.3.2"
artifact_type: framework
category: llms
subcategory: fine-tuning
description: "White Circle's training framework for LLMs and multimodal models with SFT, preference optimization, distillation, and async GRPO at multi-node scale"
github_url: "https://github.com/whitecircle/halo"
license: "Halo License (Apache-2.0 with supplemental terms)"
primary_language: Python
org_or_maintainer: "White Circle"
tags: [llm, fine-tuning, training, multimodal, efficiency, pytorch, huggingface]
maturity: beta
cost_model: open-source
github_stars: 2766
trending_score: 0
last_commit: "2026-12-26"
docs_url: "https://whitecircle.com/halo/docs"
demo_url: null
paper_url: null
paper_id: null
phase: training-and-alignment
domain: [language, multimodal]
relation_to_stack: [build-on-top, deploy-as-is]
health_signals: [actively-maintained, org-backed, community-driven]
ecosystem_role:
  - "Hugging Face-native training stack that adds distributed parallelism and asynchronous environment RL without replacing standard model checkpoints."
best_for:
  - "You want to post-train Hugging Face models and checkpoints that still load with from_pretrained, without adopting a separate distributed model implementation."
  - "You need asynchronous multi-turn GRPO with environment rollouts served by vLLM or SGLang and weight updates pushed to the rollout processes."
  - "You are training mixture-of-experts or multimodal models on single-node or multi-node NVIDIA Hopper or Blackwell systems and need expert, context, tensor, and pipeline parallelism in one stack."
avoid_if:
  - "You need a pure OSI-approved license with no commercial conditions; Halo adds supplemental terms to Apache-2.0 for Training as a Service above a revenue threshold and for attribution."
  - "You only need single-GPU LoRA on a small dataset and want the shortest setup path; a focused fine-tuning tool is simpler than a multi-node training stack."
  - "Your hardware is outside the published Hopper or Blackwell Docker images and you cannot build a custom image."
upstream_dependencies: []
downstream_consumers: []
alternatives: [verl, openrlhf, torchtitan, hiyouga-llamafactory]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Releases 1.3.1 (2026-12-09) and 1.3.2 (2026-12-27); repo pushed 2026-12-26 (2,766 stars, Python). Read README, releases and Halo License on 2026-12-28; custom Apache-2.0 plus TaaS terms; self-reported benchmarks, no training run."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

Halo is White Circle's open-source framework for training large language and multimodal models. Its releases 1.3.1 on 2026-12-09 and 1.3.2 on 2026-12-27 added new model families, LoRA under tensor parallelism, Daytona sandboxes for environment RL, and audio-row SFT for Gemma 4. The framework covers pre-training, SFT, preference optimisation, distillation, reward and classification models, embeddings, and asynchronous multi-turn reinforcement learning. It trains Hugging Face models directly and leaves checkpoints in standard SafeTensors format that still load with `from_pretrained`.

## Why it's in the Arsenal

Teams that want distributed training and environment-based RL often face a choice between a separate distributed model implementation and a collection of single-purpose trainers. Halo adds parallelism to the model a team already loads from Hugging Face: expert parallelism wraps MoE blocks, context parallelism wraps attention, and tensor and expert-tensor parallelism shard weights in place. That design keeps the training and rollout stack close to standard Transformers while adding FSDP2, DeepEP, fused kernels, and async RL. The 2026-12-27 release is a relevant recent event because it extends the same stack to audio SFT and LoRA under tensor parallelism, showing active development inside the catalog window.

## Architecture

Halo uses PyTorch FSDP2, DTensor, and DeviceMesh as distributed primitives, with DeepEP for expert-parallel all-to-all communication and FlashAttention, Liger, and grouped GEMM kernels for compute-heavy layers. Parallelism settings for EP, CP, TP, ETP, and PP are independent, and unsupported combinations are rejected at configuration time. Training and rollout serving run in separate processes during asynchronous RL; multi-turn environment rollouts run as Ray actors against vLLM or SGLang servers, and the trainer pushes updated weights over native NCCL. Halo ships architecture-specific Docker images for Blackwell and Hopper with pinned release tags and a `whitehalo` Python launcher that checks the host, pulls the matching image, and launches a YAML training job. Release 1.3.1 moved the trainer to Transformers 5.26.0 and added Qwen4-35B-A3B, Muse Glimmer, and Muse Spark support; 1.3.2 adds Gemma 4 12B audio training, LoRA under tensor parallelism, cached teachers, and calibrated nvfp4 input scales.

## Ecosystem Position

Halo overlaps with [verl](./verl.md) and [OpenRLHF](./openrlhf.md) on RL post-training, with [TorchTitan](./torchtitan.md) on PyTorch-native large-scale training, and with [LLaMA-Factory](./hiyouga-llamafactory.md) on supervised fine-tuning. Its boundary is implementation strategy: unlike verl-style stacks that orchestrate multiple engines, Halo keeps training in plain Hugging Face Transformers and adds distributed wrappers around the existing model; unlike a single-GPU fine-tuning UI, it targets multi-node MoE and multimodal runs. It is complementary to inference servers such as vLLM and SGLang, which Halo uses for async rollouts rather than replacing.

## Getting Started

```bash
pip install whitehalo
whitehalo doctor    # checks Docker or Podman, NVIDIA driver, GPU architecture, and disk
whitehalo setup     # pulls and retags the Blackwell or Hopper image

# Launch a provided SFT example
whitehalo launch sft examples/sft/qwen3/qwen3-4b-ultrachat-lora.yaml
```

For image-based workflows, pull `public.ecr.aws/whitecircle/halo:blackwell` or `public.ecr.aws/whitecircle/halo:hopper` and pin the versioned tag such as `:blackwell-1.3.2`. Halo publishes no `latest` tag because images are architecture-specific.

## Key Use Cases

1. **Multi-node MoE post-training**: run SFT, preference optimisation, or GRPO on Qwen, DeepSeek, GLM, or Muse MoE families with a single parallelism configuration.
2. **Environment-based agent RL**: serve rollouts through vLLM or SGLang, execute tasks in Daytona sandboxes, and push updated weights back to rollout workers.
3. **Multimodal and audio SFT**: train vision-language or audio-capable models using the same checkpoint and launch workflow as text-only runs.
4. **Hugging Face-native prototyping before scale-out**: start from a standard `from_pretrained` model and move to multi-node execution without converting weights to a proprietary format.

## Strengths

- Keeps standard Hugging Face checkpoints and trainer patterns rather than maintaining a second distributed model implementation.
- Covers pre-training, SFT, preference optimisation, distillation, and async RL in one codebase with shared parallelism and checkpointing.
- Provides architecture-specific PyTorch, FlashAttention, and DeepEP images plus a host launcher that checks the environment before launch.
- Active release cadence in the window, with 1.3.1 and 1.3.2 adding several model families and training features.

## Limitations

- The license is Apache-2.0 with supplemental terms: Training as a Service above a USD 20 million revenue threshold needs a separate commercial agreement, and large-revenue deployers must include attribution on model cards.
- Docker images are architecture-specific and have no `latest` tag; using `main` requires building an image from the checkout, and unsupported GPU families need custom work.
- Multi-node training requires tuned parallelism, pinned image tags, and substantial GPU memory; the published benchmark rows are self-reported on 8× B300 and were not reproduced here.
- The framework is younger than the largest training ecosystems, and its API or configuration may change between releases; teams should pin versions and validate checkpoint loading before long runs.

## Relation to the Arsenal

Halo is a training-and-alignment phase entry beside [verl](./verl.md), [OpenRLHF](./openrlhf.md), [TorchTitan](./torchtitan.md), and [LLaMA-Factory](./hiyouga-llamafactory.md). Read it when the requirement is Hugging Face-native training with distributed MoE and async environment RL; use [OpenRLHF](./openrlhf.md) or [verl](./verl.md) when comparing alternative RL post-training stacks, and check the Halo License before designing a hosted training service.

## Resources

- [GitHub repository](https://github.com/whitecircle/halo)
- [Halo documentation](https://whitecircle.com/halo/docs)
- [Halo 1.3.2 release](https://github.com/whitecircle/halo/releases/tag/v1.3.2)
- [PyPI launcher (whitehalo)](https://pypi.org/project/whitehalo/)
- [Halo License](https://github.com/whitecircle/halo/blob/main/LICENSE)

---
*Last reviewed: 2026-12-28 by @repo-maintainer — draft; source documents fetched 2026-12-28.*
