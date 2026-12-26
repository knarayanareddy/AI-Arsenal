---
id: healthbench
title: "HealthBench"
entry_type: benchmark
category: general-llm
modality: [text]
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "Health-related model responses graded against physician-written rubrics across 5,000 realistic conversations, including accuracy, safety, instruction following, and communication."
metrics:
  - name: "overall score"
    direction: higher
    notes: "Weighted rubric score across conversations and criteria"
  - name: "HealthBench Hard score"
    direction: higher
    notes: "Score on the harder subset, where the paper's top result was 32% at release"
protocol:
  dataset: "HealthBench: 5,000 multi-turn health conversations with 48,562 physician-written rubric criteria, plus Consensus and Hard variants"
  dataset_url: "https://huggingface.co/datasets/openai/healthbench"
  evaluation_setup: "Give the model the conversation and score its response against conversation-specific rubric items using the official grader. Report the overall score and separate Hard or Consensus results."
  version: "HealthBench release (May 2025); Consensus and Hard variants"
leaderboards:
  - name: "HealthBench results (OpenAI publication)"
    url: "https://openai.com/index/healthbench"
    last_checked: '2026-12-25'
known_issues:
  - "The rubric grader is model-based; grading model choice and prompt can affect absolute scores"
  - "The benchmark is a one-shot response task, not a multi-visit clinical workflow or a test of live clinician oversight"
  - "Physician-written rubrics reflect a particular panel and set of scenarios; cultural and health-system variation is limited"
  - "The conversations and rubrics are public, so contamination and rubric overfitting are open risks"
recommended_usage:
  - "Use HealthBench to evaluate health-assistant responses on communication, accuracy, and safety criteria, not as a medical-device validation"
  - "Report the overall score, Hard and Consensus results, the grader model, and the evaluation date"
  - "Inspect failures by rubric category; a high average can hide dangerous misses in emergency or medication contexts"
last_reviewed: '2026-12-25'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [mmlu, gpqa-diamond, legalbench, simpleqa]
enrichment_status: reviewed
enrichment_notes: "Verified against the OpenAI HealthBench page, the openai/healthbench dataset link, and arXiv:2505.08775 on 2026-12-25. No hands-on run; the 5,000-conversation and 48,562-criteria counts come from the paper and publication."
tags: [evaluation, llm, guardrails, benchmark]
---

## Overview

HealthBench evaluates language models on realistic health conversations using rubrics written by physicians. It contains 5,000 multi-turn conversations and 48,562 unique rubric criteria covering accuracy, safety, communication, instruction following, and other behaviours.

The benchmark is notable for moving beyond multiple-choice medical questions to open-ended response grading. It also includes HealthBench Consensus, focused on behaviours with physician agreement, and HealthBench Hard, a more difficult subset.

## What it Measures (and what it doesn’t)

Measures whether a model response satisfies conversation-specific clinical and communication rubrics, including safety-critical guidance.

Does not measure long-term patient outcomes, clinical workflow integration, or legal and regulatory fitness. It also does not eliminate grader-model bias or the limits of a one-shot conversation evaluation.

## Dataset & Protocol

- **Dataset:** 5,000 conversations with 48,562 physician rubric criteria; Consensus has 34 agreed dimensions and Hard is a difficult subset.
- **Dataset URL:** https://huggingface.co/datasets/openai/healthbench
- **Evaluation setup:** send the conversation to the model, grade the response against the rubric with the official grader, and aggregate the criteria. Report the overall, Hard, and Consensus scores separately.
- **Version:** May 2025 release with Consensus and Hard variants.

## Metrics

- **overall score:** weighted rubric satisfaction across the conversation set.
- **HealthBench Hard score:** difficult-subset score.
- **Consensus score:** performance on physician-agreed behaviour dimensions.

## How to Run

The dataset is on Hugging Face and the evaluation code is included in the openai/simple-evals repository. Use the official grader configuration to keep scores comparable.

```bash
git clone https://github.com/openai/simple-evals
cd simple-evals
# Follow the HealthBench README and load the openai/healthbench dataset.
```

## Known Issues, Leakage & Gaming Risks

- Model-based grading can reward style or keyword matching unless the rubric grader is carefully calibrated.
- Public conversations and rubrics can appear in training data; later models may be overfit to the rubric wording.
- The benchmark uses synthetic and adversarially tested conversations, not real patient records.
- Hard and Consensus are distinct views; reporting only the easiest aggregate can overstate readiness.

## How to Interpret Scores

Read the overall, Hard, and Consensus scores together. Inspect criterion-level failures in safety topics such as emergency care, medication, and self-harm, where a small average gain can still hide unacceptable errors. Treat HealthBench as one input to a clinical safety review, not a clearance.

## Recommended Usage

Use HealthBench for evaluating health assistants and medical question-answering models on communication and rubric satisfaction. Pair it with a clinician review and red-team testing for deployment decisions. For knowledge recall alone, medical QA benchmarks or MMLU-style tests are less informative.

## Related Benchmarks

- [MMLU](../general-llm/mmlu.md) — broad academic knowledge
- [GPQA Diamond](../general-llm/gpqa-diamond.md) — graduate-level science
- [LegalBench](../general-llm/legalbench.md) — professional-domain reasoning benchmark
- [SimpleQA](../general-llm/simpleqa.md) — short-form factuality

## Relation to the Arsenal

HealthBench is the health-domain rubric benchmark in the catalog. It complements evaluation projects, LLM-judge tips, and safety guidance on high-stakes domains.

## Resources

- [HealthBench publication](https://openai.com/index/healthbench)
- [Dataset (Hugging Face)](https://huggingface.co/datasets/openai/healthbench)
- [Paper](https://arxiv.org/abs/2505.08775)
- [Evaluation code](https://github.com/openai/simple-evals)
