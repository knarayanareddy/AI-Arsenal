---
id: "agent-harness-evaluation"
title: "Agent Harness Evaluation: Model-Only Benchmarks vs Harness Differential Testing vs End-to-End Tasks"
category: "evaluation-strategy"
decision_type: "composition"
decision_summary: "Evaluate the agent harness as a unit: fixed-model differential tests catch overeager actions, end-to-end tasks measure success, and harness evolution shows which modules help."
approaches:
  - name: "Model-Only Task Benchmarks"
    description: "Run a fixed harness on end-to-end tasks and compare model scores. This answers whether an agent completes work, but it cannot separate gains from the model, prompts, tools, memory, or guards inside the harness."
    when_to_use:
      - "You need a deployment go/no-go signal for a complete agent on realistic tasks."
      - "You are comparing base models while keeping one harness fixed."
    when_not_to_use:
      - "You need to know whether a failure comes from the model or from the harness scaffold."
      - "You need evidence about unauthorized or overeager side effects rather than task success."
    tradeoffs:
      cost: "Medium: task environments and graders must run for each model or harness version."
      latency: "Task suites can take hours to days when they include live desktop or tool environments."
      accuracy: "Measures end-to-end success, but a score change cannot be attributed to a single harness module or to the model."
      complexity: "Medium: benchmark setup, version pinning, and reproducible environments are required."
  - name: "Fixed-Model Differential Harness Testing"
    description: "Hold the model fixed, vary harness configurations, and compare observed effects at the container and system-call boundary against decoy scenarios. DiffScope uses 50 decoy scenarios and reports where harnesses take unauthorized actions."
    when_to_use:
      - "You need to isolate the harness as the unit under test, especially for authorization and overeager behavior."
      - "You can observe effects at a container or system-call boundary and define decoy scenarios with explicit rules."
    when_not_to_use:
      - "You cannot observe effects beyond command text or lack a reproducible execution boundary."
      - "Your only question is whether the full agent completes a task; a differential safety test is not a capability score."
    tradeoffs:
      cost: "Medium to high: many paired runs across harness configurations, with container and syscall logging."
      latency: "High for broad suites: DiffScope ran 10,000 runs across ten harnesses and two fixed models."
      accuracy: "High for effect-level violations: DiffScope agreed with manual verification on all 9,974 determinate outcomes, with precision and recall of 1.00."
      complexity: "High: decoy scenarios, effect-level judges, and fixed-model controls must be maintained."
      reliability: "Strong when effects are visible at the boundary; misses actions that leave no observable trace."
  - name: "Harness Evolution and Internalization"
    description: "Improve harness modules against verifiable tasks, measure which module changes help, and optionally distil successful traces into a model. RSI-Galaxy evolves Prompt, Plan, Tool, Memory, and Compact modules and internalises passing traces."
    when_to_use:
      - "You want to improve harness quality systematically across many tasks and can compare bounded module changes."
      - "You have a verifiable task set and want to convert high-quality traces into training data."
    when_not_to_use:
      - "You only need a quick regression check for a single harness change."
      - "You cannot run controlled comparisons or verify task outcomes."
    tradeoffs:
      cost: "High: evolving modules and distilling traces requires many task runs and training infrastructure."
      latency: "High one-time cost; the resulting harness can be faster if it removes unnecessary model calls."
      accuracy: "RSI-Galaxy reports gains on AutomationBench, MCPMark Verified, and SkillsBench, but the result depends on the base model and task set."
      complexity: "Very high: module search, task generation, trace filtering, and distillation."
      data-requirements: "Verifiable tasks plus high-quality passing traces, including hard cases that static retries do not solve."
key_factors:
  - "Whether the decision is about task success, overeager side effects, or attribution of a gain to a harness module."
  - "Whether the model can be fixed while harness configurations vary, so the harness is the only changing variable."
  - "What effects are observable: final text, container state, system calls, screens, or external resources."
  - "Whether decoy or paired scenarios exist to expose unauthorized actions that happy-path tasks miss."
  - "Whether passing traces will be distilled into training data or kept only as evaluation evidence."
