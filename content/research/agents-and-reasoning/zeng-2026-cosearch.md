---
id: zeng-2026-cosearch
title: "CoSearch: Joint Training of Reasoning and Document Ranking via Reinforcement Learning for Agentic Search"
phase: agents-and-reasoning
venue: arxiv-preprint
year: 2026
authors:
  - "Zeng, H."
  - "Collins, L."
  - "Kumar, B."
  - "Shah, N."
  - "et al."
arxiv_id: "2604.17555"
arxiv_url: "https://arxiv.org/abs/2604.17555"
pdf_url: "https://arxiv.org/pdf/2604.17555"
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: not-reproduced
result_status: current
has_code: false
tldr: "CoSearch jointly trains a multi-step search agent and a generative document ranker with GRPO, after finding a fixed retriever trails an oracle retriever by up to 26.8% relative F1 across seven QA benchmarks."
key_contribution: "The paper treats retrieval as a trainable part of agentic search rather than a fixed tool, introduces semantic grouping to form GRPO groups for ranker inputs that vary by trajectory, and combines ranking-quality rewards with trajectory-level outcome feedback."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - agents
  - reasoning
  - retrieval
  - training
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: arXiv:2604.17555 (title, authors and abstract checked via arXiv API). Independent: Hugging Face Papers (https://huggingface.co/papers/2604.17555) confirms paper record; abstract-level review, no reproduction attempted."
---

## Overview

CoSearch targets a bottleneck in agentic search: most reinforcement-learning methods train the reasoning agent while treating the retriever as a fixed tool. The authors first measure the gap between a fixed retrieval system and an oracle retriever and report an improvement of up to 26.8% relative F1 from oracle retrieval across seven QA benchmarks. Against that baseline, they propose jointly training the multi-step reasoning agent and a generative document ranker with Group Relative Policy Optimization (GRPO), using a semantic grouping strategy and a composite reward.

## Why it's in the Arsenal

- It quantifies the retrieval bottleneck in agentic search with an oracle comparison before proposing a fix, which makes the motivation concrete.
- It trains both the reasoning agent and the ranking component, a departure from the common fixed-retriever setup in search-agent RL.
- The semantic grouping strategy addresses a real optimization problem: ranker inputs differ across reasoning trajectories, so standard grouped policy optimization needs a way to form comparable groups.

## Core Contribution

CoSearch treats retrieval as a jointly trained component of an agentic search loop. It trains a multi-step reasoning agent and a generative document ranking model via GRPO. Because the ranker sees different sub-queries depending on the reasoning trajectory, the authors introduce a semantic grouping strategy that clusters sub-queries by token-level similarity so GRPO can form optimization groups without additional rollouts. They also design a composite reward that combines ranking quality signals with trajectory-level outcome feedback, giving the ranker both immediate and long-term learning signals. The contribution is therefore less a new retriever architecture than a training recipe that aligns retrieval with the agent's reasoning trajectory.

## Key Results

- A preliminary experiment found that the gap between an oracle and a fixed retrieval system reaches up to +26.8% relative F1 improvement across seven QA benchmarks (2026), motivating joint training.
- CoSearch reports consistent improvements over strong baselines on seven single-hop and multi-hop QA benchmarks in 2026, with ablations validating the semantic grouping and composite reward design choices.
- The abstract does not provide the absolute scores or the size of CoSearch's gain over those baselines; those numbers require the full results tables.

## Methodology

CoSearch extends an agentic search loop in which the reasoning model iteratively issues queries and synthesizes retrieved evidence. The reasoning agent and a generative document ranker are optimized together with GRPO. To handle the fact that each trajectory yields different ranker inputs, semantic grouping clusters sub-queries by token-level similarity, creating groups for relative policy optimization without extra rollouts. The ranker's reward combines ranking quality signals with trajectory-level outcome feedback from the final answer, so the ranker is optimized for both immediate relevance and the downstream success of the search trajectory. The reasoning agent's policy is trained in the same loop, allowing query generation and document ranking to co-adapt. The full paper is needed for architecture, datasets, compute, and reward weighting details.

## Practical Applicability

If you train a search agent with reinforcement learning and leave the retriever frozen, this paper suggests measuring an oracle-retrieval ceiling first to see whether retrieval is your bottleneck. If the gap is large, consider making the ranker trainable with trajectory-level outcome rewards, and group sub-queries by similarity so the ranker gets valid comparative updates. In production, keep a frozen-retriever baseline and a held-out multi-hop QA set, because gains from joint training may depend on how the retriever handles queries that differ from the training distribution.

## Limitations & Critiques

The abstract does not name the seven QA benchmarks, the backbone models, or the absolute F1/EM scores, so the practical size of the gain is unclear. Joint training adds substantial complexity: two learned components, a rollout loop, and a composite reward with unspecified weights in the abstract. Semantic grouping by token-level similarity could merge sub-queries that look similar textually but require different evidence, or separate paraphrases with the same intent. The oracle gap is a diagnostic on seven benchmarks, not proof that trainable ranking closes the gap on open-web search, where the corpus is dynamic and noisy. No code repository or independent reproduction was identified as of 2026-12-26.

## Reproductions & Follow-up Work

No independent reproduction or third-party evaluation was identified as of 2026-12-26. The paper is a 2026 preprint. It relates to retrieval and memory entries in the catalog, and to search-agent tooling, but no implementation is verified here.

## Relation to the Arsenal

This entry belongs in `agents-and-reasoning` with tool-use and training work, and it also connects to `retrieval-and-memory` research on agentic search. It complements the catalog's search API and RAG evaluation entries without claiming a verified implementation link.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2604.17555)
- [arXiv](https://arxiv.org/abs/2604.17555) — record and abstract checked 2026-12-26
- [Hugging Face Papers discussion](https://huggingface.co/papers/2604.17555)
