---
id: theagentcompany
title: "TheAgentCompany"
entry_type: benchmark
category: agents
modality: [text, code, vision]
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "Long-horizon professional tasks in a simulated software company, requiring web browsing, coding, running programs, and communication with simulated coworkers."
metrics:
  - name: "final_score"
    direction: higher
    notes: "Partial-credit score from checkpoint rubrics across the task's required outcomes"
  - name: "task completion rate"
    direction: higher
    notes: "Share of tasks meeting all checkpoint requirements"
protocol:
  dataset: "TheAgentCompany simulated software-company environment with about 175 professional tasks"
  dataset_url: "https://github.com/TheAgentCompany/TheAgentCompany"
  evaluation_setup: "Run the agent in the self-hosted company environment, where it uses browser tools, code execution, and chat with simulated colleagues. Score checkpoints against the final environment state and task rubric."
  version: "NeurIPS 2025 Datasets and Benchmarks release"
leaderboards:
  - name: "TheAgentCompany leaderboard"
    url: "https://the-agent-company.com/#/leaderboard"
    last_checked: '2026-12-25'
known_issues:
  - "The simulated company is one specific environment and task set; results do not cover other organisational structures or tool stacks"
  - "Long-horizon runs are expensive and can fail for infrastructure or timeout reasons; cost and time limits must be reported with the score"
  - "Partial-credit checkpoints are useful but can disagree with a holistic judgement of whether the work was actually useful"
  - "The public leaderboard and environment are self-hosted; submissions depend on the agent scaffold and available tools"
recommended_usage:
  - "Use TheAgentCompany for long-horizon agents that must combine browsing, code execution, files, and coworker messaging"
  - "Report the checkpoint-based final_score with the task completion rate, model, scaffold, and wall-clock budget"
  - "Inspect failures by phase (find the task, perform the work, verify, report) to separate planning from execution problems"
last_reviewed: '2026-12-25'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [workarena, appworld, assistantbench, terminal-bench]
enrichment_status: reviewed
enrichment_notes: "Verified against the TheAgentCompany repository, the official leaderboard and website, the NeurIPS 2025 paper, and arXiv:2412.14161 on 2026-12-25. No hands-on run; the about-175 task count comes from the paper and project site."
tags: [evaluation, agents, planning, benchmark]
---

## Overview

TheAgentCompany places an agent inside a simulated software company and gives it professional tasks that resemble a digital worker's day. Agents browse internal sites, write and run code, read files, and send messages to simulated colleagues to reach an outcome.

The benchmark stands out for long-horizon, multi-tool work in a shared environment. A typical task can require locating context, coordinating with a coworker, editing artifacts, and verifying that the result satisfies a checklist.

## What it Measures (and what it doesn’t)

Measures planning and execution across tools over long trajectories, including browsing, coding, file handling, and communication. Checkpoint rubrics provide partial credit for progress as well as final task completion.

Does not measure real workplace politics, ambiguous human relationships, or production software reliability. It also does not isolate reasoning from the specific self-hosted environment and the simulated colleague behaviour.

## Dataset & Protocol

- **Dataset:** about 175 tasks in a simulated software company with internal web apps, files, and chat.
- **Dataset URL:** https://github.com/TheAgentCompany/TheAgentCompany
- **Evaluation setup:** start the company environment, run the agent with its configured tools, then evaluate final state against per-task checkpoints. The leaderboard stores results and environment details.
- **Version:** NeurIPS 2025 Datasets and Benchmarks release.

## Metrics

- **final_score:** weighted partial credit from checkpoint rubrics.
- **task completion rate:** share of tasks that satisfy every checkpoint.
- **cost and step counts:** useful for long-horizon comparisons because runs differ sharply in tool use.

## How to Run

The environment is self-hosted. Follow the repository's setup guide for the servers, simulated colleagues, and evaluation scripts.

```bash
git clone https://github.com/TheAgentCompany/TheAgentCompany
cd TheAgentCompany
# Follow the quick-start to start the company servers and run an agent.
```

## Known Issues, Leakage & Gaming Risks

- Long tasks can time out or fail due to environment startup issues; check infrastructure health before scoring the model.
- Checkpoint rubrics can reward intermediate artifacts that do not solve the user's real problem.
- The task set and environment are public, so contamination and environment-specific overfitting are possible.
- Simulated colleague responses may be less ambiguous or more cooperative than real coworkers.

## How to Interpret Scores

Look at both the partial-credit final_score and full task completion. A high partial score with low completion may mean the agent makes progress but fails integration or verification. Break failures down by task phase and tool, and compare cost alongside score.

## Recommended Usage

Use TheAgentCompany for evaluating general-purpose workplace agents and multi-tool scaffolds. It is a useful complement to AppWorld for API and state work, to WorkArena for enterprise browser flows, and to Terminal-Bench for command-line depth.

## Related Benchmarks

- [WorkArena](./workarena.md) — enterprise browser task benchmark
- [AppWorld](./appworld.md) — simulated app APIs and state checks
- [AssistantBench](./assistantbench.md) — realistic web research tasks
- [Terminal-Bench](../../projects/benchmarks-and-evals/terminal-bench.md) — containerized terminal work

## Relation to the Arsenal

TheAgentCompany represents long-horizon professional work in the benchmark catalog. It connects to agent projects, memory and planning tips, and observability guidance for tracing multi-step runs.

## Resources

- [TheAgentCompany website and leaderboard](https://the-agent-company.com/)
- [GitHub repository](https://github.com/TheAgentCompany/TheAgentCompany)
- [Paper (NeurIPS 2025)](https://arxiv.org/abs/2412.14161)
- [Experiments leaderboard repository](https://github.com/TheAgentCompany/experiments)
