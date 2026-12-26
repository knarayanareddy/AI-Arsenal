---
id: arc-agi-3
title: ARC-AGI-3
entry_type: benchmark
category: general-llm
modality:
  - text
  - vision
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: 'Interactive reasoning in novel turn-based game environments: agents explore without instructions, infer goals and environment rules, and try to complete 135 hidden or demo games efficiently.'
metrics:
  - name: environment completion score
    direction: higher
    notes: Score on the interactive game environments; leaderboard reports Standard and Provider Adapter harnesses separately
  - name: actions per environment
    direction: lower
    notes: Number of actions used on first exposure; efficiency is part of the benchmark design
  - name: cost per task
    direction: lower
    notes: Reported on the leaderboard because reasoning budgets and harnesses vary sharply
protocol:
  dataset: 'ARC-AGI-3: 135 turn-based environments, split into 25 public demo environments, 55 semi-private environments and 55 fully private environments, with no training set'
  dataset_url: https://arcprize.org/tasks?v=3
  evaluation_setup: Run an agent through the public demo or through the official API on the semi-private set. The agent receives no instructions and must use actions to explore, infer the goal and complete the environment. Use the Standard harness for model comparisons; Provider Adapter runs are a separate protocol. Record completion, actions used and cost, and name the harness and data split.
  version: ARC-AGI-3 (launched 2026-04-22); public demo, semi-private and fully private splits
leaderboards:
  - name: ARC Prize leaderboard
    url: https://arcprize.org/leaderboard
    last_checked: '2026-12-26'
known_issues:
  - Standard and Provider Adapter harnesses produce very different scores on the same model; never compare across harness rows without naming the setup.
  - The public demo set has 25 games; the verified leaderboard uses private or semi-private games and requires a zero-data-retention agreement with model providers.
  - Interactive environments reward efficient exploration as well as final success, so actions and cost are part of the result, not optional telemetry.
  - ARC-AGI-3 is not comparable with ARC-AGI-1 or ARC-AGI-2; it tests interactive agency and memory over turns rather than one-shot grid transformation.
recommended_usage:
  - Use ARC-AGI-3 to evaluate agents that must explore unfamiliar environments and remember what they learn across turns, not static question answering.
  - Report the harness, split, reasoning budget, actions and cost; keep Standard results separate from Provider Adapter results.
  - Pair it with ARC-AGI-2 for one-shot abstraction and with a long-horizon agent benchmark such as The Agent Company when you need tool-based work.
last_reviewed: '2026-12-26'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks:
  - arc-agi-2
  - arc-agi
  - hle
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: ARC Prize ARC-AGI-3 page/FAQ, technical report, docs and agents repo; splits and harness notes confirmed. Independent: Epoch AI review (https://epoch.ai/benchmarks/arc-agi-3/review) rates it Flawed over version consistency, harness and scoring. No hands-on run."
tags:
  - evaluation
  - reasoning
  - agents
  - vision
  - benchmark
---

## Overview

ARC-AGI-3 turns abstract reasoning into an interactive game. Each environment has its own rules and goal, but the agent receives no instructions. It must act, observe the result, infer what the game requires and then plan a sequence that completes it. The benchmark extends the ARC line from static puzzle solving to turn-based agency.

## What it Measures (and what it doesn’t)

Measures exploration, goal inference, world-model learning and action planning in novel environments, with efficiency counted through actions.

Does not measure language recall, multiple-choice knowledge or one-shot grid prediction. It also does not isolate a single model from its harness, because memory and tooling are part of the agent loop.

## Dataset & Protocol

- **Dataset:** ARC-AGI-3: 135 turn-based environments, split into 25 public demo environments, 55 semi-private environments and 55 fully private environments, with no training set
- **Dataset URL:** https://arcprize.org/tasks?v=3
- **Evaluation setup:** Run an agent through the public demo or through the official API on the semi-private set. The agent receives no instructions and must use actions to explore, infer the goal and complete the environment. Use the Standard harness for model comparisons; Provider Adapter runs are a separate protocol. Record completion, actions used and cost, and name the harness and data split.
- **Version:** ARC-AGI-3 (launched 2026-04-22); public demo, semi-private and fully private splits

## Metrics

- **environment completion score** — higher is better — Score on the interactive game environments; leaderboard reports Standard and Provider Adapter harnesses separately
- **actions per environment** — lower is better — Number of actions used on first exposure; efficiency is part of the benchmark design
- **cost per task** — lower is better — Reported on the leaderboard because reasoning budgets and harnesses vary sharply

## How to Run

```bash
git clone https://github.com/arcprize/ARC-AGI-3-Agents
cd ARC-AGI-3-Agents
# Follow the quickstart in docs.arcprize.org to connect an agent and run the public demo games
```

The official docs cover the SDK, API keys and harness setup; start with the public demo set before requesting semi-private access.

## Known Issues, Leakage & Gaming Risks

- Standard and Provider Adapter harnesses produce very different scores on the same model; never compare across harness rows without naming the setup.
- The public demo set has 25 games; the verified leaderboard uses private or semi-private games and requires a zero-data-retention agreement with model providers.
- Interactive environments reward efficient exploration as well as final success, so actions and cost are part of the result, not optional telemetry.
- ARC-AGI-3 is not comparable with ARC-AGI-1 or ARC-AGI-2; it tests interactive agency and memory over turns rather than one-shot grid transformation.

## How to Interpret Scores

- Compare only within one harness type; Standard and Provider Adapter rows are different measurement setups with large score gaps.
- Report actions and cost with completion, because brute-force search can raise completion while making the agent impractical.
- Use the 25 public demo games for development and the semi-private or private sets for claims; public demos are not the leaderboard set.
- Treat scores as agent-system results, not pure model results; prompt, memory policy and action budget are part of the system under test.

## Recommended Usage

- Use ARC-AGI-3 to evaluate agents that must explore unfamiliar environments and remember what they learn across turns, not static question answering.
- Report the harness, split, reasoning budget, actions and cost; keep Standard results separate from Provider Adapter results.
- Pair it with ARC-AGI-2 for one-shot abstraction and with a long-horizon agent benchmark such as The Agent Company when you need tool-based work.

## Related Benchmarks

- [ARC-AGI-2](./arc-agi-2.md) — static grid-transformation predecessor with its own leaderboard
- [ARC-AGI (Abstraction and Reasoning Corpus)](./arc-agi.md) — original ARC task family for one-shot pattern reasoning
- [Humanity's Last Exam (HLE)](./hle.md) — hard closed-ended knowledge benchmark, a different capability

## Relation to the Arsenal

ARC-AGI-3 is the interactive reasoning benchmark in the general-LLM group and points toward agent evaluation. It connects to ARC-AGI-2 and to agent-evaluation resources in content/benchmarks/agents and content/tools/evaluation-and-observability.

## Resources

- [ARC-AGI-3 page](https://arcprize.org/arc-agi/3)
- [Public demo game set](https://arcprize.org/tasks?v=3)
- [Leaderboard](https://arcprize.org/leaderboard)
- [Technical report (PDF)](https://arcprize.org/media/ARC_AGI_3_Technical_Report.pdf)
- [Developer docs](https://docs.arcprize.org/)
