---
id: kimi-k3
name: "Kimi K3"
version_tracked: "2026-07"
artifact_type: model
category: llms
subcategory: open-source-models
description: "Moonshot's 2.8T-A104B native multimodal MoE with Kimi Delta Attention, Attention Residuals, and a 1M-token context"
github_url: "https://github.com/MoonshotAI/Kimi-K3"
license: "Kimi K3 License"
primary_language: "Other"
org_or_maintainer: "Moonshot AI"
tags: [llm, multimodal, vision, reasoning, agents, transformers]
maturity: production
cost_model: open-source
github_stars: 9219
github_stars_last_30d: 9
trending_score: 31
last_commit: "2026-08-06"
docs_url: "https://www.kimi.com/blog/kimi-k3"
demo_url: null
paper_url: null
paper_id: null
hf_url: "https://huggingface.co/moonshotai/Kimi-K3"
model_sizes: ["Kimi K3 (2.8T-A104B)"]
supports_quantization: true
supported_formats: ["Safetensors", "MXFP4"]
phase: foundation-model
domain: [language, vision, multimodal, reasoning]
relation_to_stack: [deploy-as-is, build-on-top]
health_signals: [actively-maintained, org-backed]
ecosystem_role:
  - "Frontier-scale open-weight multimodal agent model with 3T-class total parameters, 104B active per token, and a 1M-token context."
best_for:
  - "You need frontier-class open weights for long-horizon coding, knowledge work, and multimodal reasoning where a 2.8T-A104B model can be served on a large cluster."
  - "You want a 1M-token native-vision model with 896-expert sparsity and published Kimi Delta Attention and Attention Residuals details for serving or research."
avoid_if:
  - "You have a single GPU or a strict cost ceiling; a 2.8T-parameter model is not a local deployment target even at 104B active parameters per token."
  - "You need an OSI-approved licence; Kimi K3 uses the custom Kimi K3 License, so review its terms before commercial use."
alternatives: [kimi-k2, deepseek-v3-r1, qwen4]
upstream_dependencies: []
downstream_consumers: []
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: MoonshotAI/Kimi-K3 README and kimi.com blog. Independent: Vals AI (https://www.vals.ai/models/kimi_kimi-k3) scores K3 51.15% on its Vals Index (#33 of 41) and confirms 1M context and a July 2026 release. No hands-on run."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

Kimi K3 is Moonshot AI's open-weight native multimodal agentic model, released in July 2026. It has 2.8T total parameters with 104B activated per token, 93 layers, 896 experts, native vision, and a 1,048,576-token context window. Moonshot positions it for long-horizon coding, knowledge work, and reasoning, and publishes the model weights under the Kimi K3 License.

## Why it's in the Arsenal

- Kimi K3 is a 3T-class open-weight checkpoint, extending the Kimi K2 line into a much sparser model with native vision and a larger context.
- The technical report and README document Kimi Delta Attention (KDA), Attention Residuals (AttnRes), Stable LatentMoE, and MXFP4 quantization, giving serving teams concrete architecture details.
- Moonshot publishes deployment recipes for vLLM and SGLang and supports an OpenAI/Anthropic-compatible API, so hosted and self-hosted usage share a similar interface.

## Architecture

Kimi K3 mixes 69 KDA layers with 24 Gated MLA layers across 93 layers, with 896 experts and 16 selected per token plus two shared experts. KDA compresses attention state for long sequences, while Attention Residuals change how information moves between layers. The README states that Stable LatentMoE activates 16 of 896 experts and improves MoE efficiency, and the model includes native MXFP4 quantization. A separate vision encoder handles text, images, and video within the same model.

## Ecosystem Position

Kimi K3 competes with DeepSeek V3/R1, Qwen4, and GLM-class open-weight models at the frontier. Compared with Kimi K2, it adds native vision, a 1M-token context, and a much larger 2.8T total parameter count with 104B active; compared with Qwen4-35B-A3B, it is a cluster-scale model rather than a single-node one. It is complementary to vLLM and SGLang, whose cookbooks are linked from the repository.

## Getting Started

```text
# Weights: https://huggingface.co/moonshotai/Kimi-K3
# vLLM recipe: https://recipes.vllm.ai/moonshotai/Kimi-K3
# SGLang cookbook: https://docs.sglang.io/cookbook/autoregressive/Moonshotai/Kimi-K3
# Technical blog: https://www.kimi.com/blog/kimi-k3
```

Self-hosting starts from the Hugging Face checkpoint and a vLLM or SGLang deployment on a multi-GPU cluster. When calling the model through an API or serving endpoint, preserve the complete assistant message in multi-turn history, including `reasoning_content` and `tool_calls`, because Kimi K3 was trained in preserved-thinking-history mode.

## Key Use Cases

1. **Long-horizon software engineering**: the 1M-token context and KDA sparsity target repository-scale coding and terminal sessions.
2. **Multimodal knowledge work**: native vision supports screenshots, charts, and video frames alongside long text histories.
3. **Frontier agent research**: open weights at 3T-class scale let research teams study sparse attention, latent MoE routing, and agent trajectories on a model they can inspect.

## Strengths

- Open weights at a scale previously available only through hosted APIs, with a published technical report and deployment recipes.
- Native vision plus a 1M-token context removes the need to stitch a separate vision encoder onto an agent loop.
- MXFP4 quantization, vLLM, and SGLang support are documented by the project, and Kimi also offers a hosted API through platform.kimi.ai.

## Limitations

- The 2.8T total parameter footprint requires a large multi-GPU cluster and substantial memory even with 104B activated per token and MXFP4 weights.
- The Kimi K3 License is custom rather than Apache-2.0 or MIT; review attribution, commercial, and redistribution terms before adopting it.
- The README's benchmark table is author-reported. Independent reproductions and long-term operational evidence were not identified as of 2026-12-26.

## Relation to the Arsenal

Kimi K3 sits above Kimi K2 and beside DeepSeek V3/R1 and Qwen4 in the foundation-model phase. Use Kimi K3 when frontier open weights and native vision are mandatory and cluster capacity exists; use Kimi K2 for a smaller deployment, Qwen4 for single-node agent work, or DeepSeek V3/R1 when its licence and serving stack fit better.

## Resources

- [GitHub repository](https://github.com/MoonshotAI/Kimi-K3)
- [Kimi K3 model card](https://huggingface.co/moonshotai/Kimi-K3)
- [Kimi K3 technical blog](https://www.kimi.com/blog/kimi-k3)
- [vLLM recipe](https://recipes.vllm.ai/moonshotai/Kimi-K3)
- [SGLang cookbook](https://docs.sglang.io/cookbook/autoregressive/Moonshotai/Kimi-K3)
- [Kimi K3 License](https://github.com/MoonshotAI/Kimi-K3/blob/main/LICENSE)

---
*Last reviewed: 2026-12-26 by @repo-maintainer — enrichment_status: reviewed*
