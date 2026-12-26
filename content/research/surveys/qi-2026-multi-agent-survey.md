---
id: qi-2026-multi-agent-survey
title: "Beyond Individual Intelligence: Surveying Collaboration, Failure Attribution, and Self-Evolution in LLM-based Multi-Agent Systems"
phase: surveys
venue: arxiv-preprint
year: 2026
authors:
  - "Qi, S."
  - "Ma, J."
  - "Xing, R."
  - "Guo, W."
  - "et al."
arxiv_id: "2605.14892"
arxiv_url: "https://arxiv.org/abs/2605.14892"
pdf_url: "https://arxiv.org/pdf/2605.14892"
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: "This survey links multi-agent collaboration, failure attribution, and self-evolution as four causal stages—Lay, Integrate, Find faults, Evolve—and argues that tighter coordination also propagates errors across agents and rounds."
key_contribution: "It organizes fragmented multi-agent research into the LIFE progression, characterizes dependencies at each stage boundary, and proposes a cross-stage agenda for closed-loop systems that diagnose failures and reorganize structures."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - agents
  - orchestration
  - research
  - evaluation
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: 'Reviewed 2026-12-26: https://arxiv.org/abs/2605.14892 record (title, authors, abstract). Independent: OpenAlex citation record https://openalex.org/W7161262198 (23 citations; arXiv preprint). Abstract/metadata check; no reproduction.'
---

## Overview

This survey connects three areas that are usually reviewed separately: how individual LLM agents gain capabilities, how multi-agent systems collaborate, and how agents self-improve. The authors argue that tighter coordination also amplifies error propagation across agents and interaction rounds, producing failures that are hard to diagnose and rarely feed back into structural improvement. They organize the field around four causally linked stages called the LIFE progression: Lay the capability foundation, Integrate agents through collaboration, Find faults through attribution, and Evolve through autonomous self-improvement.

## Why it's in the Arsenal

- It names the missing link between multi-agent coordination and self-improvement: failure attribution, without which a system cannot learn structurally from its errors.
- The LIFE progression gives a diagnostic vocabulary for a multi-agent system: is it failing at capability, integration, attribution, or evolution?
- It maps dependencies between stages rather than listing methods by topic, which helps explain why adding more agents can amplify rather than cancel errors.

## Core Contribution

The survey's contribution is the LIFE progression and its formal treatment of stage dependencies. Stage one, Lay the capability foundation, covers the individual agent capabilities that collaboration depends on. Stage two, Integrate agents through collaboration, covers coordination structures that combine specialized agents. Stage three, Find faults through attribution, covers identifying which agent, step, or interaction caused a failure. Stage four, Evolve through autonomous self-improvement, covers using those findings to reorganize structures and refine behaviors. For each stage, the authors provide taxonomies and characterize how each stage depends on and constrains the next. They then identify challenges at the stage boundaries and propose a cross-stage agenda for closed-loop multi-agent systems that continuously diagnose failures and refine themselves.

## Key Results

- The survey defines the LIFE progression as four causally linked stages: Lay capability, Integrate through collaboration, Find faults through attribution, and Evolve through self-improvement (2026).
- It argues that tighter coordination amplifies error propagation across agents and interaction rounds, and that existing surveys leave the causal dependencies among collaboration, attribution, and self-evolution unexamined.
- As a survey it reports no experimental scores; its contribution is the organizing framework and research agenda, and no companion code repository was identified in the record.

## Methodology

The authors review literature from individual agent capabilities, multi-agent collaboration, failure attribution, and self-evolution, then arrange it along the four LIFE stages. For each stage they build taxonomies and describe dependencies on the previous stage and constraints imposed on the next. For example, attribution depends on the coordination structure that generated a trace, while evolution depends on attribution quality. The survey then uses those dependencies to locate open challenges at stage boundaries and propose a closed-loop agenda. This is a conceptual synthesis rather than an empirical meta-analysis; the abstract does not report a systematic search protocol or inclusion criteria.

## Practical Applicability

If you run a multi-agent system and see failures that never lead to improvement, this survey suggests adding a failure-attribution stage before any self-evolution loop. Trace which agent and interaction produced a bad outcome, feed that attribution into structural changes, and evaluate whether the change reduces the same failure class rather than only improving an average score. Use the LIFE stages to locate where a current system lacks instrumentation: many teams invest in integration while skipping attribution, which leaves evolution as guesswork.

## Limitations & Critiques

As a conceptual survey, it does not test the LIFE progression against a corpus of deployed systems or report effect sizes, so the causal dependencies are argued rather than measured. The four stages are a clean abstraction; real systems may interleave them or have feedback loops that skip a stage, which could make the taxonomy less predictive. The abstract does not state the literature cutoff, search method, or how failure-attribution methods were compared. No code repository or independent reproduction was identified as of 2026-12-26, and no third-party critique was identified.

## Reproductions & Follow-up Work

No reproduction applies because this is a survey. No follow-up work or third-party critique was identified from the arXiv record as of 2026-12-26. It connects conceptually to failure-attribution and multi-agent monitoring work in this catalog, such as Agent-ToM and AgentFugue, without evaluating them.

## Relation to the Arsenal

This entry belongs in `surveys` and relates to multi-agent work in `agents-and-reasoning`, including `hu-2026-agentfugue`, `ping-2026-rem-moa`, `tieu-2026-reactnet-workflow-graphs`, and `ahmed-2026-agent-tom`. It is a roadmap for the coordination and failure-analysis cluster, not a project entry.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2605.14892)
- [arXiv](https://arxiv.org/abs/2605.14892) — record and abstract checked 2026-12-26
- [Hugging Face Papers discussion](https://huggingface.co/papers/2605.14892)
