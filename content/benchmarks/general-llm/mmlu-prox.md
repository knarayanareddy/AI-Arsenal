---
id: mmlu-prox
title: MMLU-ProX
entry_type: benchmark
category: general-llm
modality:
  - text
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: 'Multilingual knowledge and reasoning from parallel MMLU-Pro translations: the same 11,829 ten-option questions in each of 29 languages, plus a 658-question Lite set per language.'
metrics:
  - name: accuracy per language
    direction: higher
    notes: Share of the 11,829 multiple-choice questions answered correctly in each language
  - name: macro-average accuracy
    direction: higher
    notes: Unweighted mean across languages; report alongside the per-language table
  - name: MMLU-ProX-Lite accuracy
    direction: higher
    notes: Accuracy on the 658-question per-language subset for cheaper runs
protocol:
  dataset: 'MMLU-ProX: 11,829 parallel questions per language across 29 languages (up to 10 answer options), plus MMLU-ProX-Lite with 658 questions per language'
  dataset_url: https://huggingface.co/datasets/li-lab/MMLU-ProX
  evaluation_setup: Run the full or Lite split with the paper five-shot chain-of-thought prompt in each language. Score exact-match multiple-choice accuracy per language, report the macro average only with the full language table, and name whether the run used Full or Lite and which question-language version.
  version: MMLU-ProX (EMNLP 2025); 29-language full release and Lite subset
leaderboards:
  - name: MMLU-ProX project page (official leaderboard marked coming soon)
    url: https://mmluprox.github.io/
    last_checked: '2026-12-26'
known_issues:
  - The 29 languages cover many families but still omit large parts of the world, and the translation pipeline is mostly LLM-generated with expert review of samples rather than full human translation.
  - The full set is very large, so many teams report the 658-question Lite set; Lite and Full scores are not interchangeable and small subsets are noisier.
  - Multiple-choice accuracy depends on how answer letters are extracted and on tokenizer behavior for non-Latin scripts; pin the harness and prompt format.
  - Translated MMLU-Pro inherits public-question contamination risk, and the official site marks its leaderboard as coming soon, so there is no maintained public leaderboard yet.
recommended_usage:
  - Use MMLU-ProX for a parallel cross-lingual comparison of the same reasoning questions, not for comparing different question sets across languages.
  - Report per-language results and label Full versus Lite and the prompt or harness version.
  - Pair it with Global-MMLU for broad MMLU knowledge and with a language-native benchmark when the target language needs culturally specific evaluation.
last_reviewed: '2026-12-26'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks:
  - mmlu-pro
  - global-mmlu
  - mmlu
  - mmlu-redux
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: li-lab/MMLU-ProX and ProX-Lite dataset cards, project page, GitHub, ACL EMNLP 2025 paper and arXiv:2503.10497. Independent: Benchmark Almanac profile (https://www.benchmarkalmanac.com/benchmarks/mmlu-prox). No hands-on run."
tags:
  - evaluation
  - llm
  - reasoning
  - benchmark
---

## Overview

MMLU-ProX translates MMLU-Pro into 29 languages while keeping the same 11,829 questions in every language. That parallel design lets an evaluator ask whether a model loses reasoning ability when the same item is presented in another language, rather than comparing different exam sets.

## What it Measures (and what it doesn’t)

Measures multilingual multiple-choice knowledge and reasoning with up to ten options per question, and measures cross-lingual consistency because each language version contains the same underlying items.

Does not measure free-form explanation quality, open-ended reasoning, or cultural knowledge specific to each locale. It also does not test languages outside the 29-language set.

## Dataset & Protocol

- **Dataset:** MMLU-ProX: 11,829 parallel questions per language across 29 languages (up to 10 answer options), plus MMLU-ProX-Lite with 658 questions per language
- **Dataset URL:** https://huggingface.co/datasets/li-lab/MMLU-ProX
- **Evaluation setup:** Run the full or Lite split with the paper five-shot chain-of-thought prompt in each language. Score exact-match multiple-choice accuracy per language, report the macro average only with the full language table, and name whether the run used Full or Lite and which question-language version.
- **Version:** MMLU-ProX (EMNLP 2025); 29-language full release and Lite subset

## Metrics

- **accuracy per language** — higher is better — Share of the 11,829 multiple-choice questions answered correctly in each language
- **macro-average accuracy** — higher is better — Unweighted mean across languages; report alongside the per-language table
- **MMLU-ProX-Lite accuracy** — higher is better — Accuracy on the 658-question per-language subset for cheaper runs

## How to Run

```bash
pip install datasets
python -c "from datasets import load_dataset; d = load_dataset('li-lab/MMLU-ProX-Lite'); print(d)"
```

The official GitHub repository links the evaluation scripts and the paper prompt; select the language split explicitly before scoring.

## Known Issues, Leakage & Gaming Risks

- The 29 languages cover many families but still omit large parts of the world, and the translation pipeline is mostly LLM-generated with expert review of samples rather than full human translation.
- The full set is very large, so many teams report the 658-question Lite set; Lite and Full scores are not interchangeable and small subsets are noisier.
- Multiple-choice accuracy depends on how answer letters are extracted and on tokenizer behavior for non-Latin scripts; pin the harness and prompt format.
- Translated MMLU-Pro inherits public-question contamination risk, and the official site marks its leaderboard as coming soon, so there is no maintained public leaderboard yet.

## How to Interpret Scores

- Compare Full with Full and Lite with Lite. The 658-question Lite subset is useful for triage but has more variance and may not preserve subject balance.
- Read the language table; a high macro average can still hide a large drop in low-resource languages or scripts with weak tokenization.
- Check the answer-extraction path for non-Latin scripts and the exact prompt; small formatting changes can move exact-match scores.
- The paper evaluates 36 systems and reports results under a five-shot chain-of-thought setup, so do not compare those numbers with zero-shot or likelihood-scored runs.

## Recommended Usage

- Use MMLU-ProX for a parallel cross-lingual comparison of the same reasoning questions, not for comparing different question sets across languages.
- Report per-language results and label Full versus Lite and the prompt or harness version.
- Pair it with Global-MMLU for broad MMLU knowledge and with a language-native benchmark when the target language needs culturally specific evaluation.

## Related Benchmarks

- [MMLU-Pro](./mmlu-pro.md) — English parent benchmark with the same question set
- [Global-MMLU](./global-mmlu.md) — multilingual MMLU coverage with cultural sensitivity labels
- [MMLU](./mmlu.md) — original four-option English benchmark
- [MMLU-Redux](./mmlu-redux.md) — cleaned English subset for lower-noise comparison

## Relation to the Arsenal

MMLU-ProX is the harder multilingual benchmark beside Global-MMLU in the general-LLM group. Connect it to multilingual tips in content/tips-and-tricks and to evaluation tools in content/tools/evaluation-and-observability.

## Resources

- [Dataset (Hugging Face, Full)](https://huggingface.co/datasets/li-lab/MMLU-ProX)
- [Dataset (Hugging Face, Lite)](https://huggingface.co/datasets/li-lab/MMLU-ProX-Lite)
- [Project page](https://mmluprox.github.io/)
- [GitHub repository](https://github.com/weihao1115/MMLU-ProX)
- [arXiv paper](https://arxiv.org/abs/2503.10497)