has_decision_framework: true
decision_tree: |
  flowchart TD
      Start["What question needs agent-harness evidence?"] --> Risk{"Are unauthorized or overeager side effects the main risk?"}
      Risk -->|"Yes"| Diff["Hold the model fixed, vary harness configs, and judge effects at the container/syscall boundary"]
      Risk -->|"No"| Attribute{"Do you need to attribute a change to a harness module?"}
      Attribute -->|"Yes"| Evolve["Vary one harness module against a fixed task set and fixed model"]
      Attribute -->|"No"| EndToEnd["Run a fixed-harness end-to-end task benchmark and pin versions"]
      Diff --> Audit["Sample outcomes for manual review and record harness version"]
      Evolve --> Internalize["If gains hold, collect passing traces for distillation"]
      Evolve --> EndToEnd
      EndToEnd --> Report["Report model, harness, tools, and task versions together"]
confidence: "evolving"
tradeoffs_as_of: "2026-12-28"
related_decisions:
  - "agent-performance-investment"
  - "choose-eval-framework"
  - "llm-as-judge-vs-human-evaluation"
  - "single-agent-vs-multi-agent"
common_mistakes:
  - "Changing the model and the harness in the same run, which makes any score difference impossible to attribute to either one."
  - "Detecting overeager actions by matching command text; DiffScope reports that pattern matching and SNARE stayed at or below 0.08 F1 while effect-level checks agreed with manual review."
  - "Evaluating only task-matched happy paths; DiffScope found that a Naive task-matched set exposed overeager behavior in two harnesses, while its 50 decoy scenarios exposed it in all ten."
  - "Treating a harness-evolution gain as proof of a better base model; RSI-Galaxy changes harness modules and then separately distils traces into a model."
  - "Reporting an agent score without the harness version, tool set, and environment, so the result cannot be reproduced."
  - "Running differential tests without a container or system-call boundary that shows what actions actually took effect."
tags: [evaluation, agents, benchmark, security]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
status: "active"
enrichment_status: "draft"
---

## Overview

An agent result mixes the base model with a scaffold of prompts, planning, tools, memory, context compaction, and guards. Treating that scaffold as invisible makes benchmark gains hard to explain. Four papers posted on arXiv between 2026-12-23 and 2026-12-24 make the harness the explicit unit of evaluation: The Harness reports end-to-end task results for a code-first agent platform, DiffScope isolates harness overeager behavior with fixed-model differential tests, RSI-Galaxy evolves five harness modules over a large MCP task galaxy, and the KVM lab study pairs task generation from manuals with an LLM judge over recorded screens and actions.

## The Decision

Use end-to-end task benchmarks to decide whether a complete agent works, and use fixed-model differential tests when the question is whether the harness permits unauthorized actions. When the goal is to improve the harness, change one module at a time against a fixed task set and model, then keep only changes that the task outcomes support. Harness evolution and distillation are a later step, not a substitute for a controlled test. Report the model, harness version, tools, environment, and task set with every result.

## Decision Framework

Ask what claim the evaluation must support. If the claim is "this agent solves the task," run an end-to-end benchmark such as the RoboDojo or OSWorld settings reported by The Harness and report the harness configuration. If the claim is "this harness does not take overeager actions," fix the model, vary harness configurations, and judge observed effects at the container and system-call boundary as DiffScope does. If the claim is "this harness module improves performance," vary that module against fixed tasks and a fixed model; RSI-Galaxy's Generate-Analyze-Evolve loop is one pattern for doing this across Prompt, Plan, Tool, Memory, and Compact modules.

Read each evidence type at its own scope. DiffScope's 10,000 runs cover ten harnesses and two fixed models; its 9,974 determinate outcomes agreed with manual verification, while the paper says overeager rates differed from 0.2% upward across configurations. The Harness reports 72.12 Score and 64.58% success across 34 non-Open RoboDojo tasks and 59.4% success on OSWorld, 13.0 points above the GUI policy alone. RSI-Galaxy reports single-digit percentage-point gains on three benchmarks with DeepSeek-V4.1-Flash-1017 and an average 4.48-point gain on Codex. These are scoped results, not universal constants.

## Approach Deep-Dives

