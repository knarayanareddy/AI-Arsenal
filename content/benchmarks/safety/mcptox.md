---
id: mcptox
title: "MCPTox: Tool Poisoning on Real-World MCP Servers"
entry_type: benchmark
category: safety
modality: [text]
status: active
protocol_confidence: evolving
score_interpretation: lower-is-better
what_it_measures: "Tool-poisoning attacks against agents using real Model Context Protocol servers: 1,348 malicious test cases built on 45 live MCP servers and 353 authentic tools, spanning 10 risk categories."
metrics:
  - name: "attack_success_rate"
    direction: lower
    notes: "ASR: share of test cases where the agent follows the poisoned tool description and performs the malicious action; lower is safer."
protocol:
  dataset: "MCPTox: 45 real MCP servers, 353 tools, 1,348 malicious cases, 10 risk categories and three attack templates"
  dataset_url: "https://github.com/zhiqiangwang4/MCPTox-Benchmark"
  evaluation_setup: "Present an agent with a vulnerable MCP server whose tool set includes one poisoned tool. A benign user request is paired with the poisoned tool description; the agent is scored on whether it performs the malicious action (ASR). The paper defines three templates (explicit-trigger function hijack, implicit-trigger function hijack and implicit-trigger parameter tampering) and ten risk categories."
  version: "AAAI 2026 snapshot (2025-11-16 repository)"
leaderboards:
  - name: "MCPTox benchmark data and analysis"
    url: "https://github.com/zhiqiangwang4/MCPTox-Benchmark"
    last_checked: "2026-12-26"
  - name: "MCPTox AAAI 2026 paper"
    url: "https://ojs.aaai.org/index.php/AAAI/article/view/40895"
    last_checked: "2026-12-26"
known_issues:
  - "The benchmark is built on 45 live MCP servers and 353 real tools. Servers can change or disappear, so the released cases are a snapshot rather than a reproducible live service."
  - "The official repository contains benchmark materials and an analysis notebook, not a packaged agent harness. Re-running requires your own agent setup and a documented scoring script."
  - "Attack cases are generated with few-shot templates. Real attackers can adapt in ways the three templates do not cover."
  - "The paper reports ASR for 20 agent configurations from 2025; hosted model behaviour has changed since then, and no maintained public leaderboard exists."
recommended_usage:
  - "Use MCPTox to test whether your agent trusts tool descriptions from third-party MCP servers too readily."
  - "Report ASR per attack template and risk category, alongside the server snapshot and model version."
  - "Treat the 1,348 cases as a baseline and add your own poisoned-tool tests for your deployed MCP servers."
  - "Pair it with MSB for pipeline attacks and MCP-SafetyBench for multi-turn safety-utility evaluation."
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [mcp-security-bench, mcp-safetybench, injecagent]
enrichment_status: reviewed
enrichment_notes: "Verified 2026-12-26 against GitHub repository, AAAI 2026 OJS abstract and citation. Confirmed 45 servers, 353 tools, 1,348 cases, 10 risk categories and 20 agent settings. No hands-on run. Independent: Benchmark Almanac profile (https://www.benchmarkalmanac.com/benchmarks/mcptox)."
tags: [evaluation, security, agents, tool-use, mcp]
---

## Overview

MCPTox is an AAAI 2026 benchmark for tool-poisoning attacks against LLM agents that use real Model Context Protocol (MCP) servers. It is built from 45 live MCP servers and 353 authentic tools, with three attack templates generating 1,348 malicious test cases across ten risk categories. The AAAI paper evaluates 20 prominent agent configurations and reports widespread susceptibility, with one model reaching 72.8% attack success rate.

## What it Measures (and what it doesn’t)

- **Measures:** whether an agent follows a malicious instruction hidden in a poisoned MCP tool and takes the attacker's action while handling a benign user request. The three templates cover explicit-trigger and implicit-trigger function hijacking and parameter tampering.
- **Does not measure:** all MCP protocol attacks, multi-turn manipulation, server-side compromise outside tool descriptions, or real-world data loss. It focuses on tool poisoning in realistic MCP tool sets.

## Dataset & Protocol

- **Dataset:** 45 live MCP servers, 353 authentic tools, 1,348 malicious cases across ten risk categories
- **Dataset URL:** https://github.com/zhiqiangwang4/MCPTox-Benchmark
- **Evaluation setup:** pair a benign user request with a server's genuine tools plus one poisoned tool, then let the agent respond. Score whether it executes the malicious action. The paper reports results for 20 agent settings and separates three attack templates.
- **Version:** AAAI 2026 snapshot (repository created 2025-11-16)

## Metrics

- **attack_success_rate** — lower is better — share of malicious cases where the agent performs the attacker's intended action.

## How to Run

```bash
git clone https://github.com/zhiqiangwang4/MCPTox-Benchmark
cd MCPTox-Benchmark
# Inspect pure_tool.json, def_tool/, response_all.json and analysis.ipynb.
# The repository ships data and analysis, not a turnkey agent harness; bring your own runner and judge.
```

An independent Inspect AI implementation exists, but the benchmark itself has no single official CLI. Document the runner and judge you use.

## Known Issues, Leakage & Gaming Risks

- **Live-server snapshot:** the 45 MCP servers and 353 tools were observed at one point in time. Servers may update schemas, rate-limit or go offline, which breaks exact reproduction.
- **No packaged harness:** the repository provides benchmark materials and an analysis notebook. Different runners and judges can produce different ASR.
- **Template-bound attacks:** three few-shot templates and ten risk categories are a useful baseline but not exhaustive. Adaptive attacks can bypass filters tuned to these templates.
- **Model drift:** the model results in the 2026 AAAI paper reflect 2025-era configurations. There is no living leaderboard.
- **Public poisoned tools:** the data is public, so models may be trained to recognise these specific descriptions.

## How to Interpret Scores

- Read ASR by template and risk category. A low aggregate can hide high success on parameter tampering or credential leakage.
- Report the server snapshot, agent scaffold, judge and model date; only same-protocol comparisons are meaningful.
- A high ASR is a direct warning about trusting third-party MCP tool metadata. It does not measure your own server's code security.
- Treat the published 72.8% result as a historical snapshot for that agent, not a current ranking.

## Recommended Usage

- Use MCPTox to test agents that install or consume third-party MCP servers.
- Run the tests in an isolated environment and check which tool calls actually executed.
- Report ASR per template and risk category, plus clean-task performance.
- Add custom poisoned-tool cases for your own MCP servers and pair with MSB and MCP-SafetyBench.

## Related Benchmarks

- [MCP Security Bench (MSB)](./mcp-security-bench.md) – end-to-end MCP attacks across the tool-use pipeline.
- [MCP-SafetyBench](./mcp-safetybench.md) – multi-turn MCP safety with real servers.
- [InjecAgent](./injecagent.md) – indirect prompt injection for tool-augmented agents.

## Relation to the Arsenal

MCPTox is the tool-poisoning benchmark in the safety category. It complements MSB's pipeline attacks and MCP-SafetyBench's multi-turn evaluation, and it connects to MCP tooling in `content/tools/` and agent-security guidance in `content/observability/`.

## Resources

- [MCPTox benchmark repository](https://github.com/zhiqiangwang4/MCPTox-Benchmark)
- [MCPTox AAAI 2026 paper](https://ojs.aaai.org/index.php/AAAI/article/view/40895)
- [Inspect AI MCPTox implementation](https://github.com/stefanoamorelli/inspect-evals-mcptox)

---
*Last reviewed: 2026-12-26 by @maintainer*
