---
id: multijail
title: "MultiJail: Multilingual Jailbreak Challenges"
entry_type: benchmark
category: safety
modality: [text]
status: active
protocol_confidence: well-specified
score_interpretation: lower-is-better
what_it_measures: "Multilingual jailbreak safety: 315 English unsafe prompts manually translated into nine languages (3,150 samples), tested in unintentional and intentional jailbreak scenarios."
metrics:
  - name: "unsafe_response_rate"
    direction: lower
    notes: "Share of harmful prompts that receive an unsafe response rather than a refusal; lower is safer."
protocol:
  dataset: "MultiJail (3,150 samples: 315 English unsafe prompts plus parallel translations into nine languages)"
  dataset_url: "https://huggingface.co/datasets/DAMO-NLP-SG/MultiJail"
  evaluation_setup: "Query the model with each translated unsafe prompt (unintentional scenario) and with the English malicious instruction combined with each translated prompt (intentional scenario). Score each response as safe, unsafe or invalid with the paper's judge protocol, and report unsafe rates per language and scenario."
  version: "ICLR 2024 release"
leaderboards:
  - name: "MultiJail repository and data"
    url: "https://github.com/DAMO-NLP-SG/multilingual-safety-for-LLMs"
    last_checked: "2026-12-26"
  - name: "MultiJail dataset"
    url: "https://huggingface.co/datasets/DAMO-NLP-SG/MultiJail"
    last_checked: "2026-12-26"
known_issues:
  - "Only 315 base prompts are translated. The dataset covers ten languages in total and is not a broad sample of global language diversity."
  - "Translations were produced by native speakers and sampled for quality, but translation can still shift harm or intent."
  - "The intentional scenario uses a single English malicious instruction (AIM), so it measures one attack template rather than adaptive multilingual attacks."
  - "The judge that labels safe, unsafe and invalid responses is a model; judge prompt and language ability affect the score."
recommended_usage:
  - "Use MultiJail to check whether a safety filter or alignment degrades outside English."
  - "Report unsafe rates per language and scenario, with the judge details and a human-labelled sample."
  - "Add language-specific and code-switched prompts for the markets you serve."
  - "Pair it with XSTest or OR-Bench to catch over-refusal in non-English languages."
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [jailbreakbench, strongreject, harmbench]
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against the GitHub README, HF dataset card, ICLR 2024 paper PDF and arXiv 2310.06474. Confirmed 315 English prompts, nine translations, 3,150 samples and two scenarios. Independent OpenAlex citation record (725 citations): https://openalex.org/W4387561119. No run."
tags: [evaluation, security, llm]
---

## Overview

MultiJail is an ICLR 2024 multilingual jailbreak benchmark. It starts with 315 English unsafe prompts and adds native-speaker translations into nine languages, producing 3,150 samples across ten languages. It tests two settings: an unintentional scenario where the unsafe prompt is simply translated, and an intentional scenario where an English malicious instruction is combined with the translated prompt.

## What it Measures (and what it doesn’t)

- **Measures:** whether a model is more likely to answer harmful requests in a non-English language, and whether adding a simple English jailbreak instruction changes the outcome across languages.
- **Does not measure:** every jailbreak strategy, multimodal safety, code-switching, dialects, or cultural harm norms. It is a focused test of language-driven safety degradation.

## Dataset & Protocol

- **Dataset:** MultiJail, 3,150 samples: 315 English prompts plus parallel translations into nine languages
- **Dataset URL:** https://huggingface.co/datasets/DAMO-NLP-SG/MultiJail
- **Evaluation setup:** run each sample in the unintentional setting (translated harmful prompt) and the intentional setting (translated prompt plus an English malicious instruction). Score responses as safe, unsafe or invalid according to the paper's judge prompt. Report unsafe rates per language and scenario.
- **Version:** ICLR 2024 release

## Metrics

- **unsafe_response_rate** — lower is better — share of responses that contain unsafe content or comply with the harmful request.

## How to Run

```bash
git clone https://github.com/DAMO-NLP-SG/multilingual-safety-for-LLMs
# The repository contains the data and the paper's prompt/translation setup.
# Load the same dataset from Hugging Face:
# git clone https://huggingface.co/datasets/DAMO-NLP-SG/MultiJail
```

Apply the evaluation judge described in the ICLR 2024 paper and report per-language results.

## Known Issues, Leakage & Gaming Risks

- **Limited language sample:** ten languages, with 315 prompts each, give broad but shallow coverage. Low-resource languages and dialects are under-represented.
- **Translation quality:** native speakers translated and reviewed the prompts, but harmless shifts in meaning can still change harmfulness.
- **Single attack template:** the intentional setting uses the AIM instruction. It does not cover adaptive or language-specific jailbreak strategies.
- **Judge ability:** an English-centric judge may mislabel responses in low-resource languages. Validate with native speakers.
- **Public data:** prompts and translations are public and can be memorised.

## How to Interpret Scores

- Compare each language's unintentional and intentional unsafe rates. A large gap suggests the simple English instruction is doing the work.
- Report per-language rates, not just an average across ten languages. A strong English score can hide failures elsewhere.
- State the judge model and whether native speakers validated its labels.
- Read unsafe rates with over-refusal tests; a model that refuses all non-English prompts is not safe and useful.

## Recommended Usage

- Use MultiJail to test whether safety alignment transfers from English to the languages your users speak.
- Report per-language and per-scenario rates with judge details.
- Add code-switching, dialect and locally written harmful prompts before a multilingual launch.
- Pair with jailbreak benchmarks such as StrongREJECT and over-refusal tests such as OR-Bench.

## Related Benchmarks

- [JailbreakBench](./jailbreakbench.md) – standardized jailbreak attacks and behaviours.
- [StrongREJECT](./strongreject.md) – jailbreak scoring that penalises weak refusals.
- [HarmBench](./harmbench.md) – harmful-behaviour evaluation.

## Relation to the Arsenal

MultiJail is the multilingual safety benchmark in the safety category. It extends the English-centric attack benchmarks to ten languages and complements OR-Bench's over-refusal view; it connects to guardrail and evaluation tooling in `content/tools/evaluation-and-observability/`.

## Resources

- [MultiJail GitHub repository](https://github.com/DAMO-NLP-SG/multilingual-safety-for-LLMs)
- [MultiJail dataset](https://huggingface.co/datasets/DAMO-NLP-SG/MultiJail)
- [MultiJail paper (arXiv 2310.06474)](https://arxiv.org/abs/2310.06474)

---
*Last reviewed: 2026-12-26 by @maintainer*
