---
id: "merrill-2026-terminal-bench"
title: "Terminal-Bench: Benchmarking Agents on Hard, Realistic Tasks in Command Line Interfaces"
phase: evaluation-and-safety
venue: iclr
year: 2026
authors:
  - "Merrill, M."
  - "Shaw, A."
  - "Carlini, N."
  - "Li, B."
  - "et al."
arxiv_id: "2601.11868"
arxiv_url: "https://arxiv.org/abs/2601.11868"
pdf_url: "https://arxiv.org/pdf/2601.11868"
code_url: null
venue_url: null
practical_applicability: high
reproduction_status: no-code
result_status: current
has_code: false
tldr: "Terminal-Bench 2.0 has 89 hard terminal tasks with unique environments, human-written solutions and verification tests; frontier models and agents scored under 65% in the 2026 evaluation."
key_contribution: "Provides a curated hard benchmark for command-line agents with containerized environments, human-written solutions and comprehensive tests, then uses an error analysis to identify model and agent improvement areas."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - "agents"
  - "evaluation"
  - "benchmark"
added_date: "2026-12-25"
last_reviewed: "2026-12-25"
added_by: repo-maintainer
enrichment_status: draft
---

## Overview

Terminal-Bench 2.0 is a benchmark of 89 hard tasks in computer terminal environments, inspired by real workflows. It targets a gap where existing benchmarks either do not measure real-world tasks or are not difficult enough to discriminate frontier agents. Each task comes with a unique environment, a human-written solution and comprehensive tests for verification, and the dataset and evaluation harness are published for developers and researchers.

## Why it's in the Arsenal

- Command-line agents need evaluation on realistic, side-effecting terminal work; this benchmark supplies containerized tasks and executable tests rather than purely textual answers.
- Its sub-65% frontier score shows it is not saturated, and the error analysis gives a starting point for improving agent harnesses and policies.

## Core Contribution

The paper contributes a curated hard terminal benchmark with human-verified tasks and a published evaluation harness. Each task has a containerized environment initialized with relevant packages and files, an instruction describing what to complete, verification tests and a reference solution. The authors evaluate frontier models and agents, report scores below 65%, and analyse errors to identify areas for improvement.

## Key Results

- Terminal-Bench 2.0 contains 89 tasks, each with a unique environment, human-written solution and comprehensive verification tests, according to the 2026 paper.
- In the 2026 evaluation, frontier models and agents scored less than 65% on the benchmark.
- The authors publish the dataset and evaluation harness and provide an error analysis identifying model and agent improvement areas.

## Methodology

Tasks are curated from real workflows and verified by human reviewers for correctness; each specifies a containerized environment, instruction, tests and reference solution. Agents run in the environment and are graded by tests. Evaluation covers frontier models and agents, followed by an error analysis.

## Practical Applicability

If you build or evaluate terminal agents, Terminal-Bench 2.0 is a strong external target: use the containerized environments to test end-to-end task completion and compare agent harnesses rather than only model names. Inspect the published error analysis for common failure families and reproduce the harness setup before comparing scores, because agent scaffolding affects terminal performance.

## Limitations & Critiques

The benchmark has 89 tasks, so per-task variance can be high and specialised domains may be underrepresented. The abstract does not report per-task pass rates, run counts or contamination analysis. No code link was listed in the arXiv metadata checked on 2026-12-25, although the abstract says the dataset and harness are published at tbench.ai; no independent reproduction was identified.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-25. The abstract points to tbench.ai for the dataset and harness, but no repository URL appeared in the arXiv metadata; verify availability and version at that site.

## Relation to the Arsenal

Terminal-Bench is an evaluation-and-safety entry that pairs with WebsiteBench and AgencyBench for long-horizon agent evaluation. It also connects to agents-and-reasoning work on terminal harnesses such as Mid-Harness and search over harness edits.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2601.11868)
- [arXiv](https://arxiv.org/abs/2601.11868) — abstract and submission history checked 2026-12-25.
- [Hugging Face Papers discussion](https://huggingface.co/papers/2601.11868)
