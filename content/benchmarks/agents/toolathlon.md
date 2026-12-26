---
id: toolathlon
title: "Toolathlon (The Tool Decathlon)"
entry_type: benchmark
category: agents
modality: [text]
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "Long-horizon language-agent task execution across 32 real software applications and 604 tools, mostly via MCP servers, with execution-based task verification."
metrics:
  - name: "task success rate"
    direction: higher
    notes: "Share of the 108 tasks completed and verified by the task evaluator"
  - name: "average tool-calling turns"
    direction: lower
    notes: "Mean turns per task; the paper reports about 20 turns on average"
protocol:
  dataset: "Toolathlon-Verified: 108 manually sourced or crafted tasks over 32 applications and 604 tools"
  dataset_url: "https://github.com/hkust-nlp/Toolathlon"
  evaluation_setup: "Run an agent against real application environments and MCP-based tools for each task, then verify success with the task's dedicated evaluation script. Toolathlon-Verified refined prompts, ground truth, evaluators and initial states; its scores start a new series and are not comparable with earlier Toolathlon runs. The public evaluation service was suspended on 2026-12-09, so local setup or a private deployment is required."
  version: "Toolathlon-Verified final release (2026-06-30); the ICLR 2026 paper describes the original 108-task benchmark"
leaderboards:
  - name: "Toolathlon-Verified leaderboard"
    url: "https://toolathlon.xyz/docs/leaderboard"
    last_checked: "2026-12-26"
known_issues:
  - "The README states that the official public evaluation service is suspended as of 2026-12-09; local Docker or podman setup and real application accounts are needed"
  - "Scores from Toolathlon-Verified are a new series and should not be compared with earlier Toolathlon results"
  - "Tasks run against real SaaS applications and stateful initial datasets; app behaviour, credentials and MCP server versions can drift"
  - "Long trajectories and many external apps make full runs costly to configure and reproduce"
recommended_usage:
  - "Use Toolathlon-Verified to evaluate agents on long-horizon, multi-application workflows rather than single-turn tool calls"
  - "Record the task version, agent scaffold, tool configuration and number of turns; report cost or token use for long runs"
  - "Pair it with MCPMark or MCP-Universe for protocol-level MCP checks and with AppWorld for a fully simulated app environment"
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [mcp-universe, mcpmark, appworld]
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: hkust-nlp/Toolathlon README, toolathlon.xyz leaderboard, arXiv:2510.25726 (108 tasks, 32 apps, 604 tools). Independent: Auto Benchmark Audit (https://autobenchaudit.com/benchmark/toolathlon) audited all 108 tasks and found 45 major findings. Toolathlon-Verified noted; no hands-on run."
tags: [evaluation, agents, tool-use, mcp, benchmark]
---

## Overview

Toolathlon, also called The Tool Decathlon, is a benchmark for long-horizon agent work across real software applications. Its 108 tasks span 32 applications and 604 tools, most of them served through MCP. A typical task asks an agent to coordinate across several apps rather than answer a single tool-call prompt.

The benchmark provides realistic initial states, such as Canvas courses with many students or real financial spreadsheets, and checks outcomes with dedicated evaluation scripts. The 2026 Toolathlon-Verified release refined task specifications, ground truth, evaluators and infrastructure, and the leaderboard now starts a new score series for that version.

## What it Measures (and what it doesn’t)

- **Measures:** whether an agent can plan and execute multi-application workflows over roughly 20 turns and leave applications in the required state.
- **Does not measure:** standalone model knowledge, UI quality, production latency or safety under hostile tool content.
- It does not measure general tool use in a controlled simulator only; live accounts, external software versions and MCP configuration are part of the evaluation.

## Dataset & Protocol

- **Dataset:** Toolathlon-Verified with 108 tasks across 32 applications and 604 tools. Task definitions and evaluation code live in the repository; verified trajectories are published separately on Hugging Face.
- **Dataset URL:** https://github.com/hkust-nlp/Toolathlon
- **Evaluation setup:** set up the required Docker or podman task containers and application credentials, then run the agent on each task with its MCP tools. Task-specific evaluators check the result. Keep Toolathlon-Verified runs separate from earlier Toolathlon scores, and record the tool list, turn limit and model harness.
- **Version:** Toolathlon-Verified, released 2026-06-30. The ICLR 2026 paper reports the original 108-task Toolathlon; the public evaluation service was marked suspended on 2026-12-09 in the repository README.

## Metrics

- **task success rate:** higher is better; share of tasks whose evaluator accepts the final application state or answer.
- **average tool-calling turns:** lower is better for the same outcome; the paper reports roughly 20 turns per task on average. Report turns together with the success rate so efficiency is not confused with early failure.

## How to Run

The repository supports a public evaluation client and local setup; because the public service is suspended, plan on the local path and configure the application accounts and MCP tools first. The repository includes a dry-run helper for port configuration.

```bash
git clone https://github.com/hkust-nlp/Toolathlon.git
cd Toolathlon
uv run python global_preparation/apply_port_numbers.py --dry-run
# Then follow the local setup and completion instructions in the repository README.
```

## Known Issues, Leakage & Gaming Risks

- The official public evaluation service is suspended as of 2026-12-09. Local runs need Docker or podman, real application accounts and careful secret management.
- Toolathlon-Verified changes prompts, ground truth and evaluators. It is not comparable with the original Toolathlon series even though the task count is the same.
- Real applications and MCP servers evolve. A task can fail because an upstream app changed a field or rate-limited an account, not because the agent is worse.
- The tasks are public and use named apps. Models trained after release may recognise task patterns; the authors recommend dedicated evaluation accounts to reduce state leakage.

## How to Interpret Scores

- Compare only within Toolathlon-Verified, with the same tool environment, task budget and evaluator version.
- Read success rate alongside turn count. Long runs that still fail indicate planning or recovery problems; short failed runs can indicate setup issues.
- Inspect which apps failed. Cross-app tasks hide whether the bottleneck is one unreliable MCP server or the planning loop.
- Treat the number as a system result that includes the agent scaffold, credentials and infrastructure.

## Recommended Usage

- Use Toolathlon-Verified as an integration benchmark for agents expected to operate multiple real applications over long horizons.
- Report task version, tool count, accounts used, turn limit and success rate; budget time for environment setup and debugging.
- Pair it with MCPMark and MCP-Universe for MCP-specific checks, and with AppWorld for repeatable simulated-state evaluation.

## Related Benchmarks

- [MCP-Universe](./mcp-universe.md) — MCP tasks across six domains and live servers
- [MCPMark](./mcpmark.md) — programmatically verified CRUD tasks across five MCP environments
- [AppWorld](./appworld.md) — simulated app ecosystem with state-based verification

## Relation to the Arsenal

Toolathlon is the long-horizon, multi-application member of the agent benchmark set. It connects to the catalog's MCP gateways, browser tools, workflow orchestrators and observability entries, because practical runs need trace capture and careful secret handling across many services.

## Resources

- [Official site](https://toolathlon.xyz/)
- [Leaderboard](https://toolathlon.xyz/docs/leaderboard)
- [GitHub repository](https://github.com/hkust-nlp/Toolathlon)
- [Verified trajectories dataset](https://huggingface.co/datasets/hkust-nlp/Toolathlon-Verified_Trajectories)
- [Paper (arXiv:2510.25726)](https://arxiv.org/abs/2510.25726)

---
*Last reviewed: 2026-12-26 by repo-maintainer*
