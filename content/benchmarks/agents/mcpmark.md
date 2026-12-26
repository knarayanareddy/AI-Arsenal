---
id: mcpmark
title: "MCPMark"
entry_type: benchmark
category: agents
modality: [text]
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "MCP use on realistic CRUD-heavy workflows across Notion, GitHub, Filesystem, PostgreSQL and Playwright, with 127 tasks, curated initial states and programmatic verification."
metrics:
  - name: "pass@1"
    direction: higher
    notes: "Single-run task success rate"
  - name: "pass^4"
    direction: higher
    notes: "All four runs succeed; stability measure for multi-attempt evaluation"
  - name: "execution turns"
    direction: lower
    notes: "Mean agent turns per task; paper reports 16.2 on average"
protocol:
  dataset: "MCPMark standard 127-task suite (38 initial states across five MCP environments)"
  dataset_url: "https://github.com/eval-sys/mcpmark"
  evaluation_setup: "Run each task in an isolated environment from its curated initial state, with the specified MCP server and a minimal tool-calling agent. A programmatic verification script checks the final state. Report pass@1 and, where run multiple times, pass^4. Use the Verified subset for version-pinned comparisons."
  version: "MCPMark standard suite; MCPMark Verified (introduced 2026-06-12) is a stabilized version-pinned subset"
leaderboards:
  - name: "MCPMark leaderboard"
    url: "https://mcpmark.ai/leaderboard"
    last_checked: "2026-12-26"
  - name: "MCPMark Verified leaderboard"
    url: "https://mcpmark.ai/leaderboard/verified"
    last_checked: "2026-12-26"
known_issues:
  - "External MCP services such as Notion, GitHub, Playwright and Postgres need accounts, credentials and pinned server versions; changing any of them can move scores"
  - "Standard and Verified leaderboards use different evaluation rules. Verified is single-run (run-1) only; pass@4 and pass^4 do not apply there"
  - "The 127 tasks and their verifiers are public, so contamination through public task text is possible for newer models"
  - "Run counts and trial settings differ across leaderboard entries; pass@1 and pass^4 are not interchangeable"
