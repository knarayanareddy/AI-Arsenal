---
id: "nair-2026-brit-tool-calling"
title: "Rethinking Data Generation for Long-Horizon Tool Calling"
phase: "agents-and-reasoning"
venue: "arxiv-preprint"
year: 2026
authors:
  - "Nair, I."
  - "Wang, L."
  - "Dredze, M."
  - "Rosenberg, D. S."
  - "et al."
arxiv_id: "2612.32892"
arxiv_url: "https://arxiv.org/abs/2612.32892"
pdf_url: "https://arxiv.org/pdf/2612.32892"
code_url: null
venue_url: null
practical_applicability: "medium"
reproduction_status: "no-code"
result_status: "current"
has_code: false
tldr: "BRIT generates tool-calling trajectories before queries and refines them iteratively instead of filtering, preserving complex long-horizon examples; the paper proves post-hoc filtering creates light-tailed complexity and reports more complex generated data."
key_contribution: "Identifies a complexity bias in tool-calling data generation — generating queries first and filtering failures — and replaces it with trajectory-first generation plus iterative refinement, with a theoretical argument for preserving a heavy-tailed complexity distribution."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags: ["agents", "tool-use", "planning", "data", "new-arrival"]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: "draft"
enrichment_notes: "Fetched 2026-12-28: arXiv:2612.32892 abs page (HTTP 200) and arXiv API; posted 2026-12-20. Theoretical analysis plus empirical complexity improvement; no code URL and no numeric counts in abstract. Abstract-level review; no reproduction attempted."
---

## Overview

BRIT is a data-generation method for long-horizon tool-calling benchmarks and training sets. The authors argue that existing generators produce shallow trajectories because they generate a query first and then filter out failed or low-quality attempts, which biases datasets toward low-complexity examples. BRIT makes two changes compatible with existing pipelines: it generates trajectories before queries to optimize complexity explicitly, and it applies iterative refinement instead of filtering so complex instances are preserved. The paper provides a theoretical analysis of complexity distributions and reports that BRIT substantially increases the complexity of generated datapoints.

## Why it's in the Arsenal

- It targets a data-quality problem that is easy to miss: filtering out failed generations may quietly remove the hardest tool-calling examples.
- The paper pairs a practical change (trajectory-first generation plus refinement) with a distributional argument about why post-processing filtering produces a light-tailed complexity distribution.
- It is directly relevant to anyone building tool-calling evals or training data who needs deep dependency chains rather than many easy single-call examples.

## Core Contribution

BRIT contributes both a diagnosis and a construction recipe for tool-calling data. The diagnosis is that common pipelines generate queries first and filter failures during post-processing, which inherently biases datasets toward low-complexity examples. The recipe has two modifications: generate trajectories before queries to optimize complexity explicitly, and use iterative refinement rather than filtering to preserve complex instances. The theoretical analysis has two parts: filtering during post-processing inevitably produces a light-tailed complexity distribution regardless of the initial distribution, and if the generator already produces a heavy-tailed complexity distribution, per-node refinement budgets growing logarithmically with trajectory complexity are sufficient to preserve that heavy tail after post-processing.

## Key Results

The paper proves two theoretical results about complexity distributions: post-hoc filtering produces a light-tailed complexity distribution regardless of the initial distribution, and when a generator produces a heavy-tailed complexity distribution, per-node refinement budgets that grow logarithmically with trajectory complexity are sufficient to preserve that heavy tail after post-processing. Empirically, the authors report that BRIT substantially increases the complexity of generated datapoints compared with current data-generation approaches. The abstract does not give the number of datapoints, the complexity metric, the models used, or any downstream benchmark gains, so the empirical claim is directional rather than quantified.

## Methodology

BRIT changes two stages of a tool-calling data pipeline. First, trajectories are generated before queries, so complexity can be optimized directly rather than emerging from a query-first process. Second, failed or incomplete outputs are refined iteratively instead of being filtered out. The paper analyzes the complexity distribution under filtering and under refinement, showing light-tail creation under post-processing filtering and a logarithmic refinement-budget condition for preserving a heavy tail. The empirical section compares complexity of generated datapoints under BRIT against existing generation approaches. The abstract does not name the generator models, task domains, or complexity measure.

## Practical Applicability

If you generate synthetic tool-calling data, this paper suggests two changes: sample or construct trajectories first so you can target long dependency chains, and refine failed attempts instead of discarding them. Also track the complexity distribution of your final dataset, not just its size, because filtering can leave you with a large but shallow benchmark. This is most useful for evaluation and training-data teams working on multi-step tool use. Iterative refinement costs extra model calls, so measure the trade-off between generation budget and complexity. The paper does not claim downstream model gains, so validate that added complexity improves the capability you actually care about.

## Limitations & Critiques

The abstract reports no numeric results: no datapoint counts, complexity scores, or downstream model improvements. The theoretical analysis depends on assumptions about the generator's initial complexity distribution, and the empirical section compares complexity rather than task quality or model learning. Iterative refinement adds generation cost and may introduce artifacts; the paper does not report how many refinement rounds are used or how failures are judged. Long trajectories alone are not necessarily good evaluation tasks: dependencies may be redundant, artificial, or unverifiable. No code URL is linked, and the paper does not describe a public dataset release. No independent reproduction was identified as of 2026-12-28.

## Reproductions & Follow-up Work

The BRIT data-generation pipeline has no public code link on arXiv. As of 2026-12-28, no independent test of its complexity-distribution claims was identified.

## Relation to the Arsenal

BRIT belongs with tool-use and synthetic-data work in agents-and-reasoning. It complements TRIPWIRE, which studies tool-call risk at execution time, and Token Budget Memory Retrieval, which studies evidence selection under a context budget. BRIT focuses on how tool-calling datasets are constructed before any agent runs on them.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.32892)
- [arXiv](https://arxiv.org/abs/2612.32892) — record and abstract checked 2026-12-28
