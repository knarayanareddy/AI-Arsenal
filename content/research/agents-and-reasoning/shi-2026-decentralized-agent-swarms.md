---
id: shi-2026-decentralized-agent-swarms
title: 'Decentralized Agent Swarms: How Do Agents Communicate and Coordinate?'
phase: agents-and-reasoning
venue: arxiv-preprint
year: 2026
authors:
  - Shi, H.
  - Bansal, S.
  - Liu, Z.
  - Pandit, S.
  - et al.
arxiv_id: '2612.31265'
arxiv_url: https://arxiv.org/abs/2612.31265
pdf_url: https://arxiv.org/pdf/2612.31265
code_url: null
venue_url: null
practical_applicability: high
reproduction_status: no-code
result_status: current
has_code: false
tldr: Tests swarms of up to eight coding agents across five benchmarks and finds parallel activity rarely becomes cumulative progress; shared workspaces helped up to 2x, while explicit ownership and stopping rules cut tokens by more than 33%.
key_contribution: Disentangles communication, workspace and integration mechanisms in agent swarms and shows that organizational rules such as shared workspaces, ownership and stopping criteria can matter more than richer communication between workers.
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - agents
  - orchestration
  - evaluation
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the arXiv record and the linked venue or third-party index page; title, authors, venue, code and reproduction fields checked. Abstract-level check only; no full-paper reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## Overview

Agent swarms are often justified by the hope that parallel exploration and mutual verification will scale test-time compute. Decentralized Agent Swarms tests that assumption by varying communication, workspace and integration mechanisms across swarms of up to eight coding agents, two frontier and two open-weight models, five benchmarks and two harnesses. The headline finding is that more parallel activity does not automatically turn into cumulative progress.

## Why it's in the Arsenal

- It supplies concrete failure statistics for multi-agent coding, including how often agents verify peers or build on a winning file version.
- The comparison of workspace, communication and ownership mechanisms leads to implementable design rules rather than a general argument for more agents.

## Core Contribution

The paper separates three axes that are often bundled together in swarm systems: how agents communicate, whether they share a workspace, and how their work is integrated. By measuring these mechanisms at several swarm sizes and model strengths, it shows that task headroom and organizational rules shape outcomes more than raw agent count or communication richness. The authors also test transferring communication guidance from stronger models to a weaker swarm.

## Key Results

- Agents concurrently verified peers' work in fewer than 9% of tasks and produced competing file versions in up to 77%, yet built on the winning version in at most 21% of cases.
- Eight workers improved Qwen3.8-27B by 32% on NL2RepoBench, compared with 19% for GLM-5.3-Flash, suggesting stronger workers leave less headroom for peers.
- In the 2026 benchmark run, restricting frontier swarms to pull-request communication reduced average scores by less than 3%, while sharing a workspace improved scores by up to 2x; explicit ownership and stopping rules cut token consumption by more than 33% without hurting performance.

## Methodology

The experiments vary swarm size up to eight agents, model choice (two frontier and two open-weight models), two harnesses and five benchmarks. They compare communication patterns and shared versus isolated workspaces, measure how often agents verify peers or integrate others' files, and test explicit ownership and stopping rules. A separate experiment transfers communication guidance from stronger models to a weaker swarm and measures reward changes.

## Practical Applicability

If you are designing a multi-agent coding system, start by giving workers a shared workspace and explicit file ownership plus a stopping rule; these changes gave large efficiency gains and sometimes doubled scores. Do not assume that richer peer-to-peer communication is the main lever: on frontier swarms, limiting communication to pull requests cost less than 3% on average. Measure integration behavior directly, because concurrent file versions rarely became shared progress.

## Limitations & Critiques

The experiments use coding tasks and specific harnesses, so the organizational findings may not transfer unchanged to research, browsing or open-ended analysis swarms. The abstract reports relative changes but not absolute scores or variance, and it does not release a code link in the arXiv metadata checked on 2026-12-25. One result, that communication guidance helps weaker models by about 27 points but is inconsistent for stronger ones, also suggests strong dependence on model capability.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-25. The arXiv record describes the work as a preprint in progress and lists no code repository, so replication requires re-implementing the harness configurations and communication protocols from the paper.

## Relation to the Arsenal

This is an orchestration and evaluation entry for the agents-and-reasoning phase. It complements multi-agent framework entries and harness design work such as SearchEvo, while giving evaluation engineers concrete interaction metrics to log for swarms.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.31265)
- [arXiv](https://arxiv.org/abs/2612.31265) — abstract and submission history checked 2026-12-25.
- [Hugging Face Papers discussion](https://huggingface.co/papers/2612.31265)
