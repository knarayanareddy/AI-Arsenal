---
id: "agent-performance-investment"
title: "Agent Performance Investment: Bigger Base Model vs Harness Engineering vs Domain Post-Training"
category: "model-selection"
decision_type: "fork"
decision_summary: "Improve an agent by upgrading the base model, engineering the harness around it, or post-training on domain tasks with verifiable feedback. Choose by failure type, data availability, and how fast tools change."
approaches:
  - name: "Upgrade the Base Model"
    description: "Adopt a stronger general model or provider endpoint without changing the harness or training data. This raises general reasoning and tool use quickly, but it does not fix missing tools, poor state handling, or domain-specific API knowledge."
    when_to_use:
      - "Failures are broad reasoning or language errors and a stronger model is available through the same interface."
      - "You need a fast capability step before investing in harness or training work."
    when_not_to_use:
      - "The agent repeatedly fails on tool schemas, missing context, or domain-specific APIs that a stronger general model cannot see."
      - "Latency, cost, privacy, or provider constraints rule out the larger model."
    tradeoffs:
      cost: "Higher per-token price or compute; no upfront engineering cost."
      latency: "Larger models often add latency, especially with long context or reasoning traces."
      accuracy: "Can improve broadly, but the harness remains a ceiling if tools and state are weak."
      flexibility: "High: change one model identifier, keep the stack."
      data-requirements: "None beyond API access and evaluation data to confirm the upgrade."
  - name: "Harness Engineering"
    description: "Improve the layer around the model: tool definitions, context management, planning, verification, guards, and reusable skills. The Harness orders decisions as code, learned skills, then the LLM; RSI-Galaxy evolves harness modules over MCP tasks."
    when_to_use:
      - "Failures cluster in tool selection, state handling, retries, or verification rather than raw reasoning."
      - "You can test harness variants against a fixed model and task set."
    when_not_to_use:
      - "The harness is already sound and the main gap is domain knowledge or a specialised action distribution."
      - "You cannot measure end-to-end task outcomes, so harness changes are guesswork."
    tradeoffs:
      cost: "Medium: engineering and evaluation time; no training run required."
      latency: "Can lower latency: The Harness reports a 0.001-second median reflex versus a 2.25-second median model reply in its setting."
      accuracy: "The Harness reports 72.12 Score on RoboDojo and 59.4% success on OSWorld, 13.0 points above the GUI policy alone. RSI-Galaxy reports gains on MCPMark, AutomationBench, and SkillsBench from harness evolution."
      complexity: "Medium to high: every tool, guard, and state transition needs tests."
      flexibility: "High: update a tool or guard without retraining the model."
  - name: "Domain Post-Training With Verifiable Feedback"
    description: "Train the model on tasks mined from your codebase or domain, using rewards that check both static constraints and execution outcomes. EditRL synthesises failing-before and passing-after tests and combines type checking with execution feedback."
    when_to_use:
      - "The domain has proprietary APIs, code, or conventions that a general model repeatedly misses."
      - "You can synthesize or collect verifiable tests and run RL or fine-tuning with execution feedback."
    when_not_to_use:
      - "Tools, schemas, or APIs change faster than you can retrain."
      - "You have no reliable verifier and would reward surface-level similarity."
    tradeoffs:
      cost: "High: data mining, test synthesis, RL or fine-tuning infrastructure, and evaluation."
      latency: "No extra inference harness needed if the behaviour is in the weights; training iteration is slow."
      accuracy: "EditRL raises the share of edits passing both type check and synthesized test from 71.7% to 85.4% on held-out tasks from a large industrial monorepo, 8.9 points above Muse Spark 1.3."
      data-requirements: "High: real developer sessions, failing-before and passing-after tests, and a static checker."
      complexity: "Very high: reward design, test validity, and regression evaluation."
key_factors:
  - "Whether failures are general reasoning errors or harness and domain-integration errors."
  - "Availability of verifiable tests, static checks, or execution feedback."
  - "How quickly tools, schemas, and APIs change."
  - "Latency, token cost, and privacy constraints on the base model."
  - "Ability to run controlled comparisons at a fixed model or fixed harness."