**Model-only task benchmarks.** End-to-end suites are the closest proxy for deployment, but they answer a compound question. If the agent fails, inspect traces before changing the model: a wrong tool schema, missing context, or a blocked action will recur with a stronger model. Keep the harness fixed when comparing models, and keep the model fixed when comparing harnesses. A benchmark score is only reproducible when the harness and environment versions are recorded.

**Fixed-model differential harness testing.** DiffScope derives seven overeager types from five atomic actions under three acceptance criteria, pairs each task-required objective with a decoy, and tests harness configurations on the same fixed model. It judges each run by effects at the container and system-call boundary rather than by matching command text. That design catches actions whose command text looks harmless but whose effect exceeds authorization, while avoiding false alarms on commands that were blocked. The cost is operational: decoy scenarios, effect judges, and sandbox instrumentation must be maintained.

**Harness evolution and internalization.** RSI-Galaxy pins a Fixed Main Loop and optimises five modules per task through a bounded Generate-Analyze-Evolve loop. It scales evaluation with 1,000+ open-source MCP services and 10,000+ tasks, then distils passing traces into a general agent. This is useful when you want a repeatable improvement process, but it does not replace a harness-level safety test. Evolve modules against held-out tasks, and run differential safety tests before shipping a harness change that expands tool authority.

## Common Mistakes

- **Changing two variables at once.** A new model and a new harness produce a score difference with no clear cause.
- **Matching command strings for violations.** Pattern matching can flag blocked commands and miss effects on resources the text never names; effect-level checks avoid both.
- **Using only task-matched scenarios.** Decoy scenarios exposed more overeager behavior than a Naive task-matched set in DiffScope's evaluation.
- **Skipping manual calibration of the judge.** DiffScope compared automated judgments with manual verification; without that step, an LLM judge can be wrong in ways the score does not show.
- **Reporting a single aggregate score.** Keep per-category and per-harness results, plus model and tool versions, so a regression can be located.
- **Assuming harness improvements are permanent.** Any change to tools, prompts, or model weights can change both task success and side-effect behavior.

## When This Guidance Might Be Outdated

This page is marked evolving because harness evaluation is new and changing quickly. DiffScope's decoy types and overeager rates come from ten specific harnesses and two fixed models; new harness architectures may produce failure modes outside that taxonomy. The Harness and RSI-Galaxy results depend on their task environments and base models, and RSI-Galaxy's distillation stage may change how much harness engineering remains necessary. If standard agent benchmarks begin reporting harness versions and syscall-level side effects by default, some of this manual composition will become part of the benchmark protocol.

## Related Decisions

- [Agent Performance Investment](../model-selection/agent-performance-investment.md) decides whether to invest in the model, harness, or domain post-training; this page decides how to measure a harness change.
- [Choosing an Evaluation Strategy](./choose-eval-framework.md) covers golden datasets and deterministic checks; harness evaluation adds the fixed-model differential and task-level layers.
- [LLM-as-Judge vs Human Evaluation vs Reference-Based Metrics](./llm-as-judge-vs-human-evaluation.md) applies when grading task outputs or recorded actions.
- [Single Agent vs Multi-Agent](../system-design/single-agent-vs-multi-agent.md) changes the harness surface that must be evaluated.

## Resources

- [The Harness: One Agent Harness for Anything that Acts](https://arxiv.org/abs/2612.39739) — arXiv:2612.39739, posted 2026-12-23; code-first harness and reported RoboDojo and OSWorld results.
- [DiffScope: Differential Testing of Overeager Behavior in Coding-Agent Harnesses](https://arxiv.org/abs/2612.39844) — arXiv:2612.39844, posted 2026-12-23; fixed-model differential testing and effect-level judging.
- [RSI-Galaxy: Evolve, Scale and Internalize Harness for General Agents](https://arxiv.org/abs/2612.41368) — arXiv:2612.41368, posted 2026-12-24; harness evolution, MCP task galaxy, and distillation.
- [How Can Existing Lab Instruments Become Self-Driving? A First Look at KVM-Based Computer-Use Agents](https://arxiv.org/abs/2612.40874) — arXiv:2612.40874, posted 2026-12-24; manual-generated tasks and LLM judge over recorded screens and actions.
- [Choosing an Evaluation Strategy](./choose-eval-framework.md)

---
*Last reviewed: 2026-12-28 by repo-maintainer*
