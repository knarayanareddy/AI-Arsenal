---
id: agentworld
title: "AgentWorld"
entry_type: benchmark
category: agents
modality: [text]
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "Long-horizon collaboration of multi-agent LLM teams: 100 human-annotated tasks plus 100 augmented variants in a shared MMORPG sandbox, with 3–20 agents cooperating under a black-box setting."
metrics:
  - name: "task success rate (SR)"
    direction: higher
    notes: "Share of tasks whose task-specific verifier marks complete"
  - name: "partial success rate (PSR)"
    direction: higher
    notes: "Share of task checkpoints satisfied"
  - name: "CCE"
    direction: higher
    notes: "Causal contribution analysis of team members; see the paper for the scoring procedure"
protocol:
  dataset: "AgentWorld: 100 human-annotated tasks plus 100 augmented variants across eight categories"
  dataset_url: "https://agentworld.io/dataset"
  evaluation_setup: "Place a team of 3–20 agents with asymmetric roles, skills and resources in the turn-based AgentWorld MMORPG sandbox. Each agent receives an observation and makes one tool call per round for 25–55 rounds; agents do not share internal reasoning. Task-specific Python verifiers check completion and checkpoints, and CCE analyses causal contributions. Submit results, configuration and trajectories through the maintainer review process."
  version: "AgentWorld main 100-task suite plus 100 augmented variants; paper at COLM 2026 (arXiv:2609.31590); task repository v1.3 paths used by the repository"
leaderboards:
  - name: "AgentWorld leaderboard"
    url: "https://agentworld.io/leaderboard"
    last_checked: "2026-12-26"
known_issues:
  - "The environment is a simulated MMORPG (Kaetram-derived) with abstracted tools; success depends on the game's task design and does not automatically transfer to enterprise software"
  - "Team performance depends on model mix, role assignment, harness, round budget and prompt design; reports should not treat a team score as a single-model score"
  - "The leaderboard is small and submission is manually reviewed through GitHub issues, so model coverage lags the broader market"
  - "The 100-task main suite and 100 augmented variants are separate sets; mixing them or pooling different team sizes changes the comparison"
