---
id: liu-2026-searchevo
title: 'Rethinking Search Agents Beyond Weights: Harness Evolution via Recursive Self-Improvement'
phase: agents-and-reasoning
venue: arxiv-preprint
year: 2026
authors:
  - Liu, X.
  - Li, C.
  - Li, Y.
  - Jiang, K.
  - et al.
arxiv_id: '2612.15230'
arxiv_url: https://arxiv.org/abs/2612.15230
pdf_url: https://arxiv.org/pdf/2612.15230
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: Evolves a search agent's seven-layer harness rather than its weights; SearchEvo improved DRACO by up to 10.1 points, cut tool calls up to 6.9x and cost up to 57% with frozen backbones.
key_contribution: Separates three locked evaluation layers from four causally ordered evolvable execution layers, and runs bottom-up, ledger-guided single-layer edits with a three-state acceptance gate for open-web search agents.
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - agents
  - reasoning
  - retrieval
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the arXiv record and the linked venue or third-party index page; title, authors, venue, code and reproduction fields checked. Abstract-level check only; no full-paper reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## Overview

Search agents depend on more than model weights: retrieval tools, evidence memory, loop control and research planning all shape behavior. Rethinking Search Agents Beyond Weights proposes SearchEvo, a harness-level recursive self-improvement loop that leaves model weights frozen. It addresses three open-web problems: silent retrieval failures make verification weak, coupled harness layers hide which change caused a failure, and long noisy trajectories make edit effects hard to predict.

## Why it's in the Arsenal

- It treats the agent harness as a programmable object that can be improved without retraining a model, which is directly useful when you cannot fine-tune a frontier backbone.
- The seven-layer split gives engineers a concrete design pattern for isolating retrieval, memory, loop and planning changes during debugging.

## Core Contribution

SearchEvo's first component is a seven-layer decomposition: three locked evaluation layers (sandbox, zero-cache gateway and judge) are separated from four causally ordered evolvable execution layers (retrieval tools, evidence memory, loop control and research planning). The second is an evolution loop restricted to practice tasks that diagnoses failures from judge-independent execution signals, applies ledger-guided single-layer edits, and filters candidate changes with a three-state acceptance gate.

## Key Results

- SearchEvo outperformed six external harnesses across model scales, improving DRACO scores by up to 10.1 points over the strongest external baseline.
- It reduced tool calls by a factor of up to 6.9 and lowered end-to-end cost by up to 57%.
- With uncapped evolution, a DeepSeek-V4.1-Flash-1017 backbone reached 82.4 on ResearchRubrics and 88.3% accuracy on BrowseComp; harnesses evolved only on the DRACO practice set gained up to 15.9 points zero-shot on ResearchRubrics.

## Methodology

The harness is split into locked evaluation layers, which stay fixed to make comparisons trustworthy, and causally ordered execution layers that can be edited one at a time. Evolution runs on practice tasks: execution signals independent of the final judge guide bottom-up failure diagnosis, a ledger records what was tried, and a three-state acceptance gate decides whether an edit survives. Evaluation uses frozen DeepSeek-V4.1-Flash-1017, Qwen3.8-27B and Qwen3.5-9B backbones on DRACO, ResearchRubrics, BrowseComp and WideSearch, plus unseen-task transfer.

## Practical Applicability

If you already have a search agent but cannot retrain its model, this paper offers a harness-evolution protocol: freeze the judge and network sandbox, instrument judge-independent signals such as retrieval failures and loop behavior, and evaluate one layer edit at a time. The cost and tool-call reductions make efficiency part of the acceptance criterion rather than an afterthought.

## Limitations & Critiques

The approach depends on a well-instrumented evaluation environment and a practice set that resembles production tasks; the abstract reports transfer gains but not how many practice tasks or evolution rounds were needed. Judge-independent signals can still miss failures that correlate with end-task quality. No code link was present in the arXiv metadata checked on 2026-12-25, and no independent reproduction was found.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-25. The arXiv record lists no official code repository, so replication depends on re-implementing the layer interfaces, ledger and acceptance gate from the paper.

## Relation to the Arsenal

This entry connects harness-design work in agents-and-reasoning with retrieval-tool and evaluation design in other phases. It is a useful complement to Mid-Harness, which improves action selection without modifying the harness, while SearchEvo modifies the harness while keeping model weights fixed.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.15230)
- [arXiv](https://arxiv.org/abs/2612.15230) — abstract and submission history checked 2026-12-25.
- [Hugging Face Papers discussion](https://huggingface.co/papers/2612.15230)
