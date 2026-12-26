---
id: kc-2026-babeljudge
title: "BabelJudge: Measuring LLM-as-a-Judge Reliability Across Languages and Agent Trajectories"
phase: evaluation-and-safety
venue: arxiv-preprint
year: 2026
authors:
  - "KC, S."
arxiv_id: "2606.22329"
arxiv_url: "https://arxiv.org/abs/2606.22329"
pdf_url: "https://arxiv.org/pdf/2606.22329"
code_url: "https://github.com/Shreyaskc/BabelJudge"
venue_url: null
practical_applicability: high
reproduction_status: code-available
result_status: current
has_code: true
tldr: "BabelJudge audits LLM judges for position, verbosity, order-inconsistency and cross-lingual bias using degradation-derived gold labels without human annotators, and extends the audit to nine agent-trajectory perturbations."
key_contribution: "Introduces gold-labelling by degradation for judge audits and an open-source Python framework covering four pairwise bias modes across languages plus nine trajectory perturbations and three tool-calling reliability metrics."
superseded_by: null
builds_on:
  - zheng-2023-llm-as-a-judge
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
enrichment_notes: "Reviewed 2026-12-26: verified against arXiv:2606.22329 (abstract, conclusion, limitations heading) and the BabelJudge repository (HTTP 200) on 2026-12-26. Abstract and HTML checked; no hands-on run or independent reproduction. Independent: OpenAlex record https://openalex.org/W7165611736 lists 9 citations; title matched."
---

## Overview

BabelJudge is an open-source benchmark and audit framework for testing whether an LLM judge is reliable across languages and agent trajectories. Instead of requiring human preference labels, it creates paired items by degrading a high-quality reference response in controlled ways, so the correct winner is known by construction. It measures position bias, verbosity bias, order inconsistency and cross-lingual degradation, and adds a trajectory mode for tool-calling agents.

## Why it's in the Arsenal

- Many judge audits depend on expensive human preference labels and stop at English short-form answers. BabelJudge generates known-gold pairs from controlled perturbations, making repeated audits cheap enough to run before deployment.
- Raw judge accuracy can hide large reliability gaps. The paper shows that a bias-penalized score exposes a much wider Hindi-to-Swahili gap than raw accuracy alone, and that order consistency can fall to near random in a lower-resource language.
- The same framework extends to agent trajectories through perturbations such as argument corruption, tool swaps, hallucinated calls and missing steps, with metrics for tool accuracy and hallucination detection.

## Core Contribution

The paper's central mechanism is gold-labelling by degradation: take a reference response, apply a controlled change that should make it worse, and present the original and degraded response as a pair. The gold label follows from the construction rather than from an annotator. BabelJudge uses this to score four failure modes on any judge backend. It then applies the same idea to agentic evaluation with nine trajectory-level perturbations and three metrics, tool accuracy, hallucination detection rate and trajectory-length bias. The code is released as a Python package supporting 11 judge backends, so the audit can be repeated across models and languages as a reliability checkpoint.

## Key Results

- BabelJudge evaluates Qwen2.5-7B-Instruct-4bit across English, Hindi, Arabic and Swahili. The composite bias-penalized reliability score falls from 0.714 in Hindi to 0.550 in Swahili, a 23-point gap that raw accuracy understates.
- Raw accuracy was 0.835 in Hindi versus 0.660 in Swahili. On order consistency, the Swahili score falls to 0.480, which the authors describe as near-random verdicts when response slots are swapped.
- The framework covers four pairwise failure modes and extends to agentic evaluation through nine trajectory perturbations and three tool-calling metrics.
- The Python package supports 11 judge backends and is designed as a living reliability leaderboard that teams can submit results to.

## Methodology

For each reference response, the harness creates a controlled degradation and presents the pair in both orders. The resulting item has a known gold label, so judge accuracy can be measured on position bias, verbosity bias, order inconsistency and cross-lingual degradation without human preference annotation. The cross-lingual audit repeats this process in four languages and compares raw accuracy with a bias-penalized reliability score. The agentic extension perturbs complete trajectories with argument corruption, tool swaps, hallucinated calls and missing steps, then computes tool accuracy, hallucination detection rate and trajectory-length bias against the constructed reference. All scoring is exposed through the open-source Python package.

## Practical Applicability

If you deploy an LLM judge in a multilingual or agentic pipeline, run BabelJudge before fixing the judge model and prompt. In particular, do not accept an English-only accuracy check as evidence that the judge works in lower-resource languages; the paper shows that order consistency and bias-penalized reliability can collapse even when raw accuracy still looks acceptable. Use the trajectory perturbations when judging tool calls, because a judge can score the final answer correctly while missing corrupted arguments or hallucinated calls. Treat the resulting reliability card as part of the evaluation configuration, and rerun it when the judge backend or language mix changes.

## Limitations & Critiques

The empirical audit reported in the abstract covers one judge model, Qwen2.5-7B-Instruct-4bit, across four languages, even though the package accepts 11 backends. Reliability for other judges and languages is implied by the framework, not established by that experiment. Gold-labelling by degradation assumes the chosen perturbation lowers quality in a predictable direction; if a perturbation also changes task difficulty or style in an unintended way, the gold label can be noisy. The agentic mode is built from synthetic trajectory perturbations and still depends on the judge backend, so it does not replace human review of real agent failures. The paper includes a Limitations and Future Work section in its HTML, but no independent reproduction was identified as of 2026-12-26.

## Reproductions & Follow-up Work

The official code is at [Shreyaskc/BabelJudge](https://github.com/Shreyaskc/BabelJudge) and returned HTTP 200 on 2026-12-26. No independent reproduction or follow-up paper was identified on that date. The paper is an arXiv preprint submitted 2026-06-21.

## Relation to the Arsenal

BabelJudge builds on `zheng-2023-llm-as-a-judge`, which documented position and verbosity biases in LLM judges. It is a multilingual, annotation-free complement to `dev-2026-judge-reliability-harness` and `schwinn-2026-coin-flip-safety`, and its agent-trajectory mode connects to `verma-2026-agentjudgebench`. Use it beside benchmarks whose judges produce scores across languages or tool-calling tasks rather than as a task benchmark itself.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2606.22329)
- [arXiv](https://arxiv.org/abs/2606.22329)
- [Official Code](https://github.com/Shreyaskc/BabelJudge)
