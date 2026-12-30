---
id: "lim-2026-elpac"
title: "Learning Efficient Linguistic Protocols for Agent Communication"
phase: "agents-and-reasoning"
venue: "arxiv-preprint"
year: 2026
authors:
  - "Lim, Z. W."
  - "Titov, I."
arxiv_id: "2612.39676"
arxiv_url: "https://arxiv.org/abs/2612.39676"
pdf_url: "https://arxiv.org/pdf/2612.39676"
code_url: null
venue_url: null
practical_applicability: "medium"
reproduction_status: "no-code"
result_status: "current"
has_code: false
tldr: "ELPAC learns human-readable communication protocols for multi-agent systems without updating model weights, accounting for sender length, receiver effort, and decoding cost; it cuts output tokens by 64% on average across five tasks."
key_contribution: "Optimizes agent-to-agent messages across three efficiency dimensions — sender output tokens, receiver processing effort, and architecture-specific decoding cost — through curriculum-based reflective optimization, keeping protocols readable and auditable."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags: ["agents", "orchestration", "efficiency", "reasoning", "new-arrival"]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: "draft"
enrichment_notes: "Fetched 2026-12-28: arXiv:2612.39676 abs page (HTTP 200) and arXiv API; posted 2026-12-23. Evaluated on five unnamed communication-intensive tasks and five model configurations; no code URL. Abstract-level review; no reproduction attempted."
---

## Overview

ELPAC addresses the cost of communication between LLM agents. Multi-agent systems often exchange verbose, redundant messages, but simply making messages shorter can increase the receiver's reasoning burden, and messages of equal length can have different decoding costs depending on the model architecture. The paper proposes Efficient Linguistic Protocols for Agent Communication, a lightweight framework that considers three dimensions: sender output length, receiver processing effort, and architecture-specific decoding efficiency. It learns human-readable communication protocols through curriculum-based reflective optimization without updating model parameters. Evaluation covers five communication-intensive tasks and five model configurations.

## Why it's in the Arsenal

- It treats inter-agent message design as an efficiency problem with three distinct costs, rather than assuming shorter messages are always cheaper.
- The protocols remain human-readable and auditable, unlike learned token codes or continuous embeddings that are hard to inspect.
- It reports both token savings and architecture-specific decoding effects, including speculative decoding and diffusion language models, which broadens the relevance beyond one inference stack.

## Core Contribution

The contribution is a framework for learning communication protocols that balances three efficiency dimensions: how many tokens the sender emits, how much processing the receiver needs to interpret them, and how efficiently the underlying model architecture decodes them. ELPAC uses curriculum-based reflective optimization across multiple tasks without updating model parameters. Because protocols stay in natural language, they remain auditable by people. The framework is positioned as a lightweight layer for multi-agent systems that already communicate through text, and it is evaluated for both output-token savings and decoding-efficiency effects on non-standard architectures.

## Key Results

Across five communication-intensive tasks and five model configurations, ELPAC reduces output token usage by 64% on average while maintaining comparable overall task performance. Ablations suggest that receiver reasoning feedback can improve cross-task generalization or token efficiency depending on the model, even when reasoning is disabled at inference time. Beyond token savings, ELPAC increases tokens generated per denoising step by 74% for DiffusionGemma and increases the mean number of tokens accepted per verification round by 8-22% for speculative decoding models. The abstract does not name the five tasks, the models, or the exact accuracy difference behind "comparable" performance.

## Methodology

ELPAC learns protocols through curriculum-based reflective optimization over multiple tasks, without updating model parameters. It accounts for sender output length, receiver processing effort, and architecture-specific decoding efficiency. The evaluation spans five communication-intensive tasks and five model configurations, and ablations test receiver reasoning feedback. It also measures effects on diffusion decoding (DiffusionGemma) and speculative decoding acceptance. The abstract does not describe the curriculum schedule, reflection prompts, or how the three efficiency terms are weighted; those details are needed to reproduce the protocol learning.

## Practical Applicability

For multi-agent pipelines that spend a large share of tokens on agent-to-agent chatter, ELPAC suggests optimizing message protocols rather than only shrinking prompts. The three dimensions are a useful checklist: measure sender tokens, receiver tokens or reasoning effort, and decoding behavior on your actual serving stack. Keep protocols human-readable so logs remain auditable. Because "comparable" task performance is not the same as parity, run a held-out accuracy check alongside token savings before deploying a compressed protocol. Receiver reasoning feedback may help generalization, but the effect depends on the model in this study.

## Limitations & Critiques

The abstract reports a 64% average token reduction and "comparable overall task performance" without naming the tasks, models, or confidence intervals, so the accuracy cost of compression is not visible. Five tasks and five model configurations are a narrow evaluation for a communication protocol meant to generalize across multi-agent systems. The framework assumes agents can reflect on and revise their protocols; it does not test opaque or non-linguistic channels, and it does not report compute cost for the optimization loop. A 64% average may hide large task-level variance. Human readability is asserted as a benefit but not evaluated with users. No code URL is linked, and no independent reproduction was identified as of 2026-12-28.

## Reproductions & Follow-up Work

The ELPAC protocol-learning code was not linked from the paper page. As of 2026-12-28, no independent evaluation of its token-savings or decoding claims was found.

## Relation to the Arsenal

ELPAC belongs with multi-agent coordination and efficiency work in agents-and-reasoning. It complements MAC-Nav and GCL-MAD, which also structure inter-agent messages, but ELPAC's objective is token and decoding efficiency while keeping protocols human-readable. It is also relevant to cost-reduction and orchestration tips in the catalog.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.39676)
- [arXiv](https://arxiv.org/abs/2612.39676) — record and abstract checked 2026-12-28
