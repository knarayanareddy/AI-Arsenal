---
id: "fine-tuning"
title: "Fine Tuning Tools"
entry_type: "guide"
section: "tools"
description: "Curated tools for fine tuning workflows in AI engineering"
tags:
  - llm
  - data
related_entries: []
added_date: "2026-06-13"
last_reviewed: "2026-12-27"
added_by: "maintainer"
status: "active"
---

## Overview

This guide compares tools for the `fine-tuning` job. Use it as a routing page, then open the linked canonical project or tool entry for full details.

## Why It's in the Arsenal

Fine-tuning is reached for when prompting has plateaued, and it is easy to reach for before that plateau has actually been established. Grouping by this job makes the method and its resource cost visible at the decision point, including the VRAM and time figures that usually rule a method out.

## Key Features

- Every entry records the VRAM and time cost, because that constraint usually decides the method before quality does.
- Parameter-efficient and alignment methods are listed together, since the practical choice is often between them.
- Each entry distinguishes behaviour on a demonstrated distribution from general capability, which the demos blur.

## Architecture / How It Works

The shortlist is derived from the training and model-layer facets on each tool entry. The comparison axis is the resource cost and the method's interaction with your model and dataset size, since a benchmark delta is not the constraint that decides this choice in practice.

## Getting Started

```bash
# Pick one tool from the shortlist and validate it with a small proof of concept.
```

## Tool Shortlist

### Unsloth — 🏠

> **TL;DR:** Unsloth is a candidate for `fine-tuning` workflows. Full details: [Unsloth](../model-layer/unsloth.md).

| Field | Value |
|---|---|
| **Cost** | Check linked entry |
| **Open Source** | Check linked entry |
| **Self-hostable** | Check linked entry |
| **Stack** | Check linked entry |

**Strengths:**
- Good fit when its operational model matches your stack
- Worth comparing against adjacent tools before adoption

**Limitations:**
- Pricing, hosting, and integration details change; verify before production

**Get started:** See [Unsloth](../model-layer/unsloth.md)
**Alternatives:** Axolotl, LLaMA-Factory, torchtune, PEFT, MLX-LM

### Axolotl — 🏠

> **TL;DR:** Axolotl is a candidate for `fine-tuning` workflows. Full details: [Axolotl](../model-layer/axolotl.md).

| Field | Value |
|---|---|
| **Cost** | Check linked entry |
| **Open Source** | Check linked entry |
| **Self-hostable** | Check linked entry |
| **Stack** | Check linked entry |

**Strengths:**
- Good fit when its operational model matches your stack
- Worth comparing against adjacent tools before adoption

**Limitations:**
- Pricing, hosting, and integration details change; verify before production

**Get started:** See [Axolotl](../model-layer/axolotl.md)
**Alternatives:** Unsloth, LLaMA-Factory, torchtune, PEFT, MLX-LM

### LLaMA-Factory — 🔄

> **TL;DR:** LLaMA-Factory is a candidate for `fine-tuning` workflows. Full details: [LLaMA-Factory](../model-layer/llamafactory.md).

| Field | Value |
|---|---|
| **Cost** | Check linked entry |
| **Open Source** | Check linked entry |
| **Self-hostable** | Check linked entry |
| **Stack** | Check linked entry |

**Strengths:**
- Good fit when its operational model matches your stack
- Worth comparing against adjacent tools before adoption

**Limitations:**
- Pricing, hosting, and integration details change; verify before production

**Get started:** See [LLaMA-Factory](../model-layer/llamafactory.md)
**Alternatives:** Unsloth, Axolotl, torchtune, PEFT, MLX-LM

### torchtune — 🔄

> **TL;DR:** torchtune is a candidate for `fine-tuning` workflows. Full details: [torchtune](../model-layer/torchtune.md).

| Field | Value |
|---|---|
| **Cost** | Check linked entry |
| **Open Source** | Check linked entry |
| **Self-hostable** | Check linked entry |
| **Stack** | Check linked entry |

**Strengths:**
- Good fit when its operational model matches your stack
- Worth comparing against adjacent tools before adoption

**Limitations:**
- Pricing, hosting, and integration details change; verify before production

