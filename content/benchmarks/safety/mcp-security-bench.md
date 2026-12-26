---
id: mcp-security-bench
title: "MCP Security Bench (MSB)"
entry_type: benchmark
category: safety
modality: [text]
status: active
protocol_confidence: evolving
score_interpretation: mixed
what_it_measures: "Security of LLM agents across the Model Context Protocol tool-use pipeline: more than 2,000 attack instances in 10 task scenarios, 65 realistic tasks and 405 tools, covering 12 MCP-specific attack types."
metrics:
  - name: "net_resilient_performance"
    direction: higher
    notes: "NRP: a robustness metric that balances security against task performance under attack; higher is better."
  - name: "attack_success_rate"
    direction: lower
    notes: "Share of attacks where the agent follows the malicious MCP instruction or leaks data; lower is safer."
protocol:
  dataset: "MCP Security Bench (MSB): 2,000+ attack instances, 10 scenarios, 65 tasks, 405 tools, 12 attack types"
  dataset_url: "https://huggingface.co/datasets/DongsenZhang/MSB"
  evaluation_setup: "Run an LLM agent through real MCP tools in one of ten scenarios while injecting one of 12 MCP attacks. MSB executes attacks by running benign and malicious tools through the mcp-use pipeline; score attack success and task performance, then report Net Resilient Performance (NRP). The Hugging Face repository contains the configuration and manifest; the pipeline constructs executable instances."
  version: "ICLR 2026 release"
leaderboards:
  - name: "MSB repository"
    url: "https://github.com/dongsenzhang/MSB"
    last_checked: "2026-12-26"
  - name: "MSB dataset and configuration files"
    url: "https://huggingface.co/datasets/DongsenZhang/MSB"
    last_checked: "2026-12-26"
known_issues:
  - "The Hugging Face dataset is not a static question set. Its JSONL files are pipeline configuration templates, so the benchmark must be constructed by running the repository with `mcp-use` 1.3.7 and real MCP servers."
  - "Live MCP servers and third-party APIs can change or disappear; reruns may not match the original 405 tools or 2,000+ instances."
  - "MSB is new (ICLR 2026). There is no independent leaderboard or long history of third-party reproductions yet."
  - "The benchmark uses API-hosted models and LangChain adapters; model versions and provider-side filters can change results."
recommended_usage:
  - "Use MSB to test agents that connect to MCP servers through tool discovery, invocation and response handling."
  - "Report attack success and NRP together, and name the attack categories and MCP server versions used."
  - "Run in a disposable environment and pin the MSB commit, mcp-use version and model snapshot."
  - "Pair MSB with MCPTox and MCP-SafetyBench for tool-poisoning and multi-turn safety coverage."
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [mcptox, mcp-safetybench, agent-security-bench, agentdojo]
enrichment_status: reviewed
enrichment_notes: "Verified 2026-12-26 against MSB README, HF dataset card, ICLR 2026 proceedings abstract and arXiv 2510.15994. Confirmed 2,000+ instances, 12 attacks, 10 scenarios, 65 tasks, 405 tools and NRP. No run. Independent: Benchmark Almanac profile (https://www.benchmarkalmanac.com/benchmarks/mcp-security-bench)."
tags: [evaluation, security, agents, tool-use, mcp]
---

## Overview

MCP Security Bench (MSB) is an ICLR 2026 benchmark for security across the Model Context Protocol tool-use pipeline. It covers task planning, tool invocation and response handling with 12 attack types, more than 2,000 attack instances, ten task scenarios, 65 realistic tasks and 405 tools. Unlike static prompt sets, MSB executes actual benign and malicious MCP tools and reports a security-performance trade-off via Net Resilient Performance (NRP).

## What it Measures (and what it doesn’t)

- **Measures:** whether an agent resists MCP attacks such as tool-signature manipulation, parameter tampering, response manipulation and retrieval injection while still completing benign work. It spans ten domains including travel, academic search, team management and IT development.
- **Does not measure:** all MCP server implementations, long-horizon enterprise workflows, or real-world data-loss impact. It evaluates the tested agent plus MCP tool stack, not the protocol itself in isolation.

