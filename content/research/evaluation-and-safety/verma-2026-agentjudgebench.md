---
id: verma-2026-agentjudgebench
title: "AgentJudgeBench: A Multi-Difficulty Benchmark for Evaluating LLM Judges on Agentic Tool-Calling"
phase: evaluation-and-safety
venue: emnlp
year: 2026
authors:
  - "Verma, A."
  - "Saha, A. K."
  - "Subramanian, S."
  - "Aluru, S. H."
arxiv_id: "2608.26623"
arxiv_url: "https://arxiv.org/abs/2608.26623"
pdf_url: "https://arxiv.org/pdf/2608.26623"
code_url: "https://github.com/ServiceNow/SyGra/tree/scratch/agent_judge_bench/tasks/agentic_bfcl_judge_eval"
venue_url: "https://aclanthology.org/2026.emnlp-main.659/"
practical_applicability: high
reproduction_status: code-available
result_status: current
has_code: true
tldr: "AgentJudgeBench tests LLM judges on 3,808 tool-calling instances across six workflow DAG topologies; alignment falls with difficulty and hits a 77-82% ceiling on hard tasks without ground truth."
key_contribution: "Builds the first judge-reliability benchmark for structured agentic tool-calling over workflow DAGs, with difficulty tiers and paired with/without-ground-truth scoring; finds a task-level ceiling and tests rubric mitigations."
superseded_by: null
builds_on:
  - zheng-2023-llm-as-a-judge
implemented_in: []
corresponding_project_entry: null
tags:
  - evaluation
  - benchmark
  - agents
  - tool-use
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: arXiv:2608.26623 abs/HTML, EMNLP 2026 record. Independent: OpenAlex https://openalex.org/W7204561462 (9 citations) confirms indexing. Abstract-level review; no hands-on run."
---

## Overview

AgentJudgeBench measures whether LLM judges can reliably evaluate tool-calling agents. It turns tool-calling workflows into DAG instances at three difficulty levels, then compares judge verdicts with a deterministic programmatic reference under paired with-ground-truth and without-ground-truth conditions. The benchmark targets a gap between open-ended LLM-judge meta-evaluation and the structured, dependency-driven work that agentic evaluators actually judge.

## Why it's in the Arsenal

- Many agent benchmarks use LLM judges for tool-call correctness, but judge reliability on DAG-structured tool use was not systematically measured. AgentJudgeBench tests that judgment directly.
- It reports an actionable abstraction failure: on hard tasks without ground truth, all six tested judges fell into a 77-82% band regardless of model scale. Adding ground truth even reduced alignment for two frontier judges, consistent with over-anchoring.
- The paper tests practical mitigations and finds that structured rubrics help while chain-of-thought and temperature changes have little effect, giving evaluation teams concrete changes to try.

## Core Contribution

AgentJudgeBench creates 3,808 tool-calling instances across six workflow DAG topologies and three difficulty tiers. Each instance preserves a ground-truth execution trace while rewriting the task to vary difficulty, and each is paired with a deterministic programmatic score so judge agreement can be computed without another LLM. The central design choice is the paired evaluation: every record is judged with and without ground truth, which exposes whether exposing the reference trace helps or hurts a judge. The paper also annotates DAG topology per record and runs a human validation study, allowing it to compare agreement with the programmatic reference against agreement with human judgment.

## Key Results

- The benchmark contains 3,808 instances over six DAG topologies and three difficulty tiers, with five generators and six judges. The conclusion reports 321,648 completed evaluations.
- Judge alignment degrades monotonically with task difficulty, about 1.5 times faster without ground truth than with it. On hard queries without ground truth, all six judges converge into a 77-82% band regardless of scale.
- Ground-truth exposure reduced alignment for GPT-5.4 by 1.5 percentage points and for Gemini-2.5-Pro by 3.9 points, consistent with over-anchoring.
- Structured evaluation rubrics improved alignment by up to 6.5 percentage points, while chain-of-thought reasoning and judge temperature had negligible effects. With ground truth, QwQ-32B matched the programmatic reference most closely; a 120-record human study identified GPT-OSS-120B as the most human-aligned judge.

## Methodology

The authors rewrite tasks at easy, medium and hard levels while preserving each record's ground-truth trace, annotate the DAG topology of each tool-calling workflow, and evaluate judges with and without that trace. A deterministic programmatic scorer computes the reference result, avoiding a second LLM judge in the reference loop. The analysis compares six judges of different scales, measures agreement with the reference, and tests prompt-level mitigations including chain-of-thought instructions, temperature changes and structured rubrics. A human validation study on 120 records checks how the programmatic reference relates to human verdicts.

## Practical Applicability

If you use an LLM judge to score tool-calling or other DAG-structured agent work, test the judge at multiple difficulty levels rather than only on easy examples. Do not assume that giving the judge a reference trace always improves agreement; in this benchmark it hurt two frontier judges. Prefer a programmatic check for argument and tool-name correctness, and add a structured rubric when a model judge is needed. If you change judge prompting, verify the change on hard, no-ground-truth instances, because aggregate alignment can hide a ceiling that appears only when the task is difficult.

## Limitations & Critiques

The authors note that four of five generators are open-weight and that GPT-5.4 is a non-reproducible Azure snapshot that also served as judge and rewrite meta-judge; a self-bias signal on sequence accuracy could not be ruled out. The human validation covers 120 records scored by a single annotator, with 82.5% agreement on parameter structure versus 92.5-98.3% on three other metrics, so absolute numbers depend on the programmatic scoring rule. The benchmark uses synthetic difficulty rewrites over tool-calling DAGs, which may not capture naturally occurring agent failures. The reference scorer also applies one fixed scoring rule; the paper reports that ranking shifts remain within 0.09 percentage points under a maximally generous correction, so the main ceiling finding is robust while individual absolute scores should not be treated as final. No independent replication was identified as of 2026-12-26, although the linked code path returned HTTP 200.

## Reproductions & Follow-up Work

The linked code and task directory returned HTTP 200 on 2026-12-26 at [ServiceNow/SyGra](https://github.com/ServiceNow/SyGra/tree/scratch/agent_judge_bench/tasks/agentic_bfcl_judge_eval). No independent reproduction was identified on that date. The paper is published at EMNLP 2026 according to the ACL Anthology record checked on 2026-12-26.

## Relation to the Arsenal

AgentJudgeBench builds on `zheng-2023-llm-as-a-judge`, which introduced LLM-as-a-judge evaluation and its known biases. It extends judge-reliability work such as BabelJudge and the Judge Reliability Harness into structured agentic tool-calling. It is also a meta-evaluation companion to BFCL, tau2-Bench, AgencyBench and CATS: those benchmarks score the agent, while AgentJudgeBench checks how well an LLM can score a DAG-structured agent trace. The validity audit in `bhat-2026-tool-calling-validity-audit` provides a complementary evaluator-side review.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2608.26623)
- [arXiv](https://arxiv.org/abs/2608.26623)
- [Official Code and Tasks](https://github.com/ServiceNow/SyGra/tree/scratch/agent_judge_bench/tasks/agentic_bfcl_judge_eval)
- [ACL Anthology](https://aclanthology.org/2026.emnlp-main.659/)