recommended_usage:
  - "Use AgentWorld to test coordination, communication and shared planning across long multi-agent episodes, not individual tool-calling accuracy"
  - "Report team composition, number of agents, rounds, model/harness versions and SR/PSR/CCE separately; keep failed trajectories for communication analysis"
  - "Pair it with GAIA2 for single-agent long-horizon tasks and tau2-bench for structured multi-turn tool use"
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [gaia2, theagentcompany, tau2-bench]
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: agentworld.io leaderboard and dataset pages, openagents-org/agentworld, arXiv:2609.31590 (100 tasks plus 100 variants; 3–20 agents; SR/PSR/CCE). Independent: Regents review (https://regents.sh/paper-pro-daily/00763d74) confirms long-horizon collaboration design and measurement caveats. No hands-on run."
tags: [evaluation, agents, benchmark]
---

## Overview

AgentWorld measures whether teams of LLM agents can collaborate over long horizons in a shared world. It contains 100 human-annotated tasks plus 100 augmented variants across eight categories, including gathering, crafting, trading, exploration, survival, construction and coordination. Teams contain 3 to 20 agents with different roles, skills and resources.

The environment is a 2D MMORPG sandbox. Agents act through tools that abstract low-level game controls, and they coordinate only through messages and observable actions, not shared reasoning state. Task-specific Python verifiers check completion and checkpoints. The benchmark is intended to isolate collaboration behaviour that single-agent benchmarks miss.

## What it Measures (and what it doesn’t)

- **Measures:** multi-agent planning, communication, role coordination and resource sharing over 25–55 rounds with asymmetric capabilities.
- **Does not measure:** single-agent reasoning, raw game skill, real-time reaction speed, or collaboration in human organisations with politics and hidden incentives.
- It does not isolate one model's contribution. A team score combines several models, prompts, role assignments and a harness, and CCE is needed to analyse individual contributions.

## Dataset & Protocol

- **Dataset:** 100 human-annotated tasks plus 100 augmented variants across eight categories, with task definitions and verifiers in the repository and data linked from the dataset page.
- **Dataset URL:** https://agentworld.io/dataset
- **Evaluation setup:** instantiate a team of 3–20 agents with a specified role and skill setup. Run the turn-based sandbox with one tool call per agent per round, using the task's 25–55 round budget. Verify completion and checkpoints with the task's Python verifier and compute CCE for team-member contributions. Submit results, configuration and trajectories through the maintainer process.
- **Version:** AgentWorld main suite and augmented variants as described in arXiv:2609.31590 (COLM 2026). The repository uses versioned data directories; record the exact revision.

## Metrics

- **task success rate (SR):** higher is better; share of tasks fully completed according to the verifier.
- **partial success rate (PSR):** higher is better; share of checkpoints reached, useful when a team makes progress but misses the final goal.
- **CCE:** higher is better; causal contribution estimate from the paper's analysis of how each team member affects outcomes.

## How to Run

The repository provides the game engine, Python reference harness, versioned tasks and evaluation utilities. Start from the repository quickstart and configure model credentials and team definitions.

```bash
git clone https://github.com/openagents-org/agentworld.git
cd agentworld
# Follow docs/benchmark/quickstart.md to start an evaluation run.
```

## Known Issues, Leakage & Gaming Risks

- AgentWorld is a simulated game world. Tasks are designed to make collaboration observable, not to match a specific enterprise tool stack.
- Team composition matters. Comparing a team of strong models with one of smaller models does not show whether collaboration improved; it shows the combined effect.
- The leaderboard lists only a few models and accepts submissions through manual GitHub issue review, so it can lag behind new releases.
- The main and augmented task sets, and different team sizes or round budgets, are different conditions. Pooling them makes scores hard to compare.
- Task instructions and verifiers are public. Agents or prompts tuned on the repository can overfit to specific task patterns.

## How to Interpret Scores

- Read SR and PSR together. A team with high PSR and low SR coordinates partially but fails execution; low PSR and some SR suggests task-specific shortcuts.
- Look at CCE and communication traces to see whether gains come from one strong agent or from real coordination.
- Compare runs with the same team size, model set, round budget and task split.
- Treat the score as a team-system result. It is not a leaderboard of individual model collaboration ability.

## Recommended Usage

- Use AgentWorld to evaluate multi-agent frameworks, role assignment and communication protocols under long-horizon shared goals.
- Report task split, team composition, round budget, harness version, SR, PSR and CCE; inspect trajectories for communication breakdowns and role confusion.
- Pair it with GAIA2 for single-agent long-horizon tasks, TheAgentCompany for organisational workflows and tau2-bench for multi-turn tool-agent tasks.

## Related Benchmarks

- [GAIA2](./gaia2.md) — long-horizon single-agent tasks in a dynamic simulated environment
- [TheAgentCompany](./theagentcompany.md) — long-horizon tasks inside a simulated software company
- [tau2-bench](./tau2-bench.md) — multi-turn tool-agent benchmark with state checks

## Relation to the Arsenal

AgentWorld belongs with the agent-evaluation set and the multi-agent systems in the catalog. It complements single-agent long-horizon benchmarks and connects to tips on role assignment, communication protocols, round budgets and trajectory analysis.

## Resources

- [Official site](https://agentworld.io/)
- [Leaderboard](https://agentworld.io/leaderboard)
- [Dataset](https://agentworld.io/dataset)
- [Submission guide](https://agentworld.io/submission-guide)
- [GitHub repository](https://github.com/openagents-org/agentworld)
- [Paper (arXiv:2609.31590)](https://arxiv.org/abs/2609.31590)

---
*Last reviewed: 2026-12-26 by repo-maintainer*
