---
id: mistral5-nemochonk
name: "Mistral 5 NemoChonk Preview"
version_tracked: "2026-12"
artifact_type: model
category: llms
subcategory: open-source-models
description: "Mistral's preview vLLM fork and weights for Mistral 5 Nano (95B-A7B) and Flash (422B-A24B) with 1M-token context"
github_url: "https://github.com/mistral/Mistral5-NemoChonk-Preview"
license: "Mistral 5 Ecosystem Open-Weight License"
primary_language: "Python"
org_or_maintainer: "Mistral AI"
tags: [llm, multimodal, vision, reasoning, efficiency, transformers]
maturity: experimental
cost_model: open-source
github_stars: 83
github_stars_last_30d: 0
trending_score: 25
last_commit: "2026-12-24"
docs_url: null
demo_url: null
paper_url: null
paper_id: null
hf_url: "https://huggingface.co/mistralai/NemoChonk-Nano-95B-A7B-Preview"
model_sizes: ["Nano 95B-A7B", "Flash 422B-A24B"]
supports_quantization: true
supported_formats: ["MXFP4"]
phase: foundation-model
domain: [language, vision, multimodal, reasoning]
relation_to_stack: [deploy-as-is, build-on-top, study-and-reference]
health_signals: [actively-maintained, org-backed]
ecosystem_role:
  - "Preview serving fork for Mistral 5 multimodal MoE models, with 1M context, MXFP4 experts, built-in MTP drafters, and hybrid sparse attention."
best_for:
  - "You want to evaluate Mistral 5 Nano or Flash with an OpenAI-compatible vLLM build that includes Mistral's MXFP4 kernels, sparse attention, and built-in MTP speculative decoding."
  - "You need a 1M-token multimodal MoE that fits on one GPU in MXFP4 (Nano, about 58 GiB) or 2-4 Blackwell GPUs (Flash, about 241 GiB)."
avoid_if:
  - "You need a stable production release; this is explicitly a reference preview implementation and the repository warns it is not 'max brrrr'."
  - "You only have older GPUs without checking the matrix; Flash needs 4x H200 or 8x H100 at minimum, and some optimized kernels target Blackwell."
