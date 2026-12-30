---
id: hydra-1-flash
name: "Hydra 1 Flash"
version_tracked: "2026-12"
artifact_type: model
category: llms
subcategory: open-source-models
description: "Perplexity's 321B MoE research model post-trained with asynchronous multi-agent reinforcement learning for web research"
github_url: "https://github.com/perplexityai/hydra"
license: "MIT"
primary_language: "Rust"
org_or_maintainer: "Perplexity AI"
tags: [llm, agents, reasoning, research, self-hosted]
maturity: experimental
cost_model: open-source
github_stars: 150
trending_score: 0
last_commit: "2026-12-27"
docs_url: "https://github.com/perplexityai/hydra/blob/main/docs/GUIDE.md"
demo_url: null
paper_url: "https://arxiv.org/abs/2612.35149"
paper_id: null
hf_url: "https://huggingface.co/perplexity-ai/hydra-1-flash"
model_sizes: ["Hydra 1 Flash (321B total, 8 of 288 experts active)"]
supports_quantization: true
supported_formats: ["Safetensors", "FP8-GPTQ"]
api_compatible: "openai"
phase: foundation-model
domain: [language, reasoning]
relation_to_stack: [deploy-as-is, study-and-reference, build-on-top]
health_signals: [actively-maintained, org-backed, research-origin]
ecosystem_role:
  - "An open-weight research model and Rust harness for multi-agent web research, trained with asynchronous reinforcement learning on top of GLM-5.3-Flash."
best_for:
  - "You are researching multi-agent reinforcement learning or peer-based web research and want open FP8 weights, a technical report, and the Rust harness that runs peers."
  - "You need an open-weight research model that can coordinate several peers over a shared message board and a JavaScript code sandbox for search and analysis tasks."
  - "You want to compare single-agent and multi-agent scaling on web research workloads under a common harness rather than only reading benchmark tables."
avoid_if:
  - "You need a small model for a laptop or a low-cost API replacement; Hydra 1 Flash is a 321B MoE checkpoint that needs FP8-capable serving hardware."
  - "You expect a general chat assistant: the release is tuned for research agents and its harness exposes shell and code execution that must be sandboxed by the operator."
  - "You need a stable production contract; the repository and technical report describe a research system with evolving RL and harness components."
upstream_dependencies: []
downstream_consumers: []
alternatives: [kimi-k3, qwen4, glm-5]
integrates_with: [vllm, sglang]
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: repo README and metadata (150 stars; created 2026-12-16; pushed 2026-12-27; Apache-2.0 code; Rust), Hugging Face model card (321B; MIT weights; 388 likes; created 2026-12-15; arXiv:2612.35149). Vals AI results are as reported on the card. No hands-on run."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

Hydra 1 Flash is Perplexity's 321B-parameter mixture-of-experts research model, released with open weights on 2026-12-16 and trained from GLM-5.3-Flash with large-scale asynchronous reinforcement learning. The model targets single-agent and multi-agent web research: peers share the same policy weights, run web searches and code in a JavaScript sandbox, and coordinate asynchronously over a shared message board. The open Rust harness is published in the `perplexityai/hydra` repository, and the accompanying technical report is arXiv:2612.35149.

## Why it's in the Arsenal

Hydra 1 Flash adds a reproducible example of pure-RL post-training for a research agent at open-weight scale. Most catalog agent entries describe orchestration frameworks or harnesses; this release pairs a model with the training method, the peer harness, and a benchmark discussion that separates single-agent gains from team-scaling gains. Its Rust CLI, JavaScript Code Mode, and OpenAI-compatible Chat Completions interface make the model testable by engineers who want to study multi-agent coordination or evaluate peer-based web research without building a harness from scratch.

## Architecture

The checkpoint starts from GLM-5.3-Flash, a 321B-parameter MoE with 288 experts per layer and eight active between tokens, and is post-trained in a merged FP8-GPTQ format. The RL stage uses rank-32 LoRA adapters, CISPO with top-k score centering, mixed-effort training, and shaping terms for critical-path latency and tool cost; no supervision is applied to inter-agent messages. Perplexity reports about 212B trained tokens across 12,000 sandboxes on 1,000 NVIDIA GB300 GPUs over roughly five days. The companion `hydra` repository is a Rust research harness and CLI that provides JavaScript Code Mode, a shared message board, and an OpenAI-compatible chat client; `hydra chat` launches interactive peers, and local FP8 weights can be served through vLLM or SGLang.

