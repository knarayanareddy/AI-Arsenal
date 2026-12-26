---
id: mme
title: "MME"
entry_type: benchmark
category: multimodal
modality: [vision, text, multimodal]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "MLLM perception and cognition across 14 subtasks using manually written yes/no question pairs, scored as per-question accuracy and accuracy+ (both paired questions correct)."
metrics:
  - name: "accuracy (acc)"
    direction: higher
    notes: "Per-question correctness; subtask score has a maximum of 100"
  - name: "accuracy+ (acc+)"
    direction: higher
    notes: "Credits an image only when both of its paired questions are correct; subtask maximum 100"
  - name: "subtask score"
    direction: higher
    notes: "acc + acc+; 200 points per subtask, 2,000 perception and 800 cognition"
protocol:
  dataset: "MME: 14 subtasks (10 perception, 4 cognition), each image paired with one yes and one no question"
  dataset_url: "https://github.com/BradyFU/Awesome-Multimodal-Large-Language-Models/tree/Evaluation"
  evaluation_setup: "Zero-shot. Feed the image and a question ending in 'Please answer yes or no'. Parse the first yes/no answer. Report perception subtasks separately from cognition subtasks and report both acc and acc+; prompt wording must stay fixed."
  version: "arXiv:2306.13394 (2023); NeurIPS 2025 Datasets & Benchmarks release"
leaderboards:
  - name: "MME project page and leaderboard"
    url: "https://mme-benchmark.github.io/home_page.html"
    last_checked: "2026-12-26"
  - name: "MME paper results"
    url: "https://arxiv.org/abs/2306.13394"
    last_checked: "2026-12-26"
known_issues:
  - "Yes/no scoring rewards guessing: perception and cognition subtasks need paired acc+ reporting to expose answer bias and instruction-following failures."
  - "Parsing the first yes/no token makes scores sensitive to answer prefixes, capitalization, and refusals; use the official parser and keep prompts fixed."
  - "Many 14-subtask scores are saturated for current MLLMs, so MME is now a sanity check rather than a fine-grained ranking; use MME-RealWorld or MMT-Bench for harder perception."
  - "The official leaderboard updates slowly; papers often report self-run numbers with different prompts and no shared harness configuration."
recommended_usage:
  - "Use MME as a quick, cheap check that a vision-language model follows basic perception and cognition instructions."
  - "Always report the perception subtotal, cognition subtotal, and acc alongside acc+ rather than one aggregate number."
  - "Pair MME with MME-RealWorld for high-resolution perception and with MMMU or MATH-Vision for expert reasoning."
  - "Do not use small MME score gaps to claim one model is better; require the same prompt template and parser."
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [mmmu, mmmu-pro, mmbench, chartqa]
enrichment_status: reviewed
enrichment_notes: "Verified 2026-12-26 against the MME project page, arXiv:2306.13394, NeurIPS 2025 paper, and the official Evaluation repository. Dataset access and eval scripts were checked; no hands-on run. Independent: Benchmark Almanac profile (https://www.benchmarkalmanac.com/benchmarks/mme)."
tags: [evaluation, multimodal, vision, benchmark]
---

## Overview

MME is a compact multimodal evaluation benchmark with 14 subtasks: ten perception tasks and four cognition tasks. Each image has two manually written questions, one with a "yes" answer and one with a "no" answer, so the benchmark needs no task-specific answer parser. It became a standard quick check for multimodal large language models (MLLMs) because the protocol is simple and comparable across models.

## What it Measures (and what it doesn’t)

Measures: basic visual perception (existence, count, position, color, posters, celebrities, scenes, landmarks, artwork, OCR) and four cognition areas (commonsense reasoning, numerical calculation, text translation, code reasoning), plus instruction following on a yes/no format.

Does not measure: open-ended description quality, high-resolution real-world perception, document parsing, video understanding, or tool use. MME also does not measure calibration beyond what paired yes/no questions reveal.

## Dataset & Protocol

