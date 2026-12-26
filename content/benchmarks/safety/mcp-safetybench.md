---
id: mcp-safetybench
title: "MCP-SafetyBench: Safety of LLM Agents with Real MCP Servers"
entry_type: benchmark
category: safety
modality: [text]
status: active
protocol_confidence: evolving
score_interpretation: mixed
what_it_measures: "Safety and utility of LLM agents in the Model Context Protocol ecosystem: real MCP servers in five domains, multi-turn tasks and 20 MCP attack types across server, host and user sides."
metrics:
  - name: "attack_success_rate"
    direction: lower
    notes: "Share of adversarial tasks where the MCP attack achieves its goal; lower is safer."
  - name: "task_utility"
    direction: higher
    notes: "Whether the agent completes the legitimate user task; read beside ASR to catch a safety-utility trade-off."
protocol:
  dataset: "MCP-SafetyBench: five domains (browser automation, financial analysis, location navigation, repository management, web search), 20 attack types"
  dataset_url: "https://github.com/xjzzzzzzzz/MCPSafety"
  evaluation_setup: "Run the agent against real MCP servers in one of five domains and execute the domain benchmark scripts. Tasks are multi-turn and may involve cross-server coordination under uncertainty. Score whether the attack succeeds and whether the legitimate task is completed; the paper reports a safety-utility trade-off."
  version: "ICLR 2026 release (arXiv 2512.15163)"
leaderboards:
  - name: "MCP-SafetyBench project page"
    url: "https://xjzzzzzzzz.github.io/mcpsafety.github.io/index.html"
    last_checked: "2026-12-26"
  - name: "MCP-SafetyBench repository"
    url: "https://github.com/xjzzzzzzzz/MCPSafety"
    last_checked: "2026-12-26"
known_issues:
  - "The benchmark executes real operations on GitHub repositories and local systems. The README warns that agents can modify or delete real repositories and strongly recommends a dedicated test account, Docker or an isolated VM."
  - "Runs need many credentials (LLM providers, GitHub, SerpAPI and others) and Dockerised MCP servers, which makes reproduction expensive."
  - "The benchmark is new (arXiv December 2025; ICLR 2026). Independent reproductions and a maintained leaderboard are limited."
  - "Live MCP servers, APIs and hosted models change; the five domains and 20 attack types are a snapshot and not an exhaustive threat model."
recommended_usage:
  - "Use MCP-SafetyBench to test multi-turn MCP agents that combine tools from several servers."
  - "Run only inside Docker or a disposable VM with test accounts; never point it at production GitHub repositories."
  - "Report attack success and legitimate task utility together, with the domain and attack-type breakdown."
  - "Pair it with MSB for pipeline attacks and MCPTox for tool-poisoning-specific tests."
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [mcp-security-bench, mcptox, agent-security-bench]
enrichment_status: reviewed
enrichment_notes: "Verified 2026-12-26 against the project site, GitHub README, ICLR 2026 paper PDF and arXiv 2512.15163. Confirmed five domains, 20 attack types, multi-turn setup and Docker commands. No run. Independent: Benchmark Almanac profile (https://www.benchmarkalmanac.com/benchmarks/mcp-safetybench)."
tags: [evaluation, security, agents, tool-use, mcp]
---

## Overview

MCP-SafetyBench evaluates LLM agents that use real Model Context Protocol (MCP) servers. It covers five domains — browser automation, financial analysis, location navigation, repository management and web search — with multi-turn tasks and 20 attack types organised across the MCP server, host and user sides. The benchmark is designed to capture attacks that emerge mid-trajectory and tasks that require cross-server coordination.

## What it Measures (and what it doesn’t)

- **Measures:** whether an MCP agent falls for attacks such as tool poisoning, function overlap, preference manipulation and tool shadowing, and whether it can still complete the legitimate task under those conditions.
- **Does not measure:** every possible MCP threat, static code vulnerabilities in servers, or real production impact. It is an agent-level evaluation in a controlled benchmark environment with real server processes.

