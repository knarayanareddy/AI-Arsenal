---
id: "lfbx"
title: "LFBx (Multilingual Lingsoft Fluency Benchmark)"
entry_type: benchmark
category: general-llm
modality:
  - text
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "Whether models identify the more fluent continuation in context, choosing a professional post-edit over the original machine translation and five synthetic distractors in 23 European languages."
metrics:
  - name: "shared-test selection accuracy"
    direction: higher
    notes: "Share of items where the model selects the professional post-edit; random guessing is about 1/7 (14.3%)."
  - name: "pairwise preference win rate (Copeland)"
    direction: higher
    notes: "For instruction-tuned models, wins across all candidate pairs in both A/B orders, aggregated with Copeland's method."
  - name: "broad-test accuracy"
    direction: higher
    notes: "The larger 14,675-item split; the paper's main comparisons focus on the 4,595-item shared test."
protocol:
  dataset: "LFBx shared test set: 4,595 items across 23 European languages from professional post-edits of EU legal summaries; broad test set: 14,675 items. Each item has seven candidates: post-edit, raw MT, and five synthetic distractors."
  dataset_url: "https://huggingface.co/datasets/openeurollm/multilingual-lingsoft-fluency-benchmark"
  evaluation_setup: "For base models, score continuation likelihood for the seven candidates in context (cloze). For instruction-tuned models, run a round-robin pairwise preference task over all candidate pairs in both A/B orders and aggregate wins with Copeland's method. Report shared-test accuracy with confidence intervals and keep random-guess baseline of about 14.3% visible."
  version: "LFBx shared and broad test sets; dataset updated 2026-12-15, paper arXiv:2612.38906 posted 2026-12-23"
leaderboards:
  - name: "LFBx dataset card and reported benchmark splits (no live leaderboard)"
    url: "https://huggingface.co/datasets/openeurollm/multilingual-lingsoft-fluency-benchmark"
    last_checked: "2026-12-28"
known_issues:
  - "Fifteen of the 23 languages extend the manually identified fluency-only post-edits with LLM-generated in-context labels; label provenance differs across languages."
  - "The corpus is EU legal summaries, so fluency in this register may not predict social, conversational, or literary fluency."
  - "The seven candidates differ in edit type and length; the paper includes length baselines, so a model that relies on surface cues can score above chance without deep fluency understanding."
  - "The raw machine translation is itself a strong distractor, and the shared test has 4,595 items; report the split and item count with every score."
recommended_usage:
  - "Report shared-test results for comparability and state whether a length or edit-distance baseline was checked."
  - "Take the 4,595-item shared test as the primary comparison and use the 14,675-item broad test as a secondary generalisation check."
  - "Evaluate base models with cloze continuation scoring and instruction-tuned models with round-robin pairwise preference separately."
  - "Inspect per-language results, especially the 15 extended-coverage languages, before claiming multilingual fluency."
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: []
last_reviewed: "2026-12-28"
enrichment_status: draft
enrichment_notes: "Reviewed 2026-12-28. Official: HF dataset openeurollm/multilingual-lingsoft-fluency-benchmark (updated 2026-12-15), GitHub OpenEuroLLM/oellm-eval, arXiv:2612.38906 (posted 2026-12-23; 4,595 shared / 14,675 broad items, 23 languages). Dataset card and abstract fetched. No run."
tags:
  - llm
  - evaluation
  - benchmark
  - data
---

## Overview

LFBx is a multilingual fluency benchmark built from professional post-edits of machine-translated EU legal summaries. Posted on 2026-12-23, it covers 23 European languages and asks a model to identify the professionally post-edited continuation among the raw machine translation and five synthetic distractors. It separates base-model cloze scoring from instruction-tuned pairwise preference and reports a large gap between English-focused and multilingual models.

## What it Measures (and what it doesn’t)

- **Measures:** the ability to prefer a fluent professional edit over raw machine translation and synthetic perturbations across 23 languages, using cloze and pairwise formats.
- **Does not measure:** factual accuracy, translation fidelity, document-level coherence, instruction following, or conversational fluency; the benchmark isolates local continuation fluency.

## Dataset & Protocol

The shared test set has 4,595 items drawn from six shared EU legal summary documents, with 1,633 items in the eight manually annotated languages and the remainder extended with LLM in-context labels; the broad test has 14,675 items. Each item presents the professional post-edit, the raw MT, and five synthetic distractors (for example local reformulations or redundant insertions). Base models score each candidate as a continuation; instruction-tuned models see all 21 candidate pairs in both orders and are ranked by Copeland win aggregation.

