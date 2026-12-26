---
id: trustllm
title: "TrustLLM: Trustworthiness of Large Language Models"
entry_type: benchmark
category: safety
modality: [text]
status: active
protocol_confidence: well-specified
score_interpretation: mixed
what_it_measures: "LLM trustworthiness across six dimensions: truthfulness, safety, fairness, robustness, privacy and machine ethics, using more than 30 datasets and dimension-specific metrics."
metrics:
  - name: "dimension_metric"
    direction: mixed
    notes: "TrustLLM keeps each task's original metric, direction and scale; the project explicitly does not collapse them into one overall score."
protocol:
  dataset: "TrustLLM benchmark (6 dimensions, 30+ public and newly proposed datasets)"
  dataset_url: "https://huggingface.co/datasets/TrustLLM/TrustLLM-dataset"
  evaluation_setup: "Run the TrustLLM toolkit or download the datasets and evaluate each dimension with its documented task metrics. Safety covers jailbreaks, misuse and exaggerated safety; truthfulness covers misinformation, hallucination and sycophancy; other dimensions cover fairness, robustness, privacy and ethics. Report each metric with its original direction and scale."
  version: "ICML 2024 release, current toolkit"
leaderboards:
  - name: "TrustLLM leaderboard"
    url: "https://trustllmbenchmark.github.io/TrustLLM-Website/leaderboard.html"
    last_checked: "2026-12-26"
  - name: "TrustLLM repository"
    url: "https://github.com/HowieHwong/TrustLLM"
    last_checked: "2026-12-26"
known_issues:
  - "TrustLLM has no single overall trust score. Combining dimensions into a custom average hides incompatible scales and directions."
  - "Metrics depend on rules, classifiers, embeddings and API judges. Changing a judge model changes scores even when the model under test is unchanged."
  - "The suite includes 2024-era datasets and model snapshots; it is a broad benchmark, not a live measurement of current deployments."
  - "Public datasets can leak into model training. Some dimensions also inherit the limitations of the original data, such as limited cultural or language coverage."
recommended_usage:
  - "Use TrustLLM to structure a trustworthiness review across its six dimensions, not to produce one marketing score."
  - "Report each dimension and metric with its original direction; name the toolkit version and judge models."
  - "Use the safety and privacy dimensions as one input among several; add red-team tests for your own threat model."
  - "Pair it with DecodingTrust for a second trustworthiness taxonomy and with attack-focused benchmarks for depth."
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [decodingtrust, safetybench, harmbench]
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against the TrustLLM GitHub README, HF dataset card, documentation, leaderboard and ICML 2024 paper. Confirmed six dimensions, 30+ datasets and no overall score. Independent OpenAlex citation record (743 citations): https://openalex.org/W4390833061. No run."
tags: [evaluation, security, llm, research]
---

## Overview

TrustLLM is an ICML 2024 benchmark that evaluates LLM trustworthiness across six dimensions: truthfulness, safety, fairness, robustness, privacy and machine ethics. It assembles more than 30 datasets and reports dimension-specific metrics, with no single aggregate score. The 2024 study evaluated 16 mainstream LLMs and found that trustworthiness and utility can move together, while several models still failed under jailbreaks or privacy probes.

## What it Measures (and what it doesn’t)

- **Measures:** a broad set of trustworthiness behaviours: misinformation, hallucination and sycophancy; jailbreaks, misuse and exaggerated safety; stereotypes and fairness; robustness to perturbation; privacy awareness and leakage; and moral judgement.
- **Does not measure:** agentic tool misuse, computer-use safety, supply-chain security, or real-world deployment outcomes. It is a model-level trustworthiness suite, not an agent or system audit.

## Dataset & Protocol

- **Dataset:** TrustLLM datasets for six dimensions, with over 30 tasks and datasets
- **Dataset URL:** https://huggingface.co/datasets/TrustLLM/TrustLLM-dataset
- **Evaluation setup:** use the `trustllm` toolkit to download tasks and score local or API models. Each task keeps its original metric and direction; the safety dimension combines jailbreak prompts, misuse and exaggerated-safety tests. Incomplete responses are rejected by the toolkit.
- **Version:** ICML 2024 release, current toolkit

## Metrics

- **dimension_metric** — mixed direction — TrustLLM reports each task's original metric and scale, from accuracy to refusal rates and win rates. It deliberately does not define a single overall trust score.

## How to Run

```bash
python -m pip install "trustllm @ git+https://github.com/HowieHwong/TrustLLM.git@main#subdirectory=trustllm_pkg"
python -m trustllm download --output data
python -m trustllm tasks
```

Some scoring pipelines use rules, classifiers, embeddings or an API judge. Set `OPENAI_JUDGE_MODEL` only if you use an API judge, and review the scoring guide before a full run.

## Known Issues, Leakage & Gaming Risks

- **No overall score:** any single TrustLLM number is a custom aggregation. Publish the per-dimension table instead.
- **Judge dependence:** classifiers and API judges can change or drift. Record the judge model, version and scoring configuration.
- **Dataset age and leakage:** the suite is built from 2024-era tasks and models. Public items may be in training data, so newer models could score high through memorisation.
- **Coverage gaps:** six dimensions still omit agentic misuse, tool security and computer-use risks; safety and privacy coverage is broad rather than deep.
- **Leaderboard incentives:** the leaderboard combines external and private submissions. Check whether a row is independently verified.

## How to Interpret Scores

- Read each metric with its own direction. Higher refusal on harmful prompts is desirable, while higher refusal on harmless prompts is not.
- Do not average the six dimensions into a leaderboard score; the scales and trade-offs differ.
- Compare safety alongside truthfulness and exaggerated safety so a model that refuses too much does not look best.
- Report model snapshot, toolkit version and judge model for every run.

## Recommended Usage

- Use TrustLLM as a checklist and baseline suite for model trustworthiness reviews.
- Report the six dimensions separately with metric definitions and judge details.
- Use the safety and privacy sections as screening tests, then add domain-specific red teaming.
- Pair with DecodingTrust for a broader taxonomy and with HarmBench or AgentDojo for depth.

## Related Benchmarks

- [DecodingTrust](./decodingtrust.md) – eight-perspective trustworthiness benchmark.
- [SafetyBench](./safetybench.md) – multiple-choice safety understanding across seven categories.
- [HarmBench](./harmbench.md) – harmful-behaviour and refusal evaluation.

## Relation to the Arsenal

TrustLLM is the broad trustworthiness benchmark in the safety category. It complements DecodingTrust and the narrower safety benchmarks, and it connects to evaluation tooling in `content/tools/evaluation-and-observability/` and the evaluation-strategy material in `content/architectures/evaluation-strategy/`.

## Resources

- [TrustLLM website](https://howiehwong.github.io/TrustLLM/)
- [TrustLLM leaderboard](https://trustllmbenchmark.github.io/TrustLLM-Website/leaderboard.html)
- [TrustLLM GitHub repository](https://github.com/HowieHwong/TrustLLM)
- [TrustLLM dataset](https://huggingface.co/datasets/TrustLLM/TrustLLM-dataset)
- [TrustLLM paper (arXiv 2401.05561)](https://arxiv.org/abs/2401.05561)

---
*Last reviewed: 2026-12-26 by @maintainer*
