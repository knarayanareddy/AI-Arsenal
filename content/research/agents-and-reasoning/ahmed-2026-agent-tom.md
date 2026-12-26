---
id: ahmed-2026-agent-tom
title: "Agent-ToM: Learning to Monitor Autonomous LLM Agents via Theory-of-Mind Reasoning"
phase: agents-and-reasoning
venue: arxiv-preprint
year: 2026
authors:
  - "Ahmed, N. K."
  - "Nafisi, N."
arxiv_id: "2605.24216"
arxiv_url: "https://arxiv.org/abs/2605.24216"
pdf_url: "https://arxiv.org/pdf/2605.24216"
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: not-reproduced
result_status: current
has_code: false
tldr: "Agent-ToM monitors autonomous agents by inferring beliefs, intent hypotheses and deviations from task-consistent behaviour, using a two-call Reason-Verify-Refine pipeline and a persistent guardrail memory."
key_contribution: "It applies Theory-of-Mind reasoning to agent monitoring, learns reusable belief- and intent-conditioned constraints from critique signals, and reports better precision-recall balance than ensemble monitoring baselines on SHADE-Arena and CUA-SHADE-Arena."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - agents
  - reasoning
  - monitoring
  - security
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: arXiv:2605.24216 (title, authors and abstract checked via arXiv API). Independent: Hugging Face Papers (https://huggingface.co/papers/2605.24216) confirms paper record; abstract-level review, no reproduction attempted."
---

## Overview

Agent-ToM is a learning-to-monitor framework for detecting covert malicious behavior in autonomous LLM agents. The paper argues that delayed, context-dependent attacks are hard to detect from individual actions, and that standard reasoning explains what happened without modeling an agent's beliefs and intentions. Agent-ToM performs structured full-trajectory analysis that infers beliefs, intent hypotheses with calibrated confidence, expected actions, and deviations from task-consistent behavior. It evaluates on the adversarial agent benchmarks SHADE-Arena and CUA-SHADE-Arena.

## Why it's in the Arsenal

- It models the monitor as a reasoning component with beliefs and intent hypotheses, rather than an action classifier or a simple trace summary.
- It learns from prior monitoring episodes through a persistent semantic guardrail memory, addressing the repeated-effort problem in per-trajectory monitors.
- It reports results on two named adversarial monitoring benchmarks, including a computer-use variant, which makes the scope of the evaluation concrete.

## Core Contribution

The core contribution is a Theory-of-Mind monitoring loop plus a training method. At inference, Agent-ToM analyzes a full trajectory and constructs belief and intent hypotheses with calibrated confidence, predicts expected actions under those hypotheses, and measures deviations from a task-consistent behavioral baseline. It then runs a Reason-Verify-Refine pipeline to produce and validate a monitoring decision in two model calls. At training time, critique signals are distilled into a semantic guardrail memory that stores reusable constraints conditioned on beliefs and intent, allowing lessons from prior episodes to inform later monitoring. The paper positions this as a deployable monitoring layer for autonomous agents, not a replacement for sandboxing or permissions.

## Key Results

- On SHADE-Arena and CUA-SHADE-Arena, Agent-ToM achieved strong precision-recall balance and outperformed state-of-the-art monitoring baselines, including ensemble methods, according to the 2026 abstract.
- The monitoring decision uses a coherent two-call Reason-Verify-Refine pipeline, while the semantic guardrail memory persists across episodes.
- The abstract does not report numeric precision, recall, F1, or false-positive rates, nor the base models and attack variants tested, so the effect size is not verifiable from the record alone.

## Methodology

Agent-ToM operates on full trajectories. Its analysis stage infers what the monitored agent believes about the environment, generates intent hypotheses with confidence scores, predicts what a task-consistent agent would do next, and flags deviations. A Reason-Verify-Refine pipeline then constructs a monitoring judgment and validates it before output. For learning, critique signals from training episodes are distilled into a semantic guardrail memory containing reusable belief- and intent-conditioned constraints. At monitoring time the system uses that memory alongside the current trajectory, so it does not treat each trajectory as independent. The paper's two-call design keeps the monitor's own inference cost bounded compared with multi-stage scaffolds; the full paper is needed for the memory schema, training data, and calibration procedure.

## Practical Applicability

If you already log full agent trajectories for audit, this paper suggests adding a monitor that reasons about intent and deviations from task-consistent behavior, not only whether an action matches a blocklist. Use the Reason-Verify-Refine structure to separate hypothesis generation from decision validation, and record why a flagged trajectory deviated so analysts can review it. Treat the monitor as one layer: it can miss novel attacks or flag legitimate exploratory behavior, so pair it with permissions, sandboxing, and human review for high-impact tools.

## Limitations & Critiques

The abstract does not give numeric results, base models, or false-positive rates, so the reported superiority over ensemble baselines cannot be sized from the record. A monitor that infers beliefs and intentions can be wrong about an agent's internal state: a benign exploration path may look like covert planning, and a well-disguised attack may satisfy the monitor's task-consistency model. The semantic guardrail memory could also encode overbroad constraints from earlier episodes, raising false positives on legitimate tasks that resemble past attacks. Evaluation is on two benchmark suites named in the abstract; results on long-running production agents with noisy tools are not established. No code repository or independent reproduction was identified as of 2026-12-26.

## Reproductions & Follow-up Work

No independent reproduction or third-party evaluation was identified as of 2026-12-26. The paper is a 2026 preprint with no follow-up work listed in the arXiv API record. It relates to agent safety and monitoring entries in the catalog, but no official implementation was verified.

## Relation to the Arsenal

This entry belongs in `agents-and-reasoning` with reasoning-behaviour and monitoring work such as `rios-garcia-2026-ai-scientists-reasoning`. It connects to guardrail and observability tools in the catalog, since Agent-ToM is meant to sit in a monitoring layer rather than inside the task agent.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2605.24216)
- [arXiv](https://arxiv.org/abs/2605.24216) — record and abstract checked 2026-12-26
- [Hugging Face Papers discussion](https://huggingface.co/papers/2605.24216)
