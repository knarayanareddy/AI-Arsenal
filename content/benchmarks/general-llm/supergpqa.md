---
id: supergpqa
title: "SuperGPQA"
entry_type: benchmark
category: general-llm
modality: [text]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "Graduate-level knowledge and reasoning across 285 specialized disciplines, using multiple-choice questions that go far beyond mainstream STEM and humanities topics."
metrics:
  - name: "accuracy"
    direction: higher
    notes: "Share of multiple-choice questions answered correctly"
  - name: "per-discipline accuracy"
    direction: higher
    notes: "Breakdown across the 285 disciplines, since aggregate scores can hide weak specialist areas"
protocol:
  dataset: "SuperGPQA: more than 26,000 graduate-level multiple-choice questions across 285 disciplines"
  dataset_url: "https://huggingface.co/datasets/m-a-p/SuperGPQA"
  evaluation_setup: "Ask the model each multiple-choice question in zero-shot or a declared few-shot format and score the selected option against the reference answer. Report the overall score and discipline-level breakdown."
  version: "SuperGPQA release (2025)"
leaderboards:
  - name: "SuperGPQA leaderboard"
    url: "https://supergpqa.github.io/"
    last_checked: '2026-12-25'
known_issues:
  - "Coverage is uneven across 285 disciplines, and some specialist subjects have much smaller slices than others"
  - "Multiple-choice format can reward elimination and prior exposure over generated reasoning"
  - "The dataset was refined with human and LLM filtering; question quality still depends on the discipline and reviewer pool"
  - "Static knowledge benchmarks are vulnerable to contamination as models train on web text"
recommended_usage:
  - "Use SuperGPQA to evaluate breadth of graduate-level knowledge across fields that MMLU and GPQA cover thinly"
  - "Report per-discipline results for the fields that matter to your application, not only the aggregate"
  - "Pair with reasoning benchmarks when you need to separate knowledge recall from problem solving"
last_reviewed: '2026-12-25'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [mmlu, mmlu-pro, gpqa-diamond, hle]
enrichment_status: reviewed
enrichment_notes: "Verified against supergpqa.github.io, the m-a-p/SuperGPQA Hugging Face dataset, and arXiv:2502.14739 on 2026-12-25. No hands-on run; the more-than-26,000 count comes from the project and dataset.\n\nPromoted draft→reviewed on 2026-12-25 by scripts/promote-drafts.js (review record complete, third-party signal present, coupling rules passed). Batch report: docs/reports/draft-promotion-2026-12-25.md"
tags: [evaluation, llm, reasoning, benchmark]
---

## Overview

SuperGPQA is a large multiple-choice benchmark of graduate-level knowledge across 285 disciplines. It was built to cover specialized fields such as light industry, agriculture, and service-oriented subjects that are underrepresented in MMLU, GPQA, and similar broad evaluations.

The authors used a human-LLM collaborative filtering process to remove trivial or ambiguous questions. The result is a broad knowledge test for models that perform well on mainstream STEM but have not been checked across narrower academic domains.

## What it Measures (and what it doesn’t)

Measures factual and conceptual graduate-level knowledge, plus the ability to select the correct option across diverse disciplines. It is a breadth benchmark, not a reasoning-only test.

Does not measure open-ended explanation quality, mathematical proof, tool use, or practical engineering skill. It also does not guarantee balanced representation of every discipline or expose how a model reasons when it is unsure.

## Dataset & Protocol

- **Dataset:** more than 26,000 multiple-choice questions across 285 disciplines.
- **Dataset URL:** https://huggingface.co/datasets/m-a-p/SuperGPQA
- **Evaluation setup:** evaluate the model on each question with a fixed prompt format and score the selected option. Report overall and discipline-level accuracy; record any few-shot examples or chain-of-thought prompting.
- **Version:** SuperGPQA release (2025).

## Metrics

- **accuracy:** overall multiple-choice accuracy.
- **per-discipline accuracy:** subject-level breakdowns for targeted analysis.

## How to Run

Load the dataset from Hugging Face and run the evaluation with a fixed answer-extraction parser. Record the prompt format and whether the model was allowed reasoning tokens.

```python
from datasets import load_dataset
ds = load_dataset("m-a-p/SuperGPQA", split="train")
# Evaluate with a fixed prompt and answer parser; report per-discipline scores.
```

## Known Issues, Leakage & Gaming Risks

- Some disciplines have far fewer examples than others, so per-subject variance is high.
- Multiple-choice questions can be gamed by option priors or exposure to similar exam questions.
- LLM-assisted filtering can introduce its own biases or remove valid questions.
- Web text and exam material may be in training data; contamination is likely to grow over time.

## How to Interpret Scores

Read the discipline table, not only the headline. A high average can hide weakness in a specialist domain. Compare with the same prompt format, few-shot count, and reasoning budget. Treat small overall deltas as noise unless the target discipline also improves.

## Recommended Usage

Use SuperGPQA for broad specialist-knowledge checks and for selecting models for domain-heavy question answering. Pair it with GPQA Diamond for harder science reasoning and with a reasoning benchmark such as BBH when you need to separate recall from logic.

## Related Benchmarks

- [MMLU](../general-llm/mmlu.md) — broad undergraduate knowledge
- [MMLU-Pro](../general-llm/mmlu-pro.md) — harder MMLU variant
- [GPQA Diamond](../general-llm/gpqa-diamond.md) — graduate-level science questions
- [Humanity's Last Exam](../general-llm/hle.md) — broad expert-level questions

## Relation to the Arsenal

SuperGPQA is the broad specialist-knowledge benchmark in the catalog. It complements evaluation projects, model-selection architecture guides, and tips about prompt-format consistency.

## Resources

- [SuperGPQA project page and leaderboard](https://supergpqa.github.io/)
- [Dataset (Hugging Face)](https://huggingface.co/datasets/m-a-p/SuperGPQA)
- [Paper](https://arxiv.org/abs/2502.14739)
