---
id: "agent-refusal-calibration"
title: "Agent Refusal: Prompt Rules vs Calibrated Refusal Training vs Policy-Lease Abstention"
category: "model-selection"
decision_type: "spectrum"
decision_summary: "Choose how an agent abstains: prompt-level refusal rules, calibrated refusal post-training, authority-aware policy-lease abstention, or a retrieval-evidence threshold."
approaches:
  - name: "Prompt-Level Refusal Rules"
    description: "Tell the model in the system prompt when to refuse and how to phrase the refusal. Cheap and model-agnostic, but the rule can be ignored or degrade after task-specific tuning."
    when_to_use:
      - "The agent is early, refusals are rare, and a human reviews outputs."
      - "You need a baseline policy before collecting refusal examples."
    when_not_to_use:
      - "The agent was fine-tuned for tool use and must reliably detect unanswerable questions."
      - "Refusal is a safety or compliance control with side effects."
    tradeoffs:
      cost: "Low: a prompt change with no training data."
      latency: "Negligible: no extra model pass."
      accuracy: "Weak under distribution shift; Rotus identifies refusal collapse after agentic fine-tuning."
      complexity: "Low to write, hard to verify across models."
      flexibility: "High: change wording without retraining."
  - name: "Calibrated Refusal Post-Training"
    description: "Add a calibration stage that rewards valid refusals naming the missing evidence and penalises unnecessary tool calls. Rotus applies this to multimodal tool-use agents and evaluates zero-shot transfer."
    when_to_use:
      - "Questions mix answerable and unanswerable cases, and the agent must explain what evidence is missing."
      - "You can build or obtain tool-demanding refusal benchmarks and train on existing agent checkpoints."
    when_not_to_use:
      - "You cannot distinguish a valid refusal from a false refusal in training data."
      - "Every query is answerable and refusal only reduces coverage."
    tradeoffs:
      cost: "Medium to high: post-training data, reward design, and calibration runs."
      latency: "Low at inference when refusal behaviour is learned into the policy."
      accuracy: "Rotus reports higher refusal reliability and accuracy on HARD-X, MoHoBench, VizWiz, POPE, and MM-SafetyBench zero-shot; the abstract gives no numeric margins."
      data-requirements: "Needs refusal examples, missing-evidence explanations, and shortest successful tool-use rollouts."
      complexity: "High: calibration rewards must balance valid refusal against over-refusal."
  - name: "Policy-Lease Safe Abstention"
    description: "For authority-bearing actions, act only when a valid time-bounded lease covers the predicate; otherwise return an explicit abstain state and request fresh approval. This is about permission, not answerability."
    when_to_use:
      - "The agent may operate with stale or disconnected policy and an unsafe action is worse than no action."
      - "Policy can be expressed as time-bounded predicates with clear authority scopes."
    when_not_to_use:
      - "The uncertainty is about facts or evidence, not whether the agent has authority."
      - "The workflow cannot tolerate abstention or lacks a refresh path."
    tradeoffs:
      cost: "Medium: lease selection, expiry checks, and an approval or refresh path."
      latency: "Local lease check is fast; expired leases block until refreshed."
      accuracy: "The formal simulation reported zero false authorizations with budgeted leases, but tested no LLM or real tools."
      reliability: "Safe abstention protects authority at the cost of blocking actions when no sound lease exists."
      complexity: "High: lease selection under a budget is an optimisation problem."
  - name: "Retrieval-Evidence Threshold"
    description: "Abstain when support for a candidate answer is weak across retrieved results, or when the candidate is a pre-search hunch with poor cross-result support."
    when_to_use:
      - "The agent answers from web pages, documents, or memory and can count independent support."
      - "You can calibrate a support threshold on labelled answerable and unanswerable cases."
    when_not_to_use:
      - "There is one authoritative source; majority frequency would reject the right answer."
      - "The task requires a decision even when evidence is thin, with human escalation."
    tradeoffs:
      cost: "Medium: candidate extraction, deduplication, and support counting."
      latency: "Medium: extra parsing before deciding whether to answer."
      accuracy: "In a recorded search-agent study, a number on more than half the shown pages was gold 88% of the time versus 51% when on a quarter or fewer; a threshold is a heuristic, not a guarantee."
      data-requirements: "Needs diverse results and labels for unanswerable cases."
      flexibility: "High: works across retrieval sources if support is deduplicated."
