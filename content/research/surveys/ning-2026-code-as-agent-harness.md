---
id: ning-2026-code-as-agent-harness
title: "Code as Agent Harness"
phase: surveys
venue: arxiv-preprint
year: 2026
authors:
  - "Ning, X."
  - "Tieu, K."
  - "Fu, D."
  - "Wei, T."
  - "et al."
arxiv_id: "2605.18747"
arxiv_url: "https://arxiv.org/abs/2605.18747"
pdf_url: "https://arxiv.org/pdf/2605.18747"
code_url: "https://github.com/YennNing/Awesome-Code-as-Agent-Harness-Papers"
venue_url: null
practical_applicability: high
reproduction_status: no-code
result_status: current
has_code: true
tldr: "This survey frames code as the operational substrate of agent harnesses, organizing the field by harness interface, planning/memory/tool mechanisms, and multi-agent scaling, and names verification and regression-free improvement as open problems."
key_contribution: "It introduces code as agent harness as a unifying view connecting agent reasoning, action, environment modeling, and execution-based verification, and organizes harness engineering into interface, mechanism, and scaling layers with an explicit list of challenges."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - agents
  - tool-use
  - planning
  - research
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: 'Reviewed 2026-12-26: https://arxiv.org/abs/2605.18747 record (title, authors, abstract). Independent: OpenAlex citation record https://openalex.org/W7161743251 (142 citations; arXiv preprint). Abstract/metadata check; no reproduction.'
---

## Overview

Code as Agent Harness argues that in emerging agentic systems, code is no longer only an output to generate; it is the operational substrate through which agents reason, act, model environments, and verify results. The survey organizes this shift into three connected layers: the harness interface, harness mechanisms for long-horizon execution, and scaling the harness to multi-agent settings. It covers applications from coding assistants and GUI/OS automation to embodied agents, scientific discovery, DevOps, and enterprise workflows. The arXiv comment links a companion paper list.

## Why it's in the Arsenal

- It gives a unifying vocabulary for harness engineering, a term that otherwise means different things across coding agents, browser agents, and embodied systems.
- The layer breakdown separates interface questions, such as how code connects an agent to tools and environments, from mechanism questions, such as planning, memory, and feedback control.
- The open-challenge list names concrete engineering problems, including verification under incomplete feedback and regression-free harness improvement, that teams building agents actually face.

## Core Contribution

The survey's contribution is the framing of code as agent harness and the three-layer map built around it. Layer one is the harness interface: how code connects an agent to its reasoning process, actions, and environment models. Layer two is harness mechanisms: planning, memory, and tool use for long-horizon execution, plus feedback-driven control and optimization that make the harness adaptive. Layer three is scaling the harness to multi-agent settings, where shared code artifacts support coordination, review, and verification. The authors review representative methods across these layers and then outline open challenges: evaluation beyond final task success, verification under incomplete feedback, regression-free harness improvement, consistent shared state across multiple agents, human oversight for safety-critical actions, and extension to multimodal environments.

## Key Results

- The survey proposes code as agent harness as a unified view linking code, agent reasoning, acting, environment modeling, and execution-based verification (2026).
- It organizes the literature into harness interface, harness mechanisms, and multi-agent harness scaling, covering coding assistants, GUI/OS automation, embodied agents, scientific discovery, DevOps, and enterprise workflows, according to the abstract.
- No experiment or leaderboard result is reported; the companion repository is a curated paper list, verified reachable on 2026-12-26.

## Methodology

This is a literature survey organized around an architectural framing, not an empirical benchmark. The authors first define the harness interface as the point where code connects an agent to reasoning, action, and environment modeling. They then review mechanisms that support long-horizon work: planning, memory, tool use, and feedback-driven control and optimization. Finally, they examine scaling from single agents to multi-agent systems where shared code artifacts mediate coordination, review, and verification. Across layers, the survey covers representative methods and application domains and distills open challenges. The arXiv comment links a GitHub repository of papers, which returned HTTP 200 on 2026-12-26. The abstract does not state a literature cutoff date or inclusion rules for the paper list.

## Practical Applicability

If you are building an agent harness, this survey suggests treating code as the contract surface for actions and verification rather than as an implementation detail behind a prompt. Separate your design review into interface (what code can observe and execute), mechanisms (how planning, memory, feedback, and tool use are controlled), and scaling (how shared state and review work across agents). Use the open-challenge list as a design checklist, especially verification under partial feedback and preventing a harness change from silently regressing earlier tasks.

## Limitations & Critiques

As a survey it reports no controlled experiments or effect sizes, so its claims about which harness designs work best are synthesis rather than measured evidence. The three-layer framing covers a broad range of systems, but some real harnesses combine interface, mechanism, and scaling concerns in one codebase, making the boundaries useful for analysis rather than clean for implementation. The abstract does not define inclusion criteria, search dates, or how many papers were reviewed, so completeness cannot be judged from the record alone. No independent reproduction was identified as of 2026-12-26, and the companion repository was only checked for HTTP reachability, not audited entry by entry.

## Reproductions & Follow-up Work

No reproduction applies because the paper is a survey. The companion paper list at YennNing/Awesome-Code-as-Agent-Harness-Papers was reachable on 2026-12-26. No third-party critique or follow-up work was identified from the arXiv record as of that date.

## Relation to the Arsenal

This entry belongs in `surveys` and connects to coding-agent and harness entries in `agents-and-reasoning`, including `ugare-2026-agentic-code-reasoning` and `wang-2026-specification-satisficing`, as well as to agent harness projects in the catalog. It is a reference map for the harness-engineering cluster, not a project entry.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2605.18747)
- [arXiv](https://arxiv.org/abs/2605.18747) — record, abstract, and companion-link comment checked 2026-12-26
- [Companion paper list](https://github.com/YennNing/Awesome-Code-as-Agent-Harness-Papers) — linked in the arXiv comment; returned HTTP 200 on 2026-12-26
- [Hugging Face Papers discussion](https://huggingface.co/papers/2605.18747)
