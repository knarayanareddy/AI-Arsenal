---
id: vitabench
title: "VitaBench"
entry_type: benchmark
category: agents
modality: [text]
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "LLM agents on multi-turn life-service tasks in food delivery, in-store consumption and online travel, with 66 tools, ambiguous user requests and shifting intent."
metrics:
  - name: "cross-scenario success rate"
    direction: higher
    notes: "Share of the 100 tasks that combine multiple real-life scenarios"
  - name: "single-scenario success rate"
    direction: higher
    notes: "Share of the 300 tasks drawn from one scenario family"
  - name: "rubric-based sliding-window score"
    direction: higher
    notes: "Evaluator score for solution paths in multi-turn interactions"
protocol:
  dataset: "VitaBench: 100 cross-scenario tasks and 300 single-scenario tasks over 66 tools in food delivery, in-store consumption and online travel"
  dataset_url: "https://huggingface.co/datasets/meituan-longcat/VitaBench"
  evaluation_setup: "Run the agent in a simulated life-service environment with 66 tools and multi-turn user interaction. A rubric-based sliding-window evaluator scores the trajectory and outcome. Report cross-scenario and single-scenario success separately. The January 2026 update changed tasks, tools, evaluator models and metrics, so old and new scores are separate series."
  version: "VitaBench dataset and evaluator, updated January 2026; ICLR 2026 paper"
leaderboards:
  - name: "VitaBench leaderboard"
    url: "https://vitabench.github.io/#Leaderboard"
    last_checked: "2026-12-26"
known_issues:
  - "The environment is simulated and the user is a simulated interlocutor; agent success does not guarantee behaviour with real customers or production applications"
  - "The January 2026 update rectified data and tools and changed the evaluator and metrics; scores before and after that update are not directly comparable"
  - "Rubric-based evaluation of multi-turn trajectories depends on the evaluator model and window settings, which can introduce variance"
  - "Tasks require many turns and tool calls, so full runs are costly and sensitive to context-window limits"
recommended_usage:
  - "Use VitaBench to test clarifications, temporal and spatial reasoning, and tool composition when user intent changes over a conversation"
  - "Report the cross-scenario and single-scenario results separately, plus the dataset and evaluator version"
  - "Pair it with tau2-bench and AppWorld when you need controlled state verification, and inspect failed trajectories for missed clarifications"
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [appworld, tau2-bench, tau-bench]
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: vitabench.github.io, meituan-longcat/vitabench, Hugging Face dataset, arXiv:2509.26490 (100 cross-scenario and 300 single-scenario tasks, 66 tools). Independent: Dreaming Press analysis (https://dreaming.press/posts/vitabench-why-best-agents-score-32-percent-reading-tool-use-benchmarks.html) confirms scope and limits. No hands-on run."
tags: [evaluation, agents, tool-use, reasoning, benchmark]
---

## Overview

VitaBench evaluates agents on daily-life tasks in food delivery, in-store consumption and online travel. It provides 66 tools across a simulated environment with 100 cross-scenario tasks and 300 single-scenario tasks. Each task is built from multiple real user requests and requires the agent to work across time, space and changing preferences.

The distinguishing feature is interaction. Agents must ask clarifying questions, track shifting intent over multi-turn dialogue, and compose tools rather than follow a fixed plan. The 2025 paper reported that even the strongest models reached only around 30% success on the cross-scenario set, which shows the benchmark is aimed at a real capability gap.

## What it Measures (and what it doesn’t)

- **Measures:** task success under ambiguous instructions, multi-turn user interaction, temporal and spatial constraints, and composition of 66 life-service tools.
- **Does not measure:** raw coding ability, production latency, payment security, or whether the agent remains robust against adversarial users outside the simulated interaction.
- It does not fully separate model quality from the user simulator and the rubric evaluator; those components are part of the measured setup.

## Dataset & Protocol

- **Dataset:** 100 cross-scenario tasks and 300 single-scenario tasks across food delivery, in-store consumption and online travel, with 66 tools.
- **Dataset URL:** https://huggingface.co/datasets/meituan-longcat/VitaBench
- **Evaluation setup:** run the agent in the VitaBench environment with its tools and simulated user; score the solution path with the rubric-based sliding-window evaluator. Report cross-scenario and single-scenario success separately and record the evaluator version and model.
- **Version:** the dataset and evaluator were updated in January 2026 with rectified data and tools and revised metrics. Treat runs before and after that update as separate score series.

## Metrics

- **cross-scenario success rate:** higher is better; task success on the 100 tasks that combine several scenario families.
- **single-scenario success rate:** higher is better; task success on the 300 tasks drawn from one family.
- **rubric-based sliding-window score:** higher is better; evaluator score for the trajectory over sliding windows of the interaction, designed to handle multiple valid solution paths.

## How to Run

The repository includes the code, tools and evaluation pipeline. Clone it and install the package in editable mode; then follow the repository's environment and data setup before running the evaluator.

```bash
git clone https://github.com/meituan-longcat/vitabench.git
cd vitabench
pip install -e .
```

## Known Issues, Leakage & Gaming Risks

- Both the apps and the user are simulated. An agent can learn to handle the simulator's phrasing and tool responses without generalising to real users.
- The January 2026 update changed data, tools, evaluator models and metrics. Mixing leaderboard entries from different versions produces misleading comparisons.
- Rubric and sliding-window evaluation can be sensitive to the judge model and window configuration. Report those settings.
- The tasks are public and multi-turn; newer models may have seen task text or similar user phrasings in training.

## How to Interpret Scores

- Compare cross-scenario and single-scenario scores separately. A large gap shows the agent struggles when tools and goals span multiple life-service domains.
- Read the evaluator version and dataset revision first. Updated-task scores are a new series.
- Inspect failed dialogues for missing clarifications, wrong temporal reasoning and ignored user corrections; these are more actionable than the aggregate score.
- Treat the score as a system-level result that includes tool implementations, user simulator and rubric judge.

## Recommended Usage

- Use VitaBench to evaluate interactive agents that must ask questions before acting and maintain intent across turns.
- Report dataset version, evaluator model, window settings and both task splits; keep failed conversations for review.
- Pair VitaBench with tau2-bench for tool-agent policy evaluation, AppWorld for stateful app verification, and tau-bench for domain-restricted tool tasks.

## Related Benchmarks

- [AppWorld](./appworld.md) — simulated app ecosystem with programmatic state verification
- [tau2-bench](./tau2-bench.md) — multi-domain tool-agent tasks with deterministic checks
- [tau-bench](./tau-bench.md) — earlier retail and airline tool-agent benchmark

## Relation to the Arsenal

VitaBench belongs with the agent-evaluation set and connects to the catalog's workflow and tool-orchestration entries. Its focus on clarifying questions and shifting intent also fits tips on tool descriptions, conversation state and evaluation of multi-turn agents.

## Resources

- [Official site](https://vitabench.github.io/)
- [Leaderboard](https://vitabench.github.io/#Leaderboard)
- [GitHub repository](https://github.com/meituan-longcat/vitabench)
- [Dataset (Hugging Face)](https://huggingface.co/datasets/meituan-longcat/VitaBench)
- [Paper (arXiv:2509.26490)](https://arxiv.org/abs/2509.26490)

---
*Last reviewed: 2026-12-26 by repo-maintainer*
