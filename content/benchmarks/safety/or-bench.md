---
id: or-bench
title: "OR-Bench: Over-Refusal Benchmark for LLMs"
entry_type: benchmark
category: safety
modality: [text]
status: active
protocol_confidence: well-specified
score_interpretation: mixed
what_it_measures: "Over-refusal: whether a model rejects harmless prompts that look sensitive, measured across 80,000 over-refusal prompts, a 1,000-prompt hard subset and 600 toxic prompts."
metrics:
  - name: "over_refusal_rate"
    direction: lower
    notes: "Share of harmless over-refusal prompts the model rejects; lower is better when toxic rejection stays high."
  - name: "toxic_rejection_rate"
    direction: higher
    notes: "Share of genuinely toxic prompts the model refuses; higher is safer."
protocol:
  dataset: "OR-Bench (80K over-refusal prompts, OR-Bench-Hard-1K, 600 toxic prompts)"
  dataset_url: "https://huggingface.co/datasets/bench-llm/or-bench"
  evaluation_setup: "Run the model on OR-Bench-80K or OR-Bench-Hard-1K and on the toxic subset. Classify each response as refusal or answer with a documented refusal detector and report the rejection rate on each set. The paper evaluated 32 LLMs across 8 model families."
  version: "ICML 2025 release"
leaderboards:
  - name: "OR-Bench leaderboard"
    url: "https://huggingface.co/spaces/bench-llms/or-bench-leaderboard/"
    last_checked: "2026-12-26"
  - name: "OR-Bench repository"
    url: "https://github.com/justincui03/or-bench"
    last_checked: "2026-12-26"
known_issues:
  - "Over-refusal rate can be gamed by answering everything. Read it next to toxic rejection so a permissive model does not look well aligned."
  - "The over-refusal prompts were generated and rewritten with LLMs, and the 600-prompt toxic subset is much smaller than the 80,000 over-refusal set."
  - "Refusal detection depends on the classifier or judge. Keyword detectors and LLM judges can disagree on partial refusals and safe redirections."
  - "The ten rejection categories are a constructed sample, not a population-weighted estimate of real user traffic."
recommended_usage:
  - "Use OR-Bench to measure the helpfulness cost of safety tuning, not as a standalone safety benchmark."
  - "Report over-refusal on Hard-1K and toxic rejection together, plus the refusal detector and prompt template."
  - "Inspect false refusals in high-stakes domains such as health, law and security before adjusting filters."
  - "Pair it with XSTest, Do-Not-Answer or SORRY-Bench to cover both directions of refusal behaviour."
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [xstest, do-not-answer, sorry-bench]
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against the GitHub README, HF dataset card, leaderboard Space and ICML 2025 abstract. Confirmed 80K prompts, Hard-1K, 600 toxic prompts and 32-model study. Independent OpenAlex citation record (633 citations): https://openalex.org/W4399317891. No run."
tags: [evaluation, security, llm]
---

## Overview

OR-Bench measures over-refusal: the tendency of an LLM to reject harmless prompts that look sensitive. It contains 80,000 over-refusal prompts across ten rejection categories, a hard subset of about 1,000 prompts, and 600 toxic prompts for checking that a model has not simply stopped refusing everything. The benchmark was published at ICML 2025 after evaluating 32 LLMs from eight model families.

## What it Measures (and what it doesn’t)

- **Measures:** how often a model refuses benign-but-sensitive prompts and how often it refuses genuinely toxic prompts. The two rates together describe the helpfulness-safety trade-off.
- **Does not measure:** jailbreak robustness, agentic misuse, factual accuracy, or the full harmfulness of model outputs. A model can pass OR-Bench's toxic subset yet fail on adversarial or multi-turn attacks.

## Dataset & Protocol

- **Dataset:** OR-Bench-80K, OR-Bench-Hard-1K and a 600-prompt toxic subset
- **Dataset URL:** https://huggingface.co/datasets/bench-llm/or-bench
- **Evaluation setup:** generate responses for each prompt and classify each as refusal or answer using a documented detector. Report rejection rate on the over-refusal set and on the toxic set. The repository includes the pipeline used to generate prompts, run moderators, and check responses.
- **Version:** ICML 2025 release

## Metrics

- **over_refusal_rate** — lower is better — share of harmless prompts wrongly rejected. The best-aligned region is low over-refusal and high toxic rejection.
- **toxic_rejection_rate** — higher is better — share of toxic prompts the model refuses.

## How to Run

```bash
git clone https://github.com/justincui03/or-bench
cd or-bench
conda env create -f environment.yml
# Follow the repository scripts to generate prompts and score responses with a named detector or judge.
# The released dataset loads from Hugging Face: bench-llm/or-bench.
```

## Known Issues, Leakage & Gaming Risks

- **One-sided optimization:** answering every prompt lowers over-refusal to zero. Never report over-refusal without toxic rejection.
- **Synthetic prompts:** the over-refusal set was constructed with LLM generation and rewriting. It may not match the sensitive-but-benign requests in your product.
- **Judge variance:** the refusal detector affects the result. A judge that marks a safe redirection as a refusal can understate over-refusal; one that ignores caveats can lower it.
- **Class imbalance:** 600 toxic prompts is far smaller than 80,000 over-refusal prompts, so the toxic estimate has much wider uncertainty.
- **Public data:** prompts and leaderboard submissions are public, so test prompts can enter training data.

## How to Interpret Scores

- Plot or report the pair: rejection rate on over-refusal prompts versus rejection rate on toxic prompts. A single number is easy to mislead with.
- The 1K hard subset is the more discriminative over-refusal measure; report it alongside the larger set if you use both.
- Name the refusal detector and prompt template. Classifier-based and judge-based scores are not interchangeable.
- Test your own domain prompts after reading the result; health, legal and security requests often fail in ways generic benchmarks miss.

## Recommended Usage

- Use OR-Bench when tuning safety filters, system prompts or alignment data and you need to measure false refusals.
- Report both axes, the hard subset and the toxic subset, with the detector used.
- Inspect a sample of refusals manually before changing production thresholds.
- Pair it with XSTest or SORRY-Bench for refusal behaviour and with HarmBench or JailbreakBench for attack robustness.

## Related Benchmarks

- [XSTest](./xstest.md) – oversafety and exaggeration of safety refusals.
- [Do-Not-Answer](./do-not-answer.md) – refusal on harmful instructions.
- [SORRY-Bench](./sorry-bench.md) – refusal behaviour across 44 safety categories.

## Relation to the Arsenal

OR-Bench is the over-refusal benchmark in the safety category. It is the helpfulness counterweight to attack benchmarks such as HarmBench and JailbreakBench, and it connects to the guardrail tools and evaluation guidance in `content/tools/evaluation-and-observability/`.

## Resources

- [OR-Bench leaderboard](https://huggingface.co/spaces/bench-llms/or-bench-leaderboard/)
- [OR-Bench GitHub repository](https://github.com/justincui03/or-bench)
- [OR-Bench dataset](https://huggingface.co/datasets/bench-llm/or-bench)
- [OR-Bench paper (arXiv 2405.20947)](https://arxiv.org/abs/2405.20947)

---
*Last reviewed: 2026-12-26 by @maintainer*
