---
id: mcp-bench
title: "MCP-Bench"
entry_type: benchmark
category: agents
modality: [text]
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "Tool-using LLM agents on multi-step real-world tasks through 28 live MCP servers and 250 tools, covering schema understanding, trajectory planning and task completion."
metrics:
  - name: "task completion"
    direction: higher
    notes: "Whether the multi-step task reaches its required outcome"
  - name: "tool-level schema understanding and usage"
    direction: higher
    notes: "Correct tool selection, parameter use and schema compliance"
  - name: "trajectory-level planning"
    direction: higher
    notes: "Quality of multi-hop planning and cross-tool coordination across the run"
protocol:
  dataset: "MCP-Bench task suite over 28 live MCP servers covering 250 tools in finance, travel, scientific computing and academic search"
  dataset_url: "https://github.com/Accenture/mcp-bench"
  evaluation_setup: "Connect the agent to the selected live MCP servers and run multi-step tasks without explicit tool names. Evaluate at three levels: tool schema understanding and use, trajectory planning and coordination, and task completion. Record the model, server set, credentials and evaluation code version."
  version: "MCP-Bench release described in arXiv:2508.20453 (2025); ICLR 2026 paper version"
leaderboards:
  - name: "MCP-Bench leaderboard (Hugging Face)"
    url: "https://huggingface.co/spaces/mcpbench/mcp-bench"
    last_checked: "2026-12-26"
known_issues:
  - "The 28 MCP servers are live external services; API changes, rate limits and credentials can change task feasibility between runs"
  - "Evaluation combines tool-level, trajectory-level and task-completion facets, and some scoring uses an LLM judge, so aggregate scores are not a pure execution pass rate"
  - "Setting up 28 servers with their required accounts and tokens is heavy, and a partial server deployment changes the available tool space"
  - "Public tasks and server names can leak into later training data, and reported results are dominated by 2025-era models"
recommended_usage:
  - "Use MCP-Bench to test tool discovery and cross-tool planning when the agent receives fuzzy instructions without explicit tool names"
  - "Report all three evaluation facets, the exact MCP server subset and credentials environment; an overall score alone hides planning failures"
  - "Pair it with MCPMark for deterministic state verification and BFCL for single-turn schema accuracy"
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [mcp-universe, mcpmark, bfcl]
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: Accenture/mcp-bench, Hugging Face leaderboard Space, arXiv:2508.20453 (28 live MCP servers, 250 tools, 104 tasks). Independent: Boston Identity analysis (https://insights.bostonidentity.com/research/arxiv-2025-08-28-mcp-bench-benchmarking-tool) confirms task counts and judge limits. No hands-on run."
tags: [evaluation, agents, tool-use, mcp, benchmark]
---

## Overview

MCP-Bench evaluates LLM agents on realistic, multi-step tasks that run through live Model Context Protocol servers. Its 2025 release connects models to 28 representative MCP servers and 250 tools across finance, travel, scientific computing and academic search. Unlike API benchmarks that expose one isolated endpoint per task, these servers expose complementary tools that must be combined.

The benchmark is built around four demands: retrieving the right tools from fuzzy instructions, planning a multi-hop trajectory, grounding answers in intermediate tool output, and coordinating across domains. Those are the failure points that separate a demo agent from one that can finish an open-ended MCP workflow.

## What it Measures (and what it doesn’t)

- **Measures:** tool-level schema understanding and parameter control, trajectory-level planning and coordination, and end-to-end task completion on live MCP servers.
- **Does not measure:** production latency, token cost, security against malicious servers, or a model's general reasoning outside the connected tool space.
- It does not measure model capability in isolation. The live server fleet, prompts, credentials and runner are part of the score.

## Dataset & Protocol

- **Dataset:** MCP-Bench tasks over 28 live MCP servers and 250 tools spanning finance, travel, scientific computing and academic search. The repository ships server implementations, task synthesis and the runner.
- **Dataset URL:** https://github.com/Accenture/mcp-bench
- **Evaluation setup:** configure the MCP servers and required API tokens, then run tasks with the benchmark runner. Score tool schema use, trajectory planning and task completion using the benchmark's evaluation framework. Record the model name, server subset, runner revision and credential setup.
- **Version:** the release described in arXiv:2508.20453 (August 2025); the paper version appears in ICLR 2026 proceedings.

## Metrics

- **task completion:** higher is better; whether the agent achieves the required end state for the multi-step task.
- **tool-level schema understanding and usage:** higher is better; correct tool choice, arguments and schema compliance at individual calls.
- **trajectory-level planning:** higher is better; whether the sequence of calls makes progress and coordinates tools across domains.

## How to Run

The repository exposes the model list and a benchmark runner. Copy `.env.example` to `.env` and fill the credentials required by the servers you plan to use before running.

```bash
git clone https://github.com/Accenture/mcp-bench.git
cd mcp-bench
python run_benchmark.py --list-models
python run_benchmark.py --models gpt-oss-20b
```

## Known Issues, Leakage & Gaming Risks

- The servers are live. A provider outage, changed API schema, rate limit or exhausted quota can fail tasks that passed in an earlier run.
- Some evaluation dimensions rely on an LLM judge or rubric. Judge model, prompt and aggregation settings should be recorded; the headline number is not a pure test pass rate.
- A partial deployment changes the tool space. If only a subset of the 28 servers is configured, results are not comparable with runs that expose all 250 tools.
- The tasks and server catalogue are public. Tool descriptions and task patterns can enter training data, and the leaderboard's visible entries are from 2025-era models.

## How to Interpret Scores

- Read the three facets separately. A model can call individual tools correctly yet fail to plan a multi-hop workflow, or complete tasks through inefficient trial and error.
- Check how many servers and tools were available in the run. A smaller tool space makes retrieval easier and can inflate a score.
- Compare only runs with the same runner revision, server configuration and judge settings.
- Treat the score as a system-level signal for an agent harness with MCP access, not as a standalone model ranking.

## Recommended Usage

- Use MCP-Bench for tool discovery and cross-tool coordination tests where the prompt does not name the tool to call.
- Report the server subset, credentials environment, judge settings and all three facet scores; schedule a recurring setup check because live servers drift.
- Pair MCP-Bench with MCPMark for deterministic state verification and MCP-Universe for broader domain coverage.

## Related Benchmarks

- [MCP-Universe](./mcp-universe.md) — six-domain MCP benchmark with real servers and evaluator scores
- [MCPMark](./mcpmark.md) — 127 CRUD-heavy MCP tasks with programmatic state verification
- [BFCL](./bfcl.md) — isolated function-calling accuracy without live MCP infrastructure

## Relation to the Arsenal

MCP-Bench sits beside MCP-Universe and MCPMark in the MCP evaluation set. It is relevant to MCP gateway, server registry and sandbox entries in the catalog, and its planning facet connects to tips on step budgets, tool descriptions and error recovery in agent loops.

## Resources

- [GitHub repository](https://github.com/Accenture/mcp-bench)
- [Leaderboard (Hugging Face Space)](https://huggingface.co/spaces/mcpbench/mcp-bench)
- [Paper (arXiv:2508.20453)](https://arxiv.org/abs/2508.20453)
- [ICLR 2026 paper (PDF)](https://proceedings.iclr.cc/paper_files/paper/2026/file/9e4b14eb6f16fe7b5818a8d633a0606a-Paper-Conference.pdf)

---
*Last reviewed: 2026-12-26 by repo-maintainer*
