---
id: olmicro
name: "Olmicro"
version_tracked: "2026-11"
artifact_type: model
category: llms
subcategory: open-source-models
description: "Ai2's fully open suite of five hybrid base language models from 275M to 2.7B parameters, with 1,707 released checkpoints"
github_url: "https://github.com/allenai/olmicro"
license: "Apache-2.0"
primary_language: "Python"
org_or_maintainer: "Allen Institute for AI"
tags: [llm, research, training, transformers, efficiency]
maturity: experimental
cost_model: open-source
github_stars: 361
github_stars_last_30d: 0
trending_score: 28
last_commit: "2026-12-01"
docs_url: "https://github.com/allenai/olmicro/tree/main/docs"
demo_url: null
paper_url: "https://allenai.org/papers/olmicro"
paper_id: null
hf_url: "https://huggingface.co/collections/allenai/olmicro-6afa148b120d5e7cae0286e1"
model_sizes: ["275M", "450M", "810M", "1.4B", "2.7B"]
phase: foundation-model
domain: [language, reasoning]
relation_to_stack: [study-and-reference, fork-and-adapt]
health_signals: [actively-maintained, org-backed, research-origin]
ecosystem_role:
  - "Open-science small-model suite that publishes every intermediate checkpoint, public training data, and the recipes needed to study hybrid language models."
best_for:
  - "You study scaling, data mixtures, or training stability and need five small hybrid base models plus every intermediate checkpoint under a permissive licence."
  - "You need a 275M to 2.7B base model to post-train or benchmark on limited compute while keeping the data and training recipe auditable."
avoid_if:
  - "You need an instruction-tuned chat model out of the box; Olmicro ships base checkpoints that expect your own post-training."
  - "You want a model with broad production tooling; the custom architecture needs a Transformers plugin or vLLM plugin until upstream support lands."
alternatives: [olmo, gemma, qwen]
upstream_dependencies: []
downstream_consumers: []
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: allenai/olmicro README and docs. Independent: Unite.AI report (https://www.unite.ai/ai2-releases-five-open-olmicro-models-for-small-scale-ai-research) confirms five models 275M-2.7B, 1,707 checkpoints and 56.5 OlmoBaseEval for 2.7B. No hands-on run."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

Olmicro is Ai2's controlled suite of five hybrid base language models at 275M, 450M, 810M, 1.4B, and 2.7B parameters. Each model goes through pretraining, midtraining, and long-context extension, and the project releases all 1,707 intermediate checkpoints alongside the training, conversion, evaluation, and inference code. The 2.7B model supports context up to 64K tokens.

## Why it's in the Arsenal

- Most open-model releases publish only final weights; Olmicro exposes every stage checkpoint, which makes training-dynamics and data-mixture research reproducible rather than inferential.
- The five sizes share one architecture and recipe, so teams can test scaling behaviour on modest GPUs before committing to a larger training run.
- Training data is public at `olmo-data.org`, and the repository ships `olmo-eval` and conversion scripts instead of pointing at an opaque internal pipeline.

## Architecture

Olmicro uses a hybrid decoder with Gated DeltaNet layers, a linear-attention design that the repository notes has faster kernels through `flash-linear-attention` and a slower PyTorch fallback. The model is not yet in upstream Transformers or vLLM, so the repo provides a Transformers plugin and a separate vLLM plugin; checkpoints can be converted from Olmo-core format to Hugging Face format. Three stages produce the 64K-context models: stage 1 pretraining, stage 2 midtraining, and stage 3 long-context extension.

## Ecosystem Position

Olmicro complements OLMo and other open-data model efforts rather than competing with frontier chat models; its 275M–2.7B range sits below Gemma 3 and Qwen2.5 mid-sizes and is intended for research and education. The fully open checkpoints and data place it closer to OLMo than to Apache-licensed but data-closed small models. It is also upstream of post-training projects that need a small base checkpoint with known provenance.

## Getting Started

```bash
git clone https://github.com/allenai/olmicro
cd olmicro
uv sync
# Single-prompt inference with the released 1.4B base model
uv run scripts/inference/hf_generate.py allenai/olmicro-1.4b-base "The capital of France is"
```

For Python, load a model with `AutoTokenizer` and `AutoModelForCausalLM` using `trust_remote_code=True`; load an intermediate checkpoint with `revision="stage1-step0100000"`. Install the vLLM plugin separately if you need paged-attention serving.

## Key Use Cases

1. **Training-dynamics research**: compare loss curves across 275M–2.7B models and 1,707 checkpoints without paying for a full pretraining run.
2. **Small-model post-training**: start from a base checkpoint and apply SFT, DPO, or GRPO with the same data and evaluation harness used for the published runs.
3. **Reproducibility checks**: rerun the public-data recipe on your GPU type and compare optimizer-state resumption against the released checkpoints.

## Strengths

- Every stage checkpoint is published as both Hugging Face weights and Olmo-core checkpoints with optimizer state.
- The repository documents the non-bitwise reproducibility boundary: per-step loss differences are around 1e-3 over the first 100 steps and results vary across GPU types and kernels.
- Small sizes make end-to-end training and evaluation feasible on a single multi-GPU node, and the code is Apache-2.0.

## Limitations

- Olmicro contains base models only. Using it as an assistant requires a separate instruction-tuning or preference-optimization pipeline.
- The custom architecture needs `trust_remote_code=True` or the project's plugin for both Transformers and vLLM; expect friction with tools that do not support custom code.
- Midtraining and long-context data are not an exact match for the original runs: the README notes a 0.18% token difference for the 810M and 1.4B models and a different long-context sample.

## Relation to the Arsenal

Olmicro sits near OLMo in the foundation-model phase and is a smaller, more granular alternative to Gemma 3 and Qwen2.5 for research work. Use it when checkpoint-level observability matters; use Qwen4 or MiniCPM5 when you need a ready instruct model with mature serving. It supplies the base-model side that post-training and evaluation projects can build on.

## Resources

- [GitHub repository](https://github.com/allenai/olmicro)
- [Olmicro technical report](https://allenai.org/papers/olmicro)
- [Hugging Face model collection](https://huggingface.co/collections/allenai/olmicro-6afa148b120d5e7cae0286e1)
- [Evaluation bucket](https://huggingface.co/buckets/allenai/olmicro-evaluations)
- [Training and checkpoint docs](https://github.com/allenai/olmicro/tree/main/docs)

---
*Last reviewed: 2026-12-26 by @repo-maintainer — enrichment_status: reviewed*
