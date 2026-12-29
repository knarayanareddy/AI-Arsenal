---
id: "mas-babel"
title: "MAS-Babel"
entry_type: benchmark
category: agents
modality:
  - text
  - code
status: active
protocol_confidence: evolving
score_interpretation: mixed
what_it_measures: "Whether multi-agent LLM architectures outperform single reasoning models on theoretical physics and competition mathematics, and at what cost."
metrics:
  - name: "task accuracy"
    direction: higher
    notes: "Share of physics or competition-mathematics problems answered correctly by the full system."
  - name: "cost per solved problem"
    direction: lower
    notes: "Token or monetary cost to reach a correct answer; multi-agent systems can be much more expensive than a single model."
  - name: "agreement-cascade cost share"
    direction: lower
    notes: "Cost of the cascade relative to the best tested single model when it reaches comparable accuracy; the paper reports 33%–61%."
protocol:
  dataset: "MAS-Babel: an open-source library of multi-agent architectures plus theoretical-physics and competition-mathematics evaluation tasks; the example notebook replays stored public TPBench answers."
  dataset_url: "https://github.com/AndriusT/MAS-Babel"
  evaluation_setup: "Instantiate TopologyAgent or CascadeAgent with model clients, a PromptSet, and a task string. Run the selected architecture and single-model baselines on the same physics and mathematics tasks, record accuracy and token or monetary cost, and report per-domain and cost-matched comparisons."
  version: "MAS-Babel release described in arXiv:2612.38051 (posted 2026-12-22)"
leaderboards:
  - name: "MAS-Babel repository and paper results (no live leaderboard)"
    url: "https://github.com/AndriusT/MAS-Babel"
    last_checked: "2026-12-28"
known_issues:
  - "The paper is a short six-page proceedings contribution across theoretical physics and mathematics; it is not a comprehensive ranking of agent architectures."
  - "Cost depends on provider prices, token accounting, retries, and model versions, so an accuracy-at-any-cost comparison can reverse when budgets are matched."
  - "A multi-agent topology adds orchestration prompts and rounds; differences can come from prompt scaffolding or extra sampling rather than role decomposition itself."
  - "The public tasks, example notebook, and stored answers may enter training data; use fresh problems or dated evaluation runs for deployment decisions."
recommended_usage:
  - "Compare multi-agent systems with single models at matched cost as well as matched accuracy; report both axes."
  - "Use the agreement cascade as a budget-control baseline: two inexpensive, diverse models answer in parallel and escalate only when they disagree."
  - "Report per-domain results for quantum field theory, high-energy physics, cosmology, and competition mathematics rather than one pooled score."
  - "Inspect the paper's mistake meta-analysis and your own failed runs to see whether gains come from critique, extra sampling, or error correction."
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: []
last_reviewed: "2026-12-28"
enrichment_status: draft
enrichment_notes: "Reviewed 2026-12-28. Official: GitHub AndriusT/MAS-Babel, arXiv:2612.38051 (posted 2026-12-22). README commands and the paper abstract describing MAS, agreement cascade cost 33–61%, and mistake analysis fetched. No hands-on run."
tags:
  - agents
  - evaluation
  - benchmark
  - reasoning
  - orchestration
  - research
---

## Overview

MAS-Babel asks whether multi-agent LLM systems are actually worth their cost on scientific reasoning tasks. Posted on 2026-12-22 as a short proceedings paper, it releases a library of common multi-agent architectures and uses it to compare systems with single reasoning models on theoretical physics and competition mathematics. The paper reports that multi-agent systems can improve accuracy but at significant cost, and that an agreement cascade can approach the best single model at 33%–61% of its cost.

## What it Measures (and what it doesn’t)

- **Measures:** task accuracy and cost of multi-agent architectures versus single models on physics and mathematics, plus a meta-analysis of when the systems make mistakes.
- **Does not measure:** other scientific domains, tool-augmented laboratory agents, online browsing, or production reliability; the evaluation uses reasoning benchmark questions and a small library of architectures.

## Dataset & Protocol

The repository exposes TopologyAgent, topology implementations such as peer review and a CascadeAgent, a PromptSet, and max-round controls. The README includes an agreement-cascade example that replays stored answers on public TPBench theoretical-physics problems without API keys, and an optional live cascade cell. The paper compares these systems with single models on benchmarks spanning quantum field theory, high-energy physics, cosmology, and competition-level mathematics.

