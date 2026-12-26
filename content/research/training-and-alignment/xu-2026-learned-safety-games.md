---
id: xu-2026-learned-safety-games
title: Scalable Runtime Safety Enforcement for Tool-Using LLM Agents via Learned Safety Games
phase: training-and-alignment
venue: other
year: 2026
authors:
  - Xu, R.
  - Dai, S.
  - Qiu, X.
  - Xu, C.
  - et al.
arxiv_id: '2612.23339'
arxiv_url: https://arxiv.org/abs/2612.23339
pdf_url: https://arxiv.org/pdf/2612.23339
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: Formulates tool-call enforcement as a two-player safety game and learns shields with self-play and MCTS; on AgentDojo with a live open-weight agent, attack success fell from 24.2% to 0.0%, with about 230 microsecond inference per decision.
key_contribution: Learns scalable runtime intervention policies for tool-using agents without exact state-space model checking, and shows specification-free policies can generalise to unseen attacks with a protection-versus-utility trade-off.
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - agents
  - security
  - alignment
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the arXiv record and the linked venue or third-party index page; title, authors, venue, code and reproduction fields checked. Abstract-level check only; no full-paper reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## Overview

Tool-using LLM agents act as stateful software systems, so safe execution of external actions matters for reliability. Prompt-injection attacks can induce harmful tool calls, while runtime defenses based on exact model checking face state-space explosion. This paper formulates tool-call enforcement as a two-player safety game and learns intervention strategies through self-play and policy/value-guided Monte Carlo tree search.

## Why it's in the Arsenal

- It offers a runtime enforcement layer for tool calls that scales beyond exact state-space analysis, which is a practical requirement for agents with many tools and long sessions.
- The paper evaluates both attack reduction and benign task utility, and reports a domain-dependent trade-off rather than claiming free safety.

## Core Contribution

The paper contributes a learned runtime shielding framework for tool-using LLM agents. Instead of exhaustively model-checking reachable states, it poses tool-call enforcement as a two-player safety game and learns intervention strategies via self-play and policy/value-guided MCTS. On AgentDojo with a live open-weight LLM agent, the shield reduced in-distribution attack success from 24.2% to 0.0%; the authors also test specification-free safety policies on unseen attacks and report inference latency around 230 microseconds per decision, excluding training and deployment overhead.

## Key Results

- On AgentDojo with a live open-weight agent, the learned shield reduced in-distribution attack success from 24.2% to 0.0%, with protection comparable to a probabilistic-monitoring baseline and more stable results than model-free reinforcement learning in the tested seeds.
- In scaling experiments, exact graph analysis exceeded a 60-second budget beyond six million reachable states, while learned-shield inference remained around 230 microseconds per decision.
- Specification-free safety policies generalised to unseen attacks, with domain-dependent trade-offs between protection and benign task utility.

## Methodology

Tool-call enforcement is modelled as a two-player safety game. Intervention strategies are learned through self-play and policy/value-guided Monte Carlo tree search, then evaluated on AgentDojo with a live open-weight LLM agent. The authors compare protection with a probabilistic-monitoring baseline and model-free RL across seeds, measure exact graph analysis cost as reachable states grow, time learned-shield inference, and test specification-free policies on unseen attacks.

## Practical Applicability

If you deploy tool-using agents in environments where prompt injection can trigger harmful actions, this paper suggests a learned runtime shield as an alternative to exhaustive policy checking. Prototype it as a monitor around tool calls, measure both attack success and benign task completion, and include the shield's own latency in your budget (the reported 230 microseconds excludes training and deployment overhead).

## Limitations & Critiques

The abstract reports AgentDojo results, not broader production workloads, and notes a domain-dependent protection-versus-utility trade-off. The 230-microsecond figure excludes training and other deployment overhead, and the shield still has to be retrained or adapted when tools, policies or threat models change. No code link was listed in the arXiv metadata checked on 2026-12-25, and no independent reproduction was identified.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-25. The arXiv record lists no code repository; reproducing the shield would require the safety-game formulation, training setup and AgentDojo harness from the paper.

## Relation to the Arsenal

This entry sits in training-and-alignment and connects directly to evaluation-and-safety benchmarks such as SABER and AgentDoG2. It is also relevant to guardrails and tool-use reliability work, where runtime enforcement complements prompt-level defenses.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.23339)
- [arXiv](https://arxiv.org/abs/2612.23339) — abstract and submission history checked 2026-12-25; arXiv comments note acceptance to the Agentic AI4SE Track at SANER 2027.
- [alphaXiv](https://www.alphaxiv.org/abs/2612.23339) — third-party paper page; reachable 2026-12-25.
