---
id: mcp-universe
title: "MCP-Universe"
entry_type: benchmark
category: agents
modality: [text]
status: active
protocol_confidence: evolving
score_interpretation: mixed
what_it_measures: "MCP agent task completion across six domains using 11 live MCP servers and 231 tasks, including location, repository, finance, browser, search and 3D design workflows."
metrics:
  - name: "success rate"
    direction: higher
    notes: "Share of tasks completed according to the task evaluator"
  - name: "average evaluator score"
    direction: higher
    notes: "Task-specific evaluator score averaged across tasks"
  - name: "average steps"
    direction: lower
    notes: "Tool-calling steps taken per task"
protocol:
  dataset: "MCP-Universe real-world MCP task suite (231 tasks, 6 domains, 11 MCP servers)"
  dataset_url: "https://github.com/SalesforceAIResearch/MCP-Universe"
  evaluation_setup: "Run an LLM or agent against real MCP servers with the benchmark's task evaluators. Report success rate, average evaluator score and average steps. Keep the ReAct, function-call and agent tracks separate, and record the MCP server versions and credentials used."
  version: "MCP-Universe release described in arXiv:2508.14704; leaderboard also hosts later tracks and MCPMark results"
leaderboards:
  - name: "MCP-Universe leaderboard"
    url: "https://mcp-universe.github.io/#results"
    last_checked: "2026-12-26"
known_issues:
  - "Tasks call live external MCP servers and third-party APIs, so rate limits, data changes and server upgrades can change scores without any change to the agent"
  - "The leaderboard mixes ReAct, function-calling and agent tracks; scores from different tracks or server versions are not directly comparable"
  - "Several tasks depend on task-specific evaluators and credentials, so a local rerun needs the same MCP setup to reproduce a leaderboard result"
  - "The repository now also hosts MCPMark and other agent tooling; check that a reported score uses the original MCP-Universe task set"
recommended_usage:
  - "Use it to test whether an agent can discover and call unfamiliar MCP tools across domains, not to rank models on a single aggregate number"
  - "Report the track, model harness, MCP server versions and per-domain scores alongside the overall result"
  - "Pair it with offline tool-calling benchmarks such as BFCL when you need to separate schema understanding from live-server reliability"
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [bfcl, appworld, tau2-bench]
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: MCP-Universe leaderboard site, SalesforceAIResearch/MCP-Universe, arXiv:2508.14704 (231 tasks, six domains, 11 MCP servers). Independent: Digital Applied comparison (https://digitalapplied.com/blog/tool-calling-benchmarks-explained-bfcl-tau-mcp) confirms scope and live-environment caveats. No hands-on run."
tags: [evaluation, agents, tool-use, mcp, benchmark]
---

## Overview

MCP-Universe evaluates models and agents through real Model Context Protocol servers rather than mocked tool schemas. Its original benchmark covers six domains with 11 MCP servers and 231 tasks, including location navigation, repository management, financial analysis, 3D design, browser automation and web search.

This matters because MCP is now a common integration layer for agent harnesses. A model that can answer a function-calling test can still fail when it must choose among many unfamiliar tools, read real API responses and recover from server errors. MCP-Universe puts those interactions in the evaluation loop.

## What it Measures (and what it doesn’t)

- **Measures:** task completion, evaluator-scored quality and tool-calling effort when an agent uses real MCP servers for multi-step work.
- **Does not measure:** offline schema understanding alone, latency under production traffic, cost efficiency, safety under adversarial MCP servers, or reliability of the agent harness itself.
- The leaderboard separates ReAct, function-calling and agent tracks, so a score says as much about the harness and server setup as about the base model.

## Dataset & Protocol

- **Dataset:** original MCP-Universe suite of 231 tasks across 11 MCP servers in six domains; official source and task definitions are in the GitHub repository.
- **Dataset URL:** https://github.com/SalesforceAIResearch/MCP-Universe
- **Evaluation setup:** connect the agent to the specified MCP servers, execute each task and score it with the bundled task evaluator. Report overall and per-domain success rate, average evaluator score and average steps. Record the MCP server versions, credentials and model harness.
- **Version:** the 2025 benchmark described in arXiv:2508.14704; the site now also lists later tracks and related benchmarks, so pin the task set when comparing runs.

## Metrics

- **success rate:** higher is better; share of tasks whose evaluator marks the goal as satisfied.
- **average evaluator score:** higher is better; mean task-level score, which can capture partial credit where the evaluator supports it.
- **average steps:** lower is better for the same success rate; average tool-calling turns used per task.

## How to Run

The repository provides the benchmark implementations and server configuration. The package is also published on PyPI; configure the required provider and MCP credentials before running an evaluation track.

```bash
git clone https://github.com/SalesforceAIResearch/MCP-Universe.git
cd MCP-Universe
pip install mcpuniverse
# Configure model and MCP server credentials, then run a benchmark config from the repository.
```

## Known Issues, Leakage & Gaming Risks

- Live MCP servers and external APIs change independently of the benchmark. A server upgrade, price-sheet change or rate limit can move scores between runs.
- The leaderboard hosts multiple tracks and later benchmarks. ReAct, function-calling and agent scores should never be pooled, and MCPMark results are a different task set.
- Task evaluators are task-specific and often depend on credentials or account state; a rerun that uses a different account or seeded data may not reproduce a reported score.
- The benchmark and its tasks are public. Tool descriptions and task prompts can be memorised by models trained after release, and public servers can be manipulated by other users.

## How to Interpret Scores

- Compare runs only within the same track, task set and MCP server versions. A high overall number from an agent track is not evidence that a base model has better tool selection.
- Read the per-domain breakdown. Finance, browser and 3D design tasks stress different failure modes than repository and search tasks.
- Treat average steps as a secondary efficiency signal. Fewer steps with lower success can mean the agent gave up early, not that it is more efficient.
- A score measures the combined system of model, harness, prompts and MCP servers; it does not isolate model capability.

## Recommended Usage

- Use MCP-Universe as an integration test for MCP clients: can the agent discover tools, call several servers in one trajectory and recover from errors?
- Report model, harness, MCP server versions, credentials setup and per-domain results. Keep failed trajectories for review.
- Pair it with BFCL for tool-calling fundamentals and AppWorld or tau2-bench for stateful task environments that do not depend on live third-party accounts.

## Related Benchmarks

- [BFCL](./bfcl.md) — function-calling and tool-schema evaluation without live MCP servers
- [AppWorld](./appworld.md) — stateful simulated app environment with programmatic verification
- [tau2-bench](./tau2-bench.md) — multi-turn tool-agent tasks across domains

## Relation to the Arsenal

MCP-Universe belongs with the MCP gateway, registry and agent-harness tools in the catalog. It complements protocol-focused entries such as MCPMark and MCP-Bench, and its results should be read next to evaluation tips about tool permissions and harness variance.

## Resources

- [Official site and leaderboard](https://mcp-universe.github.io/)
- [GitHub repository](https://github.com/SalesforceAIResearch/MCP-Universe)
- [Paper (arXiv:2508.14704)](https://arxiv.org/abs/2508.14704)
- [Task browser](https://mcp-universe.github.io/tasks.html)
- [Usage documentation](https://mcp-universe.github.io/usage.html)

---
*Last reviewed: 2026-12-26 by repo-maintainer*