key_factors:
  - "Whether the uncertainty is about facts, authority, or the agent's own ability to answer."
  - "The cost of a wrong answer versus a false refusal in the application."
  - "Availability of refusal examples or verifiable evidence-support labels."
  - "Side-effect severity and freshness of authorization for tool actions."
  - "Whether the agent was fine-tuned for tool use, which can cause refusal collapse."
has_decision_framework: true
decision_tree: |
  flowchart TD
      Start["Agent is unsure whether to act or answer"] --> Kind{"Is the uncertainty about permission or about evidence?"}
      Kind -->|"Permission or stale policy"| Lease["Policy-lease safe abstention with refresh path"]
      Kind -->|"Evidence or answerability"| Search{"Can evidence support be counted across independent results?"}
      Search -->|"Yes"| Threshold["Retrieval-evidence threshold with calibrated labels"]
      Search -->|"No, model refuses unreliably"| Training{"Can you build refusal examples and missing-evidence reasons?"}
      Training -->|"Yes"| Calibrate["Calibrated refusal post-training"]
      Training -->|"No"| Prompt["Prompt-level refusal rules plus human review"]
confidence: "evolving"
tradeoffs_as_of: "2026-12-28"
related_decisions:
  - "choose-guardrails-strategy"
  - "agent-tool-authorization"
  - "search-evidence-aggregation"
  - "llm-as-judge-vs-human-evaluation"
common_mistakes:
  - "Assuming a prompt refusal rule survives task-specific fine-tuning; Rotus identifies refusal collapse after agentic fine-tuning."
  - "Conflating permission abstention with answer abstention; a stale tool authority needs a lease or fresh approval, not a confidence threshold."
  - "Training a refusal stage without penalising unnecessary tool calls, which encourages the agent to keep calling tools instead of recognising missing evidence."
  - "Setting a majority-frequency threshold without deduplicating mirrors or handling a single authoritative source."
  - "Reporting refusal rate without answerable accuracy; a model that refuses everything looks safe but is useless."
tags: [agents, guardrails, tool-use, evaluation]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
status: "active"
enrichment_status: "draft"
---

## Overview

Refusal is not one decision. A search agent may need to decline because evidence is missing; an agent acting on stale authority may need to abstain because permission expired. Three arXiv papers posted on 2026-12-21 and 2026-12-24 separate these problems: Rotus calibrates refusal behaviour after agentic fine-tuning, Budgeted Policy Leases formalizes safe abstention under stale authority, and "A Good Hunch" shows how weak cross-result support can indicate a guess rather than a retrieved fact. This page decides which mechanism fits which kind of uncertainty.

## The Decision

If the agent is unsure whether it has permission to act, use authority-aware abstention with policy leases or fresh approval. If it is unsure whether an answer is supported, count independent evidence and use a calibrated refusal threshold; when the model refuses unreliably, add refusal calibration training. A prompt rule is a baseline, not a finished safety control. Do not mix permission and answerability in one refusal score: a high-confidence wrong answer is different from an action that lost its authorization scope.

## Decision Framework

Start with the consequence of the wrong action. A physical or financial tool call with stale authority needs a lease-style check and an explicit abstain state. A factual question needs an evidence policy: if support can be counted across independent results, a threshold may be enough; if the task is unanswerable and the model still calls tools or guesses, calibration training targets that behaviour. Evaluate both directions: refusal reliability on unanswerable cases and accuracy on answerable ones. Rotus reports improvements on both, but its abstract provides no numeric margins, so re-measure on your own mix.

## Approach Deep-Dives

**Prompt-level refusal rules.** A system prompt can define when to refuse and how to state what is missing. It costs little and can be tested immediately. The weakness is durability: Rotus's core observation is refusal collapse, where agents fine-tuned for tool use become worse at recognising unanswerable questions. Use prompt rules as a documented baseline and a fallback for low-risk agents, not as the only guardrail for a high-stakes one.

