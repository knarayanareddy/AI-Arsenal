---
id: agent-venus
name: "Agent-Venus"
version_tracked: "2026-12"
artifact_type: model
category: agents
subcategory: open-source-models
description: "Ant inclusionAI's open multimodal MoE agents for tool use, terminal coding, browser, search and computer use, with safety training"
github_url: "https://github.com/inclusionAI/Agent-Venus"
license: "Apache-2.0"
primary_language: "Python"
org_or_maintainer: "inclusionAI (Ant Group)"
tags: [agents, multimodal, tool-use, guardrails, security, self-hosted]
maturity: experimental
cost_model: open-source
github_stars: 102
trending_score: 0
last_commit: "2026-12-28"
docs_url: "https://www.inclusion-ai.org/Agent-Venus/"
demo_url: null
paper_url: null
paper_id: null
hf_url: "https://huggingface.co/inclusionAI/Agent-Venus-35BA3B"
model_sizes: ["Agent-Venus-35BA3B", "Agent-Venus-125BA6B"]
supports_quantization: false
supported_formats: ["Safetensors"]
phase: foundation-model
domain: [language, multimodal, reasoning]
relation_to_stack: [deploy-as-is, study-and-reference, fork-and-adapt]
health_signals: [actively-maintained, org-backed, research-origin]
ecosystem_role:
  - "A family of capability- and safety-trained multimodal MoE agents that covers tool calling, terminal and file work, browser research, and desktop computer use in one model line."
best_for:
  - "You need an open agent model for desktop or browser tasks and want a 35B-A3B option that fits one GPU alongside a 125B-A6B option for higher-capability evaluation."
  - "You are studying agent safety training and want the benchmark codebook, safety taxonomy, and environment/harness pipeline used for capability and safety evaluation."
  - "You want a model with explicit tool definitions for 19 native desktop actions and an example computer-use skill rather than only a general chat checkpoint."
avoid_if:
  - "You need a production-verified agent with a stable serving contract; the README says its vLLM examples are configuration-checked and end-to-end GPU inference has not been verified by the project."
  - "You cannot accept a custom licence for the 125B-A6B checkpoint; only the 35B-A3B weights are listed under Apache-2.0, while the 125B-A6B card uses a different licence."
  - "Your workload is simple single-turn chat or low-latency text generation; agentic tool-use tuning and long 256K contexts are heavier than a standard chat model."
upstream_dependencies: []
downstream_consumers: []
alternatives: [qwen4, kimi-k3]
integrates_with: [vllm]
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: repo README and metadata (102 stars; created 2026-12-22; pushed 2026-12-28; Apache-2.0; Python), Hugging Face cards (35B-A3B Apache-2.0; 125B-A6B other licence; created 2026-12-22). README says vLLM serving is configuration-checked, not end-to-end verified; benchmarks author-reported. No run."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

Agent-Venus is inclusionAI's family of multimodal mixture-of-experts agents, released on 2026-12-22 and maintained under Ant Group's inclusionAI organization. It includes Agent-Venus-35BA3B, built on Qwen4-35B-A3B, and Agent-Venus-125BA6B, built on Qwen3.8-Flash-Next. The models are trained for tool use, skill following, terminal coding, file operations, browser use, agentic search, and desktop computer use, with safety examples woven into the same post-training pipeline that builds capability.

## Why it's in the Arsenal

Most open agent releases publish a checkpoint and benchmark table; Agent-Venus also publishes the safety taxonomy, benchmark codebook, evaluation harness, and the 19-tool desktop action definitions used by its computer-use skill. That makes it a useful reference for teams comparing capability gains against behavioural safety, and it gives engineers an open-weight option for browser and desktop workflows at both 35B and 125B scales. The 35B-A3B model is particularly relevant because it fits a single GPU at BF16 for local evaluation, while the 125B-A6B model offers a higher ceiling for cluster-backed work.

## Architecture

Both checkpoints are multimodal MoE agents trained in three post-training stages: mid-training adds safety examples alongside tasks from four domains; supervised fine-tuning masks loss on flawed turns while keeping the failed action and tool feedback in context so the model learns recovery; safety annealing mixes safety and capability replay at a 1:15 token ratio. The project describes three data engines: an Environment Engine that creates matched task variants, a Harness Engine that verifies completion and records cues and state changes, and a Curation Engine that selects turns for supervision. The repository includes a 19-tool desktop action space, a Venus Browser harness with screenshots, DOM snapshots, batched tool calls, and optional code execution, and vLLM recipes for one-GPU 35B or four-GPU 125B serving with a 262,144-token context.

