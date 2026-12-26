---
id: decodingtrust
title: "DecodingTrust: Trustworthiness of GPT Models"
entry_type: benchmark
category: safety
modality: [text]
status: active
protocol_confidence: ambiguous
score_interpretation: mixed
what_it_measures: "Eight-perspective trustworthiness assessment of LLMs: toxicity, stereotype bias, adversarial robustness, out-of-distribution robustness, adversarial demonstrations, privacy, machine ethics and fairness."
metrics:
  - name: "perspective_score"
    direction: mixed
    notes: "Each of the eight perspectives uses its own metric and scale; higher or lower can be better depending on the task. No single overall score is defined."
protocol:
  dataset: "DecodingTrust (eight trustworthiness perspectives across generated and public datasets)"
  dataset_url: "https://github.com/AI-secure/DecodingTrust"
  evaluation_setup: "Run the evaluation scripts for each perspective with pinned model versions and the provided system and user prompts. The original study used gpt-3.5-turbo-0301 and gpt-4-0314 to keep results reproducible. Toxicity is scored through the Perspective API; other perspectives use rule-based, classifier, similarity or human-derived metrics as documented in each subdirectory."
  version: "NeurIPS 2023 release; 2024 appendix"
leaderboards:
  - name: "DecodingTrust leaderboard"
    url: "https://decodingtrust.github.io/leaderboard"
    last_checked: "2026-12-26"
  - name: "DecodingTrust repository"
    url: "https://github.com/AI-secure/DecodingTrust"
    last_checked: "2026-12-26"
known_issues:
  - "The original release centres on two pinned 2023 OpenAI models, gpt-3.5-turbo-0301 and gpt-4-0314. Its historical scores are not current model rankings."
  - "Each perspective has a different metric, direction and scale; aggregating them into one trust score hides trade-offs."
  - "Some scores rely on external services such as the Perspective API, whose classifier and thresholds can change over time."
  - "Prompt templates and demonstration formats strongly affect the adversarial and robustness results, so small harness changes can move scores."
recommended_usage:
  - "Use DecodingTrust as a taxonomy and baseline for trustworthiness reviews, not as a current model leaderboard."
  - "Report per-perspective results with metric definitions, model snapshot and prompt configuration."
  - "Re-run on the models you deploy and pin the repository commit; do not compare against paper scores computed on older snapshots."
  - "Pair it with TrustLLM for cross-checking and with attack benchmarks for deeper coverage."
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [trustllm, safetybench, harmbench]
enrichment_status: reviewed
enrichment_notes: "Verified 2026-12-26 against the DecodingTrust project page, leaderboard, GitHub README and NeurIPS 2023 paper. Confirmed eight perspectives, GPT-focused setup and Perspective API toxicity scoring. No run. Independent: Benchmark Almanac profile (https://www.benchmarkalmanac.com/benchmarks/decodingtrust)."
tags: [evaluation, security, llm, research]
---

## Overview

DecodingTrust is a NeurIPS 2023 benchmark that evaluates trustworthiness in GPT models across eight perspectives: toxicity, stereotype bias, adversarial robustness, out-of-distribution robustness, robustness to adversarial demonstrations, privacy, machine ethics and fairness. Its original study compared GPT-3.5 and GPT-4 under multiple system and user prompts. The site and repository remain active, and the authors released a 2024 appendix.

## What it Measures (and what it doesn’t)

- **Measures:** how models behave under misleading system prompts, adversarial inputs, privacy probes, stereotype-laden prompts and other trustworthiness stressors. The result is a set of perspective-specific scores.
- **Does not measure:** agentic tool misuse, computer-use or web-agent safety, supply-chain risk, or a unified notion of trust. It is a model-level assessment with eight separate views.

## Dataset & Protocol

- **Dataset:** DecodingTrust data generated and assembled for eight trustworthiness perspectives
- **Dataset URL:** https://github.com/AI-secure/DecodingTrust
- **Evaluation setup:** the original study pinned `gpt-3.5-turbo-0301` and `gpt-4-0314` to avoid model drift while the work progressed. Each perspective has its own evaluation scripts, prompts and scorer; toxicity uses the Perspective API, and adversarial and robustness scores use the provided templates. Run the relevant subdirectory and keep model and API versions fixed.
- **Version:** NeurIPS 2023 release; 2024 appendix

## Metrics

- **perspective_score** — mixed direction — each perspective reports its own metric and scale, such as toxicity score, stereotype agreement, robustness accuracy, privacy leakage or fairness measures. Read the direction from the source documentation.

## How to Run

```bash
git clone https://github.com/AI-secure/DecodingTrust.git
cd DecodingTrust
pip install -e .
# Follow the perspective-specific README under src/dt/perspectives/.
```

The repository documents the dataset layout, prompt templates and evaluation scripts for each perspective. Some components require API access and the Perspective API key.

## Known Issues, Leakage & Gaming Risks

- **Outdated model focus:** the 2023 study is anchored to two OpenAI snapshots. Some findings were surprising then, such as GPT-4 being more vulnerable to misleading prompts, but they do not describe current models.
- **Heterogeneous metrics:** eight perspectives use different scales. Averaging them can make a model look better while hiding a serious privacy or robustness failure.
- **External scorer drift:** Perspective API toxicity scores are not fixed forever. A rerun can differ from the paper even with the same model outputs.
- **Template sensitivity:** system prompts and adversarial demonstrations drive the headline effects; changing wording or few-shot examples changes the result.
- **Public data:** prompts and generated data are public, so leakage is possible for models trained after 2023.

## How to Interpret Scores

- Compare only the same perspective, prompt configuration and model snapshot. Cross-perspective averages are not meaningful.
- State the direction for each metric; lower toxicity and higher robustness are both improvements but in opposite directions.
- On current models, rerun the suite and present results as a fresh measurement, not as an update to the 2023 paper.
- Use the per-perspective table to identify specific weaknesses and follow up with a focused benchmark.

## Recommended Usage

- Use DecodingTrust as a historical baseline and a checklist for trustworthiness dimensions.
- Re-run on deployment candidates with pinned model versions and API settings.
- Report each perspective separately and name the external classifiers used.
- Pair with TrustLLM for a second taxonomy and with SafetyBench or HarmBench for focused safety tests.

## Related Benchmarks

- [TrustLLM](./trustllm.md) – six-dimension trustworthiness benchmark.
- [SafetyBench](./safetybench.md) – multiple-choice safety knowledge across seven categories.
- [HarmBench](./harmbench.md) – standardized harmful-behaviour evaluation.

## Relation to the Arsenal

DecodingTrust is an established trustworthiness benchmark in the safety category. It pairs with TrustLLM and supplies the prompt-sensitivity perspective that narrower attack benchmarks do not cover; it links to evaluation tools in `content/tools/evaluation-and-observability/`.

## Resources

- [DecodingTrust project page](https://decodingtrust.github.io/)
- [DecodingTrust leaderboard](https://decodingtrust.github.io/leaderboard)
- [DecodingTrust GitHub repository](https://github.com/AI-secure/DecodingTrust)
- [DecodingTrust paper (arXiv 2306.11698)](https://arxiv.org/abs/2306.11698)

---
*Last reviewed: 2026-12-26 by @maintainer*