has_decision_framework: true
decision_tree: |
  flowchart TD
      Start["Agent fails on real tasks"] --> Type{"Do failures cluster in tool schemas, state, or domain APIs?"}
      Type -->|"Yes, tool or state"| Harness["Engineer harness, tools, and verification first"]
      Type -->|"Yes, domain API or code"| Verifier{"Can you synthesize or collect verifiable tests?"}
      Verifier -->|"Yes"| PostTrain["Domain post-training with static and execution rewards"]
      Verifier -->|"No"| Harness
      Type -->|"No, broad reasoning or language"| Model["Try a stronger base model and re-evaluate"]
      Harness --> Measure["Fix the model and compare harness variants; evolve only what the eval supports"]
confidence: "evolving"
tradeoffs_as_of: "2026-12-28"
related_decisions:
  - "choose-llm"
  - "choose-agent-framework"
  - "agent-harness-evaluation"
common_mistakes:
  - "Upgrading the base model when the harness never supplies the right tool or context; the stronger model still cannot see what is missing."
  - "Changing many harness modules at once without a fixed-model comparison, making the gain impossible to attribute."
  - "Training on execution feedback alone; EditRL's ablations show static and execution signals improve different checks and combining them yields a larger gain."
  - "Distilling or post-training on unverified trajectories, which rewards passing-looking output rather than a correct result."
  - "Ignoring inference cost after a training win; a domain-tuned model can be smaller or cheaper, but that must be measured."
tags: [agents, llm, fine-tuning, evaluation]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
status: "active"
enrichment_status: "draft"
---

## Overview

Agent teams often reach for a bigger model first. Recent papers posted on 2026-12-23 and 2026-12-24 show why that reflex can miss the binding constraint. The Harness puts deterministic code and learned skills before the model and reports large OSWorld gains; RSI-Galaxy treats prompts, planning, tools, memory, and compaction as modules to evolve; A4 allocates rollout sampling to high-uncertainty decision steps; and EditRL improves a coding agent by rewarding edits that pass both a type checker and a synthesized test. The question is where the next unit of performance is cheapest to buy: model capability, harness quality, or domain-specific training.

## The Decision

If failures cluster in tool selection, state, retries, or verification, improve the harness and tools before upgrading the model. If the task has proprietary APIs or code and you can verify outcomes, domain post-training with static and execution feedback is the direct fit. If failures are broad reasoning or language errors across many tasks, test a stronger base model first. These options are complementary, but changing all three at once destroys attribution. Fix one as a baseline, change one dimension, and measure on the same task set.

## Decision Framework

Classify failure cases before choosing an investment. A missing tool or wrong argument is a harness or interface bug; a model that ignores a known rule is a reasoning or instruction problem; an agent that cannot call an internal API correctly after seeing it is a domain-learning problem. Then inspect the data: harness engineering needs a fixed-model evaluation loop; post-training needs verifiable tests or a reliable outcome signal; a model upgrade needs a fair comparison on cost and latency as well as accuracy.

The recent evidence is specific, not universal. EditRL's joint pass rate rose from 71.7% to 85.4% on held-out tasks from one large industrial monorepo, with the largest gain, 17.4 points, on the largest edits. RSI-Galaxy reports gains from harness evolution on MCPMark Verified, AutomationBench, and SkillsBench with DeepSeek-V4.1-Flash-1017, plus an average 4.48-point gain for Codex. A4 reports 11.7% relative improvement over its strongest baseline across three interactive environments, but its abstract omits the environment names and absolute scores.

## Approach Deep-Dives

**Upgrade the base model.** Swapping models is the fastest experiment and should be the first check when errors look like general reasoning. Keep the harness, tools, and prompts fixed and evaluate a sample of real failures. If the stronger model does not solve harness-caused failures, stop and inspect the tool trace. Also track the cost side: a larger model can reduce retries enough to pay for itself, or it can increase spend with no task gain. RSI-Galaxy's base-model dependence is a useful reminder that harness gains and model gains interact.

