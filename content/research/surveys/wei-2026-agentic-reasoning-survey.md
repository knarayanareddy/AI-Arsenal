---
id: wei-2026-agentic-reasoning-survey
title: "A Survey of Agentic Reasoning for Large Language Models: Towards Recursively Self-Improving and Collective Agents"
phase: surveys
venue: other
year: 2026
authors:
  - "Wei, T."
  - "Li, T."
  - "Liu, Z."
  - "Ning, X."
  - "et al."
arxiv_id: "2601.12538"
arxiv_url: "https://arxiv.org/abs/2601.12538"
pdf_url: "https://arxiv.org/pdf/2601.12538"
code_url: "https://github.com/weitianxin/Awesome-Agentic-Reasoning"
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: true
tldr: "This survey maps agentic reasoning across foundational single-agent capabilities, self-evolving agents, and collective multi-agent systems, separating in-context orchestration from post-training methods."
key_contribution: "It organizes agentic reasoning into three layers (foundational, self-evolving, and collective) crossed with two training paradigms (in-context reasoning and post-training reasoning), then connects that map to applications, benchmarks, and open deployment challenges."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - agents
  - reasoning
  - research
  - planning
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Verified against the arXiv API record fetched 2026-12-26 (2601.12538; title, 29 authors, TMLR acceptance comment and abstract); companion GitHub URL returned HTTP 200 on 2026-12-26. Venue enum has no TMLR value, so venue is other; abstract-level check only."
---

## Overview

This survey gives a map of agentic reasoning for LLMs, moving from single-agent planning, tool use, and search to self-improving and collective multi-agent systems. The authors distinguish in-context reasoning that scales test-time interaction through orchestration from post-training reasoning that shapes behavior with reinforcement learning or supervised fine-tuning. The arXiv comment states that the paper was accepted by TMLR, and the accompanying repository indexes work in this area.

## Why it's in the Arsenal

- It gives engineering readers a single organizing frame for choosing between prompting/orchestration methods and post-training methods.
- The three-layer split (foundational, self-evolving, collective) separates capabilities that are often mixed together in agent papers.
- The companion repository is live and can serve as a reading list for teams that need to go deeper than the survey text.

## Core Contribution

The survey's contribution is a two-axis organization of agentic reasoning. Along one axis, it characterizes environmental dynamics in three layers: foundational agentic reasoning for single-agent planning, tool use, and search in stable environments; self-evolving reasoning for refinement through feedback, memory, and adaptation; and collective reasoning for multi-agent coordination, knowledge sharing, and shared goals. Along the second axis, it separates in-context reasoning, which relies on structured orchestration at test time, from post-training reasoning, which optimizes behavior with RL and supervised fine-tuning. The authors then review frameworks across science, robotics, healthcare, autonomous research, and mathematics, and outline challenges such as personalization, long-horizon interaction, world modeling, scalable multi-agent training, and governance for deployment.

## Key Results

- The survey proposes a unified roadmap that spans foundational, self-evolving, and collective agentic reasoning rather than treating them as separate literatures (2026).
- It connects in-context orchestration and post-training approaches to applications and benchmarks in science, robotics, healthcare, autonomous research, and mathematics, according to the abstract.
- As a survey it reports no new experimental scores; its value is the taxonomy and the cited corpus, not a measured benchmark result.

## Methodology

The authors synthesize prior work into a layered taxonomy and review representative frameworks under that taxonomy. Environmental dynamics are described at three levels: stable single-agent capabilities, self-evolution through feedback and memory, and collective multi-agent reasoning. The survey then crosses those levels with a distinction between in-context reasoning and post-training. It maps representative methods to application domains and benchmarks and closes with open problems in personalization, long-horizon interaction, world modeling, multi-agent training, and governance. The arXiv comment links a companion GitHub repository, which returned HTTP 200 on 2026-12-26. The survey does not run a meta-analysis with pooled effect sizes; readers should use it as a navigation map.

## Practical Applicability

If you are deciding how to improve an agent's reasoning, this survey suggests first locating the problem in its three-layer map: whether you need better single-agent planning and tool use, feedback-driven self-evolution, or multi-agent coordination. Then decide whether the fix belongs in context orchestration or in post-training. Use the taxonomy to keep a design discussion from mixing prompt-level search with RL-trained behavior, and use the companion repository to find primary papers for the specific layer you choose.

## Limitations & Critiques

As a survey, it does not provide new experiments, effect sizes, or a controlled comparison of the methods it reviews, so claims about which approach is best must be checked against the primary papers. The literature in agentic reasoning changes quickly, and the abstract does not state a search cutoff or inclusion criteria, so coverage after the writing date is not guaranteed. The three-layer and two-paradigm axes are organizing choices; some systems combine in-context orchestration with post-training, which can make category boundaries blurry. No independent reproduction or critical review of the survey was identified as of 2026-12-26. The venue is recorded as `other` because the taxonomy has no TMLR value; the arXiv comment states TMLR acceptance.

## Reproductions & Follow-up Work

No empirical result is reproduced because this is a survey. The companion repository at weitianxin/Awesome-Agentic-Reasoning was reachable on 2026-12-26. No third-party critique or follow-up survey was identified from the arXiv record as of that date.

## Relation to the Arsenal

This survey belongs in `surveys` and connects to earlier foundational entries such as `wei-2022-chain-of-thought`, `yao-2022-react`, and `shinn-2023-reflexion` in `agents-and-reasoning`, as well as to 2026 adaptive-reasoning entries like Ares, RACE, and ALAR. It is a map of that cluster rather than a method entry of its own.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2601.12538)
- [arXiv](https://arxiv.org/abs/2601.12538) — record, TMLR acceptance comment, and abstract checked 2026-12-26
- [Companion repository](https://github.com/weitianxin/Awesome-Agentic-Reasoning) — linked in the arXiv comment; returned HTTP 200 on 2026-12-26
- [Hugging Face Papers discussion](https://huggingface.co/papers/2601.12538)
