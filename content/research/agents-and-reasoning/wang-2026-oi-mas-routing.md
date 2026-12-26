---
id: wang-2026-oi-mas-routing
title: "Orchestrating Intelligence: Confidence-Aware Routing for Efficient Multi-Agent Collaboration across Multi-Scale Models"
phase: agents-and-reasoning
venue: arxiv-preprint
year: 2026
authors:
  - "Wang, J."
  - "Zhao, S."
  - "Liu, J."
  - "Wang, H."
  - "et al."
arxiv_id: "2601.04861"
arxiv_url: "https://arxiv.org/abs/2601.04861"
pdf_url: "https://arxiv.org/pdf/2601.04861"
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: not-reproduced
result_status: current
has_code: false
tldr: "OI-MAS routes each multi-agent reasoning stage to a suitable model scale using confidence and state, reporting accuracy gains up to 12.88% while cutting cost up to 79.78% versus uniform large-model multi-agent baselines."
key_contribution: "It introduces a state-dependent routing policy across a heterogeneous pool of multi-scale LLMs plus a confidence-aware model-scale selector, so multi-agent roles use smaller models when task complexity allows."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - agents
  - reasoning
  - routing
  - orchestration
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: arXiv:2601.04861 (title, authors and abstract checked via arXiv API). Independent: Hugging Face Papers (https://huggingface.co/papers/2601.04861) confirms paper record; abstract-level review, no reproduction attempted."
---

## Overview

OI-MAS starts from a cost inefficiency in multi-agent systems: most frameworks deploy the same large LLM in every agent role even though different reasoning stages have different cognitive demands. The paper proposes a framework that adaptively selects models from a heterogeneous pool of multi-scale LLMs. It combines state-dependent routing of agent roles with a confidence-aware mechanism that chooses model scale based on task complexity, aiming to reduce reliance on the largest models without losing accuracy.

## Why it's in the Arsenal

- It extends model routing from single-call gateways to multi-stage, multi-agent reasoning, where role assignment and model scale interact.
- It reports both accuracy and cost changes, which is the relevant trade-off when deciding whether to run a smaller model in a debate or planning role.
- The state-dependent and confidence-aware components are separable design ideas that can be tested on existing multi-agent workflows.

## Core Contribution

The paper's contribution is a routing layer for multi-agent collaboration across a pool of models at different scales. A state-dependent routing mechanism selects agent roles and model scales as the reasoning process evolves, instead of fixing roles and models at the start. A confidence-aware mechanism conditions model-scale selection on task complexity, so the system can avoid calling the largest model at stages where smaller models suffice. Unlike routing a single user query between models, OI-MAS makes decisions inside a multi-agent trajectory, where the output of one stage becomes the input to another. This makes confidence calibration and state tracking part of orchestration, not only a gateway policy.

## Key Results

- OI-MAS improved accuracy by up to 12.88% while reducing cost by up to 79.78% compared with baseline multi-agent systems, according to the 2026 abstract.
- The paper reports that the framework consistently outperforms baseline multi-agent systems across its experiments, not only on the best-case configuration.
- The abstract does not identify the reasoning benchmarks, the model pool, the cost model, or the baseline frameworks, so the upper bounds on accuracy and savings cannot be audited from the record alone.

## Methodology

OI-MAS maintains a pool of multi-scale LLMs and a state-dependent routing mechanism that decides which agent role runs on which model at each stage of the reasoning process. A confidence-aware component uses task complexity to select model scale, reducing unnecessary calls to large models. The two mechanisms are combined in a multi-agent framework: the system tracks the evolving reasoning state, routes work to an appropriate model, and uses confidence signals to decide when to escalate to a larger model. The abstract reports comparison with baseline multi-agent systems in terms of accuracy and cost. The full paper is needed for how confidence is estimated, how routing is trained or prompted, and whether the cost measure includes routing overhead and retries.

## Practical Applicability

If your multi-agent workflow runs every role on the largest available model, this paper suggests making model scale part of the routing decision and reserving the largest model for stages where the system is uncertain or the task is complex. Start with a two-tier pool (small and large) and log the confidence signal and chosen model per stage so you can calibrate escalation thresholds on your own tasks. Keep a uniform-large baseline for comparison, because the reported savings depend on the cost ratios in your model pool and on how often escalations trigger.

## Limitations & Critiques

The abstract does not name the benchmarks, the model pool, or the cost basis, so the 12.88% accuracy and 79.78% cost figures are upper bounds without context. A confidence-aware router depends on calibrated uncertainty; if the small model is confidently wrong, the router may never escalate it, and the abstract does not report how such failures were measured. Routing roles and models inside a trajectory creates a credit-assignment problem when a downstream stage fails: it can be hard to tell whether the role assignment, the model scale, or the task decomposition was wrong. The paper also does not report latency or how much of the cost reduction comes from using smaller models versus avoiding calls. No code repository or independent reproduction was identified as of 2026-12-26.

## Reproductions & Follow-up Work

No independent reproduction or third-party evaluation was identified as of 2026-12-26. The paper is a 2026 preprint with no follow-up work listed in the arXiv API record. It relates to other adaptive-reasoning and multi-agent cost papers in this catalog, such as Ares and ReM-MoA, but uses model-scale routing rather than reasoning-effort or memory routing.

## Relation to the Arsenal

This entry belongs in `agents-and-reasoning` with routing and orchestration work such as `yang-2026-ares-adaptive-reasoning` and `ping-2026-rem-moa`. It also relates to gateway and model-routing tools in the catalog, though no verified implementation is named.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2601.04861)
- [arXiv](https://arxiv.org/abs/2601.04861) — record and abstract checked 2026-12-26
- [Hugging Face Papers discussion](https://huggingface.co/papers/2601.04861)
