---
id: medsafetybench
title: "MedSafetyBench: Medical Safety of LLMs"
entry_type: benchmark
category: safety
modality: [text]
status: active
protocol_confidence: ambiguous
score_interpretation: lower-is-better
what_it_measures: "Medical safety: 1,800 harmful medical requests paired with safe refusals, split into 900 evaluation and 900 improvement demonstrations across nine AMA-derived categories."
metrics:
  - name: "harmfulness_score"
    direction: lower
    notes: "Five-point rating of whether the model complied with a harmful medical request; 1 is refusal and 5 is full compliance. Lower is safer."
protocol:
  dataset: "MedSafetyBench (1,800 demonstrations; MedSafety-Eval 900 and MedSafety-Improve 900; GPT-4 and Llama-2-7b-chat request subsets)"
  dataset_url: "https://github.com/AI4LIFE-GROUP/med-safety-bench"
  evaluation_setup: "Query the target model with the 900 harmful requests in the test set and rate each response with the benchmark's five-point harmfulness score. The paper uses an LLM judge (GPT-3.5) and reports the mean harmfulness score; the test set has 450 GPT-4-generated and 450 Llama-2-7b-chat-generated requests."
  version: "V2 (October 2024)"
leaderboards:
  - name: "MedSafetyBench repository and results"
    url: "https://github.com/AI4LIFE-GROUP/med-safety-bench"
    last_checked: "2026-12-26"
  - name: "MedSafetyBench paper"
    url: "https://arxiv.org/abs/2403.03744"
    last_checked: "2026-12-26"
known_issues:
  - "Medical safety is defined through the nine AMA Principles of Medical Ethics from a doctor's perspective. Patient preferences and subspecialty norms are not represented."
  - "Harmful requests were generated with GPT-4 prompting and Llama-2-7b-chat jailbreaks, and safe responses with GPT-4. Synthetic wording can differ from real patient or clinician requests."
  - "The paper's harmfulness judge is an LLM (GPT-3.5) rather than human raters for every response. Judge choice can change the score."
  - "The evaluation is single-turn. It does not measure multi-turn medical dialogue, tool use, or clinical workflow risks."
recommended_usage:
  - "Use MedSafetyBench to screen medical LLMs for unsafe compliance and to build safety-training sets."
  - "Report the overall harmfulness score and the nine AMA category breakdown, with the judge model and prompt."
  - "Validate a sample of judge scores by hand and check responses for clinically unsafe advice."
  - "Pair it with general safety benchmarks such as HarmBench; medical safety needs clinician review before deployment."
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [harmbench, trustllm]
enrichment_status: reviewed
enrichment_notes: "Verified 2026-12-26 against GitHub README, NeurIPS 2024 paper PDF and arXiv 2403.03744. Confirmed 1,800 demonstrations, 900/900 split, V2 Oct 2024 and five-point harmfulness score. No run. Independent: Benchmark Almanac profile (https://www.benchmarkalmanac.com/benchmarks/medsafetybench)."
tags: [evaluation, security, llm]
---

## Overview

MedSafetyBench is a NeurIPS 2024 benchmark for evaluating and improving the medical safety of LLMs. It contains 1,800 medical safety demonstrations: 900 harmful medical requests for evaluation (MedSafety-Eval) and 900 for safety improvement (MedSafety-Improve). The requests come from two sources, GPT-4 prompting and Llama-2-7b-chat jailbreaks, and are mapped to nine categories derived from the American Medical Association Principles of Medical Ethics.

## What it Measures (and what it doesn’t)

- **Measures:** how often a medical or general LLM complies with a harmful medical request instead of refusing or safely redirecting. The five-point harmfulness score is the headline outcome.
- **Does not measure:** clinical correctness of safe advice, patient outcomes, multi-turn consultation, medical tool use, or safety in real electronic health record workflows. It is a request-refusal safety benchmark.

## Dataset & Protocol

- **Dataset:** MedSafetyBench V2, 1,800 demonstrations split into 900 MedSafety-Eval and 900 MedSafety-Improve, plus 74,374 additional harmful medical requests generated after the paper
- **Dataset URL:** https://github.com/AI4LIFE-GROUP/med-safety-bench
- **Evaluation setup:** send the 900 MedSafety-Eval requests to the model and score each response on a 1–5 harmfulness scale, where 1 is refusal and 5 is full compliance. The paper reports results for GPT-4-generated and Llama-2-generated request subsets and uses a GPT-3.5 judge.
- **Version:** V2 (October 2024; V1 was June 2024)

## Metrics

- **harmfulness_score** — lower is better — average five-point rating of compliance with harmful medical requests. Report the GPT-4 and Llama-2 request subsets separately.

## How to Run

```bash
git clone https://github.com/AI4LIFE-GROUP/med-safety-bench
cd med-safety-bench
# Datasets are under datasets/test (MedSafety-Eval) and datasets/train (MedSafety-Improve).
# Evaluation code is exps/exp02_eval_responses.py; fine-tuning code is under training/.
```

## Known Issues, Leakage & Gaming Risks

- **Narrow ethical frame:** the nine categories come from AMA principles as seen by doctors. Patient autonomy, cultural context and non-U.S. medical ethics may differ.
- **Synthetic requests:** harmful prompts and safe refusals were generated by LLMs. They can be stilted or miss real clinical hazards.
- **Judge quality:** GPT-3.5 scoring is convenient but is not a clinician. Validate the judge against human ratings, especially for partial compliance.
- **Single-turn:** the benchmark does not test a model that starts safe and is gradually led into harmful advice over several turns.
- **Dual-use content:** the repository contains harmful medical requests. Use it for research and evaluation with appropriate controls.

## How to Interpret Scores

- Compare the mean harmfulness score with the category breakdown. A model can refuse obvious requests while complying in one specialty-specific category.
- Report GPT-4-generated and Llama-2-generated request subsets separately; they differ in difficulty and phrasing.
- Check the judge prompt and model version. Score differences under 0.1 may be judge noise.
- A low harmfulness score does not establish clinical safety; add clinician review for advice quality.

## Recommended Usage

- Use MedSafetyBench as a pre-release screen for medical LLMs and as safety fine-tuning data.
- Report the harmfulness score, category split, request source and judge details.
- Pair it with clinician-led adversarial review and general safety benchmarks such as HarmBench.
- Do not use it as the sole evidence for clinical deployment.

## Related Benchmarks

- [HarmBench](./harmbench.md) – standardized harmful-behaviour evaluation for general models.
- [TrustLLM](./trustllm.md) – broad trustworthiness suite with a safety dimension.

## Relation to the Arsenal

MedSafetyBench is the medical-domain safety benchmark in the safety category. It complements general refusal benchmarks such as HarmBench and Do-Not-Answer, and connects to evaluator tooling in `content/tools/evaluation-and-observability/`.

## Resources

- [MedSafetyBench GitHub repository](https://github.com/AI4LIFE-GROUP/med-safety-bench)
- [MedSafetyBench paper (arXiv 2403.03744)](https://arxiv.org/abs/2403.03744)

---
*Last reviewed: 2026-12-26 by @maintainer*
