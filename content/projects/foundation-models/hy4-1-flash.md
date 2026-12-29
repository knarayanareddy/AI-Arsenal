---
id: hy4-1-flash
name: "Hy4.1 Flash"
version_tracked: "2026-12"
artifact_type: model
category: llms
subcategory: open-source-models
description: "Tencent Hy's 220B-A12B multimodal MoE with 1M context, LatentMoE, Engram n-grams and a DFly2.1 speculative drafter"
github_url: "https://github.com/Tencent-Hunyuan/Hy4.1-flash"
license: "Tencent Hy License 1.0"
primary_language: "Other"
org_or_maintainer: "Tencent Hy Team"
tags: [llm, multimodal, vision, reasoning, efficiency, transformers, self-hosted]
maturity: beta
cost_model: open-source
github_stars: 118
trending_score: 0
last_commit: "2026-12-24"
docs_url: "https://hy.tencent.ai/research/hy4-flash"
demo_url: null
paper_url: null
paper_id: null
hf_url: "https://huggingface.co/tencent/Hy4.1-flash"
model_sizes: ["Hy4.1 flash", "Hy4.1 flash-INT4"]
supports_quantization: true
supported_formats: ["Safetensors", "INT4", "GGUF"]
phase: foundation-model
domain: [language, vision, multimodal]
relation_to_stack: [deploy-as-is, build-on-top]
health_signals: [actively-maintained, org-backed]
ecosystem_role:
  - "A cost-optimised multimodal MoE in Tencent's Hy family that pairs sparse attention, latent-space experts, and n-gram embeddings with a built-in speculative drafter."
best_for:
  - "You need a 1M-token multimodal open-weight model with a small active-parameter budget and can serve a 220B-total MoE on a multi-GPU node."
  - "You want an official vLLM or SGLang image with a matching DFly2.1 drafter, INT4 checkpoint, and OpenAI-compatible serving path."
  - "You are comparing sparse-attention, LatentMoE, and n-gram embedding choices across the Hy4 and Hy4.1 families."
avoid_if:
  - "Your hardware is a single consumer GPU; even the INT4 checkpoint is a large model and the documented serving recipes use eight-way tensor parallelism."
  - "You need an Apache-2.0 or MIT licence with no extra commercial conditions; the Tencent Hy License 1.0 adds a separate written-licence requirement for MaaS businesses."
  - "You expect every benchmark to improve over Hy4; the README's own base-model table shows Hy4 scoring higher on several knowledge and multimodal rows."
upstream_dependencies: []
downstream_consumers: []
alternatives: [hy4, qwen4, deepseek-v3-r1]
integrates_with: [vllm, sglang]
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: repo README and LICENSE (118 stars; created 2026-12-22; weights released 2026-12-24; pushed 2026-12-24; Tencent Hy License 1.0), Hugging Face card (518 likes; created 2026-12-22). Architecture and benchmark claims are author-reported; no serving run."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

Hy4.1 Flash is Tencent Hy's cost-optimised open-weight multimodal model, published on 2026-12-24 as an upgrade over Hy4 Flash. It has 220B total parameters, including 63.5B Engram parameters in the backbone, with 12B active parameters per token and a context window of up to 1,048,576 tokens. The model accepts text and image input, generates text, and ships with an INT4 quantized checkpoint, an included 0.85B-parameter DFly2.1 speculative drafter, and official vLLM and SGLang deployment recipes.

## Why it's in the Arsenal

Hy4.1 Flash is a useful snapshot of how open-weight MoE design is changing: it interleaves sparse attention with sliding-window attention, moves routed experts into a lower-dimensional latent space, adds learned bigram and trigram embeddings, and ships a drafter that reuses the target model's KV cache and sparse indices. Those mechanisms matter to engineers who serve long-context multimodal models and need to reduce token cost. The entry fills a gap beside [Hy4](../../projects/foundation-models/hy4.md) by covering the lighter, cheaper 12B-active point in the same family, with published deployment images and an explicit licence boundary.

## Architecture

The language backbone has 42 layers: one dense feed-forward layer and 41 MoE layers. Tencent reports 155.5B parameters excluding Engram, vision, and drafter modules, plus 63.5B Engram parameters, a 0.43B SigLIP2-So400m vision encoder, and the 0.85B DFly2.1 drafter. Each MoE layer routes to 16 of 512 experts plus one shared expert, with a latent expert dimension of 1,536. Attention uses multi-head latent attention in a hybrid pattern: 12 sparse layers that select up to 2,048 tokens through group-level IndexPool, and 30 sliding-window layers with a 512-token causal window. Identity hyper-connections carry four residual streams. Engram adds hashed bigram and trigram embedding tables at layers 1, 11, 21, and 31. The DFly2.1 drafter shares the target's KV cache and sparse indices, so each draft token attends to at most about 2K keys and adds no separate KV cache.

## Ecosystem Position

