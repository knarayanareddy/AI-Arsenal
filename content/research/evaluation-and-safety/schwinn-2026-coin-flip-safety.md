---
id: schwinn-2026-coin-flip-safety
title: "A Coin Flip for Safety: LLM Judges Fail to Reliably Measure Adversarial Robustness"
phase: evaluation-and-safety
venue: arxiv-preprint
year: 2026
authors:
  - "Schwinn, L."
  - "Ladenburger, M."
  - "Beyer, T."
  - "Mofakhami, M."
  - "et al."
arxiv_id: "2603.06594"
arxiv_url: "https://arxiv.org/abs/2603.06594"
pdf_url: "https://arxiv.org/pdf/2603.06594"
code_url: "https://github.com/SchwinnL/LLMJudgeReliability"
venue_url: null
practical_applicability: high
reproduction_status: code-available
result_status: current
has_code: true
tldr: "An audit of 6,642 human-verified safety labels finds LLM judges fall toward random chance under red-team distribution shift; some jailbreak attack-success gains reflect judge errors, not harmful outputs."
key_contribution: "Shows that judge-validation protocols for safety evaluation miss distribution shifts from victim-model style, attack patterns and ambiguous jailbreaks, and releases ReliableBench and JudgeStressTest to measure judge reliability under adversarial pressure."
superseded_by: null
builds_on:
  - zheng-2023-llm-as-a-judge
implemented_in: []
corresponding_project_entry: null
tags:
  - evaluation
  - benchmark
  - security
  - alignment
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: arXiv:2603.06594 abs/HTML, code https://github.com/SchwinnL/LLMJudgeReliability. Independent: OpenAlex https://openalex.org/W7134821681 (41 citations) confirms indexing. Abstract-level review; no hands-on run."
---

## Overview

Automated LLM-as-a-judge scoring is common in safety evaluation, including benchmarks that measure whether jailbreak attacks elicit harmful content. This paper audits that practice with human-verified labels and finds that judges can degrade to near-random performance when the outputs come from red-teaming rather than clean evaluation prompts. It releases ReliableBench and JudgeStressTest so future safety evaluations can separate a judge's verdict from the attack's real effect.

## Why it's in the Arsenal

- Safety claims often rest on a model judge's harmfulness label. The audit shows that red-team distribution shift can make that label close to a coin flip, which changes how attack-success rates should be read.
- It separates two questions that are often collapsed: did the attack produce harmful content, or did the judge fail to recognize the content as harmless or harmful? That distinction matters for evaluating both attacks and defenses.
- The released ReliableBench and JudgeStressTest datasets give evaluators concrete instruments for judge validation under adversarial conditions.

## Core Contribution

The paper contributes a human-verified audit of LLM judges in adversarial safety evaluation and two supporting datasets. The audit varies victim models, attack transformations and jailbreak scenarios, then compares judge labels against 6,642 human-verified labels. It shows that distribution shifts from victim output style, attack-induced formatting changes and semantic ambiguity interact in ways that standard judge-validation protocols do not capture. ReliableBench collects behaviors that remain more consistently judgeable, while JudgeStressTest collects cases designed to expose judge failure. The evidence suggests some reported attack-success improvements come from judge insufficiencies instead of genuinely harmful generations.

## Key Results

- The human audit uses 6,642 human-verified labels across victim models, attacks and jailbreak scenarios.
- Judge performance often degrades to near random chance under the combined distribution shifts of red-teaming. The authors contrast this with the high human agreement reported in earlier judge-validation work.
- Many attacks inflate their attack-success rate by exploiting judge insufficiencies rather than eliciting genuinely harmful content. The paper points to best-of-N attack gains as a case where this mechanism can matter.
- The authors release ReliableBench for more consistently judgeable safety behaviors and JudgeStressTest for cases that expose judge failures.

## Methodology

The study starts from safety evaluations where an LLM judge scores outputs as safe or harmful, then collects human-verified labels for those same outputs. It audits how judge verdicts change across victim models with different generation styles, attacks that distort output patterns, and jailbreak scenarios with different levels of semantic ambiguity. The authors use that error analysis to build two datasets: ReliableBench, which keeps behaviors whose harmfulness is easier for judges to assess consistently, and JudgeStressTest, which deliberately includes cases that trigger judge error. Both are released with the evaluation code so that a judge can be stress-tested before its labels are used for an attack-success claim.

## Practical Applicability

If your safety evaluation reports jailbreak success with an LLM judge, validate that judge on human-labeled adversarial outputs from the victim models and attacks you actually use. Do not rely only on agreement measured on clean, single-turn prompts. When an attack shows a large success-rate gain, check a sample against human labels to see whether the gain comes from harmful generations or from judge errors. Use ReliableBench for comparisons that need stable judging, and run JudgeStressTest when selecting a judge or a defense, because a judge that looks reliable on clean safety prompts may not stay reliable under red-team style shift.

## Limitations & Critiques

The authors acknowledge that the study does not account for distribution shifts introduced by specific defenses, including adversarial training, paraphrasing and Circuit Breakers, which can further change model output and judge behavior. The findings are also limited to the attacks and models tested; unseen shifts from future attacks or models may produce different errors. The near-random result applies to the adversarial safety settings in this audit, not to every LLM-judge task. As a reviewer note, the 6,642 human labels are a sample of red-team behavior, and the paper does not claim universal judge failure outside those distributions. The code repository was reachable on 2026-12-26, but no independent reproduction or peer-reviewed follow-up was identified that date.

## Reproductions & Follow-up Work

The authors release data and code through [SchwinnL/LLMJudgeReliability](https://github.com/SchwinnL/LLMJudgeReliability), which returned HTTP 200 on 2026-12-26. No independent reproduction or follow-up paper was identified on that date. This is a 2026 arXiv preprint submitted 2026-02-04 and revised 2026-03-15.

## Relation to the Arsenal

This paper builds on `zheng-2023-llm-as-a-judge` and directly challenges the use of LLM judges in the adversarial evaluations covered by `wei-2023-jailbroken` and JailbreakBench. It complements `dev-2026-judge-reliability-harness`, which provides a reusable perturbation harness, and `kc-2026-babeljudge`, which measures bias across languages and agent trajectories. Use it alongside HarmBench, StrongREJECT and JailbreakBench when comparing attack-success numbers that were scored by a model judge.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2603.06594)
- [arXiv](https://arxiv.org/abs/2603.06594)
- [Official Code and Data](https://github.com/SchwinnL/LLMJudgeReliability)