## Ecosystem Position

Hydra 1 Flash overlaps with open-weight reasoning and agent models such as [Kimi K3](../../projects/foundation-models/kimi-k3.md), [Qwen4](../../projects/foundation-models/qwen4.md), and the broader [GLM-5](../../projects/foundation-models/glm-5.md) family from which its base model is derived. Its distinction is the multi-agent research harness and the RL training method, not a new architecture or a cheaper small-model alternative. It works alongside inference engines such as [vLLM](../../projects/inference-engines/vllm.md) and [SGLang](../../projects/inference-engines/sglang.md); compared with single-agent search models, the peer scaling results are the claim that needs independent validation. It is not a replacement for a general assistant or a production customer-support model.

## Getting Started

Install the Rust harness from the repository and start an interactive multi-peer session against the hosted model ID:

```bash
cargo install --locked --git https://github.com/perplexityai/hydra.git hydra-harness
hydra chat --model perplexity/hydra-1-flash --peers 4 --allow-shell
```

To run open weights yourself, serve the FP8-GPTQ checkpoint with an OpenAI-compatible engine such as vLLM or SGLang and point the Hydra CLI at that endpoint. Review the guide before enabling shell or code execution: the harness can run generated code, so give it an isolated environment and the smallest tool permissions the task needs.

## Key Use Cases

1. **Multi-agent research experiments**: run one to four or more peers on a shared research task and log message-board coordination, latency, and token cost.
2. **RL post-training study**: inspect the technical report and harness to reproduce or extend asynchronous RL with effort budgets and tool-cost shaping.
3. **Web research evaluation**: compare single-agent and peer-based runs on research tasks before scaling a production deployment.
4. **Harness integration**: use the Rust CLI and JavaScript code mode as a testbed for connecting an open-weight research model to search and code tools.

## Strengths

- Open MIT weights and an Apache-2.0 Rust harness with a technical report make the system more inspectable than a hosted research model.
- The model card documents the full post-training recipe and reports peer-scaling results alongside single-agent gains.
- Model card cites independent Vals AI evaluations on Legal Research Bench v2 and Finance Agent v2.1, giving a third-party comparison point beyond vendor benchmarks.
- The harness supports peer count changes and an OpenAI-compatible interface, which reduces integration work for testing.
- The release explicitly includes an asynchronous message board and a shared code sandbox, matching the coordination pattern the model was trained for.

## Limitations

Hydra 1 Flash is a 321B MoE in FP8-GPTQ, so self-hosting requires substantial GPU memory and serving expertise. The model and harness are research artifacts; Perplexity describes the RL stack and harness as a research system, and the README does not present a production SLA. The WANDR and scaling numbers are reported by Perplexity, while the Vals AI Legal Research and Finance Agent results are third-party evaluations quoted on the model card rather than reproduced here. Peer-based runs add latency, token cost, and coordination failure modes, and enabling `--allow-shell` or JavaScript execution requires sandboxing and audit logging. No hands-on run was performed for this entry, and an independent reproduction of the full RL recipe was not identified as of 2026-12-28.

## Relation to the Arsenal

Hydra 1 Flash sits in the foundation-model phase as an open-weight research model with a first-party agent harness. Read it alongside [Kimi K3](../../projects/foundation-models/kimi-k3.md) and [Qwen4](../../projects/foundation-models/qwen4.md) when comparing large open models, and alongside [vLLM](../../projects/inference-engines/vllm.md) and [SGLang](../../projects/inference-engines/sglang.md) for serving. Teams working on agent coordination or tool-use evaluation can use the harness and report as a reference design; teams needing a general chat model should keep this as a specialized research option rather than a default.

## Resources

- [GitHub harness](https://github.com/perplexityai/hydra)
- [Model card](https://huggingface.co/perplexity-ai/hydra-1-flash)
- [Technical report (arXiv:2612.35149)](https://arxiv.org/abs/2612.35149)
- [Harness guide](https://github.com/perplexityai/hydra/blob/main/docs/GUIDE.md)
- [Model weights](https://huggingface.co/perplexity-ai/hydra-1-flash)

---
*Last reviewed: 2026-12-28 by @repo-maintainer — draft*
