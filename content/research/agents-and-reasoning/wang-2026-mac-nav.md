---
id: "wang-2026-mac-nav"
title: "MAC-Nav: Multi-Agent Collaborative Navigation via Text-Based Reasoning Trace Sharing"
phase: "agents-and-reasoning"
venue: "arxiv-preprint"
year: 2026
authors:
  - "Wang, L."
  - "Gao, Y."
  - "Yazicioglu, Y."
arxiv_id: "2612.40565"
arxiv_url: "https://arxiv.org/abs/2612.40565"
pdf_url: "https://arxiv.org/pdf/2612.40565"
code_url: null
venue_url: null
practical_applicability: "low"
reproduction_status: "no-code"
result_status: "current"
has_code: false
tldr: "MAC-Nav shares structured five-field reasoning traces between two VLM navigation agents without training; on 13 HM3D scenes it raises success from 73.3% to 90.0% and cuts overlap 38.3%, while path efficiency drops."
key_contribution: "A training-free inter-agent communication protocol that parses negation-aware chain-of-thought traces into location, explored-area, object, target-status, and intent messages and periodically injects them into a partner agent's prompt."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags: ["agents", "reasoning", "multimodal", "orchestration", "new-arrival"]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: "draft"
enrichment_notes: "Fetched 2026-12-28: arXiv:2612.40565 abs page (HTTP 200) and arXiv API; posted 2026-12-24. Evaluated in Habitat-Sim on 13 HM3D scenes with Qwen2-VL-2B-Instruct; no code URL. Abstract-level review; no reproduction attempted."
---

## Overview

MAC-Nav is a training-free multi-agent navigation framework for embodied agents. Existing VLM navigation systems often act alone with no inter-agent communication, while map-based approaches may lack semantic understanding. MAC-Nav instead repurposes chain-of-thought reasoning traces as a communication channel. A negation-aware parser extracts structured five-field messages — location, explored areas, observed objects, target status, and navigational intent — and a coordinator periodically injects those messages into the partner agent's prompt. The paper evaluates two-agent navigation in 13 HM3D indoor scenes using Qwen2-VL-2B-Instruct in Habitat-Sim.

## Why it's in the Arsenal

- It offers a lightweight communication protocol for embodied agents that requires no retraining, shared maps, or centralized planner.
- The result includes both benefit and cost: success improves, but path efficiency falls and steps to success increase, which is a more complete account than accuracy alone.
- Its five-field message schema is concrete enough to reuse as a starting point for other multi-agent VLM coordination tasks.

## Core Contribution

The contribution is a training-free protocol for exchanging reasoning between VLM navigators. A negation-aware chain-of-thought parser converts each agent's free-form reasoning into five structured fields: location, explored areas, observed objects, target status, and navigational intent. A coordinator then periodically injects messages from one partner into the other's prompt. This lets agents share semantic progress without retraining the model, building a shared map, or introducing centralized planning. The architecture is deliberately minimal: the main new components are the parser that handles negation and the coordinator that controls message timing and injection.

## Key Results

On 13 HM3D scenes with Qwen2-VL-2B-Instruct, adding a second agent improves success rate from 73.3% to 90.0% and reduces exploration overlap by 38.3%. The cost is lower path efficiency: SPL drops from 0.733 to 0.282, and steps to success rise to 33.8 versus 19.0 for independent agents, which the authors attribute to communication overhead. Ablations find that a sync frequency of N=5 is optimal in their setup and that concise messages consistently outperform verbose ones. The abstract reports one model and one simulator, and it does not give variance across scenes.

## Methodology

MAC-Nav runs two VLM agents in Habitat-Sim on HM3D scenes. Each agent's chain-of-thought trace is parsed by a negation-aware component into the five structured fields. A coordinator periodically injects the partner's message into an agent's prompt rather than sharing full reasoning text. The study compares two-agent collaboration with independent agents, measures success rate, exploration overlap, SPL, and steps to success, and ablates sync frequency and message verbosity. No model weights are trained, no shared map is maintained, and no centralized planner is added. The abstract does not specify the exact prompt format or how conflicts between agents are resolved.

## Practical Applicability

For multi-robot or multi-agent VLM navigation, this paper suggests starting with a small, structured message schema and a low sync frequency instead of streaming full reasoning traces. Concise messages and periodic updates reduced the communication penalty in this setup. The SPL drop is an important warning: a higher success rate can come with much less efficient paths, which may matter more in real navigation with power or time limits. Use this as a protocol-design reference for simulated systems; it does not establish safety for physical robots or dynamic real-world obstacles.

## Limitations & Critiques

The evaluation uses one backbone (Qwen2-VL-2B-Instruct), one simulator (Habitat-Sim), 13 HM3D scenes, and two agents, so generalization to other models, larger teams, and real robots is untested. The SPL fall from 0.733 to 0.282 and the rise in steps from 19.0 to 33.8 show a substantial efficiency cost, and the abstract gives no wall-clock or token-cost breakdown. Sync frequency N=5 was optimal in this specific setup; the abstract does not show how sensitive that choice is to scene size or model latency. The message parser may drop or distort spatial information when reasoning traces are ambiguous, and no error analysis is reported. No code URL is linked, and no independent reproduction was identified as of 2026-12-28.

## Reproductions & Follow-up Work

No public repository for MAC-Nav's parser, coordinator, or Habitat-Sim scenarios is linked on arXiv. As of 2026-12-28, no third-party replication of the 13-scene navigation study was found.

## Relation to the Arsenal

MAC-Nav belongs with multi-agent and multimodal reasoning work in agents-and-reasoning. It is closest to GCL-MAD in that both structure agent-to-agent messages rather than sharing raw reasoning, but MAC-Nav operates on embodied navigation traces and uses a fixed five-field schema rather than a conflict graph.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.40565)
- [arXiv](https://arxiv.org/abs/2612.40565) — record and abstract checked 2026-12-28
