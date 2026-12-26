---
id: zhu-2026-multi-turn-rl
title: What Does Multi-Turn Reinforcement Learning Really Improve in LLM Agents?
phase: agents-and-reasoning
venue: arxiv-preprint
year: 2026
authors:
  - Zhu, K.
  - Jin, Z.
  - Tu, S.
  - Men, T.
  - et al.
arxiv_id: '2611.06483'
arxiv_url: https://arxiv.org/abs/2611.06483
pdf_url: https://arxiv.org/pdf/2611.06483
code_url: https://github.com/GaryStack/Rethinking-Agent-RL
venue_url: null
practical_applicability: medium
reproduction_status: code-available
result_status: current
has_code: true
tldr: 'Re-evaluates multi-turn agent RL with Pass@(K,T): gains depend on turn budget and concentrate in error recovery and long-horizon resilience rather than uniform single-step decision quality; BudgetMix RL varies interaction budgets during training.'
key_contribution: Separates trajectory-level RL gains from per-step policy improvement by sweeping sampling breadth K and interaction depth T, and proposes BudgetMix RL to make training robust to deployment-time turn limits.
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - agents
  - training
  - reasoning
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the arXiv record and the linked venue or third-party index page; title, authors, venue, code and reproduction fields checked. Abstract-level check only; no full-paper reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## Overview

Multi-turn reinforcement learning is a common recipe for long-horizon LLM agents, but its reported gains are sensitive to how many turns and samples the evaluation allows. This paper studies that sensitivity with Pass@(K,T), a metric that varies sampling breadth K and interaction depth T. It finds that trajectory-level RL benefits require sufficient turn budgets and that the improvement is not a uniform rise in single-step decision quality.

## Why it's in the Arsenal

- It questions a default assumption behind agent-RL reports: that higher training reward means better decisions at every step rather than better recovery over many steps.
- BudgetMix RL is a simple training intervention for teams whose deployment turn limits differ from the long rollouts used during training.

## Core Contribution

The paper decomposes what agentic RL actually improves. Across sampling breadth and interaction depth, it shows that advantages depend on turn budgets and concentrate in error recovery and long-horizon resilience, not in uniformly better one-step choices. It also discusses process-supervision signals and introduces BudgetMix RL, which varies interaction budgets during training so the policy sees both tight and generous execution settings.

## Key Results

- Pass@(K,T) sweeps show that trajectory-level RL advantages depend on sufficient turn budgets and diminish significantly when budgets tighten.
- The paper reports that gains concentrate in error recovery and long-horizon resilience rather than uniform single-step decision quality.
- BudgetMix RL, which varies interaction budgets during training, achieved robust performance across diverse execution settings in the authors' experiments.

## Methodology

The evaluation parameterises sampling breadth K and interaction depth T and measures agent outcomes with Pass@(K,T) rather than a single fixed-budget number. The authors compare trajectory-level RL, inspect process-supervision options, and train with BudgetMix RL, which samples different interaction budgets during training. The abstract reports robustness across execution settings but leaves the benchmark suite and model details to the full paper.

## Practical Applicability

If you train an agent with multi-turn RL, evaluate it under the turn limits and sampling budget you will actually deploy, not only under long training rollouts. When deployment budgets vary, mix budgets during training rather than fixing one horizon; and track recovery behavior separately from first-step accuracy so the benefit is attributed to the right mechanism.

## Limitations & Critiques

The abstract does not name the benchmarks, model sizes, training compute or the exact budget range used by BudgetMix RL, so the strength of the robustness claim is hard to size from the summary alone. Process-supervision discussion is described as preliminary. The arXiv metadata lists a project page rather than a code link; the project page's official GitHub repository (GaryStack/Rethinking-Agent-RL) was reachable on 2026-12-25. No independent reproduction was identified.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-25. The official GitHub repository at github.com/GaryStack/Rethinking-Agent-RL publishes the project code and was reachable on 2026-12-25, alongside the project page at rethinking-agentic-rl.github.io.

## Relation to the Arsenal

This entry fits with agent-training work such as AREX-2 and the Agent Error Dataset, and with evaluation practices that separate trajectory outcomes from step-level quality. It is also relevant to harness and budget-control tips in agents-and-orchestration.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2611.06483)
- [arXiv](https://arxiv.org/abs/2611.06483) — abstract and submission history checked 2026-12-25.
- [Project Page](https://rethinking-agentic-rl.github.io/)
- [Code](https://github.com/GaryStack/Rethinking-Agent-RL) — official repository linked from the project page; reachable 2026-12-25.
- [Hugging Face Papers discussion](https://huggingface.co/papers/2611.06483)