**Calibrated refusal post-training.** Rotus adds a post-training stage with rewards for valid refusals that name the missing evidence, a reason component, and a tool-use penalty when the agent takes more steps than the shortest successful tool-use rollout. It evaluates existing multimodal agents including CoF, DeepEyesV2, and Metis, introduces HARD and HARD-X, and reports zero-shot gains on HARD-X, MoHoBench, VizWiz, POPE, and MM-SafetyBench. The architecture implication is that calibration is a separate training objective: an agent optimized only for task success may lose the ability to abstain. Budget for refusal data and for monitoring over-refusal after calibration.

**Policy-lease safe abstention.** Kurni's paper treats a disconnected agent's authority as a time-bounded predicate commitment. The agent selects leases under a budget and can certify ALLOW or DENY; when no sound decision exists, it abstains. In a scripted simulation of 720 tool proposals, budgeted leases certified 92 ALLOW and 183 DENY decisions with zero false authorizations; stale-cache authorization returned 136 false allows, and blanket fail-closed admitted none. The formal evaluation did not test an LLM or real tools, so treat the zero-false-authorization result as a formal and simulation result, not a production guarantee.

**Retrieval-evidence threshold.** "A Good Hunch" found that a candidate number appearing on more than half of the shown pages was in the gold answer 88% of the time, versus 51% when it appeared on a quarter or fewer. That makes cross-result support a useful abstention signal, especially when the agent writes a candidate into its first query before seeing results. It is a heuristic: deduplicate mirrors, allow a single authoritative source, and calibrate the threshold on labelled unanswerable cases. Pair it with a refusal explanation so users know what evidence was missing.

## Common Mistakes

- **Using one refusal policy for permission and evidence.** A stale tool lease and an unsupported fact need different controls and different audit records.
- **Assuming fine-tuning preserves refusal.** Rotus exists because agentic fine-tuning can collapse refusal behaviour; measure unanswerable cases after every tuning run.
- **Penalising all refusals.** A model that declines everything will look safe on unanswerable tests and fail the product; track answerable accuracy alongside refusal reliability.
- **Treating a frequency threshold as proof.** Cross-result frequency is informative but not deterministic; deduplicate mirrors and handle authoritative single sources.
- **Leaving no refresh path.** Policy-lease abstention without a way to obtain fresh authority turns into a permanent denial of service.

## When This Guidance Might Be Outdated

This page is marked evolving because both the refusal-calibration and lease papers are new. Rotus reports zero-shot gains without numeric scores, and the policy-lease evaluation is synthetic and scripted. If model providers add native calibrated refusal or if agent protocols standardise revocation and lease renewal, the implementation split may change. The evidence-frequency threshold also depends on search result diversity, which varies by engine and task. Re-measure refusal reliability and answerable accuracy after any model, fine-tune, or tool change.

## Related Decisions

- [Layering LLM Guardrails](./../system-design/choose-guardrails-strategy.md) covers prompt, validator, and classifier layers.
- [Where to Enforce Agent Tool Permissions](../system-design/agent-tool-authorization.md) covers runtime receipts and leases.
- [Search Evidence Aggregation: First-Hit Acceptance vs Cross-Result Frequency vs Refusal Calibration](../data-strategy/search-evidence-aggregation.md) covers evidence-support thresholds.
- [LLM-as-Judge vs Human Evaluation vs Reference-Based Metrics](../evaluation-strategy/llm-as-judge-vs-human-evaluation.md) covers grading refusal quality.

## Resources

- [Calibrated Refusal Optimization for Multimodal Tool-Use Agents](https://arxiv.org/abs/2612.40753) — arXiv:2612.40753, posted 2026-12-24; Rotus.
- [When Can a Disconnected Agent Act? Budgeted Policy Leases and Safe Abstention Under Stale State](https://arxiv.org/abs/2612.41317) — arXiv:2612.41317, posted 2026-12-24; policy leases and safe abstention.
- [A Good Hunch: Search Agents Write Part of the Answer Before They See a Result](https://arxiv.org/abs/2612.40000) — arXiv:2612.40000, posted 2026-12-23; cross-result evidence frequency.
- [Layering LLM Guardrails](../system-design/choose-guardrails-strategy.md)

---
*Last reviewed: 2026-12-28 by repo-maintainer*