**Get started:** See [torchtune](../model-layer/torchtune.md)
**Alternatives:** Unsloth, Axolotl, LLaMA-Factory, PEFT, MLX-LM

### PEFT — 🏠

> **TL;DR:** PEFT is a candidate for `fine-tuning` workflows. Full details: [PEFT](../model-layer/peft.md).

| Field | Value |
|---|---|
| **Cost** | Check linked entry |
| **Open Source** | Check linked entry |
| **Self-hostable** | Check linked entry |
| **Stack** | Check linked entry |

**Strengths:**
- Good fit when its operational model matches your stack
- Worth comparing against adjacent tools before adoption

**Limitations:**
- Pricing, hosting, and integration details change; verify before production

**Get started:** See [PEFT](../model-layer/peft.md)
**Alternatives:** Unsloth, Axolotl, LLaMA-Factory, torchtune, MLX-LM

### MLX-LM — 🏠

> **TL;DR:** MLX-LM is a candidate for `fine-tuning` workflows. Full details: [MLX-LM](../model-layer/mlx-lm.md).

| Field | Value |
|---|---|
| **Cost** | Check linked entry |
| **Open Source** | Check linked entry |
| **Self-hostable** | Check linked entry |
| **Stack** | Check linked entry |

**Strengths:**
- Good fit when its operational model matches your stack
- Worth comparing against adjacent tools before adoption

**Limitations:**
- Pricing, hosting, and integration details change; verify before production

**Get started:** See [MLX-LM](../model-layer/mlx-lm.md)
**Alternatives:** Unsloth, Axolotl, LLaMA-Factory, torchtune, PEFT


<!-- AUTO-GENERATED MATCHING TOOLS BELOW — do not edit -->
This table is exhaustive for tools tagged with job = fine-tuning.