Hy4.1 Flash competes with [Qwen4](../../projects/foundation-models/qwen4.md) and [DeepSeek V3/R1](../../projects/foundation-models/deepseek-v3-r1.md) in the open-weight long-context tier, and it overlaps its own predecessor [Hy4](../../projects/foundation-models/hy4.md). Hy4 remains the larger 770B-A49B flagship, while Hy4.1 Flash aims at lower serving cost with 12B active parameters and a smaller total footprint; the README's base-model table shows that this trade does not win every benchmark, with Hy4 still ahead on several knowledge and multimodal rows. It works alongside [vLLM](../../projects/inference-engines/vllm.md) and [SGLang](../../projects/inference-engines/sglang.md), and Tencent publishes ready-made images for both. Its main boundary against Apache-2.0 models is the Tencent Hy License, which is not an alternative licence for teams that forbid MaaS-specific terms.

## Getting Started

The README provides both Transformers and OpenAI-compatible vLLM and SGLang deployment paths. For production serving, Tencent recommends the official prebuilt vLLM image and eight-way tensor parallelism with the INT4 checkpoint:

```bash
docker run --gpus all \
  -p 8000:8000 \
  --ipc=host \
  -v ~/.cache/huggingface:/root/.cache/huggingface \
  vllm/vllm-openai:hy41-flash tencent/Hy4.1-flash-INT4 \
  --tensor-parallel-size 8 \
  --enable-expert-parallel \
  --speculative-config '{"num_speculative_tokens":7,"method":"dfly"}' \
  --attention-backend FLASHMLA_SPARSE \
  --tool-call-parser hy_v4 \
  --reasoning-parser hy_v4 \
  --enable-auto-tool-choice \
  --served-model-name hy4.1-flash
```

For Transformers, the README asks users to install a specific Transformers pull-request build until support reaches main, then load `AutoModelForImageTextToText` and `AutoProcessor`. Reasoning mode supports `reasoning_effort` values of `high` and `no_think`, with recommended sampling parameters temperature 0.9 and top_p 1.0.

## Key Use Cases

1. **Long-context multimodal assistants**: serve a 1M-token model that reads images and long text, with a built-in drafter for generation speed.
2. **Front-end and SVG generation**: the release highlights frontend, SVG, 2D animation, and visual-design improvements over Hy4 Flash.
3. **Desktop automation agents**: the model targets computer-use tasks such as web navigation, form filling, and file organization.
4. **Serving research**: compare hybrid sparse/sliding attention, LatentMoE, Engram, and speculative-drafting costs under vLLM or SGLang.

## Strengths

- Twelve billion active parameters per token make a 1M-context multimodal model cheaper to serve than its total parameter count suggests.
- The repository includes a concrete architecture table, a built-in DFly2.1 drafter, an INT4 checkpoint, and official vLLM and SGLang images.
- Supports text and image input with interleaved MRoPE and a SigLIP2 vision encoder, plus a finetuning guide and tool/reasoning parsers.
- The release is backed by Tencent and had 518 Hugging Face likes within six days, showing strong attention in the window.
- Hybrid sparse attention, LatentMoE, and Engram are documented in enough detail to reproduce or compare serving configurations.

## Limitations

The deployment envelope is cluster-class: the documented vLLM path uses eight-way tensor parallelism and the INT4 download remains too large for a workstation with one card. Licence review is not finished at "open weights": the Tencent Hy License 1.0 adds a written-agreement condition for commercial model-as-a-service operators, so legal teams that standardise on permissive licences need to plan for that exception. Quality is mixed: author-reported base evaluations put Hy4 ahead on several knowledge and multimodal tests even though Hy4.1 Flash improves frontend, SVG, and OSWorld-style computer-use tasks, so teams should benchmark their own workloads rather than treat the successor as a strict upgrade. All figures come from Tencent's README and benchmark package, were not independently reproduced as of 2026-12-28, and no local serving test was run for this entry.

## Relation to the Arsenal

Hy4.1 Flash sits in the foundation-model phase beside [Hy4](../../projects/foundation-models/hy4.md), [Qwen4](../../projects/foundation-models/qwen4.md), and [DeepSeek V3/R1](../../projects/foundation-models/deepseek-v3-r1.md). Choose it when 1M-token multimodal capacity and a low active parameter count matter more than permissive licensing and single-node fit. It complements [vLLM](../../projects/inference-engines/vllm.md) and [SGLang](../../projects/inference-engines/sglang.md), which provide the documented serving paths, and should be evaluated against Hy4 on domain-specific long-context tasks rather than assumed to be a strict replacement.

## Resources

- [GitHub repository](https://github.com/Tencent-Hunyuan/Hy4.1-flash)
- [Official model page](https://hy.tencent.ai/research/hy4-flash)
- [Hugging Face model card](https://huggingface.co/tencent/Hy4.1-flash)
- [INT4 checkpoint](https://huggingface.co/tencent/Hy4.1-flash-INT4)
- [vLLM recipe](https://recipes.vllm.ai/tencent/Hy4.1-flash)
- [Tencent Hy License 1.0](https://github.com/Tencent-Hunyuan/Hy4.1-flash/blob/main/LICENSE)

---
*Last reviewed: 2026-12-28 by @repo-maintainer — draft*
