---
id: "zhang-2026-websitebench"
title: "WebsiteBench: Can AI Agents Rebuild Websites Through Browser Exploration?"
phase: evaluation-and-safety
venue: arxiv-preprint
year: 2026
authors:
  - "Zhang, Y."
  - "Xie, Y."
  - "Cao, H."
  - "Li, S."
  - "et al."
arxiv_id: "2612.39766"
arxiv_url: "https://arxiv.org/abs/2612.39766"
pdf_url: "https://arxiv.org/pdf/2612.39766"
code_url: null
venue_url: null
practical_applicability: high
reproduction_status: no-code
result_status: current
has_code: false
tldr: "Benchmark of 70 full-stack websites that agents must rebuild from browser exploration; across eight frontier models overall pass rates ranged from 7.3% to 26.1%, and agents failed to reproduce 89.7% of explored stateful workflows."
key_contribution: "Creates a browser-exploration benchmark with 70 expert-built websites and 46,916 hidden tests covering page responses, visual fidelity, interactions and state persistence, then analyses three agent failure modes."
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

WebsiteBench asks whether AI agents can rebuild a website by interacting with it. The benchmark contains 70 full-stack websites built and reviewed by experts. In each task an agent has 16 hours to explore a reference website through a browser and build an offline replica matching its appearance and behaviour. The agent can revisit the reference but has no access to source code. Reconstructions are graded with 46,916 hidden tests covering page responses, visual fidelity, multi-step interactions and state persistence across restarts.

## Why it's in the Arsenal

- It tests a realistic, long-horizon computer-use task with hidden tests rather than a demo rubric, and the failure analysis is directly useful for agent design.
- The three reported failure modes (underexploration, failure to implement observed behaviour, early stopping) map to concrete improvements in planning, memory and stopping criteria.

## Core Contribution

WebsiteBench contributes the task suite, hidden-test evaluation and trajectory analysis. Its tests separate individual page responses from interactive workflows and stateful behaviour, exposing where agents fail even when local pages look right. The paper also tests whether human exploration traces help: on 18 websites, giving Grok 4.6 human traces raised its mean per-site score from 2.8% to 9.8%.

## Key Results

- Across eight frontier models in the 2026 evaluation, overall test pass rates ranged from 7.3% to 26.1%.
- The best-performing model, Claude Opus 5.5, passed 71.2% of tests for individual page responses but only 21.8% of tests for interactive workflows; agents failed to reproduce 89.7% of stateful workflows they explored on reference websites.
- On 18 websites, providing human exploration traces increased Grok 4.6's mean per-site score from 2.8% to 9.8%, and trajectory analysis identified underexploration, failure to implement observed behaviour and early stopping as failure modes.

## Methodology

Experts built and reviewed 70 full-stack websites. Agents explore each reference site through a browser for up to 16 hours and build an offline replica without source access. Hidden tests check page responses, visual fidelity, multi-step interactions and state persistence across restarts. The authors evaluate eight frontier models, analyse trajectories for failure modes, and run a human-trace experiment on 18 websites.

## Practical Applicability

If you use browser agents for reverse engineering or UI reproduction, WebsiteBench shows discovery and implementation are separate bottlenecks: an agent may understand a page but fail to implement observed interactions and state persistence. Test interactive workflows, not only rendered pages, and consider whether exploration traces or better memory of observed behaviour improve your agent before adding more time budget, since early stopping was a common failure.

## Limitations & Critiques

The task suite is 70 expert-built websites, and the abstract does not report contamination checks or variance across runs. The human-trace experiment covers 18 websites and one model; its gain, while large relatively, still left scores low. The abstract states code and data are on the project page, but the arXiv metadata checked on 2026-12-25 listed no repository URL; no independent reproduction was identified.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-25. The arXiv record lists a project page but no code URL in its metadata; locate the linked project page in the paper to verify code and data availability.

## Relation to the Arsenal

WebsiteBench is an evaluation-and-safety entry that pairs with Terminal-Bench and Gaia2 for long-horizon agents and with computer-use and browser-agent projects. It is also relevant to agents-and-reasoning work on exploration, memory and stopping rules.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.39766)
- [arXiv](https://arxiv.org/abs/2612.39766) — abstract and submission history checked 2026-12-25.
- [Hugging Face Papers discussion](https://huggingface.co/papers/2612.39766)
