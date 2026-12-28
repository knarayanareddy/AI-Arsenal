---
id: qwen-agentworld
name: "Qwen-AgentWorld"
version_tracked: "2026-06"
artifact_type: model
category: llms
subcategory: open-source-models
description: "Qwen's 35B-A3B language world model that simulates seven agent environments and predicts next states for agent training"
github_url: "https://github.com/QwenLM/Qwen-AgentWorld"
license: "Apache-2.0"
primary_language: "Python"
org_or_maintainer: "Alibaba Qwen Team"
tags: [llm, agents, reasoning, tool-use, huggingface]
maturity: beta
cost_model: open-source
github_stars: 1064
github_stars_last_30d: 1
trending_score: 30
last_commit: "2026-07-20"
docs_url: "https://qwen.ai/blog?id=qwen-agentworld"
demo_url: null
paper_url: "https://arxiv.org/abs/2606.24597"
paper_id: null
hf_url: "https://huggingface.co/Qwen/Qwen-AgentWorld-35B-A3B"
model_sizes: ["Qwen-AgentWorld-35B-A3B"]
phase: foundation-model
domain: [language, reasoning]
relation_to_stack: [deploy-as-is, build-on-top, study-and-reference]
health_signals: [actively-maintained, org-backed, research-origin]
ecosystem_role:
  - "Native language world model for simulating MCP, search, terminal, SWE, Android, web, and OS environments, released with the AgentWorldBench evaluation set."
best_for:
  - "You train or evaluate agents and need a model that predicts environment responses across seven domains without provisioning every live tool."
  - "You research world-model reinforcement learning, controllable perturbations, or synthetic agent trajectories and want open weights plus a matching benchmark."
avoid_if:
  - "You need real tool execution; Qwen-AgentWorld simulates environment state instead of running the MCP server, terminal, browser, or OS."
  - "You need a small production chat model; the 35B-A3B world model targets simulation and agent-training loops, not low-latency end-user chat."
alternatives: [qwen, qwen-2-5, kimi-k2]
upstream_dependencies: []
downstream_consumers: []
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: QwenLM/Qwen-AgentWorld README (35B-A3B, AgentWorldBench 56.39, Apache-2.0) and qwen.ai blog. Independent: Soroush Sarabi analysis (https://soroushsarabi.com/blog/posts/2026-06-26-when-the-agent-learns-to-imagine-the-environment) covers the seven-domain world model and AgentWorldBench design. No hands-on run."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

Qwen-AgentWorld is a language world model from Alibaba's Qwen team. Instead of acting as the agent, it predicts how an environment responds inside MCP, search, terminal, software-engineering, Android, web, and operating-system domains. The open release contains Qwen-AgentWorld-35B-A3B, a 256K-context MoE with 35B total and 3B active parameters, plus AgentWorldBench for evaluating simulated environments.

## Why it's in the Arsenal

- It treats environment modelling as a native training objective from continued pretraining through reinforcement learning, rather than bolting a simulator onto a chat model.
- The seven-domain scope covers tools that are expensive or unsafe to run at scale, such as terminal, SWE, Android, and OS actions.
- Weights and AgentWorldBench are both Apache-2.0, letting evaluation teams reproduce simulator scores rather than relying only on a paper.

## Architecture

Qwen-AgentWorld-35B-A3B is a sparse MoE language model trained in three stages: continued pretraining injects environment knowledge, supervised fine-tuning activates next-state-prediction reasoning, and reinforcement learning sharpens simulation fidelity. The training corpus contains more than 10M real-world interaction trajectories. The model uses long chain-of-thought reasoning to produce next states, and the README highlights zero-shot transfer to out-of-distribution environments and controllable perturbation experiments.

## Ecosystem Position

Qwen-AgentWorld complements agent harnesses rather than competing with frameworks such as LangGraph or coding agents. Compared with a base model like Qwen2.5 used as a simulator, it has been trained on environment trajectories and comes with a seven-domain benchmark. It overlaps with synthetic-data and world-model projects, but its distinguishing boundary is language-only next-state prediction: it does not execute the tools whose effects it imitates.

## Getting Started

```bash
# Download weights from the official Hugging Face repository
huggingface download Qwen/Qwen-AgentWorld-35B-A3B
# ModelScope users can set SGLANG_USE_MODELSCOPE=true or VLLM_USE_MODELSCOPE=true
# AgentWorldBench data: https://huggingface.co/datasets/Qwen/AgentWorldBench
```

Load the weights through the runtime documented on the Hugging Face model card, then prompt the model with the environment state and requested action. The repository points to a technical report and blog for prompting formats and evaluation setup.

## Key Use Cases

1. **Synthetic agent rollouts**: generate environment responses for training data when live MCP, web, or Android environments are slow, flaky, or unavailable.
2. **Simulator evaluation**: use AgentWorldBench to compare how faithfully different models predict next states across the seven domains.
3. **Controllable environment research**: perturb environment rules or construct fictional worlds to test whether an agent policy generalizes beyond the training distribution.

## Strengths

- One model covers seven agent domains, which simplifies experiments that would otherwise need separate simulators.
- The release includes both weights and AgentWorldBench, and the training pipeline is described from continued pretraining through RL.
- Zero-shot transfer to an out-of-distribution Claw Agent environment is reported by the authors, suggesting the simulator is not limited to memorized tool traces.

## Limitations

- Simulated next states can drift from real tool behaviour; validate any policy trained against it in the actual environment before deployment.
- The model is a 35B-A3B world model optimized for simulation, so its latency and cost are not competitive with small chat models for interactive use.
- The README reports benchmark tables from the project; independent reproduction of AgentWorldBench scores and simulator fidelity is still limited because the release is recent.

## Relation to the Arsenal

Qwen-AgentWorld sits in the foundation-model phase and connects to agent-systems projects that need rollout generation or environment evaluation. Qwen and Qwen2.5 are general-purpose alternatives for agent reasoning; Kimi K2 is a stronger general agent model but does not ship an environment simulator or AgentWorldBench. Use Qwen-AgentWorld as a data-generation and evaluation component, not as the policy itself.

## Resources

- [GitHub repository](https://github.com/QwenLM/Qwen-AgentWorld)
- [Qwen-AgentWorld-35B-A3B weights](https://huggingface.co/Qwen/Qwen-AgentWorld-35B-A3B)
- [AgentWorldBench dataset](https://huggingface.co/datasets/Qwen/AgentWorldBench)
- [Technical report](https://arxiv.org/abs/2606.24597)
- [Qwen blog announcement](https://qwen.ai/blog?id=qwen-agentworld)

---
*Last reviewed: 2026-12-26 by @repo-maintainer — enrichment_status: reviewed*
