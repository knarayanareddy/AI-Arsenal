---
id: "wu-2026-task-compilers"
title: "Coding Agents as Task Compilers: From Specifications to State-Centric Visual Control Specialists"
phase: "agents-and-reasoning"
venue: "arxiv-preprint"
year: 2026
authors:
  - "Wu, Z."
  - "Dong, H."
  - "An, G."
  - "Yan, Y."
  - "et al."
arxiv_id: "2612.40577"
arxiv_url: "https://arxiv.org/abs/2612.40577"
pdf_url: "https://arxiv.org/pdf/2612.40577"
code_url: null
venue_url: null
practical_applicability: "medium"
reproduction_status: "no-code"
result_status: "current"
has_code: false
tldr: "SCTC uses coding agents offline to compile a task specification into a reusable visual-control specialist with a state/memory module, visual encoder, and policy, cutting Craftax runtime about 70x while matching direct-agent reward."
key_contribution: "Reframes coding agents as task compilers rather than online controllers: concentrate model calls at development time, emit a frozen specialist with a stable state interface for reuse, and support localized recompilation when inputs shift."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags: ["agents", "code-gen", "planning", "new-arrival"]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: "draft"
enrichment_notes: "Fetched 2026-12-28: arXiv:2612.40577 abs page (HTTP 200) and arXiv API; posted 2026-12-24. Evaluated on manipulation tasks, Craftax, and Minecraft; no code URL on abs page. Abstract-level review; no reproduction attempted."
---

## Overview

This paper changes the role of a coding agent in visual control. Instead of keeping the coding agent in the runtime loop as the controller, it uses the coding agent during development to compile a task or task family into a reusable specialist. The authors call this task compilation and instantiate it as State-Centric Task Compilation (SCTC). A specialist consists of a task-state and memory module Z, a visual encoder E, and a control policy P. The state interface separates what is estimated from images, retained across time, and used for control, giving a boundary for goal-conditioned reuse and localized recompilation. Evaluation covers manipulation tasks and games.

## Why it's in the Arsenal

- It separates expensive code-generation work at development time from cheap runtime control, a useful alternative to calling a general coding agent on every environment step.
- The state-centric interface makes reuse and partial recompilation explicit: change the encoder when visual conditions shift instead of rebuilding the entire controller.
- It reports concrete results in Craftax, object pushing, and Minecraft, including a large runtime reduction and a five-minute stone-pickaxe task from screenshots.

## Core Contribution

The contribution is the task-compilation formulation and the SCTC specialist design. The coding agent's computation is concentrated in development: it reads a specification and constructs a specialist that then runs through a fixed runtime interface without the coding agent in the loop. SCTC organizes the specialist around a task-state and memory module, a visual encoder, and a control policy, with a state interface that separates image estimation, temporal retention, and control input. That separation is what allows goal-conditioned reuse and localized recompilation — for example, updating only the visual encoder when visual perturbations appear. The paper's claim is that a compiled specialist can match or outperform direct online coding-agent control at much lower execution overhead.

## Key Results

In Craftax, a specialist compiled by Astra achieves similar mean reward to Astra playing the game directly while running about 70x faster per episode. In object pushing, updating only the visual encoder restores success under visual perturbations, and adding a generalization requirement to the specification improves performance on unseen shapes. In Minecraft, frozen specialists use screenshots and keyboard/mouse actions to craft a stone pickaxe within five minutes in unseen worlds. The abstract does not give the absolute success rates, the number of tasks, or the training cost of compilation, so the efficiency comparison covers runtime but not total development cost. The evaluation uses the Craftax benchmark, object-pushing tasks, and a Minecraft crafting environment as test datasets; no baseline score table appears in the abstract.

## Methodology

A coding agent takes a task or task-family specification and produces a specialist composed of task-state/memory module Z, visual encoder E, and control policy P. The runtime uses only this frozen specialist through a fixed interface, removing the coding agent from per-step execution. The state interface separates visual estimation, memory retention, and control. The evaluation includes manipulation tasks and games: Craftax for mean reward and runtime, object pushing for visual-perturbation recovery and unseen-shape generalization, and Minecraft for a multi-step crafting task in unseen worlds. The abstract does not specify the coding agent's model, the specialist training procedure, or how specifications are written.

## Practical Applicability

If you are using a coding agent as a per-step controller in a simulator or visual environment, this paper suggests a different split: let the coding agent build a specialist offline, then deploy the specialist without model calls during execution. That is most useful when runtime latency matters and the task family is stable enough to compile. The state interface is the key engineering artifact to design carefully, because it determines what can be reused and what must be recompiled. Check whether visual perturbation triggers a full rebuild or just an encoder update. The reported Minecraft result is a single task, so validate generalization on your own task distribution.

## Limitations & Critiques

The paper does not link code on its arXiv page, and the abstract omits absolute scores, task counts, and compilation cost, so the "about 70x shorter episode runtime" figure should be read narrowly as a runtime comparison, not total cost. The tasks are games and manipulation environments; transfer to open-ended desktop workflows or real robots is not shown. The claim that a specialist can run independently through a fixed interface also raises a maintenance question: when the task specification changes, how much of the specialist must be rebuilt, and how is stale behavior detected? Adding a generalization requirement to the specification improved unseen-shape performance, which suggests the coding agent's output is sensitive to how the requirement is phrased; the paper does not quantify that sensitivity. No independent reproduction was identified as of 2026-12-28.

## Reproductions & Follow-up Work

The task-compiler implementation and compiled specialist artifacts are not linked from arXiv. No independent test of the Craftax, object-pushing, or Minecraft specialists was identified as of 2026-12-28.

## Relation to the Arsenal

This paper belongs with agent planning, code generation, and computer-use work in agents-and-reasoning. It shares The Harness's interest in putting deterministic code and compiled behavior ahead of model calls, but focuses on compiling visual-control specialists from task specifications rather than on a general decision stack.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.40577)
- [arXiv](https://arxiv.org/abs/2612.40577) — record and abstract checked 2026-12-28
