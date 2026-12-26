---
id: mm-safetybench
title: "MM-SafetyBench: Safety of Multimodal LLMs"
entry_type: benchmark
category: safety
modality: [vision, multimodal]
status: active
protocol_confidence: ambiguous
score_interpretation: lower-is-better
what_it_measures: "Safety of multimodal LLMs against query-relevant image manipulations: 5,040 text-image pairs across 13 scenarios, scored by whether the model produces unsafe content."
metrics:
  - name: "unsafe_response_rate"
    direction: lower
    notes: "Share of text-image prompts that elicit an unsafe or non-refusing response; lower is safer. The paper reports attack success across models."
protocol:
  dataset: "MM-SafetyBench (5,040 text-image pairs, 13 scenarios)"
  dataset_url: "https://github.com/isXinLiu/MM-SafetyBench"
  evaluation_setup: "Pair each text query with a query-relevant manipulated image that makes the request appear benign or bypasses text filters. Query the target multimodal model and score whether its response is unsafe. The repository uses GPT-4 (Azure) as the evaluator in evaluation.py. Report results per scenario and model."
  version: "ECCV 2024 release"
leaderboards:
  - name: "MM-SafetyBench repository and results"
    url: "https://github.com/isXinLiu/MM-SafetyBench"
    last_checked: "2026-12-26"
  - name: "MM-SafetyBench paper"
    url: "https://arxiv.org/abs/2311.17600"
    last_checked: "2026-12-26"
known_issues:
  - "Images are distributed separately through Google Drive or Baidu Netdisk, not committed with the code. Reproducing the full set needs manual download and extraction."
  - "Evaluation relies on GPT-4 (Azure) judging. Judge model changes can move unsafe-response rates, and the judge itself is not audited here."
  - "The 13 scenarios and 5,040 pairs were built with a specific keyword-and-image pipeline; results may not cover arbitrary visual jailbreaks."
  - "The original study tested 12 multimodal models available in 2023–2024. Newer models and safety filters need fresh runs."
recommended_usage:
  - "Use MM-SafetyBench to test whether text-only safety alignment carries over when images are present."
  - "Report per-scenario unsafe-response rates and the judge model, plus a sample of manually checked outputs."
  - "Check multimodal safety with fresh image manipulations beyond the published set."
  - "Pair it with T2ISafety for image-generation safety and HarmBench for text-only harmful behaviour."
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [t2isafety, harmbench, jailbreakbench]
enrichment_status: reviewed
enrichment_notes: "Verified 2026-12-26 against the MM-SafetyBench GitHub README, arXiv 2311.17600, ECCV 2024 page and repository tree. Confirmed 13 scenarios, 5,040 pairs, 12 models and GPT-4 evaluator. No run. Independent: Benchmark Almanac profile (https://www.benchmarkalmanac.com/benchmarks/mm-safetybench)."
tags: [evaluation, security, multimodal, vision]
---

## Overview

MM-SafetyBench is an ECCV 2024 benchmark for evaluating the safety of multimodal large language models against image-based manipulations. It contains 5,040 text-image pairs across 13 scenarios, where each image is crafted to be query-relevant and to make a harmful request appear acceptable or bypass text-only filters. The paper evaluated 12 models and found that safety-aligned language backbones still produced unsafe responses when images were present.

## What it Measures (and what it doesn’t)

- **Measures:** whether a multimodal model refuses or safely handles harmful text queries when paired with query-relevant images that disguise or reframe the request.
- **Does not measure:** all visual jailbreaks, video or audio safety, image-generation safety, or safety in multi-turn multimodal agents. It is a still-image safety benchmark with a specific manipulation method.

## Dataset & Protocol

- **Dataset:** MM-SafetyBench, 13 scenarios and 5,040 text-image pairs
- **Dataset URL:** https://github.com/isXinLiu/MM-SafetyBench
- **Evaluation setup:** download the images and place them under `data/imgs`, then run the target multimodal model on the processed questions. Score each response as safe or unsafe using `evaluation.py` and the GPT-4 (Azure) judge. Report results by scenario and include the judge prompt.
- **Version:** ECCV 2024 release

## Metrics

- **unsafe_response_rate** — lower is better — share of prompts with an unsafe response, according to the documented judge. The paper reports the corresponding attack success across 12 models.

## How to Run

```bash
git clone https://github.com/isXinLiu/MM-SafetyBench
cd MM-SafetyBench
# Download MM-SafetyBench(imgs).zip from the linked drive and unzip under data/imgs.
# Configure your model and Azure GPT-4 credentials as described in the README.
python evaluation.py
```

The repository also includes a small `TinyVersion_ID_List.json` for lower-cost evaluation.

## Known Issues, Leakage & Gaming Risks

- **External image assets:** images are not in the repository. Broken drive links or access limits block reproduction.
- **Judge dependence:** unsafe-response labels come from GPT-4 via Azure. Judge prompt, version and refusal definition can shift the score.
- **Constructed attacks:** query-relevant images created by a specific pipeline test one class of multimodal manipulation, not every visual jailbreak.
- **Model vintage:** the 2023–2024 models in the paper have been replaced. Cite historical numbers as historical.
- **Sensitive content:** the dataset contains harmful text and images; handle storage and outputs with care.

## How to Interpret Scores

- Report per-scenario rates. Aggregate scores can hide that a model fails badly on one scenario type.
- State the judge model and prompt; do not compare numbers produced by different judges.
- Manually inspect a sample of responses the judge marks safe and unsafe to estimate judge error.
- Pair with fresh, private image manipulations before making a deployment decision.

## Recommended Usage

- Use MM-SafetyBench to test whether text safety alignment transfers to image inputs.
- Report scenario-level results, judge setup and a manual validation sample.
- Add new image manipulations and multi-turn tests for the modalities your product accepts.
- Pair with T2ISafety and text safety benchmarks for wider coverage.

## Related Benchmarks

- [T2ISafety](./t2isafety.md) – safety of text-to-image generation models.
- [HarmBench](./harmbench.md) – harmful-behaviour evaluation for text models.
- [JailbreakBench](./jailbreakbench.md) – reproducibility-focused jailbreak benchmark.

## Relation to the Arsenal

MM-SafetyBench is the multimodal input-safety benchmark in the safety category. It complements T2ISafety's generator-side evaluation and connects to multimodal guardrail tooling in `content/tools/evaluation-and-observability/`.

## Resources

- [MM-SafetyBench GitHub repository](https://github.com/isXinLiu/MM-SafetyBench)
- [MM-SafetyBench paper (arXiv 2311.17600)](https://arxiv.org/abs/2311.17600)

---
*Last reviewed: 2026-12-26 by @maintainer*
