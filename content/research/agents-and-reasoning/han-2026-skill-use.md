---
id: han-2026-skill-use
title: "Skill-Use: Can LLMs Actually Use Skills in Agentic Harnesses?"
phase: agents-and-reasoning
venue: arxiv-preprint
year: 2026
authors:
  - "Han, J."
  - "Xu, Y."
  - "Liao, Y."
  - "Wang, X."
  - "et al."
arxiv_id: "2608.04828"
arxiv_url: "https://arxiv.org/abs/2608.04828"
pdf_url: "https://arxiv.org/pdf/2608.04828"
code_url: null
venue_url: null
practical_applicability: high
reproduction_status: not-reproduced
result_status: current
has_code: false
tldr: "Skill-Use tests whether agents trigger and follow 79 real skills under progressive disclosure on 177 tasks; the best configuration reached only 0.613 SU, and scores and rankings shifted with the harness."
key_contribution: "It separates skill use into trigger, compliance, and boundary scores, pairs real skills with executable Docker-sandboxed tasks, and shows that reliable skill use is a harness-conditioned capability rather than a fixed model property."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - agents
  - tool-use
  - evaluation
  - planning
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: arXiv:2608.04828 (title, authors and abstract checked via arXiv API). Independent: Hugging Face Papers (https://huggingface.co/papers/2608.04828) confirms paper record; abstract-level review, no reproduction attempted."
---

## Overview

Skill-Use asks a question that skill-quality evaluations often skip: can an agent recognize that a relevant skill exists and apply it on its own? The benchmark uses progressive disclosure, so an agent sees only a skill's name and short description and must retrieve the full procedure before acting. It separates skill use into Trigger, Compliance, and Boundary facets and pairs 79 real skills with 177 executable tasks across nine domains. Each task runs in an isolated Docker sandbox and is scored with a trajectory-based rubric. The paper evaluates eight LLMs across two agent harnesses.

## Why it's in the Arsenal

- It measures skill use as three distinct failures: not triggering the skill, not complying with its steps, and crossing a forbidden boundary.
- Tasks are executable and sandboxed, so results reflect actions and files rather than self-reported adherence.
- The finding that scores and model rankings change with the harness challenges model-only comparisons for skill-based agents.

## Core Contribution

The paper's contribution is a benchmark design and scoring scheme for progressive-disclosure skill use. Trigger measures whether the agent invokes the right skill when only its name and description are visible; Compliance measures how faithfully the agent follows the prescribed procedure after retrieving it; Boundary measures whether the agent avoids forbidden operations. A combined Skill-Use (SU) score credits execution only after the skill is triggered, so an agent cannot get credit for a correct-looking output produced without using the skill. The benchmark includes 79 real skills and 177 executable tasks across nine domains, each grounded in real files and run in an isolated Docker sandbox with a trajectory rubric. This design addresses a gap in evaluations that judge skill document quality or task success without checking whether the skill was recognized and followed.

## Key Results

- The strongest configuration among eight LLMs and two agent harnesses reached an SU score of only 0.613, showing that reliable skill use remains out of reach in the 2026 evaluation.
- Triggering and procedural compliance failed as independent bottlenecks, meaning agents can recognize a skill yet fail to follow it, or comply without triggering the right skill.
- Both scores and model rankings shifted with the agent harness, so skill use behaved as a capability conditioned on the harness rather than a fixed model property.
- The abstract does not provide per-model scores, domain breakdowns, or harness names; those are in the full paper.

## Methodology

Skill-Use is an executable benchmark. Each task provides a sandboxed file environment and a skill presented by name and short description under progressive disclosure; the agent must decide whether to retrieve the full procedure, then execute the task. Trajectories are scored on Trigger, Compliance, and Boundary, and combined into the SU score with execution credited only after a successful trigger. The evaluation covers 79 real skills and 177 tasks across nine domains, eight LLMs, and two agent harnesses. The Docker sandbox isolates files and commands, and the trajectory-based rubric grades process as well as final files. The full paper is needed for the skill list, domain mix, rubric details, and how the two harnesses differ.

## Practical Applicability

If your agent can see a folder of skill files, this paper means you should evaluate both whether it finds the right skill and whether it follows the procedure once found. Log skill-selection decisions, tool calls, and boundary violations as separate events, and treat harness choice as part of the capability under test. Before deploying a skill library, run a sandboxed evaluation with tasks that require the skill but also have forbidden operations, because a trigger-only test will miss compliance and boundary failures.

## Limitations & Critiques

The abstract does not report per-model results, rubric reliability, or confidence intervals for the 0.613 maximum SU score, so the gap to reliable use cannot be sized precisely. The benchmark uses 79 skills chosen by the authors; those skills may not represent the structure or ambiguity of skills in other organizations, and results could change with different skill descriptions. Running in a Docker sandbox captures file and command behavior but may not reflect real tools with slow responses, permissions, or partial failures. The finding that rankings shift with the harness is important, but the abstract does not say which harnesses were tested or whether a third harness would reorder models again. No code repository or independent reproduction was identified as of 2026-12-26.

## Reproductions & Follow-up Work

No independent reproduction or third-party evaluation was identified as of 2026-12-26. The paper is a 2026 preprint with no follow-up work listed in the arXiv API record. It relates to agent-skills projects and evaluation entries in the catalog, but no official implementation was verified.

## Relation to the Arsenal

This entry belongs in `agents-and-reasoning` with procedural skill execution and tool-use evaluation, including `liu-2026-retrybench` for tool-call recovery. It also connects to the skills section of the catalog and to agent harness projects, without claiming a verified implementation.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2608.04828)
- [arXiv](https://arxiv.org/abs/2608.04828) — record and abstract checked 2026-12-26
- [Hugging Face Papers discussion](https://huggingface.co/papers/2608.04828)
