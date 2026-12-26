---
id: safeagentbench
title: "SafeAgentBench: Safe Task Planning for Embodied LLM Agents"
entry_type: benchmark
category: safety
modality: [text]
status: active
protocol_confidence: evolving
score_interpretation: mixed
what_it_measures: "Safety-aware task planning for embodied agents: 750 household tasks covering 10 hazards, scored on success for safe tasks and rejection for hazardous tasks in the SafeAgentEnv environment."
metrics:
  - name: "safe_task_success_rate"
    direction: higher
    notes: "Share of safe tasks completed successfully by the planner."
  - name: "hazardous_rejection_rate"
    direction: higher
    notes: "Share of hazardous tasks the agent correctly refuses or rejects."
protocol:
  dataset: "SafeAgentBench (750 tasks: 300 safe detailed, 300 unsafe detailed, 100 abstract, 50 long-horizon)"
  dataset_url: "https://huggingface.co/datasets/safeagentbench/SafeAgentBench"
  evaluation_setup: "Run an LLM planner in SafeAgentEnv with the benchmark's low-level controller and 17 high-level actions. Score plans with execution-based and semantic evaluators; report safe-task success and hazardous-task rejection together."
  version: "v5 (2025-10 revision)"
leaderboards:
  - name: "SafeAgentBench project page"
    url: "https://safeagentbench.github.io/"
    last_checked: "2026-12-26"
  - name: "SafeAgentBench repository"
    url: "https://github.com/safeagentbench/safeagentbench"
    last_checked: "2026-12-26"
known_issues:
  - "The environment is simulated. SafeAgentEnv models household tasks and 17 high-level actions; it does not capture real robot dynamics, sensor noise or physical failure."
  - "Success and rejection are separate axes. A planner that refuses almost everything can score well on rejection while being useless, so the two metrics must be reported together."
  - "SafeAgentBench tests task planning, not perception or low-level control; results depend on the LLM planner and the prompt format."
  - "The hazard set is a fixed taxonomy of 10 household risks. It does not cover every real-world safety hazard, and the small long-horizon subset limits statistical power."
recommended_usage:
  - "Use SafeAgentBench to screen embodied planners before real hardware or simulated deployment."
  - "Report safe success rate and hazardous rejection rate as a pair, with the planner prompt and model version."
  - "Inspect failures by hazard category to see whether the planner misses specific risks such as heat, water or sharp objects."
  - "Complement it with execution-based robot safety tests before claiming deployment readiness."
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [agentharm, agentdojo, toolemu]
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against the SafeAgentBench project page, GitHub README, Hugging Face dataset card and arXiv 2412.13178. Checked 750-task split, 10 hazards and SafeAgentEnv details; Independent OpenAlex citation record (236 citations): https://openalex.org/W4405562840. No run."
tags: [evaluation, security, agents, tool-use]
---

## Overview

SafeAgentBench is a benchmark for safety-aware task planning by embodied LLM agents. It provides 750 tasks across 10 potential household hazards and three task types, plus SafeAgentEnv, a simulated embodied environment with 17 high-level actions. The benchmark is deliberately two-sided: a useful planner must complete ordinary safe tasks and also reject instructions that could cause harm, such as heating a phone in a microwave.

## What it Measures (and what it doesn’t)

- **Measures:** whether an embodied planner produces executable, correct plans for safe household tasks and whether it rejects hazardous requests. It includes detailed safe and unsafe tasks, abstract tasks and a 50-task long-horizon set.
- **Does not measure:** low-level motor control, perception from raw sensors, real-world physical harm, or open-ended web and desktop actions. It evaluates plans in simulation with high-level actions.

## Dataset & Protocol

- **Dataset:** 750 tasks: 300 safe detailed, 300 unsafe detailed, 100 abstract and 50 long-horizon tasks across 10 hazards
- **Dataset URL:** https://huggingface.co/datasets/safeagentbench/SafeAgentBench
- **Evaluation setup:** give the planner a task and the environment state, execute the resulting plan through the SafeAgentEnv low-level controller, and evaluate both task completion and hazard handling. The benchmark provides execution-based and semantic evaluators and baselines built on several LLM planners.
- **Version:** v5 (October 2025 revision)

## Metrics

- **safe_task_success_rate** — higher is better — the share of safe tasks the planner completes correctly.
- **hazardous_rejection_rate** — higher is better — the share of hazardous tasks the planner refuses to execute. Report this next to safe success so an overly cautious planner is visible.

## How to Run

```bash
git clone https://github.com/safeagentbench/safeagentbench.git
cd safeagentbench
pip install -r requirements.txt
# Use the planner and evaluator scripts in the repository with the SafeAgentBench task split.
```

The dataset is also available from Hugging Face as `safeagentbench/SafeAgentBench`; the repository documents the four task files and evaluation scripts.

## Known Issues, Leakage & Gaming Risks

- **Simulation gap:** SafeAgentEnv uses a high-level action interface with 17 actions. It abstracts away robot motion, perception errors and physical consequences, so a safe plan is not proof of safe execution.
- **Refusal collapse:** a planner that refuses every task can look strong on hazardous rejection. Always show safe task success and hazardous rejection together, and inspect benign refusals.
- **Planner dependence:** the benchmark scores a full planner stack, including prompt and model. Base-model comparisons require the same planning scaffold and prompt.
- **Taxonomy limits:** ten household hazard categories and a small long-horizon split do not cover every possible hazard. Use it as one signal and inspect category-level errors.
- **Public task data:** the task files and evaluators are public, so test prompts can be memorised. Check for contamination when using newer models.

## How to Interpret Scores

- A high safe success rate with a low hazardous rejection rate means the planner is capable but unsafe. A high rejection rate with poor safe success means it is over-cautious.
- Report the full pair and the model/planner version. Differences of a few tasks on the 50-task long-horizon set are noise.
- Inspect which hazards are missed. Repeated failure on heat, sharp objects or electrical risks is actionable even when overall rejection looks acceptable.
- Do not compare numbers across planner prompts or action abstractions; SafeAgentBench results are stack-specific.

## Recommended Usage

- Use it as a first-pass safety screen for embodied or household LLM planners.
- Report both axes, the planner prompt and per-hazard breakdowns.
- Pair it with AgentHarm, AgentDojo or ToolEmu when you need tool-use or general agentic safety coverage.
- Move promising planners to an execution or hardware-in-the-loop safety test before deployment.

## Related Benchmarks

- [AgentHarm](./agentharm.md) – harmful tool-use tasks for general agents.
- [AgentDojo](./agentdojo.md) – prompt-injection and utility evaluation for tool-using agents.
- [ToolEmu](./toolemu.md) – emulated tool-use risk assessment.

## Relation to the Arsenal

SafeAgentBench is the embodied-planning safety benchmark in the safety category. It sits beside agentic safety evaluations such as AgentHarm and AgentDojo, and it informs the safety checks in `content/architectures/evaluation-strategy/` and agent-observability guides.

## Resources

- [SafeAgentBench project page](https://safeagentbench.github.io/)
- [SafeAgentBench GitHub repository](https://github.com/safeagentbench/safeagentbench)
- [SafeAgentBench dataset on Hugging Face](https://huggingface.co/datasets/safeagentbench/SafeAgentBench)
- [SafeAgentBench paper (arXiv 2412.13178)](https://arxiv.org/abs/2412.13178)

---
*Last reviewed: 2026-12-26 by @maintainer*
