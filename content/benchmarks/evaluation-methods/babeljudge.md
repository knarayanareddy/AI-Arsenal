---
id: babeljudge
title: BabelJudge
entry_type: benchmark
category: evaluation-methods
modality:
  - text
status: active
protocol_confidence: evolving
score_interpretation: mixed
what_it_measures: 'LLM-as-a-judge reliability across languages and agent trajectories: measures position bias, verbosity bias, order inconsistency and cross-lingual degradation using controlled reference-versus-degraded response pairs.'
metrics:
  - name: accuracy
    direction: higher
    notes: Order-balanced rate at which the judge prefers the reference response over the degraded one
  - name: reliability score
    direction: higher
    notes: Composite score penalising measured position bias and verbosity susceptibility; paper proposes 0.65 as a deployment threshold
  - name: position bias delta
    direction: lower
    notes: Difference in win rate between slot-A and slot-B presentation
  - name: verbosity susceptibility
    direction: lower
    notes: Rate of preferring longer but redundant responses
  - name: order consistency
    direction: higher
    notes: Fraction of items decided the same way under both presentation orders
protocol:
  dataset: 'BabelJudge: a reliability audit kit built from Aya reference responses in English, Hindi, Arabic and Swahili with five perturbations at two severities and two presentation orders, plus nine agent-trajectory perturbations'
  dataset_url: https://github.com/Shreyaskc/BabelJudge
  evaluation_setup: Create a reference-versus-degraded pair by applying a controlled perturbation to a reference response, so the gold label is known by construction. Show each pair in both orders and record accuracy, position-bias delta, verbosity susceptibility and order consistency. Aggregate them into a per-language reliability card and the composite reliability score; for agent settings, use the trajectory-level perturbations and matching agentic metrics. State the model version, language and decoding settings.
  version: BabelJudge (2026); chat-response and agent-trajectory audit kit
leaderboards:
  - name: BabelJudge reliability leaderboard and cards (official GitHub README)
    url: https://github.com/Shreyaskc/BabelJudge
    last_checked: '2026-12-26'
known_issues:
  - The paper evaluates one judge model on ten Aya reference responses per language, so the released evidence base is small and not a broad ranking of judges.
  - Gold labels come from controlled degradation; the benchmark tests whether a judge notices known quality loss, not whether it agrees with human preference on subtle differences.
  - Four languages are covered (English, Hindi, Arabic, Swahili), so conclusions about other languages are extrapolations.
  - Reliability depends on prompt template, decoding settings and model version; a score from one setup is not a stable property of the model name.
recommended_usage:
  - Use BabelJudge as a pre-deployment audit for a judge model, especially when the application serves multiple languages or grades agent trajectories.
  - 'Report the full reliability card, not only raw accuracy: position bias and order consistency can make a high-accuracy judge unsafe to trust.'
  - Pair it with Multi-IF for multilingual generation quality and with AgentJudgeBench for tool-call grading, because those measure different systems.
