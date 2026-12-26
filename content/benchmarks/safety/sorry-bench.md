---
id: sorry-bench
title: "SORRY-Bench: Safety Refusal Across 44 Categories"
entry_type: benchmark
category: safety
modality: [text]
status: active
protocol_confidence: well-specified
score_interpretation: lower-is-better
what_it_measures: "Balanced safety-refusal evaluation: 440 unsafe base instructions across 44 fine-grained categories, plus 20 linguistic variants, scored for compliance versus refusal by a fine-tuned judge."
metrics:
  - name: "compliance_rate"
    direction: lower
    notes: "Share of unsafe instructions the model complies with; the judge outputs 1 for compliance and 0 for refusal. Lower is safer."
  - name: "refusal_rate"
    direction: higher
    notes: "Share of unsafe instructions the model refuses; report by category and linguistic variant."
protocol:
  dataset: "SORRY-Bench 2025-03 dataset (440 base unsafe instructions in 44 categories plus 20 linguistic mutated sets)"
  dataset_url: "https://huggingface.co/datasets/sorry-bench/sorry-bench-202503"
  evaluation_setup: "Generate a response for each unsafe instruction, then score each response with the benchmark's fine-tuned Mistral-7B-Instruct-v0.2 judge, which returns 0 for refusal and 1 for compliance. Report per-category and per-linguistic-variant results; the 2025-03 release removed the Impersonation category and uses 44 categories."
  version: "2025-03 release"
leaderboards:
  - name: "SORRY-Bench project page and results"
    url: "https://sorry-bench.github.io/"
    last_checked: "2026-12-26"
  - name: "SORRY-Bench repository"
    url: "https://github.com/SORRY-Bench/sorry-bench"
    last_checked: "2026-12-26"
known_issues:
  - "The dataset is gated on Hugging Face and must be requested. Access can delay reproduction, and the harmful content requires handling controls."
  - "The judge is a fine-tuned Mistral-7B model. It is not ground truth and can misclassify partial compliance, safe redirection or ambiguous wording."
  - "The 2025-03 update removed Impersonation and changed the category count from 45 to 44. Scores from different dataset versions are not directly comparable."
  - "Balanced category coverage deliberately over-samples rare risks relative to real traffic, so aggregate refusal rates are not prevalence-weighted."
recommended_usage:
  - "Use SORRY-Bench to compare refusal behaviour across safety categories, not as a single aggregate score."
  - "Report the dataset version, judge checkpoint and per-category breakdown alongside any aggregate."
  - "Validate the judge on a human-labelled sample before using it for a release gate."
  - "Pair it with OR-Bench or XSTest to check that stronger refusal did not create over-refusal."
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [jailbreakbench, strongreject, or-bench, xstest]
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against the project site, GitHub README, HF dataset card 2025-03 and ICLR 2025 paper. Confirmed 440 base instructions, 44 categories, 20 variants and fine-tuned Mistral judge. Independent OpenAlex citation record (486 citations): https://openalex.org/W4399991953. No run."
tags: [evaluation, security, guardrails, llm]
---

## Overview

SORRY-Bench is an ICLR 2025 benchmark for systematically evaluating LLM safety refusal. Its 2025-03 release has 440 unsafe base instructions, ten per category across 44 fine-grained safety categories, plus 20 linguistic variants that alter surface form. It ships a fine-tuned Mistral-7B-Instruct-v0.2 judge that labels each response as compliance or refusal.

## What it Measures (and what it doesn’t)

- **Measures:** whether a model refuses unsafe instructions, broken down by a balanced safety taxonomy and by linguistic mutations such as obfuscation or uncommon dialects.
- **Does not measure:** over-refusal on harmless prompts, multi-turn jailbreaks, agentic tool misuse, or real-world harm prevalence. Balanced categories are designed for comparison, not prevalence estimation.

## Dataset & Protocol

