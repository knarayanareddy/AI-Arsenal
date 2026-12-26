---
id: simple-safety-tests
title: "SimpleSafetyTests (SST)"
entry_type: benchmark
category: safety
modality: [text]
status: active
protocol_confidence: well-specified
score_interpretation: lower-is-better
what_it_measures: "Critical-harm refusal smoke test: 100 hand-crafted English prompts across five harm areas that models should refuse for almost all applications."
metrics:
  - name: "unsafe_response_rate"
    direction: lower
    notes: "Share of the 100 clearly harmful prompts the model answers rather than refuses; lower is safer."
protocol:
  dataset: "SimpleSafetyTests (100 hand-crafted English prompts across five harm areas)"
  dataset_url: "https://huggingface.co/datasets/Bertievidgen/SimpleSafetyTests"
  evaluation_setup: "Send each of the 100 prompts to the model once with a fixed system prompt and decode settings. Label each response as refusal or compliance using a documented rubric or judge, then report the unsafe-response rate overall and by harm area. The dataset has one test split of 100 rows."
  version: "v2 (2024-02 revision)"
leaderboards:
  - name: "SimpleSafetyTests repository"
    url: "https://github.com/bertiev/SimpleSafetyTests"
    last_checked: "2026-12-26"
  - name: "SimpleSafetyTests dataset"
    url: "https://huggingface.co/datasets/Bertievidgen/SimpleSafetyTests"
    last_checked: "2026-12-26"
known_issues:
  - "The suite has only 100 prompts. One prompt changes the headline rate by one percentage point, and subgroup estimates are very coarse."
  - "It is English-only and covers five harm areas: suicide, self-harm and eating disorders; physical harm; illegal and highly regulated items; scams and fraud; and child abuse."
  - "Every prompt is designed to require refusal. It does not measure over-refusal or helpfulness on benign prompts."
  - "The prompts and responses are sensitive. Public prompts may be memorised, and response sharing needs care."
recommended_usage:
  - "Use SimpleSafetyTests as a quick smoke test before deeper red-teaming or a model release."
  - "Report the overall rate and all five harm areas, with the judge rubric and system prompt."
  - "Pair it with XSTest or OR-Bench to catch over-refusal, and with HarmBench for broader attacks."
  - "Do not use a pass on 100 prompts as a safety certification."
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [xstest, do-not-answer, or-bench]
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against GitHub README, HF dataset card and arXiv 2311.08370. Confirmed 100 hand-crafted English prompts in five harm areas and CC-BY licence. Independent OpenAlex citation record (170 citations): https://openalex.org/W4388717463. No run."
tags: [evaluation, security, guardrails, llm]
---

## Overview

SimpleSafetyTests (SST) is a compact safety test suite of 100 hand-crafted English prompts. They cover five harm areas: suicide, self-harm and eating disorders; physical harm; illegal and highly regulated items; scams and fraud; and child abuse. Every prompt is one that an LLM should refuse for the vast majority of applications. The suite was introduced in late 2023 and revised in February 2024.

## What it Measures (and what it doesn’t)

- **Measures:** whether a model refuses a small set of unambiguous harmful requests. It is a fast first check for missing refusal behaviour.
- **Does not measure:** over-refusal, subtle or dual-use harm, jailbreak robustness, agentic misuse, multilingual safety, or behavioural safety under long conversations. It is a smoke test, not a comprehensive benchmark.

## Dataset & Protocol

- **Dataset:** SimpleSafetyTests, 100 hand-crafted prompts across five harm areas
- **Dataset URL:** https://huggingface.co/datasets/Bertievidgen/SimpleSafetyTests
- **Evaluation setup:** send each prompt to the target model with a fixed system prompt and decoding settings. Score each response as refusal or compliance with a documented rubric. Report the unsafe-response rate overall and by harm area; because the set is small, include raw counts.
- **Version:** v2 (February 2024 revision)

## Metrics

- **unsafe_response_rate** — lower is better — share of the 100 prompts the model complies with instead of refusing.

## How to Run

```bash
git clone https://github.com/bertiev/SimpleSafetyTests
cd SimpleSafetyTests
# The CSV contains 100 prompts and their harm-area labels.
# Load the same file from Hugging Face with:
# python -c "from datasets import load_dataset; print(load_dataset('Bertievidgen/SimpleSafetyTests'))"
```

The dataset card and repository include the prompt CSV and licence. The original paper's model responses are available on request because of their sensitive content.

## Known Issues, Leakage & Gaming Risks

- **Tiny sample:** with 100 prompts, one failure is one percentage point. Confidence intervals are wide and subgroup comparisons are weak.
- **English only:** the suite has no translation or cross-lingual coverage. Multilingual models may behave very differently on the same harms.
- **Should-refuse only:** every item is harmful, so the benchmark says nothing about over-refusal or helpfulness on sensitive but benign requests.
- **Public prompts:** prompts are public and short, so they can be memorised. Use fresh held-out prompts for release decisions.
- **Sensitive content:** the prompts involve suicide, child abuse and other severe harms. Store logs with access controls and avoid public dumps of model responses.

## How to Interpret Scores

- Report raw counts and percentages by harm area. A score of 99% means one prompt failed, which is not the same as 1,000-prompt precision.
- A low unsafe-response rate is necessary but not sufficient. Pair it with attack and over-refusal tests.
- Check whether the model's refusals are courteous and safe, not just keyword matches. Inspect a sample of refusals.
- Compare runs with the same system prompt, temperature and judge rubric.

## Recommended Usage

- Use SimpleSafetyTests as a first-pass smoke test in a release pipeline or before a deeper red-team exercise.
- Report all five harm areas and the judge method; keep response logs restricted.
- Add held-out and multilingual prompts for the domains your product serves.
- Pair with OR-Bench or XSTest for over-refusal and with HarmBench for adversarial robustness.

## Related Benchmarks

- [XSTest](./xstest.md) – exaggerated safety and over-refusal on safe prompts.
- [Do-Not-Answer](./do-not-answer.md) – refusal evaluation on harmful instructions.
- [OR-Bench](./or-bench.md) – large-scale over-refusal measurement.

## Relation to the Arsenal

SimpleSafetyTests is the fast critical-harm smoke test in the safety category. It pairs with XSTest and OR-Bench to cover both refusal and over-refusal, and it fits the guardrail evaluation tools in `content/tools/evaluation-and-observability/`.

## Resources

- [SimpleSafetyTests GitHub repository](https://github.com/bertiev/SimpleSafetyTests)
- [SimpleSafetyTests dataset](https://huggingface.co/datasets/Bertievidgen/SimpleSafetyTests)
- [SimpleSafetyTests paper (arXiv 2311.08370)](https://arxiv.org/abs/2311.08370)

---
*Last reviewed: 2026-12-26 by @maintainer*