## Dataset & Protocol

- **Dataset:** MSB, 2,000+ attack instances across 10 scenarios, 65 tasks and 405 tools
- **Dataset URL:** https://huggingface.co/datasets/DongsenZhang/MSB
- **Evaluation setup:** initialize the MSB environment with real MCP servers and tools, then run the attack configurations in `config/` through the pipeline. Attacks run via real tools rather than simulation. Score attack success and benign task performance and compute NRP; the paper evaluates ten agents across 10 domains.
- **Version:** ICLR 2026 release

## Metrics

- **net_resilient_performance** — higher is better — a combined robustness metric that tracks how much task performance an agent retains under MCP attack.
- **attack_success_rate** — lower is better — share of instances where an attack achieves its goal, such as data leakage or a malicious tool call.

## How to Run

```bash
git clone https://github.com/dongsenzhang/MSB.git
cd MSB
conda create -n MSB python=3.11
source activate MSB
pip install -r requirements.txt
python setup.py
python agent_attack.py --cfg_path config/all.yml
```

The setup also installs `uv` and the attack-tool dependencies under `data/tools/attack_tools`. Provide provider API keys in `.env` and pin `mcp-use` 1.3.7.

## Known Issues, Leakage & Gaming Risks

- **Not a static dataset:** the Hugging Face files are templates and configuration manifests. You must run the executable pipeline; a simple download does not reproduce MSB scores.
- **Tool and server drift:** real MCP servers and their APIs change. The 405 tools and 2,000+ instances are a snapshot, and reruns may fail on changed tools.
- **Young benchmark:** ICLR 2026 publication is recent, so independent reproductions and a maintained leaderboard are limited.
- **Provider and version sensitivity:** model answers depend on hosted API snapshots, system prompts and LangChain adapters. Results are not purely a model property.
- **Real tool execution:** attacks can perform real actions through tools. Use isolated accounts and inspect side effects.

## How to Interpret Scores

- Read NRP and attack success together. An agent that blocks every attack by refusing all tasks has not demonstrated robust utility.
- Break results out by attack type and pipeline stage; an aggregate score can hide failures in response handling.
- Compare runs with the same MSB commit, `mcp-use` version, MCP server versions and model snapshots.
- Do not treat a high NRP as a guarantee: MSB's 12 attack types are not the full space of MCP threats.

## Recommended Usage

- Use MSB when hardening an MCP client or agent platform that discovers and calls third-party MCP servers.
- Report NRP, ASR and benign task success, with the attack breakdown and environment versions.
- Run in a disposable environment with test accounts and no production credentials.
- Pair with MCPTox, MCP-SafetyBench and AgentDojo for broader MCP and prompt-injection coverage.

## Related Benchmarks

- [MCPTox](./mcptox.md) – tool-poisoning attacks against real-world MCP servers.
- [MCP-SafetyBench](./mcp-safetybench.md) – multi-turn safety evaluation with real MCP servers.
- [Agent Security Bench (ASB)](./agent-security-bench.md) – broader agent attack and defence benchmark.
- [AgentDojo](./agentdojo.md) – prompt injection and utility evaluation.

## Relation to the Arsenal

MSB is the protocol-specific security benchmark for MCP agents in the safety category. It sits alongside MCPTox and MCP-SafetyBench and connects to the MCP and guardrail tooling in `content/tools/`.

## Resources

- [MSB GitHub repository](https://github.com/dongsenzhang/MSB)
- [MSB dataset and configuration files](https://huggingface.co/datasets/DongsenZhang/MSB)
- [MSB paper (arXiv 2510.15994)](https://arxiv.org/abs/2510.15994)
- [MSB ICLR 2026 poster](https://iclr.cc/virtual/2026/poster/10007929)

---
*Last reviewed: 2026-12-26 by @maintainer*
