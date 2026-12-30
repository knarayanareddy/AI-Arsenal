---
id: superintelligence-1
name: "Superintelligence 1"
version_tracked: "v1.1.0"
artifact_type: model
category: llms
subcategory: open-source-models
description: "72.9M-parameter decoder reasoning model trained on 20B tokens with Block AttnRes and budget-aware RL"
github_url: "https://github.com/CyberTofue/Superintelligence-1"
license: "Apache-2.0"
primary_language: "Python"
org_or_maintainer: "CyberTofue / plasmova"
tags: [llm, reasoning, research, self-hosted]
maturity: experimental
cost_model: open-source
github_stars: 279
trending_score: 0
last_commit: "2026-12-27"
docs_url: null
demo_url: null
paper_url: null
paper_id: null
hf_url: "https://huggingface.co/plasmova/Superintelligence-1"
model_sizes: ["Superintelligence 1 (72.9M)"]
supports_quantization: true
supported_formats: ["GGUF", "Safetensors"]
phase: foundation-model
domain: [language, reasoning]
relation_to_stack: [study-and-reference, deploy-as-is, fork-and-adapt]
health_signals: [actively-maintained, community-driven, research-origin]
ecosystem_role:
  - "A tiny 72.9M-parameter reasoning research model that exposes the full pretraining, SFT, and RL pipeline in a single readable repository."
best_for:
  - "You are studying small-model reasoning, verifiable-reward RL, or budget-aware training and want a compact codebase that runs the whole pipeline from pretraining to GGUF export."
  - "You need an offline sub-1B reasoning model for experiments on constrained edge or CPU hardware where multi-billion models do not fit."
  - "You want to test reasoning-effort controls and RL reward shaping without maintaining a multi-node training stack."
avoid_if:
  - "You need a general production assistant; the model's own single-answer scores are low in absolute terms, even though they beat older baselines in its size class."
  - "You require independently reproduced benchmark results or a peer-reviewed report; all results are author-reported and no independent replication was identified."
  - "Your application needs long context or broad world knowledge; the model has a 2,048-token context and is trained on only 20B tokens."
upstream_dependencies: []
downstream_consumers: []
alternatives: [gemma-3]
integrates_with: [llama-cpp, ollama]
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: repo README and GitHub metadata (279 stars; created 2026-12-22; pushed 2026-12-27; Apache-2.0; Python), v1.0.0/v1.1.0 release notes, and Hugging Face card. Benchmark comparisons and the '2,400x larger' claim are author-reported; no independent reproduction."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

Superintelligence 1 is a 72.9M-parameter decoder-only language model from CyberTofue and the plasmova Hugging Face organization, first published on 2026-12-22 with releases v1.0.0 on 2026-12-25 and v1.1.0 on 2026-12-26. It is trained on 20B tokens and targets math and science reasoning at the sub-100M scale. The repository publishes the model code, pretraining and post-training scripts, reasoning-effort controls, and GGUF serving path under the Apache-2.0 license.

## Why it's in the Arsenal

Superintelligence 1 is valuable less for absolute capability and more for what it makes inspectable: a complete small reasoning model pipeline in one repository, with pretraining, supervised fine-tuning, budget-aware RL, a second-round polish, and export. Engineers studying small-model training, reward shaping, or reasoning-effort budgets can read and rerun the stack without cloning a large lab framework. It fills a thin point in the catalog for sub-100M reasoning models and gives teams a concrete comparison against larger baselines on GSM8K, MATH-500, ARC, SciQ, and related tasks.

## Architecture

The model is a 20-layer decoder-only transformer with hidden size 512, eight query heads, two KV heads using grouped-query attention, a 2,048-token context window, and tied input/output embeddings. It replaces fixed residual addition with Block Attention Residuals across five depth blocks, uses sandwich RMSNorm before and after sublayers, SwiGLU feed-forward layers with inner dimension 1,408, dual-base shared RoPE (10k local and 100k global), QK normalization, value residual connections, and head-specific gated attention. Attention alternates a 1,024-token sliding window with a global layer every fourth layer, using fused intra-document FlexAttention masking; native KV caching supports generation and RL rollouts, and final logits are soft-capped at 30.0. Training runs in stages: 20B tokens of pretraining on a 70/30 curriculum, concise chain-of-thought and multi-turn SFT, budget-aware SAPO plus Dr. GRPO and DAPO reasoning RL, and a v1.1.0 KL-anchored multi-turn polish with a second RL round. The runtime supports `none`, `low`, `medium`, and `high` reasoning-effort levels.

