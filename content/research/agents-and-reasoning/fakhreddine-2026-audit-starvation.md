---
id: "fakhreddine-2026-audit-starvation"
title: "Audit Starvation: When Budget-Constrained Oversight of LLM Agents Neglects Violation Types, and What Fixes It"
phase: "agents-and-reasoning"
venue: "arxiv-preprint"
year: 2026
authors:
  - "Fakhreddine, A."
arxiv_id: "2612.41276"
arxiv_url: "https://arxiv.org/abs/2612.41276"
pdf_url: "https://arxiv.org/pdf/2612.41276"
code_url: null
venue_url: null
practical_applicability: "medium"
reproduction_status: "no-code"
result_status: "current"
has_code: false
tldr: "Ranking agent actions by monitor suspicion maximizes overall audit recall but can starve a violation type; a robust LP over score strata recovers the missed type when starvation is severe, though not uniformly."
key_contribution: "Diagnoses audit starvation in budgeted LLM-agent oversight using 10,800 labeled decisions, shows two cheap monitors have complementary blind spots, and evaluates a stratified robust LP that trades overall recall against worst-type recall."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags: ["agents", "evaluation", "guardrails", "new-arrival"]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: "draft"
enrichment_notes: "Fetched 2026-12-28: arXiv:2612.41276 abs page (HTTP 200) and arXiv API; posted 2026-12-24. Accepted at the MultiRobust workshop at AAAI 2027. Observational study plus pooled evaluation with full calibration labels; abstract does not name the three agentic environments or two worker models. Abstract-level review; no reproduction attempted."
---

## Overview

Audit Starvation studies how a limited human-audit budget is spent across different kinds of instruction violations by LLM agents. The usual policy sends audits to the actions that monitors score as most suspicious. The paper argues that optimizing aggregate violation recall can hide the neglect of a specific violation type and uses three agentic environments, two worker models, and 10,800 labeled decisions to examine that trade-off. It then evaluates remedies that trade overall recall against worst-type recall.

## Why it's in the Arsenal

- Most agent-oversight evaluations report one aggregate violation-recall number; this paper shows why that number can mask a systematically unaudited failure class.
- It compares two cheap monitors, semantic entropy and an LLM judge, and documents that their blind spots are complementary rather than redundant.
- The proposed repair is framed as a multi-objective problem rather than a single better scorer, which is a more honest model of budget-constrained human review.

## Core Contribution

The paper's main diagnostic is audit starvation: a monitor-score ranking can achieve good overall recall while allocating few or no audits to a violation type that the ranking misses. It frames the audit allocation as a distribution over monitor-score strata and evaluates a robust linear program that trades average recall for worst-type recall. The study also isolates why one judge blind spot occurs: when the judge is given the principal's true requirement, it ranks those violations nearly as well as others. Repairing that blind spot can shift starvation to the other monitor's missed type, so the paper treats monitor choice and audit allocation as coupled.

## Key Results

Using 10,800 labeled decisions, the study finds that semantic entropy and an LLM judge have complementary blind spots. Auditing by a fitted approximation of the likelihood-ratio ranking catches the violation type the judge misses less often than random auditing would, at every budget tested. Aggregate metrics do not reveal this gap. In a judge ablation, revealing the principal's true requirement lets the judge rank previously missed violations about as well as the others. In pooled evaluation with full calibration labels, the robust linear program over monitor-score strata recovers the starved type in all environments, but its advantage over the best mixture of ranking and random audits is statistically significant only in configurations with severe starvation; selection rules do not improve on a fixed policy.

## Methodology

The analysis draws on three agentic environments, two worker models, and 10,800 labeled decisions. It compares semantic-entropy monitoring with an LLM-judge monitor, evaluates score-ranked auditing against random and mixed policies, and formulates a robust linear program over monitor-score strata. The paper reports a judge ablation that supplies the principal's requirement, and an additional errands dataset with a plan frozen before three new seeds were collected, including prospective evaluation on those seeds. The design separates overall violation recall from worst-type recall, so the allocation policy is judged on both axes rather than on a single average.

## Practical Applicability

For teams that route agent actions to human reviewers, the practical lesson is to report recall per violation type and audit some actions at random even when monitors look confident. A monitor with good average precision can still starve an entire category of violation. The robust LP is worth considering only if you have calibration labels and can tolerate its assumptions; the paper's own results say its advantage is significant mainly under severe starvation. Start with a stratified audit dashboard that shows both overall and worst-type recall before adding a new allocation algorithm.

## Limitations & Critiques

The study is observational in its main comparison, and the robust LP evaluation relies on pooled data with full calibration labels, an assumption many deployments will not satisfy. The abstract does not name the three agentic environments or the two worker models, so transfer to other agent stacks is uncertain. The advantage over a mixture of ranking and random audits was significant only in configurations with severe starvation, and selection rules did not beat a fixed policy. The judge-blind-spot repair can move starvation to the other monitor, so there is no single permanently safe monitor. No confidence intervals or per-environment sample sizes are given in the abstract, and no code is linked. No independent reproduction was identified as of 2026-12-28.

## Reproductions & Follow-up Work

The audit-starvation analysis has no public artifact link on arXiv. No third-party rerun of the 10,800-decision study was identified as of 2026-12-28.

## Relation to the Arsenal

This paper belongs with the evaluation and guardrail work in agents-and-reasoning and with oversight tips in the catalog. It complements papers that design better monitors, such as TRIPWIRE and DiffScope, by focusing on how a fixed audit budget distributes attention across violation types after monitor scores are produced.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.41276)
- [arXiv](https://arxiv.org/abs/2612.41276) — record and abstract checked 2026-12-28