alternatives: [mistral-models, qwen4, kimi-k2]
upstream_dependencies: []
downstream_consumers: []
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: mistral/Mistral5-NemoChonk-Preview README and HF model card. Independent: ModelDNA test (https://modeldna.ai/blog/nemochonk-nano-pound-for-pound) scored Nano 53.8% on its agentic benchmark; preview status and engine bugs noted. No hands-on run."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

Mistral 5 NemoChonk Preview is Mistral AI's preview release of two multimodal mixture-of-experts models: Mistral 5 Nano (95B total, 7B active) and Mistral 5 Flash (422B total, 24B active), both with a 1M-token context. The GitHub repository is a Mistral-maintained vLLM fork containing model implementations, MXFP4 quantization kernels, and sparse-attention kernels needed to serve the checkpoints through an OpenAI-compatible API.

## Why it's in the Arsenal

- Mistral 5 Nano packs 95B total parameters with 7B active into roughly 58 GiB in MXFP4, making a 1M-token multimodal MoE runnable on one GPU.
- The models combine hybrid GDP plus sparse MQA attention, a Pixtral vision encoder, configurable reasoning effort, native tool calling, and built-in 3-token MTP speculative decoding.
- The repository gives serving teams the exact kernels and checkpoint format, rather than only a model card and a generic vLLM dependency.

## Architecture

Mistral 5 uses a hybrid GDP plus Sparse MQA attention stack that combines linear-attention throughput with sparse full attention up to 1,048,576 tokens. Each MoE layer has 512 routed experts, with 10 active plus one shared expert, stored in MXFP4 and computed with FlashInfer CuTe-DSL W4A8 kernels on Blackwell or Humming kernels on Hopper. A 3-token multi-token-prediction drafter is embedded in the checkpoints, and a Pixtral vision encoder handles native-resolution images up to 1540 px.

## Ecosystem Position

Mistral 5 competes with Qwen4, Kimi K2, and other long-context open-weight models, while this repository is a serving fork rather than a replacement for upstream vLLM. Compared with using upstream vLLM directly, it adds Mistral-specific MXFP4 and sparse-MQA kernels and a tested checkpoint loader; compared with Mistral's hosted API, it exposes weights for self-hosting under a separate weight licence. It is complementary to the broader Mistral model family and to Hopper or Blackwell GPU clusters.

## Getting Started

```bash
git clone https://github.com/mistral/Mistral5-NemoChonk-Preview.git
cd Mistral5-NemoChonk-Preview
pip install 'setuptools>=78.1.1,<81.0.0' 'setuptools-rust>=1.9.0,<1.14'
VLLM_USE_PRECOMPILED=1 \
VLLM_PRECOMPILED_WHEEL_COMMIT=5443de9e975463966b139b7d0432f074b3f0cfc2 \
  pip install -e '.[runai]' --no-build-isolation
# After downloading mistral-5-nano-mxfp4, serve Nano on one GPU:
vllm serve ./mistral-5-nano-mxfp4 \
  --tokenizer-mode mistral --config-format mistral --load-format mistral \
  --speculative-config '{"method": "mtp", "num_speculative_tokens": 3}' \
  --reasoning-parser mistral --tool-call-parser mistral --enable-auto-tool-choice \
  --max-model-len 1048576
```

The README documents a Hopper precompiled wheel path and a Blackwell source-build path, plus a separate tensor-parallel command for Flash.

## Key Use Cases

1. **Single-GPU long-context evaluation**: run Mistral 5 Nano in MXFP4 on one Blackwell GPU to test 1M-token multimodal prompts and tool calling.
2. **High-throughput serving on Hopper or Blackwell**: serve Flash across 2–4 Blackwell GPUs or 4x H200 / 8x H100 with MTP speculative decoding.
3. **Kernel and serving research**: study sparse-MQA and MXFP4 kernels in a focused vLLM fork before upstreaming changes.

## Strengths

- Mistral-specific MXFP4, sparse-MQA, and MTP support with checkpoint auto-detection and no manual quantization flag.
- A clear deployment matrix covers single-GPU Nano and multi-GPU Flash on Hopper and Blackwell.
- Native multimodality, configurable reasoning effort, and tool calling make the preview relevant to agent workloads, not only chat.

## Limitations

- This is a preview and reference implementation, explicitly labelled not "max brrrr"; expect API and kernel changes, and do not assume upstream vLLM parity.
- The repository code is Apache-2.0, but the model weights use the Mistral 5 Ecosystem Open-Weight License; check the model-card licence before commercial deployment.
- Flash requires at least 4x H200 or 8x H100, and some optimized kernels target Blackwell; Hopper uses Triton fallbacks for sparse-MQA.

## Relation to the Arsenal

Mistral 5 NemoChonk Preview sits beside Mistral Models, Qwen4, and Kimi K2 in the foundation-model phase. Choose it when you want a 1M-context multimodal MoE with Mistral's MXFP4 serving stack; choose Qwen4 for Apache-2.0 weights and a 35B-A3B footprint, or Kimi K2/K3 for larger open-weight agent models.

## Resources

- [GitHub repository](https://github.com/mistral/Mistral5-NemoChonk-Preview)
- [Nano 95B-A7B preview model card](https://huggingface.co/mistralai/NemoChonk-Nano-95B-A7B-Preview)
- [Flash 422B-A24B preview model card](https://huggingface.co/mistralai/NemoChonk-Flash-422B-A24B-Preview)
- [Mistral AI](https://mistral.ai)

---
*Last reviewed: 2026-12-26 by @repo-maintainer — enrichment_status: reviewed*
