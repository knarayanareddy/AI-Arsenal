---
id: "ambiguity-nl2ltl"
title: "Ambiguity in NL-to-LTL"
entry_type: benchmark
category: general-llm
modality:
  - text
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "Whether a model recognises ambiguity when translating English requirements into Linear Temporal Logic, separately from whether it can translate a clear requirement correctly."
metrics:
  - name: "clear-rewrite translation accuracy"
    direction: higher
    notes: "Share of unambiguous control rewrites translated to the Spot-verified gold LTL formula."
  - name: "all-readings coverage"
    direction: higher
    notes: "Share of ambiguous requirements for which the model lists every judge-voted valid reading."
  - name: "clear-control false-ambiguity rate"
    direction: lower
    notes: "Diagnostic for self-consistency flagging difficult but unambiguous controls; lower is better."
protocol:
  dataset: "Ambiguity in NL-to-LTL: 97 ambiguous English requirements with judge-voted readings, 294 clear controls with one gold LTL each, and 878 questions; every ambiguous item has a Spot-verified unambiguous rewrite."
  dataset_url: "https://huggingface.co/datasets/zyni2001/ambiguity-in-nl2ltl"
  evaluation_setup: "Score a run directory with hard_benchmark/benchmark.py. Clear controls are graded against their single gold LTL; ambiguous items are graded on whether the run lists all valid readings and on whether ambiguity is recognised separately from translation difficulty. Report clear-control accuracy, all-readings coverage, and ambiguity-flag diagnostics by difficulty."
  version: "hard_benchmark release (arXiv:2612.36541, posted 2026-12-22)"
leaderboards:
  - name: "Ambiguity in NL-to-LTL repository and benchmark results (no live leaderboard)"
    url: "https://github.com/murpyl/ambiguity-in-nl2tl"
    last_checked: "2026-12-28"
known_issues:
  - "The benchmark is limited to 97 ambiguous English requirements and LTL; ambiguous requirements in other formal languages or natural languages may behave differently."
  - "Valid readings come from judge-voted annotations, so coverage scores inherit the judges' boundaries and may not match every formal-methods expert."
  - "Self-consistency is a misleading detector: in 9,150 sampled translations, it flagged 42.9% of difficult clear requirements and 48.1% of difficult ambiguous ones, while missing 74.7% of easy ambiguous items."
  - "The public items and gold formulas can enter training data; report the evaluation date and do not treat a high score on the 97 items as evidence of general ambiguity handling."
recommended_usage:
  - "Report clear-control accuracy and ambiguous-reading coverage separately so a model cannot hide poor ambiguity recognition behind strong translation accuracy."
  - "Evaluate ambiguity detection against clear-but-hard controls, not only against ambiguous items; otherwise translation difficulty is mistaken for ambiguity detection."
  - "Use the Spot-verified unambiguous rewrite of each ambiguous requirement as a paired control when diagnosing whether a failure is ambiguity or formalisation skill."
  - "Publish the prompt and sampling configuration; coverage of all readings depends strongly on how many samples or listings the model is allowed to produce."
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: []
last_reviewed: "2026-12-28"
enrichment_status: draft
enrichment_notes: "Reviewed 2026-12-28. Official: GitHub murpyl/ambiguity-in-nl2tl, HF dataset zyni2001/ambiguity-in-nl2ltl, arXiv:2612.36541 (posted 2026-12-22; 97 ambiguous items, 294 clear controls, 878 questions). README scoring command and dataset details fetched. No run."
tags:
  - llm
  - reasoning
  - evaluation
  - benchmark
  - structured-output
---

## Overview

Ambiguity in NL-to-LTL isolates a failure that standard translation accuracy hides: a model can produce a valid LTL formula while silently choosing one reading of an ambiguous requirement. Posted on 2026-12-22, the benchmark pairs 97 ambiguous English requirements, each with judge-voted readings and a Spot-verified unambiguous rewrite, against 294 clear controls. It shows that disagreement across sampled translations is a poor ambiguity detector because hard-but-clear requirements also produce diverse outputs.

## What it Measures (and what it doesn’t)

- **Measures:** whether a model identifies the intended ambiguity and lists every valid reading, separately from its ability to translate a clear requirement into the single correct LTL formula.
- **Does not measure:** full formal verification, natural-language requirements in languages other than English, implementation correctness of a verifier, or general code generation; the output is an LTL formula or set of formulas.

## Dataset & Protocol

The repository contains 97 ambiguous items, 294 clear controls, 878 questions, and blind input files under hard_benchmark/blind for translation, enumeration, and trace checks. Each clear control has one gold LTL; ambiguous items have a set of accepted LTL formulas. A scoring script compares a model run directory to the gold data, and the accompanying DATASET_PROCESS.md documents how judges and Spot verification produced the labels.

- **Dataset:** Ambiguity in NL-to-LTL: 97 ambiguous English requirements with judge-voted readings, 294 clear controls with one gold LTL each, and 878 questions; every ambiguous item has a Spot-verified unambiguous rewrite.
- **Dataset URL:** https://huggingface.co/datasets/zyni2001/ambiguity-in-nl2ltl
- **Evaluation setup:** Score a run directory with hard_benchmark/benchmark.py. Clear controls are graded against their single gold LTL; ambiguous items are graded on whether the run lists all valid readings and on whether ambiguity is recognised separately from translation difficulty. Report clear-control accuracy, all-readings coverage, and ambiguity-flag diagnostics by difficulty.
- **Version:** hard_benchmark release (arXiv:2612.36541, posted 2026-12-22)