**Harness engineering.** The Harness separates decisions into code, learned policy, and language model, with agent-written guards and a fixed command shield. Its reported 72.12 Score on RoboDojo and 59.4% on OSWorld show the harness can be a major lever; the 0.001-second reflex versus 2.25-second model reply shows why deterministic code should handle routine checks. RSI-Galaxy evolves five harness modules over MCP tasks and reports coverage rising from 52.4% to 79.5% across harness variants during data collection, with median turns falling from 40 to 24. A4 points to a related lever: allocate rollout budget to uncertain decision steps rather than sampling every step uniformly. Treat every harness change as an experiment with a fixed model and a clear metric.

**Domain post-training.** EditRL mines editing tasks from developer sessions, synthesises tests that fail before the reference edit and pass after it, and rewards edits that pass both the type checker and the test. On held-out tasks it reports 71.7% to 85.4% joint pass rate, 8.9 points above Muse Spark 1.3, with fewer tokens; ablations show static feedback and execution feedback improve different checks and combine for roughly twice the pass@1 gain of static alone. This is a strong pattern for proprietary codebases: verify the test and the static check, do not reward only a model's self-report. Without a verifier, post-training is the wrong investment.

## Common Mistakes

- **Blaming the model for a missing tool.** If the trace never calls the right API or receives stale state, a stronger model sees the same broken harness.
- **Changing multiple harness modules blindly.** Fix the model, change one module, and measure; otherwise gains and regressions cannot be attributed.
- **Rewarding only execution or only static checks.** EditRL's ablations show each signal catches different failures; combine them when the domain allows.
- **Training on a moving target.** EditRL works on real developer edits in a proprietary monorepo, but if your tools or APIs change every week, plan for continuous data refresh and evaluation.
- **Using a relative gain as a deployment decision.** A4's 11.7% relative improvement lacks absolute scores and environment names in the abstract; require the full table on your own tasks.

## When This Guidance Might Be Outdated

This page is marked evolving because the supporting papers are new and model-specific. EditRL's numbers come from one industrial monorepo; RSI-Galaxy's exact deltas depend on the base model and harness; A4's abstract does not name its environments. As base models improve tool use, the marginal return from harness engineering may fall, while new agent-native training methods may make domain post-training cheaper. Re-run the failure classification and a fixed-model comparison whenever the base model or tool surface changes.

## Related Decisions

- [Choosing a Model](./choose-llm.md) compares local and cloud model choices.
- [Choosing an Agent Framework](./choose-agent-framework.md) shapes how much harness you can control.
- [Agent Harness Evaluation: Model-Only Benchmarks vs Harness Differential Testing vs End-to-End Tasks](../evaluation-strategy/agent-harness-evaluation.md) explains how to measure harness changes.
- [The Harness: One Agent Harness for Anything that Acts](https://arxiv.org/abs/2612.39739) is a detailed example in the research catalogue.

## Resources

- [The Harness: One Agent Harness for Anything that Acts](https://arxiv.org/abs/2612.39739) — arXiv:2612.39739, posted 2026-12-23; code-first harness and reported OSWorld/RoboDojo results.
- [RSI-Galaxy: Evolve, Scale and Internalize Harness for General Agents](https://arxiv.org/abs/2612.41368) — arXiv:2612.41368, posted 2026-12-24; harness evolution and distillation.
- [EditRL: Adapting Coding Agents to Proprietary Code with Static Analysis and Execution Feedback](https://arxiv.org/abs/2612.39703) — arXiv:2612.39703, posted 2026-12-23; verified post-training for coding agents.
- [A4: Tree-Based Adaptive Action Anticipation and Allocation for LLM Agent Evolution](https://arxiv.org/abs/2612.40763) — arXiv:2612.40763, posted 2026-12-24; step-variance rollout allocation.
- [Choosing a Model](./choose-llm.md)

---
*Last reviewed: 2026-12-28 by repo-maintainer*