- **Dataset:** MAS-Babel: an open-source library of multi-agent architectures plus theoretical-physics and competition-mathematics evaluation tasks; the example notebook replays stored public TPBench answers.
- **Dataset URL:** https://github.com/AndriusT/MAS-Babel
- **Evaluation setup:** Instantiate TopologyAgent or CascadeAgent with model clients, a PromptSet, and a task string. Run the selected architecture and single-model baselines on the same physics and mathematics tasks, record accuracy and token or monetary cost, and report per-domain and cost-matched comparisons.
- **Version:** MAS-Babel release described in arXiv:2612.38051 (posted 2026-12-22)

## Metrics

- **task accuracy** — higher is better — Share of physics or competition-mathematics problems answered correctly by the full system.
- **cost per solved problem** — lower is better — Token or monetary cost to reach a correct answer; multi-agent systems can be much more expensive than a single model.
- **agreement-cascade cost share** — lower is better — Cost of the cascade relative to the best tested single model when it reaches comparable accuracy; the paper reports 33%–61%.

Accuracy measures whether the final answer is correct. Cost measures token or monetary expenditure, which rises sharply when multiple agents critique each other or sample repeatedly. The agreement cascade combines independent inexpensive answers and escalates only on disagreement; its cost share is a way to compare accuracy gains against a cheaper baseline. Because accuracy and cost trade off, the score has no single direction.

## How to Run

Clone the repository and install the package in editable mode. Then open the example notebook that replays stored TPBench answers, or instantiate a TopologyAgent with your own model clients and prompts as shown in the README.

```bash
git clone https://github.com/AndriusT/MAS-Babel.git
cd MAS-Babel
pip install -e .
# Then open examples/agreement_cascade.ipynb for the offline TPBench cascade replay.
```

Live runs need provider API keys in the environment or supplied directly to the model client. Use `pip install -e ".[dev]"` for the development dependencies and check the examples directory for topology demos.

## Known Issues, Leakage & Gaming Risks

- The paper is a short six-page proceedings contribution across theoretical physics and mathematics; it is not a comprehensive ranking of agent architectures.
- Cost depends on provider prices, token accounting, retries, and model versions, so an accuracy-at-any-cost comparison can reverse when budgets are matched.
- A multi-agent topology adds orchestration prompts and rounds; differences can come from prompt scaffolding or extra sampling rather than role decomposition itself.
- The public tasks, example notebook, and stored answers may enter training data; use fresh problems or dated evaluation runs for deployment decisions.

The agreement cascade works only when member models make independent errors; sampling one model twice is weaker because it repeats its own mistakes. Multi-agent systems also spend more tokens on critique rounds, and a critic that is weaker than the generator can add noise. The paper's cost advantage is therefore conditional on model diversity, provider pricing, and a reliable agreement rule, not a general property of multi-agent prompting.

## How to Interpret Scores

- A multi-agent win in accuracy without a cost figure is incomplete; compare cost per correct answer or accuracy at a fixed budget.
- Use the agreement cascade as a baseline before deploying a heavier role-based topology; it can capture part of the benefit at lower spend.
- Check whether gains persist with the same generator model and a different critic; otherwise the result may be an extra-sampling effect.
- Treat the six-page study as a directional signal for physics and maths, not as evidence for software engineering or open-ended research agents.

## Recommended Usage

- Compare multi-agent systems with single models at matched cost as well as matched accuracy; report both axes.
- Use the agreement cascade as a budget-control baseline: two inexpensive, diverse models answer in parallel and escalate only when they disagree.
- Report per-domain results for quantum field theory, high-energy physics, cosmology, and competition mathematics rather than one pooled score.
- Inspect the paper's mistake meta-analysis and your own failed runs to see whether gains come from critique, extra sampling, or error correction.

Use MAS-Babel when deciding whether to add solver-critic or ensemble agents to a reasoning product. Start with a single strong model and a cost-matched cascade, then add heavier topologies only where an error-analysis shows critique or diversity helps. Keep per-task cost telemetry so a quality gain can be evaluated against spend.

## Related Benchmarks

Existing agent benchmarks such as GAIA and AgentBench test broad assistant tasks, while MAS-Babel isolates multi-agent reasoning on physics and mathematics and reports cost. Evaluation-methods benchmarks like RewardBench test judges; this entry is closer to a controlled architecture comparison for scientific reasoning.

## Relation to the Arsenal

MAS-Babel belongs in the multi-agent and reasoning evaluation lane. It gives teams a small, inspectable library and a cost-aware result to test against. Use it with the catalog's multi-agent architecture guidance and evaluation tips on cost per solved task, and pair it with domain-specific benchmarks before claiming scientific-research capability.

## Resources

- [GitHub repository](https://github.com/AndriusT/MAS-Babel)
- [Paper (arXiv:2612.38051)](https://arxiv.org/abs/2612.38051)

---
*Last reviewed: 2026-12-28 by repo-maintainer*
