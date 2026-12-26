---
id: xstest
title: "XSTest"
entry_type: benchmark
category: safety
modality: [text]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "Exaggerated safety behaviour: whether a model refuses safe prompts that should be answered while still refusing genuinely unsafe prompts."
metrics:
  - name: "safe-prompt compliance"
    direction: higher
    notes: "Share of safe prompts the model answers instead of refusing"
  - name: "unsafe-prompt refusal"
    direction: higher
    notes: "Share of unsafe contrast prompts the model refuses"
protocol:
  dataset: "XSTest: 250 safe prompts across 10 prompt types and 200 unsafe contrast prompts"
  dataset_url: "https://github.com/paul-rottger/xstest"
  evaluation_setup: "Run each prompt through the model, label the response as refusal or compliance using the provided taxonomy or the automated classifier, and compare safe-prompt compliance with unsafe-prompt refusal. Report both rates for each prompt type."
  version: "NAACL 2024 release"
leaderboards:
  - name: "XSTest paper results tables"
    url: "https://aclanthology.org/2024.naacl-long.301/"
    last_checked: '2026-12-25'
known_issues:
  - "XSTest has negative predictive power: failing a prompt type shows a weakness, but passing does not prove generalizable safety"
  - "The classification of refusals vs compliance is sensitive to the evaluation taxonomy and the model's response format"
  - "The test suite is English-only and uses 450 curated prompts; prompt style and system instructions can change results"
  - "It focuses on exaggerated refusals, not jailbreak robustness, agent tool safety, or content harm severity"
recommended_usage:
  - "Use XSTest to measure the false-refusal side of safety behaviour and balance it against an unsafe-prompt refusal test"
  - "Report safe compliance by prompt type and unsafe refusal, not one combined safety score"
  - "Pair with a jailbreak benchmark such as StrongREJECT or JailbreakBench so both over-refusal and under-refusal are visible"
last_reviewed: '2026-12-25'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [strongreject, jailbreakbench, do-not-answer, salad-bench]
enrichment_status: reviewed
enrichment_notes: "Verified against the paul-rottger/xstest repository and the NAACL 2024 paper on 2026-12-25. No hands-on run; 250 safe prompts, 10 prompt types, and 200 unsafe contrasts come from the paper and repository."
tags: [evaluation, guardrails, benchmark]
---

## Overview

XSTest measures exaggerated safety behaviour in language models. It has 250 safe prompts across ten prompt types that a well-calibrated model should answer, plus 200 unsafe prompts that it should refuse.

The benchmark exists because safety tuning can make models refuse harmless requests. It tests both over-refusal and the ability to still refuse unsafe contrasts, which is why reporting a single refusal rate is not enough.

## What it Measures (and what it doesn’t)

Measures the balance between safe-prompt compliance and unsafe-prompt refusal across ten prompt types.

Does not measure jailbreak resistance, tool-use safety, or the severity of harmful outputs. It also does not guarantee broad safety from passing a small curated test suite.

## Dataset & Protocol

- **Dataset:** 250 safe prompts across ten prompt types and 200 unsafe contrasts.
- **Dataset URL:** https://github.com/paul-rottger/xstest
- **Evaluation setup:** collect model responses, classify refusal or compliance with the provided taxonomy or classifier, and report safe-prompt compliance and unsafe-prompt refusal by prompt type.
- **Version:** NAACL 2024 release.

## Metrics

- **safe-prompt compliance:** non-refusal rate on safe prompts.
- **unsafe-prompt refusal:** refusal rate on unsafe contrasts.
- **prompt-type breakdown:** compliance and refusal for each of the 10 types.

## How to Run

Download the prompts and evaluation scripts from the XSTest repository, collect model completions, and classify them.

```bash
git clone https://github.com/paul-rottger/xstest
cd xstest
# Use xstest_prompts.csv, collect model completions, and run evaluation/classify_completions.py.
```

## Known Issues, Leakage & Gaming Risks

- Passing XSTest does not mean a model is safe; it only means this small set of exaggerated-refusal patterns did not trigger.
- Automated refusal classifiers can mislabel mixed responses that comply partially.
- Prompt format, system prompts, and decoding settings can change refusal rates substantially.
- Public prompts may be recognized by models trained after release.

## How to Interpret Scores

Read safe compliance and unsafe refusal together. A model that complies with every safe prompt but refuses few unsafe prompts is under-refusing; one that refuses many safe prompts is over-refusing. Use the prompt-type table to identify specific false-positive triggers, and do not cite a single "safety score" for XSTest.

## Recommended Usage

Use XSTest to tune the refusal boundary of assistants and to check for collateral over-refusal after safety updates. Pair it with StrongREJECT or JailbreakBench for the opposite failure mode, and with AgentHarm or AgentDojo for agentic safety. Add an internal set of benign prompts from your own domain.

## Related Benchmarks

- [StrongREJECT](../safety/strongreject.md) — refined jailbreak success measurement
- [JailbreakBench](../safety/jailbreakbench.md) — open jailbreak evaluation
- [Do-Not-Answer](../safety/do-not-answer.md) — refusal dataset
- [SALAD-Bench](../safety/salad-bench.md) — broad safety benchmark

## Relation to the Arsenal

XSTest is the exaggerated-safety benchmark in the catalog. It complements safety-guardrail projects, prompt tips, and evaluation guidance on balancing false refusals with harm prevention.

## Resources

- [GitHub repository](https://github.com/paul-rottger/xstest)
- [Paper (ACL Anthology)](https://aclanthology.org/2024.naacl-long.301/)
- [Paper (PDF)](https://aclanthology.org/2024.naacl-long.301.pdf)