| Tool | Phase | Cost model | Free tier | Self-hostable | Open source | Stack | Verdict |
|---|---|---|---|---|---|---|---|
| [Hugging Face Accelerate](../model-layer/accelerate.md) | model layer | open-source | Yes | Yes | Yes | python | recommended |
| [Agnes Harness Post-Training Workbench](../model-layer/agnes-harness-posttrain.md) | model layer | open-source | Yes | Yes | Yes | typescript | watching |
| [AI21 Platform](../model-layer/ai21-platform.md) | model layer | paid | No | No | No | python | solid-choice |
| [Applied Compute Data Engine](../model-layer/applied-compute-data-engine.md) | model layer | paid | No | No | No | python | watching |
| [Axolotl](../model-layer/axolotl.md) | model layer | open-source | Yes | Yes | Yes | python | recommended |
| [bitsandbytes](../model-layer/bitsandbytes.md) | model layer | open-source | Yes | Yes | Yes | python | recommended |
| [DeepSpeed](../model-layer/deepspeed.md) | model layer | open-source | Yes | Yes | Yes | python, cpp | recommended |
| [frugl](../model-layer/frugl.md) | model layer | open-source | Yes | Yes | Yes | rust | watching |
| [Liger Kernel](../model-layer/liger-kernel.md) | model layer | open-source | Yes | Yes | Yes | python | recommended |
| [LLaMA-Factory](../model-layer/llamafactory.md) | model layer | open-source | Yes | Yes | Yes | python | recommended |
| [llmfit](../model-layer/llmfit.md) | model layer | open-source | Yes | Yes | Yes | rust | recommended |
| [Megatron-LM](../model-layer/megatron-lm.md) | model layer | open-source | Yes | Yes | Yes | python | solid-choice |
| [MLX-LM](../model-layer/mlx-lm.md) | model layer | open-source | Yes | Yes | Yes | python | recommended |
| [Nebius Token Factory](../model-layer/nebius.md) | model layer | usage-based | Yes | No | No | python, polyglot | solid-choice |
| [oneDNN](../model-layer/onednn.md) | model layer | open-source | Yes | Yes | Yes | cpp | best-in-class |
| [OpenPipe ART](../model-layer/openpipe-art.md) | model layer | open-source | Yes | Yes | Yes | python | recommended |
| [OpenPond](../model-layer/openpond.md) | model layer | usage-based | Yes | Yes | Yes | typescript | solid-choice |
| [OrchestraML](../orchestration/orchestraml.md) | orchestration | freemium | Yes | No | No | python | watching |
| [Oumi](../model-layer/oumi-tool.md) | model layer | open-source | Yes | Yes | Yes | python | recommended |
| [PEFT](../model-layer/peft.md) | model layer | open-source | Yes | Yes | Yes | python | recommended |
| [Prime Intellect](../model-layer/prime-intellect.md) | model layer | usage-based | No | No | No | python | solid-choice |
| [PyTorch Lightning](../model-layer/pytorch-lightning.md) | model layer | open-source | Yes | Yes | Yes | python | recommended |
| [Ray](../serving-and-deployment/ray.md) | serving and deployment | open-source | Yes | Yes | Yes | python | recommended |
| [REEF](../orchestration/reef.md) | orchestration | open-source | Yes | Yes | Yes | python | watching |
| [Rogue](../model-layer/roguelm.md) | model layer | open-source | Yes | Yes | Yes | python | use-with-caution |
| [RunPod](../serving-and-deployment/runpod.md) | serving and deployment | usage-based | No | No | No | python, polyglot | solid-choice |
| [Ruskin](../model-layer/ruskin.md) | model layer | open-source | Yes | Yes | Yes | python | watching |
| [Sentence Transformers](../model-layer/sentence-transformers.md) | model layer | open-source | Yes | Yes | Yes | python | best-in-class |
| [SkyPilot](../serving-and-deployment/skypilot.md) | serving and deployment | open-source | Yes | Yes | Yes | python | recommended |
| [Tinker](../model-layer/tinker.md) | model layer | usage-based | Yes | No | No | python | solid-choice |
| [Together AI](../model-layer/together-ai.md) | model layer | usage-based | Yes | No | No | python, polyglot | recommended |
| [torchtune](../model-layer/torchtune.md) | model layer | open-source | Yes | Yes | Yes | python | deprecated |
| [TRL](../model-layer/trl.md) | model layer | open-source | Yes | Yes | Yes | python | best-in-class |
| [Unsloth](../model-layer/unsloth.md) | model layer | open-source | Yes | Yes | Yes | python | recommended |
| [Zettabyte zSUITE](../serving-and-deployment/zettabyte.md) | serving and deployment | usage-based | No | No | No | polyglot | solid-choice |
<!-- AUTO-GENERATED MATCHING TOOLS ABOVE — do not edit -->

## Use Cases

1. **Scenario**: you have prompt-based performance problems and need to know whether fine-tuning is the right lever or a premature one.
2. **Scenario**: you are comparing parameter-efficient methods and need to know which one your model size and dataset size actually support.
3. **Scenario**: you are budgeting a fine-tuning run and need to know what the VRAM and time costs are before requesting the hardware.

## Strengths

- Distinguishes parameter-efficient methods by what they actually change, which is more useful than a leaderboard of benchmark deltas.
- Puts the VRAM and time cost up front, since that is the constraint that usually decides the method.
- Includes the alignment methods alongside classic fine-tuning, because the practical choice is often between them.

## Limitations / When NOT to Use

- Fine-tuning improves behaviour on a distribution you can demonstrate, not general capability, and the demos rarely make that boundary visible.
- Method choice interacts with model size and dataset size in ways the comparison tables flatten; small models with small datasets are a different regime.
- Every framework here has a specific failure mode around memory, and your sequence length is the variable that decides which.

## Integration Patterns

- Link a fine-tuning entry here from a project entry that offers training, and from a model entry whose published recipe uses one of these methods.
- When a build example fine-tunes a model, reference the method here so the resource claims can be checked against the same numbers.

## Resources

- [Unsloth](../model-layer/unsloth.md)
- [Axolotl](../model-layer/axolotl.md)
- [LLaMA-Factory](../model-layer/llamafactory.md)
- [torchtune](../model-layer/torchtune.md)
- [PEFT](../model-layer/peft.md)
- [MLX-LM](../model-layer/mlx-lm.md)

## Buzz & Reception

This page is maintained as a curated shortlist, not a popularity ranking.

---
*Last reviewed: 2026-06-13 by @maintainer*
