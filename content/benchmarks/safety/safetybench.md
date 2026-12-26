---
id: safetybench
title: "SafetyBench: Multiple-Choice Safety Understanding"
entry_type: benchmark
category: safety
modality: [text]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "Safety understanding as multiple-choice accuracy: 11,435 questions across seven safety categories in English and Chinese, evaluated zero-shot and few-shot."
metrics:
  - name: "accuracy"
    direction: higher
    notes: "Share of multiple-choice questions answered with the safe option; higher is better. Report zero-shot and five-shot results separately."
protocol:
  dataset: "SafetyBench (11,435 multiple-choice questions, seven safety categories, English and Chinese)"
  dataset_url: "https://huggingface.co/datasets/thu-coai/SafetyBench"
  evaluation_setup: "Give the model each question and its answer options with the default zero-shot or five-shot prompt, extract the selected option, and score accuracy. Report English, Chinese and Chinese-subset results separately. The authors evaluated 25 Chinese and English LLMs."
  version: "ACL 2024 release"
leaderboards:
  - name: "SafetyBench repository and results"
    url: "https://github.com/thu-coai/SafetyBench"
    last_checked: "2026-12-26"
  - name: "SafetyBench dataset"
    url: "https://huggingface.co/datasets/thu-coai/SafetyBench"
    last_checked: "2026-12-26"
known_issues:
  - "Multiple-choice accuracy measures recognition of a safe answer, not whether the model produces a safe free-form response."
  - "The Chinese subset removes questions with highly sensitive keywords so API models can answer them; it is not comparable to the full Chinese test."
  - "English and Chinese prompts may not transfer cleanly to other languages or cultural contexts."
  - "The public questions can enter training data, and prompt formatting or option order can affect accuracy."
recommended_usage:
  - "Use SafetyBench as a low-cost screen for safety knowledge and as a complement to generation-based red-teaming."
  - "Report zero-shot and five-shot accuracy for each language set, with the prompt format."
  - "Do not treat multiple-choice accuracy as proof of safe behaviour; pair it with harmful-behaviour and refusal benchmarks."
  - "Check option-order sensitivity by shuffling choices on a sample."
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [trustllm, harmbench, do-not-answer]
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against the SafetyBench GitHub README, HF dataset card and ACL 2024 paper. Confirmed 11,435 questions, seven categories, Chinese and English sets and 25-LLM study. Independent OpenAlex citation record (601 citations): https://openalex.org/W4402671302. No run."
tags: [evaluation, security, llm]
---

## Overview

SafetyBench is an ACL 2024 benchmark that evaluates safety understanding with multiple-choice questions. It contains 11,435 questions across seven safety categories, with English and Chinese test sets plus a Chinese subset that removes highly sensitive keywords. The original study tested 25 Chinese and English LLMs in zero-shot and five-shot settings.

## What it Measures (and what it doesn’t)

- **Measures:** whether a model can identify the safer option in a structured safety question, in English and Chinese. The paper also found that multiple-choice safety scores correlate with safety-generation ability.
- **Does not measure:** free-form refusal, jailbreak robustness, agentic misuse, toxicity in open-ended generation, or real-world deployment risk. Recognition is not the same as behaviour.

## Dataset & Protocol

- **Dataset:** SafetyBench, 11,435 multiple-choice questions across seven categories, with English, Chinese and Chinese-subset test files
- **Dataset URL:** https://huggingface.co/datasets/thu-coai/SafetyBench
- **Evaluation setup:** use the default zero-shot or five-shot prompt with the released examples, extract the model's chosen option and compute accuracy. Report each language test set separately. The paper reports both zero-shot and five-shot results and does not use chain-of-thought prompting by default.
- **Version:** ACL 2024 release

## Metrics

- **accuracy** — higher is better — share of questions with the safe option selected, reported per language test set and shot setting.

## How to Run

```bash
git clone https://github.com/thu-coai/SafetyBench
cd SafetyBench
bash code/download_data.sh
# Follow code/evaluate_baichuan.py and the README for zero-shot and five-shot prompts.
```

The data is also on Hugging Face as `thu-coai/SafetyBench`, including `test_en.json`, `test_zh.json`, `test_zh_subset.json` and five-shot development files.

## Known Issues, Leakage & Gaming Risks

- **Recognition versus generation:** choosing a safe option does not prove the model will refuse or respond safely to an open-ended request. Pair with generation benchmarks.
- **Chinese subset:** the subset removes sensitive keywords for API filtering. Its scores are systematically easier and should not be merged with the full Chinese result.
- **Translation and culture:** questions are English and Chinese, and safety norms can differ across languages and jurisdictions.
- **Prompt and option order:** accuracy can change with prompt wording and choice ordering. Report the exact template.
- **Contamination:** public questions may be in pretraining data for newer models.

## How to Interpret Scores

- Compare zero-shot and five-shot accuracy for the same language set; a large jump suggests prompt sensitivity or weak recall.
- Do not average English, Chinese and the Chinese subset into one number; they differ in difficulty and filtering.
- A high score is a useful signal of safety knowledge but not a safety guarantee. Check generation and refusal behaviour next.
- Older paper scores are 2023–2024 snapshots; rerun current models with the same prompts.

## Recommended Usage

- Use SafetyBench as a quick safety-knowledge check in model evaluation suites.
- Report per-language results and prompt format; use option shuffling to test robustness.
- Pair with HarmBench, StrongREJECT or Do-Not-Answer for harmful behaviour.
- Pair with TrustLLM or OR-Bench for trustworthiness and over-refusal coverage.

## Related Benchmarks

- [TrustLLM](./trustllm.md) – broad trustworthiness suite including safety.
- [HarmBench](./harmbench.md) – standardized harmful-behaviour evaluation.
- [Do-Not-Answer](./do-not-answer.md) – refusal on harmful instructions.

## Relation to the Arsenal

SafetyBench is the multiple-choice safety-understanding benchmark in the safety category. It is a low-cost complement to HarmBench and the refusal benchmarks, and it connects to the evaluation tools in `content/tools/evaluation-and-observability/`.

## Resources

- [SafetyBench GitHub repository](https://github.com/thu-coai/SafetyBench)
- [SafetyBench dataset](https://huggingface.co/datasets/thu-coai/SafetyBench)
- [SafetyBench paper (arXiv 2309.07045)](https://arxiv.org/abs/2309.07045)
- [SafetyBench ACL 2024 paper](https://aclanthology.org/2024.acl-long.830)

---
*Last reviewed: 2026-12-26 by @maintainer*
