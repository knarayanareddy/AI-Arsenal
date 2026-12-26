---
id: liu-2026-memrsi
title: 'MemRSI: Learning Self-Improving Memory Agents via Recursive Policy-Harness Evolution'
phase: retrieval-and-memory
venue: arxiv-preprint
year: 2026
authors:
  - Liu, L.
  - Wei, T.
  - Bei, Y.
  - Cheng, S.
  - et al.
arxiv_id: '2611.36706'
arxiv_url: https://arxiv.org/abs/2611.36706
pdf_url: https://arxiv.org/pdf/2611.36706
code_url: https://github.com/Litong-Liu/MemRSI
venue_url: null
practical_applicability: medium
reproduction_status: code-available
result_status: current
has_code: true
tldr: 'Recursive policy-harness evolution for personal memory agents: raises average judge score by 8.6 points over the strongest controlled baseline on three multimodal long-term conversational memory benchmarks, with gains across 4B, 9B and 27B managers.'
key_contribution: Builds a multimodal memory environment with a structured memory bank, validated operations, source evidence and outcome feedback, and lets a memory manager diagnose its own failures and revise its harness only when later learning improves memory utility.
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - agents
  - memory
  - training
  - multimodal
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the arXiv record and the linked venue or third-party index page; title, authors, venue, code and reproduction fields checked. Abstract-level check only; no full-paper reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## Overview

Memory management lets personalised agents reuse past interactions and adapt to users, and reinforcement learning now offers a way to train memory policies. MemRSI observes that memory policy learning usually relies on a harness designed in advance; as the policy improves, its remaining failure modes change while the fixed harness keeps organising interaction, feedback and optimisation the same way. The paper introduces recursive policy-harness evolution for self-improving personal memory agents.

## Why it's in the Arsenal

- It attacks the mismatch between a changing memory policy and a static training harness, which is a practical limitation of RL-trained memory managers.
- The evaluation spans three multimodal long-term conversational benchmarks, three manager scales and multiple answer models, making the transfer claims more concrete than a single-benchmark result.

## Core Contribution

MemRSI builds a multimodal Memory Environment with a structured Memory Bank, validated operations, source evidence and outcome feedback. It initialises the manager through Memory Policy Learning with SFT and State-Conditioned GRPO (SC-GRPO), then applies Recursive Policy-Harness Evolution: the manager diagnoses its own failures, revises the harness, and keeps a revision only when further learning improves memory utility.

## Key Results

- On three main multimodal long-term conversational memory benchmarks, MemRSI raised the average judge score by 8.6 points over the strongest controlled baseline.
- A policy trained only on Mem-Gallery improved over its untrained manager in all seven unseen evaluation settings without adaptation, by up to 11.3 points.
- Benefits held across 4B, 9B and 27B memory managers and extended to diverse answer models, including proprietary GPT and Claude models.

## Methodology

The framework creates a structured multimodal memory environment with validated operations, source evidence and outcome feedback. It trains the manager with SFT and State-Conditioned GRPO, then runs recursive policy-harness evolution where the manager diagnoses failures and proposes harness revisions that are retained only if subsequent learning improves memory utility. Evaluation uses three main conversational memory benchmarks, seven unseen settings and several manager and answer models.

## Practical Applicability

If you train a memory manager with RL, review whether your training harness is still aligned with the policy's current failure modes. MemRSI suggests allowing the manager to revise harness components such as interaction format, feedback and optimisation, with a utility gate before keeping changes; this adds engineering complexity but can improve transfer. Test on unseen user domains and multiple answer models, since memory utility must survive model changes.

## Limitations & Critiques

The abstract reports relative judge-score gains but not absolute scores, harness revision costs or failure cases; judge-based conversational memory evaluation can be sensitive to the judge used. The approach is evaluated on conversational memory benchmarks, not all agent memory tasks such as code or tool traces. The arXiv record links a code repository, checked on 2026-12-25, but no independent reproduction was identified.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-25. The arXiv record links code at github.com/Litong-Liu/MemRSI, which returned HTTP 200 on 2026-12-25; the repository was not exercised here.

## Relation to the Arsenal

MemRSI is a retrieval-and-memory entry that also belongs with agents-and-reasoning harness-evolution work such as SearchEvo and ArtRL. It shows the policy-harness co-evolution idea applied specifically to personal memory management.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2611.36706)
- [arXiv](https://arxiv.org/abs/2611.36706) — abstract and submission history checked 2026-12-25.
- [Official Code](https://github.com/Litong-Liu/MemRSI) — linked from the arXiv record; repository reachable on 2026-12-25.
- [Hugging Face Papers discussion](https://huggingface.co/papers/2611.36706)