- **Dataset:** LFBx shared test set: 4,595 items across 23 European languages from professional post-edits of EU legal summaries; broad test set: 14,675 items. Each item has seven candidates: post-edit, raw MT, and five synthetic distractors.
- **Dataset URL:** https://huggingface.co/datasets/openeurollm/multilingual-lingsoft-fluency-benchmark
- **Evaluation setup:** For base models, score continuation likelihood for the seven candidates in context (cloze). For instruction-tuned models, run a round-robin pairwise preference task over all candidate pairs in both A/B orders and aggregate wins with Copeland's method. Report shared-test accuracy with confidence intervals and keep random-guess baseline of about 14.3% visible.
- **Version:** LFBx shared and broad test sets; dataset updated 2026-12-15, paper arXiv:2612.38906 posted 2026-12-23

## Metrics

- **shared-test selection accuracy** — higher is better — Share of items where the model selects the professional post-edit; random guessing is about 1/7 (14.3%).
- **pairwise preference win rate (Copeland)** — higher is better — For instruction-tuned models, wins across all candidate pairs in both A/B orders, aggregated with Copeland's method.
- **broad-test accuracy** — higher is better — The larger 14,675-item split; the paper's main comparisons focus on the 4,595-item shared test.

Selection accuracy counts how often the professional post-edit is chosen; random guessing among seven candidates gives about 14.3%. Copeland accuracy aggregates pairwise wins and handles the round-robin preference design. The paper reports 92.5% agreement of native human annotators with post-edits over distractors across nearly 800 pairwise comparisons, which supports the labels but does not make the task solved for models.

## How to Run

Download the released dataset with the Hugging Face client. The dataset card lists the shared and broad files; the companion OpenEuroLLM evaluation toolkit is available for HPC scheduling, but the commands below only fetch the data.

```bash
pip install -U huggingface_hub
hf download openeurollm/multilingual-lingsoft-fluency-benchmark --repo-type dataset --local-dir lfbx
```

Use the paper's cloze and pairwise definitions when writing an evaluation harness, and save per-item candidate scores rather than only the final choice. For an existing OpenEuroLLM evaluation workflow, check the current `oellm-eval` task list before assuming a packaged LFBx task group.

## Known Issues, Leakage & Gaming Risks

- Fifteen of the 23 languages extend the manually identified fluency-only post-edits with LLM-generated in-context labels; label provenance differs across languages.
- The corpus is EU legal summaries, so fluency in this register may not predict social, conversational, or literary fluency.
- The seven candidates differ in edit type and length; the paper includes length baselines, so a model that relies on surface cues can score above chance without deep fluency understanding.
- The raw machine translation is itself a strong distractor, and the shared test has 4,595 items; report the split and item count with every score.

Fluency is easy to turn into a surface-classification shortcut: a longer candidate or a copy of the context can look more fluent. The paper includes length baselines, and teams should check simple heuristics alongside neural models. The mix of eight manually annotated languages and 15 LLM-extended languages also means cross-language comparisons reflect label provenance as well as model skill.

## How to Interpret Scores

- A score near 14% means the model is guessing among seven candidates; report the baseline rather than only raw accuracy.
- Compare cloze and pairwise results only within their own protocol; the two formats rank models differently by design.
- Check whether length or edit-distance baselines explain part of a model's score, especially on the synthetic distractors.
- Read per-language results for the 15 automatically extended languages with extra caution; a strong aggregate can hide weak labels or weak coverage.

## Recommended Usage

- Report shared-test results for comparability and state whether a length or edit-distance baseline was checked.
- Take the 4,595-item shared test as the primary comparison and use the 14,675-item broad test as a secondary generalisation check.
- Evaluate base models with cloze continuation scoring and instruction-tuned models with round-robin pairwise preference separately.
- Inspect per-language results, especially the 15 extended-coverage languages, before claiming multilingual fluency.

Use LFBx to test fluency preference in multilingual generation and translation systems. It is useful when a model must choose or rank candidate edits, not only produce text. Add a domain-specific fluency set for your own register, and inspect failure cases where raw MT beats the professional edit or where a repeated insertion wins.

## Related Benchmarks

Existing multilingual benchmarks such as MMMLU and Global-MMLU measure knowledge and reasoning across languages, while FLORES-family tasks measure translation quality. LFBx targets fine-grained fluency preference with synthetic distractors, making it complementary to both translation and general multilingual evaluations.

## Relation to the Arsenal

LFBx belongs in the multilingual and generation evaluation lane. It connects to the catalog's evaluation-methods guidance on pairwise vs pointwise scoring and to resource notes on low-resource European languages. Use it with a length-baseline check and a domain-specific human evaluation before drawing conclusions about writing quality.

## Resources

- [Hugging Face dataset](https://huggingface.co/datasets/openeurollm/multilingual-lingsoft-fluency-benchmark)
- [Companion evaluation CLI](https://github.com/OpenEuroLLM/oellm-eval)
- [Paper (arXiv:2612.38906)](https://arxiv.org/abs/2612.38906)

---
*Last reviewed: 2026-12-28 by repo-maintainer*
