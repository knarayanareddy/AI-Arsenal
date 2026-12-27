---
id: dev-2026-judge-reliability-harness
title: "Judge Reliability Harness: Stress Testing the Reliability of LLM Judges"
phase: evaluation-and-safety
venue: arxiv-preprint
year: 2026
authors:
  - "Dev, S."
  - "Sloan, A."
  - "Kavner, J."
  - "Kong, N."
  - "et al."
arxiv_id: "2603.05399"
arxiv_url: "https://arxiv.org/abs/2603.05399"
pdf_url: "https://arxiv.org/pdf/2603.05399"
code_url: "https://github.com/RANDCorporation/judge-reliability-harness"
venue_url: null
practical_applicability: high
reproduction_status: code-available
result_status: current
has_code: true
tldr: "RAND's open-source Judge Reliability Harness stress-tests LLM judges with formatting, paraphrase, verbosity, label-flip and agentic perturbations; no judge tested was uniformly reliable."
key_contribution: "A reusable harness that builds binary-accuracy and ordinal-grading reliability tests for free-response and agentic judges, plus evidence that reliability shifts with task, judge model and perturbation family."
superseded_by: null
builds_on:
  - zheng-2023-llm-as-a-judge
implemented_in: []
corresponding_project_entry: null
tags:
  - evaluation
  - benchmark
  - llm
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: verified against arXiv:2603.05399 (abstract, sections 3-7, discussion; Agents in the Wild workshop at ICLR 2026 acceptance comment) and the RAND code repository (HTTP 200). No hands-on run or independent reproduction checked. Independent: OpenAlex record https://openalex.org/W7134036278 lists 24 citations; title matched."
---

## Overview

LLM judges are used as scoring instruments in benchmarks, but their verdicts can change when the same task is formatted differently or when the judging setting changes. The Judge Reliability Harness is an open-source library from RAND that takes a benchmark dataset and a judge configuration and generates repeatable stress tests for that judge. It reports where a judge is stable and where it fails instead of treating one aggregate agreement number as proof of reliability.

## Why it's in the Arsenal

- It makes judge selection a testable engineering step: a team can run perturbation suites before adopting an LLM judge for a benchmark or a CI regression gate.
- It covers binary safety-style decisions, multi-level ordinal scoring and an agentic mode for multi-turn transcripts. Those settings expose failure modes that short-form QA meta-evaluation misses.
- The code is public under RAND Corporation, so an evaluation team can inspect the perturbation suite and extend it for its own benchmark.

## Core Contribution

The harness generates validation suites from a benchmark and a judge configuration, then perturbs inputs to test binary judgment accuracy and ordinal grading for free-response and agentic tasks. Its test families include basic surface perturbations (formatting, paraphrasing, verbosity and ground-truth label flips), stochastic stability checks, a synthetic ordinal scale, an agentic mode and a human-in-the-loop review path. Unlike a leaderboard score, the output is a reliability profile for a specific judge on a specific task distribution. That profile supports comparing judges or rejecting a configuration before it gates a benchmark release, and it separates a judge's stability from the benchmark's own difficulty.

## Key Results

- The authors evaluated four state-of-the-art judges across four benchmarks spanning safety, persuasion, misuse and agentic behavior. No judge was uniformly reliable across those benchmarks and perturbation types.
- Binary safety classification looked more stable for some models, while multi-level ordinal scoring on the Persuade benchmark degraded substantially. Formatting and other surface perturbations produced larger reliability drops than semantic paraphrases in several tests.
- Agentic evaluation exposed asymmetric errors: some judges missed subtle violations inserted into multi-turn transcripts, while others over-penalized transcripts that had been corrected.
- The paper reports these as preliminary results. Detailed per-model and per-perturbation tables are in the appendices rather than the abstract.

## Methodology

Given a dataset and judge configuration, the harness builds perturbed copies in five test groups. Basic perturbations change formatting, paraphrasing, verbosity or the stated ground-truth label; stochastic-stability tests repeat the same judgment; synthetic-ordinal tests probe graded scores; agentic mode injects violations into multi-turn transcripts; and human-in-the-loop review supports spot checks. The harness runs the configured judge on each item and compares the verdict with the unperturbed reference, so a reliability drop can be attributed to a named perturbation rather than to a new task. The paper describes the harness as an Inspect-based toolkit for building validation suites around an existing benchmark and judge.

## Practical Applicability

If you build an LLM-judge pipeline for safety, persuasion, misuse or agentic evaluations, run a reliability suite before freezing the judge prompt or model. Keep the judge configuration beside its reliability report, and rerun the perturbation checks when the judge prompt or model changes, because a judge update that improves average agreement can still make formatting or ordinal scoring less stable. Use the label-flip and agentic tests when transcripts or tool traces are scored. If one perturbation family produces systematic errors, change the judge or add calibration rather than reporting the aggregate agreement rate alone.

## Limitations & Critiques

The paper calls its results preliminary and covers four judges on four benchmarks, so the reliability profile is a sample rather than a guarantee for untested model families, languages or domains. A perturbation harness can show that a judge is brittle, but it cannot supply human ground truth for open-ended outputs, and the checks inherit any weaknesses in the underlying benchmark labels or rubric. The conclusion does not crown a best judge; it argues for reliability-aware judge selection and reporting. The tested perturbations are also generated synthetically, so deployment distribution shifts that are not represented in the test families may still be missed. The harness reports per-task reliability rather than a single rank, so a team must still decide which perturbation failures should block a release in its own use case. No independent replication was identified as of 2026-12-26; the arXiv comment lists acceptance only at the Agents in the Wild workshop at ICLR 2026.

## Reproductions & Follow-up Work

The official code is at [RANDCorporation/judge-reliability-harness](https://github.com/RANDCorporation/judge-reliability-harness) and returned HTTP 200 on 2026-12-26. No independent reproduction or follow-up publication was identified on that date. The paper was submitted to arXiv on 2026-03-05; the arXiv comment states acceptance at the Agents in the Wild workshop at ICLR 2026.

## Relation to the Arsenal

This entry builds on `zheng-2023-llm-as-a-judge`, which established LLM-as-a-judge as an evaluation method and documented position and verbosity biases. It complements `kc-2026-babeljudge` and `schwinn-2026-coin-flip-safety` by testing judges with programmatic perturbations rather than only bicultural benchmark agreement. It is useful beside benchmarks whose scores come from a model judge, including JudgeBench, HarmBench and AgentBench, because it checks the judge before those scores are used in a release decision.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2603.05399)
- [arXiv](https://arxiv.org/abs/2603.05399)
- [Official Code](https://github.com/RANDCorporation/judge-reliability-harness)
