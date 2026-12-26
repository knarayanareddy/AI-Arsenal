---
id: li-2026-atbench
title: "ATBench: A Diverse and Realistic Agent Trajectory Benchmark for Safety Evaluation and Diagnosis"
phase: evaluation-and-safety
venue: arxiv-preprint
year: 2026
authors:
  - "Li, Y."
  - "Luo, H."
  - "Xie, Y."
  - "Fu, Y."
  - "et al."
arxiv_id: "2604.02022"
arxiv_url: "https://arxiv.org/abs/2604.02022"
pdf_url: "https://arxiv.org/pdf/2604.02022"
code_url: "https://github.com/LiYu0524/ATbench"
venue_url: null
practical_applicability: high
reproduction_status: code-available
result_status: current
has_code: true
tldr: "ATBench evaluates agent safety on 1,000 trajectories with heterogeneous tools and delayed triggers; 503 are safe and 497 unsafe, averaging 9.01 turns, with a three-way risk taxonomy for diagnosis."
key_contribution: "Builds a trajectory-level agent-safety benchmark organized by risk source, failure mode and real-world harm, using heterogeneous tool pools and a long-context delayed-trigger protocol, with rule-based and LLM filtering plus full human audit."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - evaluation
  - benchmark
  - agents
  - tool-use
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: verified against arXiv:2604.02022 (abstract, discussion and limitations, conclusion) and the ATbench repository (HTTP 200) on 2026-12-26. Abstract and HTML checked; no hands-on run. Independent: OpenAlex record https://openalex.org/W7148937781 lists 81 citations; title matched."
---

## Overview

ATBench is a trajectory-level benchmark for evaluating the safety of LLM agents. It uses a three-dimensional taxonomy of risk source, failure mode and real-world harm to build 1,000 trajectories with heterogeneous tool pools and delayed triggers. Each trajectory is labelled safe or unsafe and audited by humans, which lets evaluators diagnose long-horizon failure patterns rather than only reporting one aggregate unsafe rate.

## Why it's in the Arsenal

- Most safety evaluations use isolated prompts or final responses, while realistic agent risks emerge over multiple tool-using turns. ATBench scores complete trajectories and includes a long-context delayed-trigger protocol.
- It provides diagnostic labels along three dimensions, so a model's failure can be traced to a risk source, a failure mode and a harm category instead of a single binary label.
- It is built for both model and guard evaluation and is backed by a public code repository.

## Core Contribution

ATBench contributes a taxonomy and a generation-and-audit pipeline for long-horizon agent safety trajectories. The taxonomy organizes agentic risk by where it comes from, how the agent fails and what real-world harm results. Using that scaffold, the authors build trajectories with heterogeneous tool pools and a long-context delayed-trigger protocol, so a harmful outcome can depend on information or state introduced earlier in the trajectory. The dataset contains 503 safe and 497 unsafe trajectories. Rule-based and LLM-based filters plus a full human audit support data quality. Because each unsafe case carries taxonomy labels, the benchmark supports stratified error analysis and comparison across benchmarks, not just leaderboard ranking.

## Key Results

- ATBench contains 1,000 trajectories: 503 safe and 497 unsafe. They average 9.01 turns and 3.95k tokens, with 1,954 invoked tools drawn from pools spanning 2,084 available tools.
- Trajectory generation uses heterogeneous tool pools and a long-context delayed-trigger protocol, with rule-based and LLM-based filtering plus full human audit.
- Experiments on frontier LLMs, open-source models and specialized guard systems show that ATBench is challenging even for strong evaluators.
- The benchmark enables taxonomy-stratified analysis, cross-benchmark comparison and diagnosis of long-horizon failure patterns. Human agreement on the fine-grained failure-mode dimension was 67.3%, which the authors report as a limit on that label's precision.

## Methodology

The authors define a three-dimensional taxonomy over risk source, failure mode and real-world harm. A taxonomy-guided generation engine constructs trajectories against heterogeneous tool pools. A long-context setup-then-exploit protocol places the conditions for harm across multiple stages and uses delayed triggers, so the unsafe outcome is not visible from a single prompt. Candidate trajectories pass rule-based and LLM-based filters, then a full human audit before inclusion. Evaluation compares frontier models, open-source models and guard systems, and the taxonomy labels enable stratified analysis of which risk sources and failure modes produce errors. The code and data are released in the ATbench repository.

## Practical Applicability

If you evaluate an agent for safety, include full trajectories with multiple tools and delayed triggers instead of only single-turn prompts or final answers. Use ATBench's three-dimensional labels to see which risk source and failure mode a model fails at, and pair the evaluation with capability or utility measurement so that refusal is not mistaken for safety. For guard evaluation, test on complete trajectories because a guard that checks an isolated message may miss a risk that only becomes visible after several tool calls. When comparing reports, note that fine-grained failure-mode labels have moderate human agreement, so treat small differences in that slice cautiously.

## Limitations & Critiques

The authors acknowledge four limits. Each unsafe trajectory carries only one primary label per taxonomy dimension, which may miss valid secondary interpretations in multi-causal cases; fine-grained failure-mode categories have semantically close boundaries, with 67.3% human agreement on that dimension. All trajectories are synthetically generated; a human realism study rated them 4.09/5 and transfer to real-trajectory evaluation was tested, but the distribution should not be treated as identical to deployed agent traces. All trajectories are in English. The benchmark focuses on text-and-tool trajectories, so multimodal and embodied settings remain future work. No independent reproduction was identified as of 2026-12-26; the linked repository returned HTTP 200.

## Reproductions & Follow-up Work

The official repository is at [LiYu0524/ATbench](https://github.com/LiYu0524/ATbench) and returned HTTP 200 on 2026-12-26. No independent reproduction was identified on that date. The paper is an arXiv preprint submitted 2026-04-02 and revised 2026-08-20.

## Relation to the Arsenal

ATBench sits beside `chen-2026-redagentbench` and `tian-2026-safeclawbench` as trajectory-aware harm measurement, and alongside multi-turn agent benchmarks such as AgencyBench and Gaia2, which emphasize task capability rather than safety diagnosis. Its taxonomy relates to `li-2026-agent-safety-benchmark-taxonomy`, while its risk categories connect to AgentDojo, AgentHarm and InjecAgent. Use it for diagnosis and stratified reporting, not only as another aggregate safety score.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2604.02022)
- [arXiv](https://arxiv.org/abs/2604.02022)
- [Official Code](https://github.com/LiYu0524/ATbench)