## Ecosystem Position

Superintelligence 1 overlaps with small open-weight models such as [Gemma 3](../../projects/foundation-models/gemma-3.md) when the constraint is on-device or CPU inference, but its purpose is reasoning research rather than general chat. It is not a competitor to frontier LLMs on knowledge or long context; the README compares it with older baselines such as GPT-3 175B, LLaMA-1 13B, Gemma 1 2B, and Pythia 1B on math and science benchmarks. For serving, it works with [llama.cpp](../../projects/inference-engines/llama-cpp.md) through the project's GGUF branch and with [Ollama](../../projects/inference-engines/ollama.md) using pre-quantized weights. Its proper comparison set is other sub-1B reasoning models and the training recipes that produced them, not general-purpose chat models.

## Getting Started

The quickstart clones the repository and runs the orchestrated pipeline on one GPU or with distributed data parallelism:

```bash
git clone https://github.com/CyberTofue/Superintelligence-1.git
cd Superintelligence-1
python -m pip install torch datasets transformers safetensors
python main.py
# or, for multi-GPU pretraining:
torchrun --nproc_per_node=8 main.py
```

Pre-quantized F16, Q8_0, and Q4_K_M GGUF files are published at the linked `plasmova/Superintelligence-1-GGUF` repository. Native GGUF conversion and C++ inference use the project's `superintelligence` branch of llama.cpp; verify that branch before relying on it in production.

## Key Use Cases

1. **Small-model reasoning research**: reproduce or ablate Block AttnRes, attention layout, RoPE bases, and RL reward budgets on a 20B-token training run.
2. **Offline edge experiments**: run a 72.9M model on constrained CPU or GPU hardware to test reasoning-effort modes and prompt formats.
3. **RL post-training education**: inspect a compact implementation of SAPO, Dr. GRPO, DAPO, and multi-turn polish in readable Python files.
4. **Benchmark debugging**: compare author-reported GSM8K, MATH-500, ARC, SciQ, and WinoGrande results against the included evaluation scripts.

## Strengths

- Complete, readable pipeline: model code, data streaming, pretraining, SFT, RL, polish, checkpointing, and export live in one repository.
- Apache-2.0 license and open weights make the model easy to study, fork, and redistribute.
- Reasoning-effort controls (`none` to `high`) and multi-turn polish are exposed as configurable behavior rather than hidden in a proprietary API.
- Pre-quantized GGUF files and a llama.cpp branch give a practical local serving path.
- Strong early attention: 279 GitHub stars within six days and 73 commits indicate fast iteration during the window.

## Limitations

The absolute benchmark results are modest: the README reports 18.95% on GSM8K, 4.00% on MATH-500, 27.30% on ARC-Challenge, and 79.40% on SciQ in single-answer mode, with an 8-try GSM8K score of 23.58%. Comparisons with 175B or 137B models use older or weaker baselines and are author-reported; no independent reproduction was identified as of 2026-12-28. The context window is only 2,048 tokens and pretraining uses 20B tokens, so the model is not suitable for long documents, tool-heavy agents, or broad world knowledge. RL reward and curriculum design can overfit small evaluation sets, and the repository is a single-maintainer community project with experimental maturity. The GGUF serving path requires a custom llama.cpp branch, and no training or inference run was performed for this entry.

## Relation to the Arsenal

Superintelligence 1 belongs in the foundation-model phase as a small reasoning research model. Read it beside [Gemma 3](../../projects/foundation-models/gemma-3.md) for small-model deployment and with [llama.cpp](../../projects/inference-engines/llama-cpp.md) or [Ollama](../../projects/inference-engines/ollama.md) for local serving. It is a study and reproducibility entry rather than a general assistant, and its main value is exposing the full training and RL pipeline for engineers who want to experiment with reasoning at small scale.

## Resources

- [GitHub repository](https://github.com/CyberTofue/Superintelligence-1)
- [Hugging Face model](https://huggingface.co/plasmova/Superintelligence-1)
- [GGUF weights](https://huggingface.co/plasmova/Superintelligence-1-GGUF)
- [v1.1.0 release](https://github.com/CyberTofue/Superintelligence-1/releases/tag/v1.1.0)
- [llama.cpp superintelligence branch](https://github.com/CyberTofue/llama.cpp/tree/superintelligence)

---
*Last reviewed: 2026-12-28 by @repo-maintainer — draft*
