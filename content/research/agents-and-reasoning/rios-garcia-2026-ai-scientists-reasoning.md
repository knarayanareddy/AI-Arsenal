---
id: rios-garcia-2026-ai-scientists-reasoning
title: "AI scientists produce results without reasoning scientifically"
phase: agents-and-reasoning
venue: arxiv-preprint
year: 2026
authors:
  - "Ríos-García, M."
  - "Alampara, N."
  - "Gupta, C."
  - "Mandal, I."
  - "et al."
arxiv_id: "2604.18805"
arxiv_url: "https://arxiv.org/abs/2604.18805"
pdf_url: "https://arxiv.org/pdf/2604.18805"
code_url: null
venue_url: null
practical_applicability: high
reproduction_status: not-reproduced
result_status: current
has_code: false
tldr: "Across more than 25,000 scientific-agent runs, the base model explained 41.4% of performance variance versus 1.5% for the scaffold, evidence was ignored in 68% of traces, and refutation-driven belief revision occurred in only 26%."
key_contribution: "The paper evaluates scientific agents with both performance decomposition and an analysis of reasoning traces, showing that they execute research workflows while rarely following epistemic norms such as using refuting evidence to revise a belief."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - agents
  - reasoning
  - research
  - evaluation
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: arXiv:2604.18805 (title, authors and abstract checked via arXiv API). Independent: Hugging Face Papers (https://huggingface.co/papers/2604.18805) confirms paper record; abstract-level review, no reproduction attempted."
---

## Overview

This paper asks whether LLM-based scientific agents reason the way scientific inquiry is supposed to: using evidence, revising beliefs when refuted, and converging on results through multiple tests. The authors run more than 25,000 agent runs across eight domains, from computational workflow execution to hypothesis-driven inquiry, and analyze both performance and the structure of reasoning traces. They find that the base model dominates performance and behavior, that evidence is frequently ignored, and that agents execute scientific workflows without showing the self-correcting epistemic patterns of scientific reasoning.

## Why it's in the Arsenal

- It separates scaffold effects from base-model effects at a scale large enough to challenge the assumption that agent scaffolding drives scientific reliability.
- The trace analysis provides concrete behavioural rates, such as evidence being ignored in 68% of traces, which is more actionable than aggregate task accuracy.
- It applies to any agent claim of autonomous research or evidence-based reasoning, making it a useful caution for builder and evaluator entries in the catalog.

## Core Contribution

The paper contributes an evaluation framework with two lenses. The first decomposes performance into contributions from the base model and the agent scaffold across eight domains. The second examines the epistemological structure of agent reasoning traces, measuring whether agents use evidence, whether refuting evidence drives belief revision, and whether they assemble convergent multi-test evidence. The central empirical claim is that current LLM-based agents execute scientific workflows but do not exhibit the epistemic patterns that characterize scientific reasoning. Outcome-based evaluation cannot detect these failures according to the authors, and scaffold engineering alone cannot repair them. The paper argues that reasoning itself must become a training target before scientific knowledge produced by these agents can be justified by the process that generated it.

## Key Results

- Across more than 25,000 agent runs in 2026, the base model accounted for 41.4% of explained variance in performance and behavior, versus 1.5% for the agent scaffold.
- Evidence was ignored in 68% of traces, refutation-driven belief revision occurred in 26%, and convergent multi-test evidence was rare, according to the 2026 analysis.
- The same reasoning patterns appeared for computational workflow execution and hypothesis-driven inquiry, and persisted even when agents received near-complete successful reasoning trajectories as context.
- The authors report that the resulting unreliability compounds across repeated trials in epistemically demanding domains; the abstract does not provide per-domain task success numbers.

## Methodology

The study evaluates LLM-based scientific agents across eight domains, spanning workflow execution through hypothesis-driven inquiry, over more than 25,000 runs. One analysis decomposes performance variance into base-model and agent-scaffold contributions. A second analysis codes the reasoning traces for epistemic behaviors: whether relevant evidence appears and is used, whether refutation prompts belief revision, and whether multiple tests converge on a supported conclusion. The authors also test whether supplying near-complete successful trajectories as context changes the reasoning patterns. This combination lets them compare a conventional leaderboard-style view (does the agent finish the workflow) with a process view (does its reasoning use evidence and revise under refutation). The full paper is needed for the domain list, task designs, models evaluated, and coding rubric.

## Practical Applicability

If you deploy agents for scientific or evidence-heavy analysis, this paper means you should evaluate the reasoning trace, not only whether a workflow finished. Log whether each conclusion cites evidence from the run, whether contradicting observations changed the conclusion, and whether repeated tests converge. Do not assume a more elaborate scaffold will fix epistemic failures, because the reported variance is dominated by the base model; make evidence use and belief revision explicit in training or verification loops. For high-stakes results, require human review of the trace's evidence-to-claim links before treating an output as a finding.

## Limitations & Critiques

The abstract does not specify the eight domains, the models tested, the task ground truth, or how trace labels such as "evidence ignored" were coded, so the rates cannot be audited from the record alone. Coding whether an agent "ignored evidence" or performed "refutation-driven belief revision" involves judgment; the abstract does not report inter-rater agreement or automated classifier validation. The finding that the base model dominates the scaffold does not mean scaffolding is useless for all tasks; it means the measured variance on these scientific tasks was dominated by the model. The paper is a 2026 preprint without an identified independent reproduction as of 2026-12-26, and it does not release a verified code or benchmark link in the API record.

## Reproductions & Follow-up Work

No independent reproduction or third-party evaluation was identified as of 2026-12-26. No follow-up work was listed in the arXiv API record. The paper relates to the evaluation-and-safety vertical's work on agent reliability, but it is placed here because its central contribution is a claim about agent reasoning behavior.

## Relation to the Arsenal

This entry belongs in `agents-and-reasoning` with reasoning-behavior studies and agent evaluation work. It connects to scientific-agent projects in the catalog and to tips on logging evidence and rationale, but no verified implementation is named in `implemented_in`.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2604.18805)
- [arXiv](https://arxiv.org/abs/2604.18805) — record and abstract checked 2026-12-26
- [Hugging Face Papers discussion](https://huggingface.co/papers/2604.18805)
