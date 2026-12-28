---
id: minicpm5
name: "MiniCPM5"
version_tracked: "2026-12"
artifact_type: model
category: llms
subcategory: open-source-models
description: "OpenBMB's on-device MiniCPM5 family: 15B-A2.5B sparse MoE, 2B and 1B dense models, plus the SALA million-token hybrid"
github_url: "https://github.com/OpenBMB/MiniCPM"
license: "Apache-2.0"
primary_language: "Python"
org_or_maintainer: "OpenBMB"
tags: [llm, agents, local, efficiency, reasoning, transformers]
maturity: beta
cost_model: open-source
github_stars: 12245
github_stars_last_30d: 17
trending_score: 31
last_commit: "2026-12-14"
docs_url: null
demo_url: null
paper_url: null
paper_id: null
hf_url: "https://huggingface.co/openbmb/MiniCPM5-15B-A2.5B"
model_sizes: ["MiniCPM5-15B-A2.5B", "MiniCPM5-2B", "MiniCPM5-1B", "MiniCPM-SALA"]
supports_quantization: true
supported_formats: ["Safetensors", "GGUF", "MLX", "GPTQ", "LiteRT-LM"]
phase: foundation-model
domain: [language, reasoning]
relation_to_stack: [deploy-as-is, build-on-top]
health_signals: [actively-maintained, org-backed]
ecosystem_role:
  - "Open-weight on-device family that spans 1B and 2B dense models and a 15B-A2.5B sparse MoE with deployment cookbooks and agent skills."
best_for:
  - "You ship a local assistant to phones or PCs and want a small Apache-2.0 model with documented llama.cpp, MLX, LiteRT-LM, vLLM, and SGLang paths."
  - "You need both a 1B/2B dense checkpoint for tight memory and a 15B-A2.5B MoE for stronger reasoning without leaving the same model family."
avoid_if:
  - "You need a model whose evaluation has been independently reproduced at production scale; the newest MiniCPM5 checkpoints and vendor benchmarks are still recent."
  - "You need a single stable API across upgrades; the family changes architecture between dense Llama-style models and the custom MiniCPM5MoE path, so pin checkpoints and retest your tooling."
alternatives: [minicpm-v, qwen-2-5, gemma-3]
upstream_dependencies: []
downstream_consumers: []
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: OpenBMB/MiniCPM README. Independent: Artificial Analysis article (https://artificialanalysis.ai/articles/openbmb-s-minicpm5-15b-a2-5b-scores-the-highest-of-any-open-weights-model-under-4b-active-parameters) scored 15B-A2.5B at 11 on its Intelligence Index. No hands-on run."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

MiniCPM5 is OpenBMB's current on-device language-model line. It includes MiniCPM5-15B-A2.5B, a sparse MoE with 15B total and 2.5B active parameters, alongside dense 2B and 1B models and the MiniCPM-SALA hybrid-attention model for long context. The repository packages deployment and fine-tuning cookbooks plus Agent Skills for coding agents.

## Why it's in the Arsenal

- The 15B-A2.5B checkpoint is unusual in pairing on-device positioning with a sparse MoE rather than a dense 7B-class model.
- The 2B and 1B models use standard LlamaForCausalLM classes, so existing vLLM, SGLang, MLX, and Transformers deployments need fewer custom kernels.
- OpenBMB publishes the complete path from weights to llama.cpp GGUF, fine-tuning, and agent-skill instructions, which makes local benchmarking reproducible.

## Architecture

The 15B-A2.5B model has 28 layers, hidden size 2,048, a 130,560-token vocabulary, 32 query heads with 2 KV heads, and 160 routed experts; layer 0 uses a dense 8,192-wide MLP and the remaining layers use MoE. It is implemented as MiniCPM5MoEForCausalLM and loaded natively by Transformers without remote code. MiniCPM5-2B uses a standard Llama-style 42-layer decoder with 131,072-token context, while MiniCPM-SALA combines 25% sparse InfLLM-v2 layers with 75% Lightning Attention for long-context efficiency.

## Ecosystem Position

MiniCPM5 overlaps with Gemma 3 and Qwen2.5 in the local-model tier, but its family structure is broader: a 1B dense model, a 2B dense model, a 15B-A2.5B MoE, and the SALA long-context variant under one Apache-2.0 repository. Compared with MiniCPM-V, which targets vision-language tasks, MiniCPM5 focuses on text and agentic work. It is a smaller alternative to server-class models such as Qwen4 when memory or phone deployment is the boundary.

## Getting Started

```bash
# 2B dense model on an NVIDIA GPU with an OpenAI-compatible server
pip install "vllm>=0.21"
vllm serve openbmb/MiniCPM5-2B --port 8000

# 1B model with Transformers (CPU or GPU)
pip install -U "transformers>=5.6" accelerate torch
```

For the 15B-A2.5B MoE, follow the repository's SGLang, vLLM, or LM Studio cookbook. The README recommends its sampling settings and notes that the model is natively supported in Transformers, so no `trust_remote_code` flag is needed.

## Key Use Cases

1. **Phone and laptop assistants**: the 1B and 2B dense models fit CPU, mobile, and Apple-silicon runtimes, with GGUF and MLX conversions published by the project.
2. **On-device coding or tool agents**: OpenBMB provides Agent Skills for deployment and fine-tuning, and the 15B-A2.5B checkpoint targets harnesses such as Codex and Claude Code.
3. **Long-context local inference**: MiniCPM-SALA is aimed at million-token inputs on consumer GPUs such as the RTX 5090, with a smaller cache than dense attention.

## Strengths

- Apache-2.0 across the repository and models, with no separate community licence to review for most uses.
- Clear separation between dense and MoE checkpoints: the 1B/2B models run on standard inference stacks, while the 15B-A2.5B model has dedicated cookbooks.
- The README reports roughly 52 tokens/s for 15B-A2.5B on an iPhone 18 Pro Max without memory constraints and about 30 tokens/s with roughly 3 GB of memory in its prefetch-routing setup; treat those as project measurements.

## Limitations

- The 15B-A2.5B model was released in December 2026 and uses a custom architecture, so third-party kernel coverage and quantization quality may lag the 1B/2B dense checkpoints.
- The README's ranking claim on AA-Index is vendor-reported; independent evaluation on your task and runtime is still required.
- Serving the 15B-A2.5B model at its default 524,288-token SGLang context consumes substantial GPU memory, and the repository warns that `--tp-size` or `--context-length` may need adjustment.

## Relation to the Arsenal

MiniCPM5 belongs beside MiniCPM-V, Qwen2.5, and Gemma 3 in the foundation-model phase. Pick it when the deployment target is a phone, laptop, or single consumer GPU; pick Qwen4 or Kimi K3 for server-class long-context work. MiniCPM-V remains the catalogue entry for the vision-language MiniCPM line.

## Resources

- [GitHub repository and cookbooks](https://github.com/OpenBMB/MiniCPM)
- [MiniCPM5-15B-A2.5B weights](https://huggingface.co/openbmb/MiniCPM5-15B-A2.5B)
- [MiniCPM5-2B weights](https://huggingface.co/openbmb/MiniCPM5-2B)
- [MiniCPM5-1B weights](https://huggingface.co/openbmb/MiniCPM5-1B)
- [MiniCPM-SALA weights](https://huggingface.co/openbmb/MiniCPM-SALA)

---
*Last reviewed: 2026-12-26 by @repo-maintainer — enrichment_status: reviewed*