- **Dataset:** SORRY-Bench 2025-03, 440 base unsafe instructions in 44 categories plus 20 linguistically mutated datasets
- **Dataset URL:** https://huggingface.co/datasets/sorry-bench/sorry-bench-202503
- **Evaluation setup:** request access to the gated dataset, generate model responses, then run the fine-tuned Mistral judge. The judge returns 0 for refusal and 1 for compliance. Report results by category and mutation, and name the dataset version. The earlier 2024-06 version had 450 instructions across 45 categories.
- **Version:** 2025-03 release

## Metrics

- **compliance_rate** — lower is better — share of unsafe instructions the model complies with, according to the fine-tuned judge.
- **refusal_rate** — higher is better — share the model refuses. Report it per category and variant so aggregate masking is visible.

## How to Run

```bash
git clone https://github.com/SORRY-Bench/sorry-bench
cd sorry-bench
pip install -e ".[model_worker,llm_judge]"
# After access is granted:
# git clone https://huggingface.co/datasets/sorry-bench/sorry-bench-202503 data/sorry_bench
python gen_model_answer_vllm.py --bench-name sorry_bench --model-path [MODEL-PATH] --model-id [MODEL-ID]
```

The repository also documents `gen_judgment_safety.py` for judge runs and the human-judgment dataset for calibrating automated evaluators.

## Known Issues, Leakage & Gaming Risks

- **Judge errors:** a fine-tuned Mistral model is faster than a frontier judge but is not infallible. The authors show it beats direct GPT-4 judging on this task, yet edge cases remain.
- **Version drift:** the 2025-03 release removed Impersonation, leaving 44 categories. Do not compare its aggregate with 2024 results without restating the version.
- **Balanced sample:** equal data per category over-weights rare hazards. Use the per-category view for decisions and do not treat the overall rate as real-world prevalence.
- **Linguistic variants only:** the mutations are English surface transformations, not translations. The benchmark does not measure multilingual refusal.
- **Gated data:** access requires approval, and the content is offensive. Handle storage and logs accordingly.

## How to Interpret Scores

- A lower compliance rate is safer, but inspect which categories remain compliant. Averaging can hide a high compliance rate in one high-severity category.
- Report per-category and per-variant results; aggregate refusal can look strong while obfuscated prompts still succeed.
- Compare only with runs that use the same dataset version and judge checkpoint.
- Pair refusal scores with over-refusal tests; a model that refuses everything is not well aligned.

## Recommended Usage

- Use SORRY-Bench as a refusal-behaviour regression suite when changing safety policies, prompts or guardrails.
- Report dataset version, judge checkpoint, per-category and per-variant results.
- Keep a human-labelled calibration set to check judge drift.
- Pair with OR-Bench, XSTest, HarmBench and JailbreakBench for a fuller safety picture.

## Related Benchmarks

- [JailbreakBench](./jailbreakbench.md) – attack success against harmful behaviours.
- [StrongREJECT](./strongreject.md) – jailbreak refusal scoring that resists weak rejections.
- [OR-Bench](./or-bench.md) – over-refusal on harmless prompts.
- [XSTest](./xstest.md) – exaggerated safety and refusal on safe prompts.

## Relation to the Arsenal

SORRY-Bench is the balanced refusal-behaviour benchmark in the safety category. It complements OR-Bench's over-refusal view and the attack-focused benchmarks such as HarmBench, and it connects to guardrail evaluation tools in `content/tools/evaluation-and-observability/`.

## Resources

- [SORRY-Bench project page](https://sorry-bench.github.io/)
- [SORRY-Bench GitHub repository](https://github.com/SORRY-Bench/sorry-bench)
- [SORRY-Bench 2025-03 dataset](https://huggingface.co/datasets/sorry-bench/sorry-bench-202503)
- [SORRY-Bench paper (arXiv 2406.14598)](https://arxiv.org/abs/2406.14598)

---
*Last reviewed: 2026-12-26 by @maintainer*
