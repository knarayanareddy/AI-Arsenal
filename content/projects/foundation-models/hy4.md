---
id: hy4
name: "Hy4"
version_tracked: "2026-11"
artifact_type: model
category: llms
subcategory: open-source-models
description: "Tencent Hy's 770B-A49B multimodal MoE with Gated DeepSeek Sparse Attention, a 1M-token context, and a built-in DFly2 speculative drafter"
github_url: "https://github.com/Tencent-Hunyuan/HY4"
license: "Tencent Hy License 1.0"
primary_language: "Python"
org_or_maintainer: "Tencent Hy Team"
tags: [llm, multimodal, vision, reasoning, efficiency, transformers]
maturity: beta
cost_model: open-source
github_stars: 100
github_stars_last_30d: 0
trending_score: 25
last_commit: "2026-11-26"
docs_url: null
demo_url: null
paper_url: null
paper_id: null
hf_url: "https://huggingface.co/tencent/Hy4"
model_sizes: ["Hy4 (770B-A49B)", "Hy4-FP8", "Hy4-base"]
supports_quantization: true
supported_formats: ["Safetensors", "FP8", "GGUF"]
phase: foundation-model
domain: [language, vision, multimodal]
relation_to_stack: [deploy-as-is, build-on-top]
health_signals: [actively-maintained, org-backed]
ecosystem_role:
  - "Tencent's flagship open-weight multimodal MoE, aimed at long-context computer use, frontend and game development, finance, and office-agent workflows."
best_for:
  - "You need a 1M-token multimodal MoE for computer-use, frontend or game coding, or office workflows and can serve a 770B-A49B model across a multi-GPU node."
  - "You want Tencent's Gated DSA and IndexCache sparse-attention stack with an included DFly2 speculative drafter and FP8 or GGUF quantization paths."
avoid_if:
  - "Your hardware is a single consumer GPU; Hy4 activates 49B text parameters and is published for server clusters with vLLM or SGLang."
  - "You need an Apache-2.0 or MIT licence with no extra commercial terms; Hy4 uses the Tencent Hy License 1.0, which adds Model-as-a-Service conditions."
alternatives: [qwen4, kimi-k2, deepseek-v3-r1]
upstream_dependencies: []
downstream_consumers: []
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: HY4 README (770B total/49B active, 1M context). Independent: Artificial Analysis Intelligence Index 32 and Signal65 PINNACLE 280/280 agent jobs (https://pinnacle.signal65.com/articles/tencent-hy4-on-signal65-pinnacle-agentic-benchmark-top-of-the-open-weights-field-with-a-bill-to-match). No hands-on run."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

Hy4 is Tencent Hy Team's open-weight Mixture-of-Experts flagship. The language backbone has 770B total parameters and activates 49B per token, with text and image input and a 1,048,576-token context window. It is built for long-horizon work such as computer use, frontend and game development, finance, office tasks, and scientific research, and Tencent publishes Hy4, Hy4-FP8, and a Hy4 base checkpoint.

## Why it's in the Arsenal

- It applies sparse attention at 770B scale: Gated DeepSeek Sparse Attention with an index cache and identity hyper-connections, plus a DFly2 speculative drafter that reuses the main model's KV cache and sparse indices.
- The 1M-token context and image input make it a candidate for long computer-use traces and multi-file visual coding tasks.
- FP8 weights, GGUF availability, and documented vLLM and SGLang deployment paths give serving teams multiple routes to fit the model.

## Architecture

Hy4 has 78 layers: one dense FFN layer followed by 77 MoE layers, each with 256 routed experts and one shared expert; each token activates the top eight routed experts plus the shared expert. Attention uses Multi-head Latent Attention with Gated DSA and a 2,048-token sparse selection, while iHC expands the residual path into four streams. A 1.23B vision transformer and adapter ingest dynamic image and video-frame resolutions, and a 3.3B DFly2 drafter supports long-context speculative decoding.

## Ecosystem Position

Hy4 competes with Qwen4, Kimi K2, and DeepSeek V3/R1 in the open-weight frontier tier. Compared with Kimi K2, it adds image input and a million-token context; compared with Qwen4-35B-A3B, it is a much larger 770B-A49B model for cluster serving rather than single-node work. It is complementary to vLLM and SGLang, which the README documents as the supported inference frameworks.

## Getting Started

```python
from openai import OpenAI

client = OpenAI(base_url="http://127.0.0.1:8000/v1", api_key="EMPTY")
response = client.chat.completions.create(
    model="hy4",
    messages=[{"role": "user", "content": "Hello! Can you briefly introduce yourself?"}],
    temperature=0.9,
    top_p=1.0,
)
print(response.choices[0].message.content)
```

Start a Hy4 server with the README's vLLM or SGLang instructions first, then point an OpenAI-compatible client at it. The recommended sampling settings are `temperature=0.9` and `top_p=1.0`.

## Key Use Cases

1. **Long-horizon computer use**: a 1M-token context lets the model keep screenshots, UI state, and tool history in one conversation.
2. **Frontend and game development**: image understanding helps when translating screenshots or design references into code and generated assets.
3. **Office and finance workflows**: long documents and spreadsheets can be processed without aggressive truncation, with FP8 serving reducing memory cost.

## Strengths

- Gated DSA, IndexCache, and DFly2 are integrated into the released model and serving stack rather than left as separate research components.
- Tencent publishes instruct, FP8, and base checkpoints, plus a GGUF path and an official research page with deployment instructions.
- The 1M-token window and image support are useful for tasks that combine visual references with long text histories.

## Limitations

- The 770B-A49B footprint requires a multi-GPU serving cluster; this is not a single-GPU model even with FP8.
- The Tencent Hy License 1.0 is derived from Apache-2.0 but adds commercial terms for large Model-as-a-Service businesses in Section 10, so legal review is required before offering Hy4 as a hosted service.
- The repository had about 100 GitHub stars at review time and the README's benchmark appendix is author-reported; independent production deployment reports for this release were not identified as of 2026-12-26.

## Relation to the Arsenal

Hy4 sits above Qwen4-35B-A3B and beside Kimi K2 and DeepSeek V3/R1 in the foundation-model phase. Use Hy4 when long-context visual understanding and Tencent's sparse-attention stack are the deciding factors; use Qwen4 or MiniCPM5 for smaller deployments; use Kimi K2 or DeepSeek V3/R1 when their licence and serving ecosystem fit better.

## Resources

- [GitHub repository](https://github.com/Tencent-Hunyuan/HY4)
- [Hy4 model card](https://huggingface.co/tencent/Hy4)
- [Hy4-FP8 model card](https://huggingface.co/tencent/Hy4-FP8)
- [Tencent Hy License 1.0](https://github.com/Tencent-Hunyuan/HY4/blob/main/LICENSE)

---
*Last reviewed: 2026-12-26 by @repo-maintainer — enrichment_status: reviewed*
