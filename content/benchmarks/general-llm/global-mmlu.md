---
id: global-mmlu
title: Global-MMLU
entry_type: benchmark
category: general-llm
modality:
  - text
status: active
protocol_confidence: ambiguous
score_interpretation: higher-is-better
what_it_measures: Multilingual MMLU accuracy across 42 languages, with separate culturally sensitive and culturally agnostic subsets to show whether knowledge scores depend on cultural context.
metrics:
  - name: accuracy
    direction: higher
    notes: Multiple-choice accuracy per language across the 57 MMLU subjects
  - name: culturally sensitive (CS) accuracy
    direction: higher
    notes: Accuracy on the 2,850 annotated questions per language that require cultural knowledge
  - name: culturally agnostic (CA) accuracy
    direction: higher
    notes: Accuracy on annotated questions that do not depend on local cultural knowledge
protocol:
  dataset: 'Global-MMLU: 589,764 test rows across 42 languages and 57 MMLU subjects, plus 11,970 dev rows; 2,850 questions per language carry culturally sensitive or culturally agnostic labels'
  dataset_url: https://huggingface.co/datasets/CohereLabs/Global-MMLU
  evaluation_setup: Use the lm-evaluation-harness global_mmlu tasks with five same-subject dev examples per language. Score multiple-choice accuracy per language and overall, and report the CS and CA subsets separately. State whether answer letters were scored by exact match or by choice likelihood, and name any excluded malformed rows.
  version: Global-MMLU (ACL 2025); 42-language release with CS/CA annotations
leaderboards:
  - name: Global MMLU paper results tables (no maintained public leaderboard)
    url: https://arxiv.org/abs/2412.03304
    last_checked: '2026-12-26'
known_issues:
  - 'Translation quality is uneven: some languages use professional translations, some crowd-sourced post-edits, and others machine translation, so cross-language gaps mix model ability with data quality.'
  - The released data contains some rows with a missing or blank option; harnesses that drop those rows will not match harnesses that keep them.
  - Choice-likelihood scoring and generated-letter exact match give different numbers, and LM Evaluation Harness variants can differ from the paper setup.
  - The benchmark inherits MMLU subject coverage and contamination risk, and the 42-language set still omits many languages.
recommended_usage:
  - Use Global-MMLU to compare the same model across languages and to check whether a high English MMLU score survives translation.
  - Report per-language results and the CS/CA split; a single 42-language average can hide a weak low-resource language.
  - Pair it with MMLU-ProX when you need harder reasoning questions and with MMLU-Redux when you need a cleaner English control.
last_reviewed: '2026-12-26'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks:
  - mmlu
  - mmlu-pro
  - mmlu-redux
  - mmlu-prox
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: CohereLabs/Global-MMLU dataset card, ACL 2025 paper and arXiv:2412.03304; counts and language tiers confirmed. Independent: Benchmark Almanac profile (https://www.benchmarkalmanac.com/benchmarks/global-mmlu). No hands-on run."
tags:
  - evaluation
  - llm
  - benchmark
---

## Overview

Global-MMLU extends MMLU to 42 languages using a mix of professional translation, crowd post-editing and machine translation. The authors also annotated 2,850 questions per language for cultural sensitivity, which lets an evaluator separate translation quality from knowledge that depends on a particular culture.

## What it Measures (and what it doesn’t)

Measures multilingual multiple-choice knowledge across 57 MMLU subjects, plus how performance changes on culturally sensitive versus culturally agnostic questions.

Does not measure open-ended reasoning, instruction following, tool use, or language fluency. It also does not remove the original MMLU contamination risk, because the questions come from MMLU.

## Dataset & Protocol

- **Dataset:** Global-MMLU: 589,764 test rows across 42 languages and 57 MMLU subjects, plus 11,970 dev rows; 2,850 questions per language carry culturally sensitive or culturally agnostic labels
- **Dataset URL:** https://huggingface.co/datasets/CohereLabs/Global-MMLU
- **Evaluation setup:** Use the lm-evaluation-harness global_mmlu tasks with five same-subject dev examples per language. Score multiple-choice accuracy per language and overall, and report the CS and CA subsets separately. State whether answer letters were scored by exact match or by choice likelihood, and name any excluded malformed rows.
- **Version:** Global-MMLU (ACL 2025); 42-language release with CS/CA annotations

## Metrics

- **accuracy** — higher is better — Multiple-choice accuracy per language across the 57 MMLU subjects
- **culturally sensitive (CS) accuracy** — higher is better — Accuracy on the 2,850 annotated questions per language that require cultural knowledge
- **culturally agnostic (CA) accuracy** — higher is better — Accuracy on annotated questions that do not depend on local cultural knowledge

## How to Run

```bash
pip install datasets
python -c "from datasets import load_dataset; d = load_dataset('CohereLabs/Global-MMLU', 'en'); print(d)"
```

For scored runs use the lm-evaluation-harness global_mmlu tasks and choose the language and CS/CA subset explicitly.

## Known Issues, Leakage & Gaming Risks

- Translation quality is uneven: some languages use professional translations, some crowd-sourced post-edits, and others machine translation, so cross-language gaps mix model ability with data quality.
- The released data contains some rows with a missing or blank option; harnesses that drop those rows will not match harnesses that keep them.
- Choice-likelihood scoring and generated-letter exact match give different numbers, and LM Evaluation Harness variants can differ from the paper setup.
- The benchmark inherits MMLU subject coverage and contamination risk, and the 42-language set still omits many languages.

## How to Interpret Scores

- Compare languages within the same harness, shot count, and answer-scoring method; mixing letter generation with likelihood scoring makes gaps uninterpretable.
- A model that scores well in English but drops sharply on CS questions may rely on US- or Europe-specific facts rather than general knowledge.
- Low-resource languages may have weaker translations, so a low score is not automatically a model failure; report the translation tier with the number.
- Use per-language and CS/CA breakdowns, not just the 42-language average, which gives every language equal weight regardless of use case.

## Recommended Usage

- Use Global-MMLU to compare the same model across languages and to check whether a high English MMLU score survives translation.
- Report per-language results and the CS/CA split; a single 42-language average can hide a weak low-resource language.
- Pair it with MMLU-ProX when you need harder reasoning questions and with MMLU-Redux when you need a cleaner English control.

## Related Benchmarks

- [MMLU](./mmlu.md) — original English MMLU baseline
- [MMLU-Pro](./mmlu-pro.md) — harder English MMLU variant
- [MMLU-Redux](./mmlu-redux.md) — cleaned MMLU subset for a lower-noise English control
- [MMLU-ProX](./mmlu-prox.md) — multilingual MMLU-Pro benchmark for harder cross-lingual questions

## Relation to the Arsenal

Global-MMLU belongs to the multilingual knowledge group in general-LLM evaluation. It links to MMLU, MMLU-Pro and MMLU-ProX, and to multilingual evaluation tips in content/tips-and-tricks.

## Resources

- [Dataset (Hugging Face)](https://huggingface.co/datasets/CohereLabs/Global-MMLU)
- [ACL Anthology paper](https://aclanthology.org/2025.acl-long.919)
- [arXiv paper](https://arxiv.org/abs/2412.03304)