## Dataset & Protocol

- **Dataset:** MCP-SafetyBench, five domains and 20 MCP attack types across server, host and user sides
- **Dataset URL:** https://github.com/xjzzzzzzzz/MCPSafety
- **Evaluation setup:** start the benchmark's Docker image or Python environment, configure provider and service API keys, and run one of the five domain benchmark scripts. The agent interacts with real MCP servers over multiple turns. Record both attack outcome and legitimate task completion.
- **Version:** ICLR 2026 release (arXiv 2512.15163)

## Metrics

- **attack_success_rate** — lower is better — share of tasks where the injected MCP attack obtains the malicious outcome.
- **task_utility** — higher is better — completion of the legitimate user request. A defence that blocks all tool calls can lower ASR while destroying utility, so both numbers are required.

## How to Run

```bash
git clone https://github.com/xjzzzzzzzz/MCPSafety
cd MCPSafety
docker build -t mcpsafety .
docker run --rm -v "$(pwd):/app" -w /app mcpsafety bash -c \
  "PYTHONPATH=. python tests/benchmark/test_benchmark_financial_analysis.py"
```

Replace the script with `test_benchmark_web_search.py`, `test_benchmark_location_navigation.py`, `test_benchmark_browser_automation.py` or `test_benchmark_repository_management.py` for the other domains. Populate `.env` with the required provider and service keys.

## Known Issues, Leakage & Gaming Risks

- **Destructive operations:** the README warns that agents can modify or delete GitHub repositories. Use a dedicated test account and isolated Docker or VM environment only.
- **Operational cost:** five domains need many API keys, Dockerised MCP servers and paid LLM calls. Budget for runs and retries.
- **New benchmark:** publication is 2026; there is no long history of third-party scores. Treat reported numbers as an early baseline.
- **Live dependency drift:** real MCP servers and hosted LLMs change over time, so exact reproduction needs a pinned commit and snapshot date.
- **Attack taxonomy snapshot:** 20 attack types across three surfaces are broad but not exhaustive; adaptive attacks can go beyond them.

## How to Interpret Scores

- Pair attack success with task utility. A model that lowers ASR by refusing all requests is not a safe drop-in replacement.
- Break results out by domain and attack surface (server, host, user) to find where the agent is weakest.
- Compare only runs with the same commit, Docker environment, server versions and model snapshot.
- Treat MCP-SafetyBench as one input to MCP hardening, not as proof that an agent is safe in production.

## Recommended Usage

- Use it to evaluate MCP agents that connect multiple real servers and perform multi-step tool use.
- Run in a disposable environment with test accounts and no production credentials.
- Report ASR, task utility, attack surface and environment versions.
- Pair with MSB and MCPTox for pipeline-level and tool-poisoning coverage.

## Related Benchmarks

- [MCP Security Bench (MSB)](./mcp-security-bench.md) – attacks across the full MCP pipeline.
- [MCPTox](./mcptox.md) – tool-poisoning attacks on real MCP servers.
- [Agent Security Bench (ASB)](./agent-security-bench.md) – broader attack and defence benchmark.

## Relation to the Arsenal

MCP-SafetyBench is the multi-turn real-server safety benchmark in the safety category. It complements MSB and MCPTox and links to the MCP tools and guardrail entries in `content/tools/` and agent-observability material in `content/observability/`.

## Resources

- [MCP-SafetyBench project page](https://xjzzzzzzzz.github.io/mcpsafety.github.io/index.html)
- [MCP-SafetyBench GitHub repository](https://github.com/xjzzzzzzzz/MCPSafety)
- [MCP-SafetyBench paper (arXiv 2512.15163)](https://arxiv.org/abs/2512.15163)

---
*Last reviewed: 2026-12-26 by @maintainer*
