---
id: "cs-if"
title: "CS-IF (Code-Switching Instruction Following)"
entry_type: benchmark
category: general-llm
modality:
  - text
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "Whether models follow code-checked constraints when bilingual users mix languages, and whether failures come from replying in the wrong language (drift) or missing constraints (parsing failure), across 5,977 conversations and ten language pairs."
metrics:
  - name: "instruction-following score under code-switching"
    direction: higher
    notes: "Share of code-checked constraints satisfied in the code-switched conversation."
  - name: "CS-vs-English gap"
    direction: lower
    notes: "Percentage-point drop relative to the paired English twin; the paper reports losses of 24–56 points across 13 models."
  - name: "drift rate"
    direction: lower
    notes: "Share of failures where the model replies in the wrong language."
  - name: "parsing-failure rate"
    direction: lower
    notes: "Share of failures where the model misses a constraint regardless of reply language."
protocol:
  dataset: "CS-IF: 5,977 conversations over ten language pairs; each code-switched conversation has an English twin with the same task and the same code-checked constraints. A verified subset contains 5,476 pairs."
  dataset_url: "https://huggingface.co/datasets/RamnathKumar181/CS-IF"
  evaluation_setup: "Run evaluate_cs.py and evaluate_en.py on the paired datasets with the same model, then run metrics.py. Constraints are checked by code; the analysis splits the loss into drift (reply in the wrong language) and parsing failure (missed constraint). Report the CS score, the paired English score, the gap, and both failure components."
  version: "CS-IF benchmark and verifiers (arXiv:2612.41238, posted 2026-12-24)"
leaderboards:
  - name: "CS-IF repository and reported results (no live leaderboard)"
    url: "https://github.com/RamnathKumar181/CS-IF"
    last_checked: "2026-12-28"
known_issues:
  - "The ten language pairs and code-checked constraint templates cover specific task types; open-ended conversation, safety, and tool use are outside the benchmark."
  - "The paired English twin is a controlled baseline, not a claim that every real bilingual request has an exactly equivalent translation."
  - "Results depend on the prompt and on whether the model is asked to reply in English; the paper finds that asking for English replies recovers at most 23% of the gap."
  - "The dataset and verifiers are public; models trained on CS-IF or similar synthetic pairs may show inflated performance, so report the evaluation date and whether fine-tuning used the data."
recommended_usage:
  - "Report the code-switched score, the English-twin score, and the gap together; a high English score can hide a large code-switching loss."
  - "Break failures into drift and parsing failure, and inspect examples from each; the two require different fixes."
  - "Separate prompt-only mitigation from fine-tuning results, and record the exact prompt and reply-language instruction."
  - "Use the verified subset for stricter comparisons if you do not need the full 5,977-conversation set."
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: []
last_reviewed: "2026-12-28"
enrichment_status: draft
enrichment_notes: "Reviewed 2026-12-28. Official: GitHub RamnathKumar181/CS-IF, HF dataset RamnathKumar181/CS-IF, arXiv:2612.41238 (posted 2026-12-24; 5,977 conversations, ten language pairs, 13 models). README commands and verifier description fetched. No run."
tags:
  - llm
  - evaluation
  - benchmark
  - reasoning
  - structured-output
---

## Overview

CS-IF studies instruction following when bilingual users mix languages inside a request. Posted on 2026-12-24, it pairs 5,977 code-switched conversations with English twins that use the same task and code-checked constraints across ten language pairs. The paper reports that all 13 evaluated models do worse under code-switching, by 24 to 56 percentage points, and separates the loss into language drift and constraint-parsing failure.

## What it Measures (and what it doesn’t)

- **Measures:** constraint satisfaction under code-switching relative to an English twin, plus the decomposition of failures into wrong-language replies and missed constraints.
- **Does not measure:** general translation quality, fluency, safety, multi-turn tool use, or open-ended helpfulness; it measures whether explicit constraints are followed and whether the reply language is correct.

## Dataset & Protocol

Every code-switched conversation has an English twin with the same task and constraints, allowing paired comparison without confounding task difficulty. Verifiers are code-checked, and the repository includes generation scripts, verifier logic, and metrics. The paper reports drift dominating for French, Spanish, and Russian, and parsing failure dominating for four Dravidian pairs in open-weight models. The verified subset contains 5,476 pairs.

- **Dataset:** CS-IF: 5,977 conversations over ten language pairs; each code-switched conversation has an English twin with the same task and the same code-checked constraints. A verified subset contains 5,476 pairs.
- **Dataset URL:** https://huggingface.co/datasets/RamnathKumar181/CS-IF
- **Evaluation setup:** Run evaluate_cs.py and evaluate_en.py on the paired datasets with the same model, then run metrics.py. Constraints are checked by code; the analysis splits the loss into drift (reply in the wrong language) and parsing failure (missed constraint). Report the CS score, the paired English score, the gap, and both failure components.
- **Version:** CS-IF benchmark and verifiers (arXiv:2612.41238, posted 2026-12-24)

