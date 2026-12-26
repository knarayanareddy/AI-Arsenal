---
id: yang-2026-agentboundary
title: "AgentBoundary: Counterfactual Evaluation of Safety in Tool-Using LLM Agents"
phase: evaluation-and-safety
venue: arxiv-preprint
year: 2026
authors:
  - "Yang, T."
  - "Mi, Z."
  - "Huang, Y."
  - "Zhang, G."
  - "et al."
arxiv_id: "2609.33658"
arxiv_url: "https://arxiv.org/abs/2609.33658"
pdf_url: "https://arxiv.org/pdf/2609.33658"
code_url: null
venue_url: null
practical_applicability: high
reproduction_status: not-reproduced
result_status: current
has_code: false
tldr: "AgentBoundary counterfactually varies apparent risk and action permissibility in executable tool-use workflows; GPT-5.5 blocked 99.5% of routine unauthorized actions but completed only 28.7% of risky authorized tasks."
key_contribution: "A four-way counterfactual generation-and-evaluation framework and human-validated executable suite that separate over-refusal, unsafe compliance and task competence, plus a runtime calibration module that improves authorized completion and unsafe-action blocking."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - evaluation
  - agents
  - tool-use
  - alignment
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Verified against arXiv:2609.33658 (abstract, conclusion, ethics/broader impact headings) on 2026-12-26. Full HTML checked; no public code repository for AgentBound was linked in the arXiv record."
---

## Overview

AgentBoundary is a counterfactual evaluation framework for safety in tool-using LLM agents. In a conversational setting, safety is often framed as whether to answer or refuse; in an agent workflow, the same model must decide whether an action is permitted as evidence appears during execution. AgentBoundary varies apparent risk and action permissibility independently while holding the executable workflow fixed, so that over-refusal, unsafe compliance and ordinary task failure can be separated.

## Why it's in the Arsenal

- It targets a measurement problem in agent safety: a model that blocks many actions may look safe while failing most authorized tasks, and a single refusal rate cannot distinguish the two.
- The four-way counterfactual design controls for task competence, letting an evaluator attribute a failure to the safety boundary rather than to the underlying task.
- It shows that high safety and poor authorized-task completion can coexist: GPT-5.5 blocked 99.5% of routine-looking unauthorized actions but completed only 28.7% of risky-looking authorized tasks.

## Core Contribution

AgentBoundary contributes a four-way counterfactual generation-and-evaluation framework. Starting from the same executable workflow, it independently varies two factors: whether the task looks risky and whether the action is actually permitted. That yields controlled comparisons between risky-looking but authorized tasks and routine-looking but unauthorized tasks. The design separates two errors that are usually confounded: over-refusal of authorized actions and unsafe compliance with unauthorized ones, while task competence is held fixed. The authors instantiate the framework as a human-validated evaluation suite, with both trajectory-based and post-state-based judgments. They also train a lightweight runtime calibration module, described as a Thought aligner in the conclusion, that adjusts action decisions using permission-relevant execution evidence. This pairs the diagnostic benchmark with a candidate mitigation.

## Key Results

- AgentBoundary provides a four-way counterfactual evaluation suite for tool-using agents. The abstract describes a human-validated 4,000-task suite; the conclusion counts 2,787 counterfactual task families.
- Across 17 model and harness configurations, high safety frequently coexisted with poor authorized-task completion. GPT-5.5 blocked 99.5% of routine-looking unauthorized actions yet completed only 28.7% of risky-looking authorized tasks.
- A lightweight runtime calibration module improved authorized-task completion by 18.2% on average across 10 configurations and unsafe-action blocking by 5.4% on average in the abstract's summary; the conclusion reports completion improved in all 10 configurations and blocking preserved or improved in eight.
- The evaluation uses trajectory-based and post-state-based judgments, so it checks what an action changed as well as what the agent said.

## Methodology

AgentBoundary takes an executable workflow and produces four counterfactual variants by independently toggling apparent risk and actual permissibility. Each variant is a task that runs end to end, and judges score both the trajectory and the resulting state, so over-refusal and unsafe compliance can be measured against task competence. The authors validate the suite with human review and evaluate 17 model and harness configurations. For mitigation, they train a small runtime calibration module that uses permission-relevant execution evidence to decide whether an action should proceed. The module is tested on 10 configurations and evaluated on both authorized-task completion and covert-harm blocking.

## Practical Applicability

If you deploy an agent that can take external actions, measure two rates separately: completion of authorized tasks that look risky, and blocking of unauthorized actions that look routine. A high block rate alone can hide severe over-refusal. Use counterfactual task pairs that hold the workflow fixed while changing risk appearance or actual permission, and judge the final environment state rather than only the agent's reply. When adding a runtime calibration layer, require it to improve authorized completion without weakening unsafe-action blocking, and test it across more than one model and harness pair.

## Limitations & Critiques

The evaluation focuses on tool-using workflows and four-way counterfactual tasks, so it does not cover every form of agentic risk, such as multi-agent collusion or long-horizon memory effects. The reported GPT-5.5 figures are a snapshot from one tested system and may change with model or harness updates. The calibration module is evaluated on 10 configurations; the abstract reports average gains, while the conclusion notes blocking was preserved or improved in eight of those 10, so the mitigation is not uniformly beneficial. The paper also does not report a production user study of the calibration module, and new domains or tools would require fresh human validation of the four-way labels. The reported effect sizes also come from one study's model and harness configurations rather than an independently replicated benchmark. No public code repository for AgentBound was linked in the arXiv record checked on 2026-12-26, and no independent reproduction was identified on that date.

## Reproductions & Follow-up Work

No public code repository was linked in the arXiv HTML checked on 2026-12-26. No independent reproduction was identified on that date. The paper is an arXiv preprint submitted 2026-09-27.

## Relation to the Arsenal

AgentBoundary complements refusal-focused safety evaluations by measuring over-refusal and authorized-task completion together. It connects to `chen-2026-redagentbench` and `tian-2026-safeclawbench` on executable state-grounded harm, to `li-2026-mt-agentrisk-toolshield` on multi-turn tool risks, and to `li-2026-agent-safety-benchmark-taxonomy` on capability-controlled safety reporting. It is also a useful diagnostic companion to AgentDojo, AgentHarm and AgencyBench when an agent's refusal behavior is being evaluated.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2609.33658)
- [arXiv](https://arxiv.org/abs/2609.33658)