## Metrics

- **clear-rewrite translation accuracy** — higher is better — Share of unambiguous control rewrites translated to the Spot-verified gold LTL formula.
- **all-readings coverage** — higher is better — Share of ambiguous requirements for which the model lists every judge-voted valid reading.
- **clear-control false-ambiguity rate** — lower is better — Diagnostic for self-consistency flagging difficult but unambiguous controls; lower is better.

Clear-rewrite accuracy is the basic formalisation check: six tested models scored 85.8%–98.6% on the unambiguous rewrites. All-readings coverage is much stricter: no tested model listed every reading of an ambiguous requirement more than 30.3% of the time. The false-ambiguity rate on clear controls is diagnostic: a high value means the model confuses linguistic difficulty with genuine ambiguity.

## How to Run

Clone the repository and score a saved run directory with the benchmark script. The hard_benchmark directory contains items, blind inputs, prompts, and run outputs; the command below is the scoring entry point from the README.

```bash
git clone https://github.com/murpyl/ambiguity-in-nl2tl.git
cd ambiguity-in-nl2tl
PYTHONPATH=. python hard_benchmark/benchmark.py score hard_benchmark/runs/<model>
```

To evaluate a new model, prepare inputs in the blind format and save outputs under hard_benchmark/runs/<model>. Use the prompts in hard_benchmark/batches and the held-out input files as documented in the README; keep the run directory reproducible.

## Known Issues, Leakage & Gaming Risks

- The benchmark is limited to 97 ambiguous English requirements and LTL; ambiguous requirements in other formal languages or natural languages may behave differently.
- Valid readings come from judge-voted annotations, so coverage scores inherit the judges' boundaries and may not match every formal-methods expert.
- Self-consistency is a misleading detector: in 9,150 sampled translations, it flagged 42.9% of difficult clear requirements and 48.1% of difficult ambiguous ones, while missing 74.7% of easy ambiguous items.
- The public items and gold formulas can enter training data; report the evaluation date and do not treat a high score on the 97 items as evidence of general ambiguity handling.

The key design trap is difficulty confounding. If a benchmark asks only whether a model outputs multiple candidates, a weak model on a hard clear requirement looks the same as a model noticing a real ambiguity. This benchmark solves part of that by pairing each ambiguous item with a clear rewrite and by collecting gold readings, but the set is small and judge-voted. Formal-methods teams should inspect individual disagreements rather than relying only on aggregate coverage.

## How to Interpret Scores

- A model with high clear-rewrite accuracy and low all-readings coverage can formalise clear specs but silently narrows ambiguous ones.
- If a run flags many clear controls as ambiguous, the sampler is detecting hardness rather than ambiguity; inspect the false-ambiguity breakdown.
- Compare results only on the same item set and prompt format; changing sampling count from one to many alters coverage mechanically.
- Use the Spot-verified rewrite as a control when a model fails on an ambiguous item: failing both the ambiguous item and its clear rewrite points to formalisation, not ambiguity recognition.

## Recommended Usage

- Report clear-control accuracy and ambiguous-reading coverage separately so a model cannot hide poor ambiguity recognition behind strong translation accuracy.
- Evaluate ambiguity detection against clear-but-hard controls, not only against ambiguous items; otherwise translation difficulty is mistaken for ambiguity detection.
- Use the Spot-verified unambiguous rewrite of each ambiguous requirement as a paired control when diagnosing whether a failure is ambiguity or formalisation skill.
- Publish the prompt and sampling configuration; coverage of all readings depends strongly on how many samples or listings the model is allowed to produce.

Use this benchmark when building requirement-to-spec agents, policy-as-code translators, or verification assistants. The practical output is a gate that asks for clarification when a requirement has multiple valid readings. Pair it with a verifier and a human reviewer on high-stakes specifications; a model that lists all readings is not necessarily choosing the intended one.

## Related Benchmarks

Existing reasoning benchmarks such as BBH and MMLU-Pro test logic and structured reasoning, while this benchmark isolates ambiguity in formal translation. IFBench and ComplexBench test instruction following in natural language; this entry is closer to formal-methods evaluation because it scores LTL formulas and valid-reading sets.

## Relation to the Arsenal

Ambiguity in NL-to-LTL belongs in the structured-output and reasoning evaluation lane. It gives teams a way to test whether an agent asks for clarification instead of guessing on underspecified requirements. Use it with the catalog's guidance on structured outputs and evaluation design, and combine it with a verifier for projects that turn natural-language policies into formal specifications.

## Resources

- [GitHub repository](https://github.com/murpyl/ambiguity-in-nl2tl)
- [Hugging Face dataset](https://huggingface.co/datasets/zyni2001/ambiguity-in-nl2ltl)
- [Paper (arXiv:2612.36541)](https://arxiv.org/abs/2612.36541)

---
*Last reviewed: 2026-12-28 by repo-maintainer*
