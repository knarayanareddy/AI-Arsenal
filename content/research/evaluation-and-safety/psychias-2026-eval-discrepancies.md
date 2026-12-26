---
id: psychias-2026-eval-discrepancies
title: "LLM Evaluation Discrepancies and How to Prevent Them"
phase: evaluation-and-safety
venue: arxiv-preprint
year: 2026
authors:
  - "Psychias, S."
  - "Hubarava, H."
  - "Opitz, J."
  - "von Däniken, P."
  - "et al."
arxiv_id: "2612.11906"
arxiv_url: "https://arxiv.org/abs/2612.11906"
pdf_url: "https://arxiv.org/pdf/2612.11906"
code_url: "https://github.com/psychias/EvalSpec"
venue_url: null
practical_applicability: high
reproduction_status: code-available
result_status: current
has_code: true
tldr: "An audit of 46,559 evaluation records finds scoring mode and harness are usually undocumented, scores disagree across sources, and prompt format alone explains 27% of GSM8K score variance; the authors propose EvalSpec."
key_contribution: "Harmonizes 46,559 public evaluation records to measure procedural reporting gaps, quantifies how protocol changes alter benchmark scores, and defines EvalSpec, a minimum reporting specification for comparable LLM evaluation results."
superseded_by: null
builds_on: []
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
enrichment_notes: "Reviewed 2026-12-26: verified against arXiv:2612.11906 (abstract, discussion, conclusions) and the EvalSpec repository (HTTP 200) on 2026-12-26. Abstract and HTML checked; no hands-on run. Independent: OpenAlex record https://openalex.org/W7248879268 lists 0 citations; title matched."
---

## Overview

A benchmark score is only comparable to another score when both were produced with a similar procedure. This paper audits 46,559 public LLM evaluation records and asks whether that procedure can be recovered from the record. It finds that key fields such as scoring mode and evaluation harness are usually missing, that the same benchmark name can cover incompatible protocols and that some reports reuse scores in ways that look like independent measurements. The authors respond with EvalSpec, a minimum reporting specification.

## Why it's in the Arsenal

- It gives a quantitative picture of a broad evaluation-data problem: 46,559 records, 12 sources, 7,398 models and 1,954 benchmarks, with procedural fields missing across the corpus.
- It shows how much a protocol choice can change a score. On GSM8K, prompt format alone explained 27% of score variance, while sampling temperature accounted for less than 1%.
- EvalSpec is a concrete checklist that benchmark authors and model-card writers can adopt immediately, and a companion repository is available.

## Core Contribution

The paper's first contribution is a harmonized audit of public evaluation records across 12 sources. The authors check which procedural fields survive in those records and show that the most consequential fields, including scoring mode and harness, are rarely captured; none of the ten leaderboard interfaces they examined identifies the evaluation harness. They then use controlled experiments and recovered documentation to show that differences in prompt format, scoring mode and protocol can produce large score gaps under the same benchmark name. The second contribution is EvalSpec, a minimum reporting specification that lists the fields needed to interpret and compare a result. The specification is a reporting convention rather than a new metric or harness, which makes its adoption independent of any evaluation framework.

## Key Results

- The audit harmonizes 46,559 records from 12 public sources, covering 7,398 models and 1,954 benchmarks.
- No source records scoring mode as a field, and none of the ten leaderboard interfaces identifies the evaluation harness. Only 0.69% of model-benchmark pairs are reported by more than one source, and most of those disagree, sometimes by more than 30 percentage points.
- In one recovered case, a leaderboard ranks fixed answer choices while a model report scores answers generated with step-by-step reasoning; both are reproducible, but they do not measure the same thing.
- Controlled experiments on GSM8K found that prompt format alone explained 27% of score variance, while sampling temperature accounted for less than 1%. A prompt-format mismatch lowered one model's GSM8K score by 56 percentage points because the output no longer matched the answer parser.

## Methodology

The authors collect evaluation records from public leaderboards, model reports and evaluation repositories, then map them into a common schema and count which procedural fields are present. They recover missing protocols from external documentation where possible, and they compare repeated reports of the same model-benchmark pair. Controlled experiments vary prompt format and sampling temperature on GSM8K to measure how much each choice changes the score. From the gaps found in the audit, they derive EvalSpec, a set of required fields for reporting an evaluation result. The released repository at [psychias/EvalSpec](https://github.com/psychias/EvalSpec) packages the specification and associated data.

## Practical Applicability

If you publish or cite a benchmark score, include the EvalSpec fields: model identity, benchmark version, prompt format, scoring mode, evaluation harness, sampling settings and the source of the number. Do not compare two scores that share only a benchmark name if one uses fixed answer choices and the other uses chain-of-thought generation. When you rerun a result, record the full procedure so that another team can reproduce and compare it, and treat reused scores as secondary reports rather than independent measurements. For model selection, ask for harness-level variance before attributing small score differences to model capability.

## Limitations & Critiques

The audit covers public records and therefore misses private evaluations, and the fields it can analyse are limited to what those sources publish. Recovering protocols from leaderboard documentation or paper methods sections is manual work and does not scale to the full corpus. EvalSpec is a reporting proposal, not an enforced schema, so its effect depends on adoption by benchmark maintainers and model-card authors. The corpus also reflects the sources available when it was collected, so newer leaderboards and private results are not represented, and the manual recovery of missing protocols has no reported inter-rater reliability. The HTML version checked on 2026-12-26 had an empty Limitations heading, so the critical points here are reviewer analysis rather than author-stated limits. No independent reproduction was identified on 2026-12-26; the linked EvalSpec repository returned HTTP 200.

## Reproductions & Follow-up Work

The EvalSpec repository is at [psychias/EvalSpec](https://github.com/psychias/EvalSpec) and returned HTTP 200 on 2026-12-26. No independent reproduction or follow-up publication was identified on that date. The paper is an arXiv preprint submitted 2026-12-07.

## Relation to the Arsenal

This paper is a broad reporting-audit counterpart to `bhat-2026-tool-calling-validity-audit`, which audits evaluator validity in four tool-calling benchmark families. It relates to HELM, MTEB and Chatbot Arena because those are exactly the kinds of leaderboards and benchmark reports whose protocols it seeks to make comparable. It also supports `rizzuto-2026-judge-assurance` by showing why score provenance and judge configuration need to be reported, and it is relevant to any benchmark entry in the Arsenal that lists a leaderboard score.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.11906)
- [arXiv](https://arxiv.org/abs/2612.11906)
- [Official Code and Specification](https://github.com/psychias/EvalSpec)
