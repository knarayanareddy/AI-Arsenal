---
id: gkountouras-2026-anchored-feedback
title: 'Learning to Surpass: Training Tool-Using Agents with Anchored Feedback'
phase: training-and-alignment
venue: arxiv-preprint
year: 2026
authors:
  - 'Gkountouras, J.'
  - 'Wang, F.'
  - 'Castelli, A.'
  - 'Kumar, S.'
arxiv_id: '2612.36912'
arxiv_url: https://arxiv.org/abs/2612.36912
pdf_url: https://arxiv.org/pdf/2612.36912
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: 'Anchored comparative feedback trains tool-using planners to surpass a reference plan under an LLM judge, reaching 80.1% success on TripTailor versus 43.7% for imitation on imputed traces.'
key_contribution: 'Proposes anchored comparative feedback for outcome-only supervision: train agents with GRPO to beat a reference plan judged comparatively while satisfying hard constraints, avoiding direct imitation of imputed traces.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - training
  - alignment
  - agents
  - reasoning
  - tool-use
added_date: '2026-12-28'
last_reviewed: '2026-12-28'
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: 'Fetched https://arxiv.org/abs/2612.36912 (submitted 2026-12-22) and arXiv metadata on 2026-12-28. arXiv comment states NeurIPS 2026; proceedings not checked. Abstract-level check; no code link; no hands-on run.'
---

## Overview

Training tool-using agents to plan is difficult when only final outcomes are available and the intermediate tool traces that produced them are missing. A common workaround imputes traces and applies imitation learning, which bounds the student by the reference and adds an indirect step. This paper proposes anchored comparative feedback: provide the reference plan as an anchor, then train the agent with GRPO to produce plans that a comparative LLM judge prefers while still satisfying hard constraints.

## Why it's in the Arsenal

- It turns outcome-only supervision into a comparative signal that can surpass, not merely copy, a reference plan.
- Rendering the candidate and anchor identically reduces superficial judge biases such as presentation or length.
- The reported gains hold across judge families, rubrics, and a held-out reward model, and transfer to a second planning benchmark.

## Core Contribution

Anchored comparative feedback uses a reference plan as a stable optimization anchor rather than an imitation target. A candidate plan and the anchor are rendered identically and shown to an LLM judge, which compares them; GRPO optimizes the resulting preference while hard constraints are checked separately. The authors argue that comparative judging with neutral rendering cancels surface-level judge biases and provides a stable direction to improve beyond the anchor, whereas imitating imputed traces is structurally limited to matching the reference.

## Key Results

On TripTailor, a tool-augmented travel planning benchmark, anchored GRPO reaches an 80.1% final success rate compared with 43.7% for imitation learning on imputed traces (2026). Gains appear in both hard-constraint satisfaction and LLM-judged preference and persist across judge families, rubrics, and a held-out reward model. The method also reports a fivefold improvement on the held-out TravelPlanner benchmark. The abstract does not report model sizes, training cost, or error bars.

## Methodology

A reference plan serves as an anchor. For each candidate, the policy generates a plan; the candidate and anchor are rendered in the same format and passed to a comparative LLM judge. The judge preference contributes feedback for GRPO, while hard planning constraints are enforced or scored separately. Experiments compare against imitation learning on imputed traces on TripTailor and test transfer to TravelPlanner, with changes of judge family, rubric, and a held-out reward model.

## Practical Applicability

If you have final plans or outcomes but no trustworthy intermediate tool traces, try comparative feedback against a reference plan instead of synthesising traces and imitating them. Render both plans identically and pair the judge reward with an executable constraint checker, because preference alone can miss hard requirements. Test across multiple judges before trusting the signal, and keep a held-out reward model or human review to detect judge overfitting.

## Limitations & Critiques

The abstract relies on LLM-judge preferences for part of the reward; identical rendering reduces one class of bias but does not eliminate judge errors or reward hacking. Only two travel-planning benchmarks are reported, and the fivefold TravelPlanner gain is measured on held-out data from the same broad domain. The method assumes a reasonable reference plan exists and that hard constraints can be checked; poorly specified constraints could be gamed. The abstract omits model size, data volume, and compute, and the arXiv comment names NeurIPS 2026 without a verified proceedings page. No code was linked, and no independent reproduction was identified as of 2026-12-28.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-28. The arXiv page listed no code. Reproducing the result requires a tool-augmented planning environment, a reference-plan generator, a comparative judge harness, and the ability to check hard constraints and held-out TravelPlanner transfer.

## Relation to the Arsenal

This paper connects to RLHF and alignment entries through its comparative judge, and to tool-use planning and agent RL entries through its TripTailor setup. It is a useful alternative to imitating synthetic traces when only outcome supervision is available.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.36912)
- [arXiv](https://arxiv.org/abs/2612.36912)
