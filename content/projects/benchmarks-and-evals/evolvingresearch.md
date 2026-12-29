---
id: evolvingresearch
name: EvolvingResearch
version_tracked: "2026-12"
artifact_type: dataset
category: evaluation
subcategory: evaluation
description: "Multi-turn deep research benchmark with 150 tasks and 543 turns that test adaptation to deepening, withdrawal, and direction changes"
github_url: "https://github.com/zjukg/EvolvingResearch"
license: "MIT"
primary_language: Python
org_or_maintainer: "zjukg"
tags: [evaluation, benchmark, agents, reasoning, research]
maturity: experimental
cost_model: open-source
github_stars: 1
trending_score: 0
last_commit: "2026-12-26"
docs_url: "https://github.com/zjukg/EvolvingResearch/blob/main/docs/EVALUATION_DETAILS.md"
demo_url: null
paper_url: "https://arxiv.org/abs/2612.41016"
paper_id: null
phase: benchmark-and-eval
domain: [language, reasoning, general-purpose]
relation_to_stack: [study-and-reference, build-on-top]
health_signals: [actively-maintained, research-origin, experimental]
ecosystem_role:
  - "Multi-turn research-agent benchmark that scores how well an agent tracks requirements that change across a conversation."
best_for:
  - "You evaluate deep research agents that need to keep or revise earlier requirements as a user deepens, withdraws, or redirects a request."
  - "You want turn-level metrics that separate continuing-requirement satisfaction, newly applicable work, and scope compliance rather than one final-answer score."
avoid_if:
  - "Your evaluation is single-turn question answering or report quality against a fixed request; EvolvingResearch deliberately changes requirements across turns."
  - "You need a large established leaderboard or independent reproduction; the repository is new and has a very small public star count."
upstream_dependencies: []
downstream_consumers: []
alternatives: [harbor, agentcompass]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Paper arXiv:2612.41016 and dataset released 2026-12-24; repo created 2026-12-24 and pushed 2026-12-26 (1 star, MIT). Read README, leaderboard and license on 2026-12-28; 150 tasks/543 turns, DeepSeek-V4-Pro judge; no scoring run."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

EvolvingResearch is a multi-turn benchmark and evaluation package for deep research agents whose user requirements change during a task. The arXiv paper and repository were released on 2026-12-24, and the leaderboard was expanded with six models on 2026-12-26. It builds on DRACO research queries and rubrics to create 150 tasks with 543 annotated turns across four scenarios: deepening, requirement withdrawal, direction switching, and mixed changes.

## Why it's in the Arsenal

Single-turn research benchmarks hand every agent the same fixed request and grade the final report. Real users interrupt, narrow, expand, or reverse requirements after seeing an intermediate answer, and an agent that writes a polished first report can still fail to preserve earlier constraints later. EvolvingResearch makes that adaptation measurable by giving every agent the same predefined sequence of user queries and re-scoring the complete report at each turn against the criteria currently in effect. The four scenario families turn an anecdotal failure mode into a repeatable evaluation.

## Architecture

Each task is a JSON episode with an ordered sequence of user queries and annotations for requirements and scope rules. The interaction protocol requires a continuous conversation: the agent receives the initial query, then each subsequent query after it answers, and returns a complete self-contained report at every turn. The evaluation code uses an LLM judge, with DeepSeek-V4-Pro-0813 as the primary judge for reported leaderboard results, to decide whether each applicable rubric criterion is satisfied and whether canceled or paused work was respected. Scores aggregate into Q (continuing requirement satisfaction), U (newly applicable requirement satisfaction), and P (scope compliance), and the overall score is the equally weighted average of the four scenario scores. The README reports 86.66% item-level agreement between the judge and human annotators on a sample of 35 reports.

## Ecosystem Position

EvolvingResearch belongs to the benchmark side of the evaluation stack rather than the execution side. [Harbor](./harbor.md) and [AgentCompass](./agentcompass.md) provide runners and modular infrastructure for tasks, environments, and agents, while EvolvingResearch supplies a fixed multi-turn dataset, judge prompt, and scoring protocol that can be plugged into a team's own research-agent harness. Compared with fixed-request deep research benchmarks, its distinguishing variable is requirement change; compared with general agent benchmarks such as [Terminal-Bench](./terminal-bench.md), it measures report adaptation and scope compliance rather than command-line task completion.

## Getting Started

```bash
python -m pip install -r requirements.txt

# After collecting model responses in the documented JSON format:
python -m eval.cli run \
  --dataset dataset/evolvingresearch_eval.json \
  --rollout /path/to/model_responses.json \
  --judge-model YOUR_JUDGE_MODEL \
  --judge-base-url https://your-endpoint.example/v1 \
  --num-run 5 \
  --workers 20 \
  --out outputs/model_name
```

Check `scores_complete: true` in `outputs/model_name/summary.json`, then read `summary.total`, `summary.Q`, `summary.U`, `summary.P`, and `scenario_scores.json`.

## Key Use Cases

1. **Research-agent regression testing**: run a new agent or prompt version through the 150-task set and compare Q, U, and P by scenario.
2. **Scope-compliance analysis**: inspect direction-switching tasks where an agent ignores withdrawn requirements or keeps working on canceled directions.
3. **Turn-level failure analysis**: use `judgments.json` and `scores.json` to locate the exact turn where satisfaction of continuing requirements drops.
4. **Benchmark adaptation**: reuse the scenario design and judge protocol when building an internal multi-turn evaluation for another professional workflow.

## Strengths

- Adds a realistic requirement-change dimension that fixed-request benchmarks miss, with turn-level scores instead of one opaque final number.
- Provides the dataset, judge prompts, scoring code, and a leaderboard in one repository under MIT.
- Separates continuing requirements, new requirements, and scope compliance, making different adaptation failures visible.
- Includes a documented human-agreement check for the judge rather than treating LLM grading as ground truth.

## Limitations

- The repository is brand new and has a very small public star count; the code and leaderboard have not yet been independently reproduced by a broad community.
- Tasks are adapted from the DRACO benchmark, so coverage and rubric style inherit DRACO's design choices and may not represent every research workflow.
- Judging depends on an external LLM endpoint and API key; scores can shift with judge model changes, and the reported human-agreement sample is only 35 reports.
- The benchmark evaluates report adaptation at four scenario types and does not cover tool execution, cost, latency, or long-horizon environment actions.

## Relation to the Arsenal

EvolvingResearch sits in the benchmark-and-eval phase as a dataset and scoring harness for deep research agents. Pair it with [AgentCompass](./agentcompass.md) or [Harbor](./harbor.md) when you need a runner and environment layer, and compare it with [Terminal-Bench](./terminal-bench.md) when separating research-report adaptation from command-line agent execution.

## Resources

- [GitHub repository](https://github.com/zjukg/EvolvingResearch)
- [Dataset JSON](https://github.com/zjukg/EvolvingResearch/blob/main/dataset/evolvingresearch_eval.json)
- [Evaluation guide](https://github.com/zjukg/EvolvingResearch/blob/main/docs/EVALUATION_DETAILS.md)
- [Paper (arXiv:2612.41016)](https://arxiv.org/abs/2612.41016)
- [Leaderboard section](https://github.com/zjukg/EvolvingResearch#leaderboard)

---
*Last reviewed: 2026-12-28 by @repo-maintainer — draft; source documents fetched 2026-12-28.*
