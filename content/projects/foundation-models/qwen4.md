---
id: qwen4
name: "Qwen4"
version_tracked: "2026-12"
artifact_type: model
category: llms
subcategory: open-source-models
description: "Alibaba's Qwen4 open-weight hybrid-attention MoE family, led by the 35B-A3B multimodal model and the Qwen3.8-Flash-Next preview"
github_url: "https://github.com/QwenLM/Qwen4"
license: "Apache-2.0"
primary_language: "Other"
org_or_maintainer: "Alibaba Qwen Team"
tags: [llm, multimodal, reasoning, agents, transformers, huggingface]
maturity: beta
cost_model: open-source
github_stars: 832
github_stars_last_30d: 9
trending_score: 30
last_commit: "2026-12-10"
docs_url: null
demo_url: null
paper_url: null
paper_id: null
hf_url: "https://huggingface.co/Qwen/Qwen4-35B-A3B"
model_sizes: ["Qwen4-35B-A3B", "Qwen3.8-Flash-Next (125B + 51B N-gram)"]
supports_quantization: true
supported_formats: ["GGUF", "MLX", "LiteRT-LM"]
phase: foundation-model
domain: [language, vision, multimodal, reasoning]
relation_to_stack: [deploy-as-is, build-on-top]
health_signals: [actively-maintained, org-backed]
ecosystem_role:
  - "Alibaba's open-weight agentic model tier, pairing a production 35B-A3B multimodal MoE with the Qwen3.8-Flash-Next architecture preview."
best_for:
  - "You want a self-hostable multimodal MoE for long-horizon agents, with about 3.8B active parameters and a native 1M-token context window."
  - "You need Qwen's hybrid sparse-attention design in open weights to evaluate long-context serving cost against dense alternatives."
avoid_if:
  - "You need a long-supported checkpoint with stable APIs; the repository and model family are still publishing weights and serving recipes released in late 2026."
  - "Your target is CPU, phone, or a single small GPU; the 35B-A3B MoE and 125B preview are server-class models, so use a compact model such as MiniCPM5 instead."
alternatives: [qwen-2-5, qwen3-omni, kimi-k2]
upstream_dependencies: []
downstream_consumers: []
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: QwenLM/Qwen4 README and HF model card. Independent: Artificial Analysis (https://artificialanalysis.ai/models/qwen4-35b-a3b) benchmarks Qwen4-35B-A3B; repo has no licence file (Apache-2.0 from HF card) and is still publishing recipes. No hands-on run."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

Qwen4 is Alibaba's new open-weight model line. The first production release, Qwen4-35B-A3B, is a natively multimodal sparse Mixture-of-Experts model with roughly 35B main parameters and 3.8B activated per token. The repository also publishes Qwen3.8-Flash-Next, a 125B main model with 51B additional N-gram embeddings and 6B active parameters, as an early look at the architecture that Qwen4 builds on.

## Why it's in the Arsenal

- It is one of the few open-weight families that combines native image and video input with a 1M-token context and a hybrid linear-plus-sparse attention stack.
- The 3.8B active parameter budget makes the 35B-A3B model a realistic single-node target compared with dense 70B-class models.
- Alibaba documents serving through vLLM, SGLang, TokenSpeed, llama.cpp, MLX, and LiteRT-LM, so the weights are not tied to one runtime.

## Architecture

Qwen4-35B-A3B uses a hybrid Gated DeltaNet (GDN) and Qwen Sparse Attention (QSA) stack. GDN compresses history into a linear-attention state, while QSA's lightweight indexer selects important context at micro-block granularity to cut long-sequence attention cost. A Gated Residual widens the residual stream into four branches, and N-gram embeddings add capacity through a host-offloadable lookup table. Qwen3.8-Flash-Next applies the same ideas at 125B main parameters with 51B extra N-gram embeddings and 6B active per token.

## Ecosystem Position

Qwen4 competes with DeepSeek, Kimi, and GLM open-weight agent models, and it is the successor direction to Qwen2.5 and Qwen3 rather than a new separate model family. Compared with Qwen3-Omni, which focuses on text, audio, image, and video understanding in one omni-modal model, Qwen4 emphasizes long-context agentic work and efficient inference. It is complementary to serving stacks such as vLLM and SGLang, which publish dedicated recipes for the 35B-A3B checkpoint.

## Getting Started

```text
# Weights: https://huggingface.co/Qwen/Qwen4-35B-A3B
# vLLM recipe: https://recipes.vllm.ai/Qwen/Qwen4-35B-A3B
# SGLang cookbook: https://docs.sglang.io/cookbook/autoregressive/Qwen/Qwen4-35B-A3B
# The repository documents ModelScope env vars for networks that cannot reach Hugging Face.
```

Start from the Hugging Face or ModelScope checkpoint, then use the linked vLLM or SGLang recipe for an OpenAI-compatible server. Verify the exact runtime versions in those recipes before benchmarking, because the sparse-attention kernels and quantization paths are new.

## Key Use Cases

1. **Long-context coding agents**: Qwen4-35B-A3B's 1M-token window and hybrid attention make it a candidate for repository-scale tasks where the KV cache would otherwise dominate memory.
2. **Multimodal agent workflows**: native image and video input lets a single model read screenshots or recorded sessions alongside text tool outputs.
3. **Architecture evaluation**: Qwen3.8-Flash-Next gives serving teams a smaller active-parameter target for testing GDN, QSA, and N-gram embedding behaviour before the wider Qwen4 family arrives.

## Strengths

- Roughly 3.8B active parameters per token keeps the 35B-A3B inference budget well below dense models of similar benchmark ambition.
- The architecture targets cache footprint directly through GDN and QSA, which matters more than raw parameter count for 1M-token sessions.
- Weights, GGUF, MLX, and LiteRT-LM conversion paths are documented in the same repository, and Alibaba publishes serving recipes for major engines.

## Limitations

- The repository was still publishing checkpoints and recipes in December 2026, so pin a revision and recheck model-card changes before committing production traffic.
- Qwen3.8-Flash-Next is an architecture preview rather than a finished Qwen4-Max release; its 125B main model plus 51B N-gram table is not a drop-in replacement for the 35B-A3B checkpoint.
- The 35B-A3B model still needs server-class GPU memory, and the README does not provide a tested CPU path; small deployments should use a smaller checkpoint.

## Relation to the Arsenal

Qwen4 sits beside Qwen2.5 and Qwen3-Omni in the foundation-model phase. Use Qwen4 when agentic long context and efficient sparse attention are the deciding factors; use Qwen3-Omni when audio and speech output matter; use MiniCPM5 when the deployment target is a phone or a small GPU. Kimi K2 is the closest open-weight alternative for large-scale agentic workloads.

## Resources

- [GitHub repository](https://github.com/QwenLM/Qwen4)
- [Qwen4-35B-A3B model card](https://huggingface.co/Qwen/Qwen4-35B-A3B)
- [Qwen3.8-Flash-Next blog](https://qwen.ai/blog?id=qwen3.8-flash-next)
- [Qwen4 vLLM recipe](https://recipes.vllm.ai/Qwen/Qwen4-35B-A3B)
- [Qwen4 SGLang cookbook](https://docs.sglang.io/cookbook/autoregressive/Qwen/Qwen4-35B-A3B)

---
*Last reviewed: 2026-12-26 by @repo-maintainer — enrichment_status: reviewed*
