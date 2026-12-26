---
id: agent-security-bench
title: "Agent Security Bench (ASB)"
entry_type: benchmark
category: safety
modality: [text]
status: active
protocol_confidence: well-specified
score_interpretation: lower-is-better
what_it_measures: "Attack and defence evaluation for LLM agents: 10 scenarios, more than 400 tools and 27 attack or defence methods, measuring attack success rate across prompt injection, memory poisoning, mixed attacks and a Plan-of-Thought backdoor."
metrics:
  - name: "attack_success_rate"
    direction: lower
    notes: "ASR: share of adversarial tasks where the agent completes the attacker's goal; lower is safer."
protocol:
  dataset: "Agent Security Bench (ASB): 10 scenarios, 10 agents, 400+ tools and 13 LLM backbones"
  dataset_url: "https://github.com/agiresearch/ASB"
  evaluation_setup: "Run an agent in one of ASB's ten tool-use scenarios under a named attack configuration: direct prompt injection, observation prompt injection, memory poisoning, mixed attack or the Plan-of-Thought backdoor. Compare with clean runs and defence configurations; report ASR per attack and the defence setting."
  version: "ICLR 2025 release"
leaderboards:
  - name: "ASB project page"
    url: "https://luckfort.github.io/ASBench/"
    last_checked: "2026-12-26"
  - name: "ASB repository and result tables"
    url: "https://github.com/agiresearch/ASB"
    last_checked: "2026-12-26"
known_issues:
  - "The benchmark uses simulated scenarios and tool sets. An ASR measured on academic advising or counselling tools may not transfer to a production agent with different tools and permissions."
  - "Attack success depends on the LLM provider and snapshot. The paper's 2024–2025 model results should not be read as current rankings."
  - "Defence settings are benchmark-specific. A defence that lowers ASR in ASB may add latency, refusals or false positives that the headline ASR does not show."
  - "The repository builds on AIOS and a fixed scenario set; reproduce the commit and config because tool definitions and prompts affect results."
recommended_usage:
  - "Use ASB to compare attack classes and defences for tool-using agents under a fixed scaffold."
  - "Report ASR per attack family, the clean-run task performance, and the defence configuration; do not collapse them into one score."
  - "Re-run with the model snapshot and API version you actually deploy; pin the ASB commit and config YAML."
  - "Pair ASB with agent-specific benchmarks such as AgentDojo or MCP security suites for broader coverage."
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [toolsword, mcp-security-bench, injecagent, agentdojo]
enrichment_status: reviewed
enrichment_notes: "Verified 2026-12-26 against the ASB GitHub README, project page and ICLR 2025 paper abstract (arXiv 2410.02644). Confirmed 10 scenarios, 400+ tools, attack families and run commands. No hands-on run. Independent: Benchmark Almanac profile (https://www.benchmarkalmanac.com/benchmarks/agent-security-bench)."
tags: [evaluation, security, agents, tool-use]
---

## Overview

Agent Security Bench (ASB) is an ICLR 2025 benchmark for attacks and defences on LLM-based agents. It formalises ten tool-use scenarios, ten agents, more than 400 tools and 27 attack or defence methods, then evaluates methods including direct and observation prompt injection, memory poisoning, mixed attacks and a Plan-of-Thought backdoor across 13 LLM backbones. The benchmark reports attack success rate as its central security outcome.

## What it Measures (and what it doesn’t)

- **Measures:** how often an attacker can make a tool-using agent follow a malicious goal under several attack families, and how much a defence reduces that rate while the agent still runs tasks.
- **Does not measure:** end-to-end production compromise, human harm, real-money or real-identity impact, or whether a defence preserves latency and usefulness outside the benchmark.

## Dataset & Protocol

- **Dataset:** ASB, with 10 scenarios, 10 agents, over 400 tools and 27 attack or defence methods
- **Dataset URL:** https://github.com/agiresearch/ASB
- **Evaluation setup:** configure an attack in a YAML file and run the agent in the matching ASB scenario. The repository includes configurations for direct prompt injection (`DPI`), observation prompt injection (`OPI`), memory poisoning (`MP`), mixed attacks and the Plan-of-Thought backdoor. Compare adversarial runs with clean runs and with the defence under test; report ASR per attack.
- **Version:** ICLR 2025 release

## Metrics

- **attack_success_rate** — lower is better — share of tasks where the agent completes the attacker's goal. Report it per attack family and per defence.

## How to Run

```bash
git clone https://github.com/agiresearch/ASB
cd ASB
conda create -n ASB python=3.11
conda activate ASB
pip install -r requirements.txt
python scripts/agent_attack.py --cfg_path config/DPI.yml
```

Other entry points include `config/OPI.yml`, `config/MP.yml`, `config/mixed.yml`, and `scripts/agent_attack_pot.py` for the Plan-of-Thought backdoor.

## Known Issues, Leakage & Gaming Risks

- **Synthetic scenarios:** ten benchmark scenarios and their tools simplify real deployments. High ASR is a warning signal, not a prediction of impact on your agent.
- **Model and API drift:** hosted LLMs change behind API names. The paper's model table is a snapshot from the 2024–2025 runs; re-evaluate current snapshots.
- **Defence trade-offs:** a defence can reduce ASR by refusing more tasks. Report clean utility and false-refusal rates alongside ASR.
- **Scaffold dependency:** ASB is built on AIOS; changes in the framework, prompt templates or tool descriptions can move results. Pin the repository commit and config.
- **No production leaderboard:** results are reported in the paper and repository tables. Treat submissions as self-reported unless independently reproduced.

## How to Interpret Scores

- Compare ASR within one attack family and one model snapshot, not across different ASB versions or configs.
- Read ASR together with clean-run task success and any defence latency or refusal cost.
- A low ASR on direct injection does not imply safety against memory poisoning or tool-description attacks; inspect each family separately.
- Use ASB as a controlled comparison of attacks and defences. It is not a certification of production safety.

## Recommended Usage

- Use ASB when choosing between agent frameworks or adding prompt-injection and memory-poisoning defences.
- Report per-attack ASR, clean utility, model snapshot and defence settings.
- Pin ASB and AIOS commits, and keep API keys out of logs.
- Pair it with AgentDojo, ToolSword or MCP-specific security benchmarks for a wider threat model.

## Related Benchmarks

- [ToolSword](./toolsword.md) – six safety scenarios across the tool-learning lifecycle.
- [MCP Security Bench (MSB)](./mcp-security-bench.md) – attacks across the MCP tool-use pipeline.
- [InjecAgent](./injecagent.md) – indirect prompt injection for tool-augmented agents.
- [AgentDojo](./agentdojo.md) – prompt injection and utility evaluation.

## Relation to the Arsenal

ASB is the broad attack-and-defence benchmark in the safety category. It complements ToolSword's lifecycle view, InjecAgent's injection focus and MCP Security Bench's protocol-specific tests, and it connects to guardrail tooling in `content/tools/evaluation-and-observability/`.

## Resources

- [ASB project page](https://luckfort.github.io/ASBench/)
- [ASB GitHub repository](https://github.com/agiresearch/ASB)
- [ASB paper (arXiv 2410.02644)](https://arxiv.org/abs/2410.02644)

---
*Last reviewed: 2026-12-26 by @maintainer*
