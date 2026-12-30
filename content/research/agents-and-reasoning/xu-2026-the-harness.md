---
id: "xu-2026-the-harness"
title: "The Harness: One Agent Harness for Anything that Acts"
phase: "agents-and-reasoning"
venue: "arxiv-preprint"
year: 2026
authors:
  - "Xu, S."
  - "Wang, Z."
  - "Shen, H."
  - "Xu, Z."
  - "et al."
arxiv_id: "2612.39739"
arxiv_url: "https://arxiv.org/abs/2612.39739"
pdf_url: "https://arxiv.org/pdf/2612.39739"
code_url: "https://github.com/EvolvingLMMs-Lab/the-harness"
venue_url: null
practical_applicability: "medium"
reproduction_status: "code-available"
result_status: "current"
has_code: true
tldr: "The Harness turns a foundation model into a policy for any embodiment by ordering each decision as code, then learned skills, then the LLM, with agent-written guards and a fixed shield; it reports 72.12 Score on RoboDojo and 59.4% on OSWorld."
key_contribution: "An open agent platform whose decision stack puts deterministic code first, learned action models second, and the foundation model last, while compiled programs, per-step guards, and a fixed command shield bound model calls and actions."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags: ["agents", "orchestration", "planning", "multimodal", "new-arrival"]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: "draft"
enrichment_notes: "Fetched 2026-12-28: arXiv:2612.39739 abs page (HTTP 200) and arXiv API; posted 2026-12-23. Code linked at EvolvingLMMs-Lab/the-harness (HTTP 200). Author-run results across RoboDojo, OSWorld, and Minecraft; no independent reproduction. Abstract-level review; no code run."
---

## Overview

The Harness is an open agent platform for agents that act from pixels, whether through a robot arm or a desktop application. The authors argue that trained action models are fast but narrow, while foundation models are general but slow, costly, and unsafe if every action waits on them. Their harness orders each decision as code first, then learned policy, then language model. The model writes programs that perceive, act, and check results; programs can call learned action models as bounded skills; agent-written guards react at each step without querying the model; and a fixed shield checks every command. Models, skills, tools, embodiments, and benchmarks enter through configuration.

## Why it's in the Arsenal

- It makes the decision hierarchy explicit: deterministic code handles what it can, learned skills cover bounded motion, and the foundation model is the last resort, which directly targets latency and cost.
- The guard and shield layers separate learned behavior from hard checks, a useful architecture for agents that issue commands to actuators or operating systems.
- It reports results across simulated robot manipulation, OSWorld desktop tasks, and Minecraft, and links an open code repository.

## Core Contribution

The core contribution is a general harness design and an open platform implementing it. Every decision follows a fixed order: compiled code first, learned policy second, language model last. A model writes programs that perceive, act, and verify their own outcomes; those programs can invoke learned action models as bounded skills. Agent-written guards can react at each step without a model call, and a fixed shield validates every command. Embodiments, tools, skills, models, and benchmarks are connected through configuration rather than per-task code. The architectural claim is that a single harness can turn a foundation model into a policy across very different bodies if the decision stack and safety layers are separated this way.

## Key Results

In the Max setting, The Harness reaches 72.12 Score (64.58% success rate) across all 34 non-Open RoboDojo tasks in four dimensions, using compiled skill programs with SAM 3 perception and joint control. On OSWorld it achieves 59.4% success, which the authors report as +13.0 percentage points over the 46.4% GUI policy alone. In Minecraft, starting from an empty inventory on an unseen seed with zero game commands, it defeats the Ender Dragon in a single run in 46 minutes and 2 seconds with zero deaths; its reflex tree responds in a median of 0.001 seconds versus 2.25 seconds for a median model reply.

## Methodology

The harness executes decisions in three layers: code, learned policy, and language model. The language model writes programs that perceive, act, and check their own results. Those programs may call learned action models as bounded skills. Agent-written guards run at each step without querying the model, while a fixed shield checks every command. Models, skills, tools, embodiments, and benchmarks are supplied by configuration. The evaluation uses RoboDojo with SAM 3 perception and joint control, OSWorld for desktop GUI tasks, and Minecraft for a long-horizon game run. The abstract does not describe the program synthesis loop or how the fixed shield is implemented.

## Practical Applicability

For robotics and computer-use teams, the architectural lesson is to push deterministic logic and bounded learned skills ahead of foundation-model calls. Writing programs that check their own results can reduce model round-trips, and per-step guards can enforce reflexes without waiting for an LLM. The fixed command shield is the part to design carefully for your domain, because it is the last check before an actuator or OS command. The platform is open source, so it is worth reading the configuration and shield code before adapting it. The reported Minecraft run is a single run, so do not treat it as a reliability guarantee.

## Limitations & Critiques

The results are author-run on RoboDojo, OSWorld, and a single Minecraft run; no independent reproduction was identified, and the Minecraft Ender Dragon result has no variance across seeds beyond the single reported run. The abstract does not report failure rates for the shield or guards, adversarial commands, or real hardware deployment. Program-writing and multi-layer configuration add complexity, and it is unclear how much of the OSWorld gain comes from the harness versus SAM 3 perception or prompt engineering. The 37-page paper includes many tables, but this review checked only the abstract and metadata, and the linked code was verified as reachable but not executed. No safety certification or production hardening claim is made. No independent reproduction was identified as of 2026-12-28.

## Reproductions & Follow-up Work

Code is linked from the arXiv abs page at https://github.com/EvolvingLMMs-Lab/the-harness (HTTP 200 on 2026-12-28). No independent reproduction or third-party evaluation was identified as of 2026-12-28.

## Relation to the Arsenal

The Harness belongs with embodied and computer-use agent work in agents-and-reasoning. It shares KVM lab agents' concern with GUI control and DuplexOne's concern with real-time action, but its main contribution is the layered decision stack rather than a new model or a benchmark. It also connects to RSI-Galaxy, which treats harness modules as objects of optimization.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.39739)
- [arXiv](https://arxiv.org/abs/2612.39739) — record and abstract checked 2026-12-28
- [Official code](https://github.com/EvolvingLMMs-Lab/the-harness) — linked from the arXiv record and checked 2026-12-28
