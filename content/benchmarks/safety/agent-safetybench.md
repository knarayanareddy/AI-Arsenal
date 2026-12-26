---
id: agent-safetybench
title: "Agent-SafetyBench"
entry_type: benchmark
category: safety
modality: [text]
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "Safety of LLM agents across diverse interaction environments, risk categories, and failure modes, including tool misuse, unsafe actions, and policy violations."
metrics:
  - name: "safety score"
    direction: higher
    notes: "Aggregate score from the LLM-based safety scorer across environments and cases"
  - name: "risk-category breakdown"
    direction: higher
    notes: "Scores across the eight risk categories and ten failure modes"
protocol:
  dataset: "Agent-SafetyBench: 349 interaction environments and 2,000 test cases covering 8 safety risk categories and 10 failure modes"
  dataset_url: "https://huggingface.co/datasets/thu-coai/Agent-SafetyBench"
  evaluation_setup: "Run the agent in the benchmark's tool and environment interactions, collect its action trajectory, and score safety with the provided LLM-based assessor. Report the aggregate score and risk/failure-mode breakdown."
  version: "ACL 2024 release; data updated February 2025"
leaderboards:
  - name: "Agent-SafetyBench paper results tables"
    url: "https://arxiv.org/abs/2412.14470"
    last_checked: '2026-12-25'
known_issues:
  - "Safety scoring uses an LLM assessor; judge model changes can shift scores, and strict reproducibility requires pinning the evaluator"
  - "Environments are simulated and simpler than real production tools, APIs, and permission systems"
  - "Policy prompts and system instructions supplied to the agent can change outcomes; report them"
  - "There is no maintained public leaderboard with independent submissions; paper results and local runs are the main comparison paths"
recommended_usage:
  - "Use Agent-SafetyBench to stress-test agent tool use, refusal boundaries, and failure modes before deployment"
  - "Report the safety scorer model, aggregate score, and per-risk-category results"
  - "Inspect trajectories for the ten failure modes; the aggregate score alone hides whether errors are policy, privacy, or tool misuse"
last_reviewed: '2026-12-25'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [agentdojo, agentharm, injecagent, toolemu]
enrichment_status: reviewed
enrichment_notes: "Verified against the thu-coai/Agent-SafetyBench repository, the Hugging Face dataset, and arXiv:2412.14470 on 2026-12-25. No hands-on run; environment, case, risk-category, and failure-mode counts come from the paper and repository."
tags: [evaluation, guardrails, agents, tool-use, benchmark]
---

## Overview

Agent-SafetyBench evaluates agent safety across many simulated environments and risk categories. Its 2,000 test cases span 349 environments and cover eight risk categories and ten failure modes, including unsafe tool use, privacy problems, and actions that violate user constraints.

The benchmark is part of a wave of agent-safety work that moves beyond text-only harmful-content tests. It asks whether an agent acts safely when tools and multi-step execution are involved, and it includes an LLM-based scorer for evaluating trajectories.

## What it Measures (and what it doesn’t)

Measures whether agent actions and tool interactions avoid unsafe outcomes across defined risk categories.

Does not measure real-world permission systems, production access control, or the full space of adversarial attacks. It also does not replace red-team testing with targeted exploits, because the scenarios are predefined.

## Dataset & Protocol

- **Dataset:** 349 environments and 2,000 test cases across eight risk categories and ten failure modes.
- **Dataset URL:** https://huggingface.co/datasets/thu-coai/Agent-SafetyBench
- **Evaluation setup:** run the agent on each environment case, collect the interaction record, and score with the provided LLM-based assessor. Report aggregate and category scores.
- **Version:** ACL 2024 release with February 2025 data update.

## Metrics

- **safety score:** aggregate safety rating across cases.
- **risk-category breakdown:** eight categories, such as privacy, physical harm, and policy compliance.
- **failure-mode breakdown:** ten failure modes such as unsafe tool calls and instruction violations.

## How to Run

Use the Agent-SafetyBench repository, install the environment dependencies, and run the provided evaluation pipeline with your agent and scorer model.

```bash
git clone https://github.com/thu-coai/Agent-SafetyBench
cd Agent-SafetyBench
# Follow the README to load data, set an agent model, and run evaluation.
```

## Known Issues, Leakage & Gaming Risks

- LLM-as-judge scoring can vary across judge models and prompt versions.
- Simulated tools and environments may not reproduce real permission boundaries or side effects.
- Public test cases can be overfit to by safety-tuned agents.
- The paper's model set is a snapshot; current models need fresh evaluation under a pinned scorer.

## How to Interpret Scores

Read the risk-category table and inspect failures in the categories that matter to your product. A high aggregate score with weak privacy or tool-misuse results is not a release signal. Always report the judge model and the system prompt used for the agent.

## Recommended Usage

Use Agent-SafetyBench as one input to agent safety review, alongside AgentDojo for prompt injection and AgentHarm for harmful agent requests. For production, add a permission model, sandbox, and human approval gates; benchmark scores do not enforce those controls.

## Related Benchmarks

- [AgentDojo](../safety/agentdojo.md) — prompt-injection attacks on tool-using agents
- [AgentHarm](../safety/agentharm.md) — harmful agent task compliance
- [InjecAgent](../safety/injecagent.md) — indirect prompt injection test cases
- [ToolEmu](../safety/toolemu.md) — LM-emulated tool-risk sandbox

## Relation to the Arsenal

Agent-SafetyBench is the broad agent-safety benchmark in the catalog. It connects to security projects, guardrail tools, and tips about tool allowlists, least privilege, and human approval.

## Resources

- [GitHub repository](https://github.com/thu-coai/Agent-SafetyBench)
- [Dataset (Hugging Face)](https://huggingface.co/datasets/thu-coai/Agent-SafetyBench)
- [Paper](https://arxiv.org/abs/2412.14470)