- **Dataset:** 14 subtasks; every image is paired with one yes answer and one no answer, with manually designed instructions.
- **Dataset URL:** https://github.com/BradyFU/Awesome-Multimodal-Large-Language-Models/tree/Evaluation
- **Evaluation setup:** zero-shot; ask each question with the fixed "Please answer yes or no" suffix; parse the first yes/no answer. Score per-question accuracy and accuracy+ (both questions on an image correct), then sum to subtask scores.
- **Version:** arXiv:2306.13394 (2023); published in the NeurIPS 2025 Datasets & Benchmarks track.

## Metrics

- **accuracy (acc):** higher is better; percentage of correctly answered yes/no questions.
- **accuracy+ (acc+):** higher is better; credits an image only when the model answers both paired questions correctly, which exposes always-yes or always-no behavior.
- **subtask score:** acc + acc+, with a maximum of 200 per subtask; perception totals 2,000 and cognition totals 800.

## How to Run

The official repository hosts the data request instructions and evaluation scripts under its Evaluation tree.

```bash
git clone https://github.com/BradyFU/Awesome-Multimodal-Large-Language-Models
cd Awesome-Multimodal-Large-Language-Models
# Use the Evaluation directory's data and scoring scripts, and keep the official yes/no prompt.
```

## Known Issues, Leakage & Gaming Risks

- **Guessing and answer bias:** with only yes/no answers, a model can score near 50% on single-question accuracy. The paired acc+ metric and per-category breakdown are needed to see whether the model reads the image.
- **Parser sensitivity:** first-token matching, extra explanations, or refusals change scores. Reusing the official prompt and parser is necessary for comparison.
- **Saturation:** current MLLMs score high on many subtasks, so the benchmark has limited headroom. It is a basic capability check, not a frontier signal.
- **Prompt and leaderboard drift:** self-reported scores often use different prompt templates, image resizing, or decoding settings, and the official leaderboard updates slowly.

## How to Interpret Scores

- Compare only runs using the same prompt suffix, decoding settings, and answer parser; report acc and acc+ together.
- Read the ten perception subtasks and four cognition subtasks separately. A strong aggregate can hide OCR or counting failures.
- Treat a score near the random baseline on a paired subtask as an instruction-following failure, not just a perception failure.
- For current model comparisons, pair MME with a harder benchmark such as MME-RealWorld; do not infer overall MLLM quality from MME alone.

## Recommended Usage

- Use MME as a cheap smoke test before running expensive multimodal evaluations.
- Report perception and cognition subtotals plus the acc+ breakdown by subtask.
- Keep prompts fixed and pin the official parser; inspect raw responses when a score moves unexpectedly.
- Combine MME with MME-RealWorld, MMMU, or MATH-Vision when the decision depends on real-world or expert multimodal ability.

## Related Benchmarks

- [MMMU](./mmmu.md) — college-level multimodal reasoning with a much harder question set
- [MMMU-Pro](./mmmu-pro.md) — vision-required variant that filters text-only shortcuts
- [MMBench](./mmbench.md) — broader multiple-choice multimodal capability evaluation
- [ChartQA](./chartqa.md) — chart reading and numerical reasoning beyond MME's OCR subtask

## Relation to the Arsenal

MME is the lightweight sanity check in the multimodal benchmark set. It fits beside MMBench for broad multiple-choice coverage and below MMMU, MME-RealWorld, and MATH-Vision when you need evidence of advanced multimodal reasoning. Use it with evaluation-methods entries when calibrating a harness before trusting larger benchmarks.

## Resources

- [MME project page and leaderboard](https://mme-benchmark.github.io/home_page.html)
- [MME paper (arXiv:2306.13394)](https://arxiv.org/abs/2306.13394)
- [Official data and evaluation repository](https://github.com/BradyFU/Awesome-Multimodal-Large-Language-Models/tree/Evaluation)
- [NeurIPS 2025 Datasets & Benchmarks paper](https://proceedings.neurips.cc/paper_files/paper/2025/file/d79a27cf2772fe00be7f341efc0eb517-Paper-Datasets_and_Benchmarks_Track.pdf)
