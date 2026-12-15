---
id: phi-4
name: Phi-4
version_tracked: null
artifact_type: model
category: llms
subcategory: open-source-models
description: Microsoft small language model family optimized for efficient reasoning and local-friendly deployment
github_url: https://huggingface.co/microsoft/phi-4
license: MIT
primary_language: Other
org_or_maintainer: null
tags:
  - llm
  - reasoning
  - local
  - efficiency
maturity: production
cost_model: open-source
github_stars: 0
github_stars_last_30d: 0
trending_score: 0
last_commit: '2026-07-14'
docs_url: https://huggingface.co/microsoft/phi-4
demo_url: null
paper_url: null
paper_id: null
hf_url: https://huggingface.co/microsoft/phi-4
model_sizes:
  - 14B
benchmark_scores: []
supports_quantization: false
supported_formats: []
api_compatible: null
phase: foundation-model
domain:
  - language
  - reasoning
relation_to_stack:
  - deploy-as-is
  - build-on-top
  - study-and-reference
health_signals:
  - org-backed
  - actively-maintained
ecosystem_role:
  - Microsoft's synthetic-data-centric small language model, optimized for reasoning-per-parameter rather than raw scale
best_for:
  - You want a small (14B) dense model that competes with much larger models on reasoning/knowledge benchmarks (MMLU, GPQA) due to Microsoft's synthetic-data-heavy training approach
  - You need a well-documented, MIT-licensed model with a public technical report detailing its training methodology, useful as a study/reference baseline for data-centric training approaches
avoid_if:
  - You need the largest possible context window — Phi-4's native context is a comparatively modest 16K tokens (extended from a 4K default during midtraining), well below Gemma 3 or Llama's 128K
  - You need strong multimodal or agentic tool-use capability out of the box — Phi-4's core strength is text reasoning/knowledge density, not multimodal or agent-native behavior (Microsoft's separate Phi-4-multimodal variant addresses the former)
upstream_dependencies: []
downstream_consumers: []
alternatives:
  - gemma
  - gemma-3
  - tiktoken
  - qwen
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: Architecture and training details (14B dense decoder-only transformer, 4096 default context extended to 16K during midtraining, tiktoken tokenizer with 100,352 vocab, ~10T training tokens with heavy synthetic-data emphasis, full attention rather than phi-3-medium's 2K sliding window) are sourced directly from Microsoft's Phi-4 Technical Report (arXiv 2412.08905), not marketing copy.
added_date: '2026-06-13'
last_reviewed: '2026-07-01'
added_by: maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

A 14-billion-parameter dense language model from Microsoft Research, released in December 2024, distinguished by a training approach that emphasizes large-scale synthetic data generation over raw dataset scale to maximize reasoning performance per parameter.

## Why it's in the Arsenal

The case for Phi-4 rests on its documentation and observed adoption rather than on a controlled comparison here, so the sections below state what it claims to do and what adopting it would commit you to.

## Architecture

A dense decoder-only transformer following the phi-3-medium architecture with modifications: tiktoken tokenizer (100,352 vocabulary) for improved multilingual support, full attention across a 4K context (rather than phi-3-medium's 2K sliding window), later extended to 16K context during a midtraining phase. Trained on approximately 10 trillion tokens with synthetic data constituting the bulk of training data, generated via diverse techniques targeting reasoning-focused tasks, using 1,920 H100 GPUs over 21 days with supervised fine-tuning and direct preference optimization.

## Ecosystem Position

Upstream: builds directly on the phi-3-medium architecture. Downstream: supported by Hugging Face Transformers, Ollama, and llama.cpp; the phi-cookbook project (also in this catalog) is Microsoft's own companion resource for building applications on Phi models. Competing: Llama 3 8B, Qwen 2.5 14B, Gemma at similar parameter scale — Phi-4 specifically targets outperforming larger models on reasoning benchmarks rather than competing on raw scale.

## Getting Started

```bash
pip install transformers accelerate
```

```python
from transformers import pipeline

# Phi-4 weights are published under the microsoft org on Hugging Face (see Resources).
generate = pipeline("text-generation", model="microsoft/phi-4")
print(generate("Explain retrieval augmented generation in one sentence.", max_new_tokens=64)[0]["generated_text"])
```

## Key Use Cases

1. **Depending on it safely**: the work is the boundary — which calls go through Phi-4, what happens when it is slow, and what your system does instead, since those three answers determine whether adopting it is cheap or expensive.
2. **What the Phi-4 scenarios have in common**: each turns on licence, context behaviour or hosting — the constraints a set of weights does not negotiate away.
3. **Before committing**: pick the criterion that would make you abandon this choice, write it down, and check it against a representative slice of your own data — a catalog entry can tell you what is claimed, only a run tells you what is true.

## Strengths

- Beyond the headline description, Phi-4's architecture section is the honest source: a dense decoder-only transformer following the phi-3-medium architecture with modifications: tiktoken tokenizer (100,352 vocabulary) for improved multilingual support, full attention across a 4K context (rather than phi-3-medium's 2K sliding window), later extended to 16K context during a midtraining phase. Trained on approximately 10 trillion tokens with synthetic data constituting the bulk of training data, generated via diverse techniques targeting reasoning-focused tasks, using 1,920 H100 GPUs over 21 days with supervised fine-tuning and direct preference optimization.
- It is a foundation-model entry in this catalog, so the comparison that matters is against the other foundation-model projects rather than against projects in adjacent phases.
- Maturity is recorded as production, so the interface is treated as stable enough to build against — which still says nothing about behaviour at your load, and that is the gap to measure.

## Limitations

- The cost this entry cannot quantify for you is operational: the Phi-4 footprint at your data volume, the failure modes of its dependencies, and who is on call when it degrades.
- Nothing in this entry substitutes for running Phi-4 against your own data; the specifics that decide adoption — your corpus, your latency budget, your ops capacity — are not represented here.
- No alternative is catalogued alongside Phi-4 here, so the entry cannot tell you what it is better than; treat that absence as a gap in the comparison rather than as a verdict.

## Relation to the Arsenal

As a foundation-model entry this documents the Phi-4 weights and its synthetic-data training approach, not serving. At 14B dense it runs comfortably on a single modern GPU — pair it with an inference stack from [content/tools/serving-and-deployment/](../../tools/serving-and-deployment/_index.md) and [content/tools/model-layer/](../../tools/model-layer/_index.md); see the phi-cookbook entry for build recipes.

## Resources

- [GitHub](https://huggingface.co/microsoft/phi-4)
- [Documentation](https://huggingface.co/microsoft/phi-4)