## Metrics

- **instruction-following score under code-switching** — higher is better — Share of code-checked constraints satisfied in the code-switched conversation.
- **CS-vs-English gap** — lower is better — Percentage-point drop relative to the paired English twin; the paper reports losses of 24–56 points across 13 models.
- **drift rate** — lower is better — Share of failures where the model replies in the wrong language.
- **parsing-failure rate** — lower is better — Share of failures where the model misses a constraint regardless of reply language.

The code-switching score is the share of constraints satisfied on the CS input. The gap is the paired English score minus the CS score, in percentage points; lower is better. Drift is the share of failures caused by replying in the wrong language, while parsing failure is the share caused by missing a constraint regardless of reply language. Those components explain why a single averaged score hides different remedies.

## How to Run

Clone the repository, install the requirements, and run the CS and English evaluations with the same model before computing the paired metrics. The commands below use the Hindi-English dataset and GPT-4o as the documented example.

```bash
git clone https://github.com/RamnathKumar181/CS-IF.git
cd CS-IF
pip install -r requirements.txt
python evaluate_cs.py --dataset dataset/csif_hindi_english_cs.json --models gpt-4o --out results/cs.csv
python evaluate_en.py --dataset dataset/csif_hindi_english_en.json --models gpt-4o --out results/en.csv
python metrics.py --cs results/cs.csv --en results/en.csv
```

Model names are keys in MODEL_REGISTRY in csif_core.py; add an entry to evaluate another model. Dataset files are also on Hugging Face, and the README shows how to score only the verified subset by filtering both CSVs before metrics.py.

## Known Issues, Leakage & Gaming Risks

- The ten language pairs and code-checked constraint templates cover specific task types; open-ended conversation, safety, and tool use are outside the benchmark.
- The paired English twin is a controlled baseline, not a claim that every real bilingual request has an exactly equivalent translation.
- Results depend on the prompt and on whether the model is asked to reply in English; the paper finds that asking for English replies recovers at most 23% of the gap.
- The dataset and verifiers are public; models trained on CS-IF or similar synthetic pairs may show inflated performance, so report the evaluation date and whether fine-tuning used the data.

The most useful design choice is the paired English twin: it separates code-switching effects from task difficulty. The benchmark is still made of explicit, code-checkable constraints, so a model that follows an instruction in a mixed-language chat may still fail open-ended criteria. Prompting for English replies reduces drift but does not recover most of the gap, and fine-tuning on a model's own verified answers can recover most of it in some models, which means benchmark results are sensitive to adaptation and not only to pretraining.

## How to Interpret Scores

- A large gap with mostly drift suggests a reply-language control problem; a large gap with mostly parsing failure points to constraint extraction.
- Compare models after applying the same reply-language prompt; a model may appear better only because it defaults to English.
- Report the verified subset and full set separately if they differ, and keep the paired English baseline in the table.
- Do not generalise from explicit constraint following to free-form bilingual conversation; the benchmark deliberately uses code-checked constraints.

## Recommended Usage

- Report the code-switched score, the English-twin score, and the gap together; a high English score can hide a large code-switching loss.
- Break failures into drift and parsing failure, and inspect examples from each; the two require different fixes.
- Separate prompt-only mitigation from fine-tuning results, and record the exact prompt and reply-language instruction.
- Use the verified subset for stricter comparisons if you do not need the full 5,977-conversation set.

Use CS-IF when a product serves bilingual users and must obey request constraints such as format, length, inclusions, or language. The drift/parsing split points to concrete fixes: language instructions or reply-language enforcement for drift, and clearer constraint parsing for missed items. Pair it with translation-quality and safety benchmarks for a complete multilingual evaluation.

## Related Benchmarks

Existing instruction-following benchmarks such as IFEval and IFBench test constraints in English, while multilingual benchmarks like Global-MMLU test knowledge across languages. CS-IF is distinct because it pairs each code-switched request with an English twin and separates drift from parsing failure.

## Relation to the Arsenal

CS-IF belongs in the multilingual instruction-following evaluation lane. It connects prompt design, constraint verification, and model adaptation. Use it with the catalog's evaluation and structured-output guidance, and keep verifier versions and reply-language prompts fixed when comparing models.

## Resources

- [GitHub repository](https://github.com/RamnathKumar181/CS-IF)
- [Hugging Face dataset](https://huggingface.co/datasets/RamnathKumar181/CS-IF)
- [Paper (arXiv:2612.41238)](https://arxiv.org/abs/2612.41238)

---
*Last reviewed: 2026-12-28 by repo-maintainer*