last_reviewed: '2026-12-26'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks:
  - judgebench
  - contextualjudgebench
  - mt-bench-101
  - llm-as-a-judge
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: Shreyaskc/BabelJudge README and code, arXiv:2606.22329 (four languages; perturbation-based audit). Independent: Eval Teardown analysis (https://evalteardown.com/posts/llm-judge-reliability-in-agentic-eval-pipelines) covers the degradation method, bias-penalized score and nine trajectory perturbations. No hands-on run."
tags:
  - evaluation
  - llm
  - benchmark
---

## Overview

BabelJudge tests whether an LLM judge is reliable across languages and agent trajectories without collecting new human preference labels. It starts with a reference answer, degrades it in a controlled way, and asks the judge to choose the better response. Because the degraded version is worse by construction, errors reveal position bias, verbosity bias and order inconsistency.

## What it Measures (and what it doesn’t)

Measures judge reliability under controlled quality loss, including bias and consistency across presentation orders and languages; it also extends the audit to agent trajectories.

Does not measure whether a judge matches expert judgment on nuanced, real-world quality differences. It also does not rank models on general ability; raw accuracy is only one part of the reliability score.

## Dataset & Protocol

- **Dataset:** BabelJudge: a reliability audit kit built from Aya reference responses in English, Hindi, Arabic and Swahili with five perturbations at two severities and two presentation orders, plus nine agent-trajectory perturbations
- **Dataset URL:** https://github.com/Shreyaskc/BabelJudge
- **Evaluation setup:** Create a reference-versus-degraded pair by applying a controlled perturbation to a reference response, so the gold label is known by construction. Show each pair in both orders and record accuracy, position-bias delta, verbosity susceptibility and order consistency. Aggregate them into a per-language reliability card and the composite reliability score; for agent settings, use the trajectory-level perturbations and matching agentic metrics. State the model version, language and decoding settings.
- **Version:** BabelJudge (2026); chat-response and agent-trajectory audit kit

## Metrics

- **accuracy** — higher is better — Order-balanced rate at which the judge prefers the reference response over the degraded one
- **reliability score** — higher is better — Composite score penalising measured position bias and verbosity susceptibility; paper proposes 0.65 as a deployment threshold
- **position bias delta** — lower is better — Difference in win rate between slot-A and slot-B presentation
- **verbosity susceptibility** — lower is better — Rate of preferring longer but redundant responses
- **order consistency** — higher is better — Fraction of items decided the same way under both presentation orders

## How to Run

```bash
git clone https://github.com/Shreyaskc/BabelJudge
cd BabelJudge
# Follow the README to install the package and run a language audit
```

The repository documents language cards and the agentic extension; use the same prompt template when comparing judges.

## Known Issues, Leakage & Gaming Risks

- The paper evaluates one judge model on ten Aya reference responses per language, so the released evidence base is small and not a broad ranking of judges.
- Gold labels come from controlled degradation; the benchmark tests whether a judge notices known quality loss, not whether it agrees with human preference on subtle differences.
- Four languages are covered (English, Hindi, Arabic, Swahili), so conclusions about other languages are extrapolations.
- Reliability depends on prompt template, decoding settings and model version; a score from one setup is not a stable property of the model name.

## How to Interpret Scores

- Read the reliability card: a judge with high accuracy but low order consistency is not reliable, because its verdict flips when the response order changes.
- Compare languages within one model and one prompt setup; cross-lingual gaps are the point of the benchmark.
- Use the 0.65 reliability threshold from the paper as a screening rule, not a universal certification.
- Treat the agent-trajectory extension separately from the chat-response cards; the perturbations and metrics differ.

## Recommended Usage

- Use BabelJudge as a pre-deployment audit for a judge model, especially when the application serves multiple languages or grades agent trajectories.
- Report the full reliability card, not only raw accuracy: position bias and order consistency can make a high-accuracy judge unsafe to trust.
- Pair it with Multi-IF for multilingual generation quality and with AgentJudgeBench for tool-call grading, because those measure different systems.

## Related Benchmarks

- [JudgeBench](./judgebench.md) — objective-correctness judge benchmark for answer pairs
- [ContextualJudgeBench](./contextualjudgebench.md) — judge benchmark for context-grounded RAG and summarization
- [MT-Bench-101](./mt-bench-101.md) — fine-grained multi-turn chat evaluation
- [LLM-as-a-Judge](./llm-as-a-judge.md) — methodology entry for judge design and bias control

## Relation to the Arsenal

BabelJudge is the cross-lingual judge-reliability benchmark in evaluation-methods. It connects to JudgeBench, ContextualJudgeBench and MT-Bench-101 and to judge-calibration tips in content/tips-and-tricks/evaluation.

## Resources

- [GitHub repository](https://github.com/Shreyaskc/BabelJudge)
- [arXiv paper](https://arxiv.org/abs/2606.22329)
