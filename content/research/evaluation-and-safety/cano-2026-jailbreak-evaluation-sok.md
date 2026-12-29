---
id: cano-2026-jailbreak-evaluation-sok
title: "SoK: Evaluation of Jailbreak Attacks on LLMs is Flawed (and How to Fix It)"
phase: evaluation-and-safety
venue: arxiv-preprint
year: 2026
authors:
  - "Çano, E."
  - "Gaballah, S. A."
  - "Habernal, I."
arxiv_id: "2612.19281"
arxiv_url: "https://arxiv.org/abs/2612.19281"
pdf_url: "https://arxiv.org/pdf/2612.19281"
code_url: null
venue_url: null
practical_applicability: high
reproduction_status: no-code
result_status: current
has_code: false
tldr: "A systematic review finds that common jailbreak datasets, severity labels and coarse success metrics weaken comparability, and proposes concrete evaluation fixes."
key_contribution: "Maps recurring flaws in jailbreak evaluation across dataset diversity, semantic structure, severity coverage, language coverage and binary success scoring, then pairs each flaw with a remedy so attack results can be compared with each other and with human risk perception."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags: [evaluation, security, benchmark, guardrails]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Checked 2026-12-28 against arXiv:2612.19281 abs metadata and abstract (posted 2026-12-11). Comment: 34 pages, 8 figures, 32 tables. Abstract-level review only; no hands-on run. No independent reproduction identified."
---

## Overview

This systems-of-knowledge paper examines how jailbreak research evaluates large language models, rather than adding another attack. It reviews popular forbidden-query collections and scoring methods, then documents problems in lexical and stylistic diversity, semantic structure, violation taxonomy, severity coverage, language coverage and coarse success judgement. The authors argue that these practices undermine claims that benchmark results match human perception of jailbreak risk.

## Why it's in the Arsenal

Jailbreak success rates are often compared across papers as if they shared a measurement instrument. This review shows that the underlying datasets and scoring rules differ enough to distort those comparisons, which matters when a team uses published attack-success numbers to choose a model or defense.

## Core Contribution

The contribution is a structured audit of the measurement layer in jailbreaking studies. The authors group shortcomings by where they enter the pipeline: how adversarial queries are collected and organized, how violation categories and severity are represented, which languages are tested, and how success is scored. For each group they propose remedies drawn from prior literature or new methods, giving evaluators a checklist instead of a single aggregate score.

## Key Results

- Popular jailbreak benchmark datasets show poor lexical and stylistic diversity, distorted semantic structure of adversarial queries, and non-optimal grouping of queries into violation categories (2026).
- Many studies overlook the severity diversity of forbidden queries, omit languages other than English, and use coarse binary schemes to decide whether an attack succeeded (2026).
- The authors conclude that these limitations invalidate frequent claims that measured jailbreak risk aligns with human perception, and recommend richer datasets, severity-aware categories and graded evaluation (2026).
- The paper supplies a set of targeted suggestions for each identified flaw rather than reporting a new attack-success leaderboard (2026).

## Methodology

The study is a literature analysis of jailbreak evaluation practice. It inspects the forbidden-query datasets and success criteria used across published jailbreaking papers, categorizes recurring measurement problems, and proposes remedies based on literature observations and new methods. No new attack model, human-subject experiment or cross-paper numeric replication is reported in the abstract; the evidence is the documented pattern of flaws across the reviewed studies.

## Practical Applicability

If you run a red-team evaluation, audit your forbidden-query set for lexical and stylistic diversity, check whether its semantic structure and violation categories are coherent, add severity gradations and non-English prompts where relevant, and replace coarse binary success labels with a graded rubric. Do not compare raw attack-success rates across papers that used different datasets or judge rules; instead report the dataset, rubric and failure examples together.

## Limitations & Critiques

This is a review and position paper, so its recommendations are not prospectively validated on a new benchmark. The abstract does not report inter-rater reliability, effect sizes or a controlled comparison of the proposed fixes against current practice. Coverage depends on the selected jailbreaking literature and may not include every 2026 preprint; multilingual evaluation is identified as a gap in prior work rather than supplied as a complete multilingual dataset. Readers still need to pilot the recommendations on their own attack suite before treating them as a validated standard, and the paper provides no released code or independent reproduction as of 2026-12-28. For practice, the review does not provide a ready-made severity rubric or an inter-annotator study; teams must define their own violation taxonomy and test agreement before applying the recommendations to a new model release.

## Reproductions & Follow-up Work

No official code release or independent replication of the proposed evaluation framework was identified from the arXiv record on 2026-12-28. The paper was posted on 2026-12-11 as an arXiv preprint; its recommendations can be tested by rebuilding an existing jailbreak evaluation with a severity-graded, multilingual rubric and comparing judge agreement against human labels.

## Relation to the Arsenal

This paper is a measurement companion to `schwinn-2026-coin-flip-safety`, which audits judge reliability under red-team distribution shift, and to `wei-2023-jailbroken` and `chen-2026-redagentbench` for attack evaluation. It also pairs with `qin-2026-benchleaking` on benchmark hygiene and with `zheng-2023-llm-as-a-judge` on scoring design. Use it before trusting cross-paper comparisons of jailbreak attack-success rates.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.19281)
- [arXiv](https://arxiv.org/abs/2612.19281)