recommended_usage:
  - "Use MCPMark Verified when you need a stable comparison across time, and record the fixed server versions and run-1 rule"
  - "Report pass@1 together with pass^4 or per-task variance when you run multiple attempts; one successful run hides flaky behaviour"
  - "Use it to stress-test MCP clients and agents on create, read, update and delete operations, then inspect failed trajectories for state-reset mistakes"
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [mcp-universe, mcp-bench, bfcl]
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: mcpmark.ai, eval-sys/mcpmark, arXiv:2509.24002 (127 tasks, 38 initial states, five MCP environments). Independent: Can Agents Work profile (https://canagentswork.com/benchmarks/mcpmark-verified) confirms Verified split and version-pinned servers. No hands-on run."
tags: [evaluation, agents, tool-use, mcp, benchmark]
---

## Overview

MCPMark is a stress-testing benchmark for Model Context Protocol use. It contains 127 tasks across five MCP environments: Notion, GitHub, Filesystem, PostgreSQL and Playwright. Each task ships with a curated initial state and a programmatic verification script, so success means the environment changed in the required way.

The benchmark concentrates on create, read, update and delete operations in multi-step workflows. That makes it a closer proxy for real MCP work than benchmarks built from short, read-only queries. The paper reported that the strongest baseline still used an average of 16.2 execution turns and 17.4 tool calls per task, which shows how much interaction the tasks require.

## What it Measures (and what it doesn’t)

- **Measures:** whether an agent can operate real MCP servers to complete stateful tasks, and how reliably it repeats that success across multiple runs.
- **Does not measure:** open-ended assistant quality, production latency, cost per task, security against malicious MCP servers, or general coding ability outside these five environments.
- It does not isolate a single model from the agent harness, prompts and credential setup. Those parts are all inside the measured system.

## Dataset & Protocol

- **Dataset:** 127 tasks and 38 unique initial states across Notion, GitHub, Filesystem, PostgreSQL and Playwright; standard and difficulty-sliced task suites are in the repository.
- **Dataset URL:** https://github.com/eval-sys/mcpmark
- **Evaluation setup:** start each task from its clean initial state, connect the specified MCP server and run a tool-calling agent. Verify the result with the task's `verify.py` script. Report pass@1 and, for repeated runs, pass^4. Record server versions, model harness and task suite.
- **Version:** standard 127-task suite. MCPMark Verified is a stabilized subset introduced on 2026-06-12 with pinned environments and reviewed verification scripts; it uses single-run (run-1) scores only.

## Metrics

- **pass@1:** higher is better; share of tasks solved in a single run.
- **pass^4:** higher is better; share of tasks solved in all four runs, exposing unstable agents that succeed only sometimes.
- **execution turns:** lower is better for the same outcome; average agent turns per task. Tool calls per task are also reported in the paper and dashboard.

## How to Run

Follow the repository quickstart, then run with Docker to pin the MCP service environments. The example script accepts a model identifier and an experiment name.

```bash
git clone https://github.com/eval-sys/mcpmark.git
cd mcpmark
pip install -e .
./run-benchmark.sh --models MODEL --exp-name exp --docker
```

## Known Issues, Leakage & Gaming Risks

- Live MCP services and accounts are part of the setup. A different Notion plan, GitHub token scope, Postgres seed or Playwright browser can change both availability and results.
- The standard board and the Verified board measure different things: Verified pins server versions and uses single-run scoring only. Do not compare a Verified entry with a multi-run standard score.
- The tasks, initial states and verifiers are public. A model trained on later public snapshots could memorise task instructions or expected outputs.
- Single successful runs overstate reliability on stateful work. The paper reports a large pass@1 to pass^4 gap, so a single-run table is not enough for deployment decisions.

## How to Interpret Scores

- Treat pass@1 as a capability signal and pass^4 as a reliability signal. The gap between them is one of the most useful outputs of this benchmark.
- Compare only within the same task suite, server versions and run policy. MCPMark Verified is the safer basis for longitudinal comparisons.
- Read per-environment results: a model can be strong on Filesystem and weak on Notion or GitHub because the tool schemas and state spaces differ.
- Pass^4 depends on four full runs, so cost and time must be reported with the score.

## Recommended Usage

- Use MCPMark Verified for model or agent comparisons that need stable, version-pinned environments; use the standard suite to probe wider CRUD coverage.
- Report pass@1, pass^4, run count, server versions and the harness. Keep the failed trajectories for error analysis.
- Pair MCPMark with MCP-Universe for broad live-server coverage and BFCL for isolated function-calling accuracy.

## Related Benchmarks

- [MCP-Universe](./mcp-universe.md) — broad task coverage across live MCP servers and domains
- [MCP-Bench](./mcp-bench.md) — multi-step tool use across 28 live MCP servers
- [BFCL](./bfcl.md) — function-calling evaluation without stateful MCP environments

## Relation to the Arsenal

MCPMark is the reliability-focused member of the MCP benchmark group. It complements MCP-Universe and MCP-Bench and connects naturally to catalog entries for MCP gateways, tool registries and agent sandboxes. Use its pass@1/pass^4 gap with the evaluation tips on repeated trials and seeded test environments.

## Resources

- [Official site](https://mcpmark.ai/)
- [Leaderboard](https://mcpmark.ai/leaderboard)
- [Verified leaderboard](https://mcpmark.ai/leaderboard/verified)
- [GitHub repository](https://github.com/eval-sys/mcpmark)
- [Paper (arXiv:2509.24002)](https://arxiv.org/abs/2509.24002)
- [Documentation](https://mcpmark.ai/docs/introduction)

---
*Last reviewed: 2026-12-26 by repo-maintainer*