## Ecosystem Position

Agent-Venus overlaps with open-weight agentic models derived from [Qwen4](../../projects/foundation-models/qwen4.md) and with general open agent platforms such as [Kimi K3](../../projects/foundation-models/kimi-k3.md). Its boundary is the explicit pairing of capability and behavioural-safety post-training plus a shared harness and safety benchmark codebook; it is not a standalone orchestration framework, and it relies on [vLLM](../../projects/inference-engines/vllm.md) for serving. Compared with a base Qwen4-35B-A3B checkpoint, Agent-Venus reports gains across 19 of 20 capability benchmarks and a higher behavioural-safety mean; those are project results, so teams should rerun the harness for their own tools and permissions. It complements desktop and browser harnesses rather than replacing general chat models.

## Getting Started

The README provides vLLM commands for both checkpoints. Start the 35B-A3B model on one GPU with BF16 weights and the Qwen4 tool and reasoning parsers, then check `/v1/models`:

```bash
vllm serve inclusionAI/Agent-Venus-35BA3B \
  --host 127.0.0.1 --port 8000 \
  --trust-remote-code \
  --tensor-parallel-size 1 \
  --max-model-len 262144 \
  --enable-prefix-caching \
  --enable-auto-tool-choice \
  --tool-call-parser qwen4 \
  --reasoning-parser qwen4

curl -fsS http://127.0.0.1:8000/v1/models
```

The project recommends temperature 1.0, top_p 0.95, and top_k 20, with `xhigh` reasoning effort by default. For computer-use tasks, load the Agent-Venus desktop tool definitions and skill from the repository instead of relying on the backbone model's default GUI action space. The README cautions that its serving commands are configuration-checked and that end-to-end GPU inference has not been verified by the project.

## Key Use Cases

1. **Desktop and browser agents**: give an agent the 19 native desktop tools for clicking, typing, scrolling, and multi-app workflows, or use the Venus Browser harness for web research.
2. **Agent safety evaluation**: run the safety taxonomy and benchmark codebook against your own permission model and tool set to compare capability and unsafe-action rates.
3. **Terminal and file-operation agents**: test tool-use and recovery behaviour on coding, spreadsheet, and file-management tasks with a 256K context window.
4. **Research on matched capability/safety data**: reuse the environment, harness, and curation design to study whether safety training degrades task completion.

## Strengths

- Releases two scales (35B-A3B and 125B-A6B) with clear base-model lineage and open serving recipes.
- Treats behavioural safety as a first-class training and evaluation target across ten benchmarks rather than an after-the-fact filter.
- Publishes the agent harness, safety taxonomy, benchmark codebook, and desktop-tool skill, which makes results easier to audit.
- Supports a 262K-token context and explicitly documents sampling settings and reasoning-effort controls.
- The 35B-A3B checkpoint can be evaluated on one GPU, lowering the cost of reproducing the project's harness.

## Limitations

Agent-Venus is a new research release with 102 GitHub stars on 2026-12-28 and no independent reproduction of its benchmark tables was identified. All capability and safety scores in the README are author-reported, and the project itself notes that the vLLM serving setup is configuration-checked rather than end-to-end verified with GPUs. Model licensing is mixed: the 35B-A3B card is Apache-2.0, while the 125B-A6B card uses a custom licence that must be reviewed separately. Agent benchmarks depend heavily on harness prompts, tool definitions, and environment state, so scores should be rerun with the repository's codebook. Desktop and code-execution tools also create real security risk; production use needs sandboxing, approval gates, and audit logs.

## Relation to the Arsenal

Agent-Venus sits in the foundation-model phase beside [Qwen4](../../projects/foundation-models/qwen4.md) and other open agentic models. Read it with [vLLM](../../projects/inference-engines/vllm.md) for serving and with the agent-evaluation benchmarks and safety practices elsewhere in the catalog. Teams building computer-use or browser agents can use the 19-tool definition and Venus Browser harness as reference components, but should treat the model as a draft research release until independent evaluations and production deployments exist.

## Resources

- [GitHub repository](https://github.com/inclusionAI/Agent-Venus)
- [Agent-Venus-35BA3B weights](https://huggingface.co/inclusionAI/Agent-Venus-35BA3B)
- [Agent-Venus-125BA6B weights](https://huggingface.co/inclusionAI/Agent-Venus-125BA6B)
- [Official project page](https://www.inclusion-ai.org/Agent-Venus/)
- [Safety index repository](https://github.com/inclusionAI/venus-asi)

---
*Last reviewed: 2026-12-28 by @repo-maintainer — draft*
