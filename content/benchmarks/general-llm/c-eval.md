---
id: c-eval
title: C-Eval
entry_type: benchmark
category: general-llm
modality:
  - text
status: deprecated
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: Chinese-language knowledge and reasoning through 13,948 multiple-choice exam questions across 52 subjects and four difficulty levels, with a harder C-Eval Hard subset.
metrics:
  - name: accuracy
    direction: higher
    notes: Multiple-choice accuracy averaged across the 52 subjects; report zero-shot or five-shot separately
  - name: C-Eval Hard accuracy
    direction: higher
    notes: Accuracy on the subset of difficult subjects that require deeper reasoning
  - name: subject accuracy
    direction: higher
    notes: Per-subject breakdown across STEM, humanities, social science and other categories
protocol:
  dataset: 'C-Eval: 13,948 multiple-choice questions across 52 Chinese exam subjects, split into 260 dev, 1,346 validation and 12,342 test questions'
  dataset_url: https://huggingface.co/datasets/ceval/ceval-exam
  evaluation_setup: Use the five dev examples per subject as five-shot prompts (the dev examples include explanations for chain-of-thought). Ask for the answer letter and score accuracy overall, by subject and on C-Eval Hard. State zero-shot versus five-shot and the answer-extraction template, because instruction-tuned models can score better zero-shot than five-shot.
  version: C-Eval (NeurIPS 2023); public test labels released 2025-07-26, leaderboard frozen
leaderboards:
  - name: C-Eval README leaderboard (frozen initial-release table)
    url: https://github.com/SJTU-LIT/ceval#leaderboard
    last_checked: '2026-12-26'
known_issues:
  - The maintainers stopped maintaining the leaderboard on 2025-07-26 and released the complete test set with answers, so test scores are no longer held out against contamination.
  - The README leaderboard now contains initial-release results only; later numbers are largely self-reported and may use different prompts.
  - Zero-shot and five-shot results differ sharply for some instruction-tuned models, and answer extraction from Chinese prompts adds variance.
  - C-Eval Hard is a small subset, and the 52 subjects mix school and professional material with uneven sample sizes.
recommended_usage:
  - Use C-Eval only for historical comparison or Chinese exam-style error analysis; do not use the released test labels as a clean generalization measure.
  - If you report C-Eval, pin the split, shot count, prompt template and date, and test on the public validation split or a fresh private set for serious claims.
  - Pair historical C-Eval numbers with a newer contamination-controlled Chinese or multilingual benchmark such as MMLU-ProX or MMLU-CF.
last_reviewed: '2026-12-26'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks:
  - mmlu
  - mmlu-pro
  - agieval
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: SJTU-LIT/ceval README and 2025-07-26 leaderboard closure notice, ceval/ceval-exam dataset, arXiv:2305.08322; closure confirmed. Independent: Benchmark Almanac profile (https://www.benchmarkalmanac.com/benchmarks/c-eval) notes test set released and stale board. No hands-on run."
tags:
  - evaluation
  - llm
  - benchmark
---

## Overview

C-Eval is a Chinese evaluation suite built from school, college and professional exams. It covers 52 subjects with 13,948 multiple-choice questions and adds C-Eval Hard for subjects that need stronger reasoning. It was one of the first broad Chinese knowledge benchmarks for foundation models.

## What it Measures (and what it doesn’t)

Measures Chinese exam-style knowledge and reasoning across four difficulty levels, with a C-Eval Hard subset for harder subjects.

Does not measure open-ended writing, tool use, coding ability or language fluency. It also no longer provides a hidden test set, so it does not measure contamination-free generalization for models trained after the 2025 release.

## Dataset & Protocol

- **Dataset:** C-Eval: 13,948 multiple-choice questions across 52 Chinese exam subjects, split into 260 dev, 1,346 validation and 12,342 test questions
- **Dataset URL:** https://huggingface.co/datasets/ceval/ceval-exam
- **Evaluation setup:** Use the five dev examples per subject as five-shot prompts (the dev examples include explanations for chain-of-thought). Ask for the answer letter and score accuracy overall, by subject and on C-Eval Hard. State zero-shot versus five-shot and the answer-extraction template, because instruction-tuned models can score better zero-shot than five-shot.
- **Version:** C-Eval (NeurIPS 2023); public test labels released 2025-07-26, leaderboard frozen

## Metrics

- **accuracy** — higher is better — Multiple-choice accuracy averaged across the 52 subjects; report zero-shot or five-shot separately
- **C-Eval Hard accuracy** — higher is better — Accuracy on the subset of difficult subjects that require deeper reasoning
- **subject accuracy** — higher is better — Per-subject breakdown across STEM, humanities, social science and other categories

## How to Run

```bash
pip install datasets
python -c "from datasets import load_dataset; d = load_dataset('ceval/ceval-exam', 'computer_network'); print(d.keys())"
```

Choose the subject config from the dataset card; the official GitHub repository lists subjects and prompt formats.

## Known Issues, Leakage & Gaming Risks

- The maintainers stopped maintaining the leaderboard on 2025-07-26 and released the complete test set with answers, so test scores are no longer held out against contamination.
- The README leaderboard now contains initial-release results only; later numbers are largely self-reported and may use different prompts.
- Zero-shot and five-shot results differ sharply for some instruction-tuned models, and answer extraction from Chinese prompts adds variance.
- C-Eval Hard is a small subset, and the 52 subjects mix school and professional material with uneven sample sizes.

## How to Interpret Scores

- Treat any C-Eval test score after 2025-07-26 as an open-data score; the answers are public and the leaderboard is frozen.
- Compare only runs with the same shot count and extraction template; the README notes that zero-shot can beat five-shot for some instruction-tuned models.
- Read subject-level results and C-Eval Hard separately; a high average can hide weakness in professional or reasoning-heavy subjects.
- The 2025-07-26 announcement says the test set is available on Hugging Face; older README text still describes labels as private, so cite the date of the rule you used.

## Recommended Usage

- Use C-Eval only for historical comparison or Chinese exam-style error analysis; do not use the released test labels as a clean generalization measure.
- If you report C-Eval, pin the split, shot count, prompt template and date, and test on the public validation split or a fresh private set for serious claims.
- Pair historical C-Eval numbers with a newer contamination-controlled Chinese or multilingual benchmark such as MMLU-ProX or MMLU-CF.

## Related Benchmarks

- [MMLU](./mmlu.md) — English multiple-choice knowledge baseline
- [MMLU-Pro](./mmlu-pro.md) — harder English multiple-choice benchmark
- [AGIEval](./agieval.md) — bilingual human-exam benchmark with Chinese tasks

## Relation to the Arsenal

C-Eval is a historical Chinese knowledge benchmark in the general-LLM group. Use it for context and historical baselines, and route new Chinese evaluation to newer contamination-controlled benchmarks and evaluation guidance in content/architectures/evaluation-strategy.

## Resources

- [GitHub repository](https://github.com/SJTU-LIT/ceval)
- [Dataset (Hugging Face)](https://huggingface.co/datasets/ceval/ceval-exam)
- [arXiv paper](https://arxiv.org/abs/2305.08322)
