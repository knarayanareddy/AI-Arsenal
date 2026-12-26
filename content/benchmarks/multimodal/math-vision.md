---
id: math-vision
title: "MATH-Vision (MATH-V)"
entry_type: benchmark
category: multimodal
modality: [vision, text, multimodal]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "Competition-style mathematical reasoning grounded in visual contexts, covering 16 mathematical subjects and five difficulty levels with multiple-choice and free-form answers."
metrics:
  - name: "accuracy"
    direction: higher
    notes: "Exact-answer accuracy after the official answer-extraction and equivalence check"
  - name: "subject accuracy"
    direction: higher
    notes: "Breakdown across the 16 mathematical disciplines and 5 difficulty levels"
protocol:
  dataset: "MATH-Vision: 3,040 visual-context math problems from 19 real math competitions, spanning 12 grades, 16 subjects, and 5 difficulty levels; 304-problem testmini split"
  dataset_url: "https://huggingface.co/datasets/MathLLMs/MathVision"
  evaluation_setup: "Zero-shot. Provide the image and problem text; the model returns a multiple-choice letter or a free-form answer. Extract the final answer and check equivalence with the official grader, then report overall, per-subject, and per-difficulty accuracy. Use testmini for fast iteration and the full set for final results."
  version: "NeurIPS 2024 Datasets & Benchmarks release; testmini and full test sets"
leaderboards:
  - name: "MATH-Vision leaderboard"
    url: "https://mathllm.github.io/mathvision/#leaderboard"
    last_checked: "2026-12-26"
  - name: "MATH-Vision paper results"
    url: "https://arxiv.org/abs/2402.14804"
    last_checked: "2026-12-26"
known_issues:
  - "The set mixes multiple-choice and free-form answers; free-form scoring needs LaTeX-aware symbolic equivalence, and strict string matching underestimates accuracy."
  - "The 304-problem testmini split is for fast iteration. Do not compare a testmini score with a full 3,040-problem result."
  - "Competition problems and solutions circulate publicly and may overlap training data; high scores on familiar problem styles are not proof of general math ability."
  - "Sixteen subjects and five difficulty levels have uneven representation, so an overall average can hide weak geometry, combinatorics, or visual diagram reasoning."
recommended_usage:
  - "Use MATH-Vision when evaluating models that must solve math problems from diagrams, plots, or handwritten or printed figures."
  - "Use the official grader and report both multiple-choice and free-form performance where available."
  - "State whether the run used testmini or the full test set, and report the subject and difficulty breakdowns."
  - "Pair with MathVista for broader visual math coverage and with MMMU for college-level multimodal reasoning."
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [mathvista, mmmu, chartqa, mmstar]
enrichment_status: draft
enrichment_notes: "Verified 2026-12-26 against the MATH-V GitHub repository, project page, Hugging Face dataset card, NeurIPS 2024 Datasets & Benchmarks paper, and arXiv:2402.14804. Checked dataset, leaderboard, and code URLs; exact MCQ/free-form counts differed across source snippets so they are not stated; no hands-on run."
tags: [evaluation, multimodal, vision, reasoning, benchmark]
---

## Overview

MATH-Vision (MATH-V) is a benchmark for multimodal mathematical reasoning, published at NeurIPS 2024. It contains 3,040 problems with visual contexts sourced from 19 real mathematics competitions. The problems span 12 grades, 16 mathematical disciplines, and five difficulty levels.

The benchmark was built to move beyond MathVista's coverage limits. It asks models to reason about problems that include diagrams, geometric figures, plots, and other visual information, and it mixes multiple-choice and free-form answer formats. A smaller balanced 304-problem testmini split supports rapid iteration.

## What it Measures (and what it doesn’t)

Measures: mathematical reasoning grounded in images, including geometry, algebra, analysis, combinatorics, and other competition subjects; the ability to parse visual information and carry out multi-step calculation; and the ability to express final answers in the expected format.

Does not measure: pure text math reasoning without visual context, open-ended proof quality, or the ability to explain a solution. It also does not test tool use or code execution for math.

## Dataset & Protocol

- **Dataset:** 3,040 competition math problems with visual contexts, 16 subjects, 5 difficulty levels, and a 304-problem testmini split.
- **Dataset URL:** https://huggingface.co/datasets/MathLLMs/MathVision
- **Evaluation setup:** zero-shot image and text input. Collect the model's final answer, extract it with the official utilities, and grade it with the official equivalence checker. Report overall accuracy and breakdowns by subject and difficulty; state whether you used testmini or the full test set.
- **Version:** NeurIPS 2024 Datasets & Benchmarks release; a separate MathVision-Wild set contains photographic versions of the test problems.

## Metrics

- **accuracy:** higher is better; proportion of problems whose final answer is equivalent to the gold answer.
- **subject accuracy:** higher is better; accuracy for each of the 16 mathematical disciplines.
- **difficulty accuracy:** higher is better; accuracy for each of the five difficulty levels.

## How to Run

The official repository provides the dataset links, generation scripts, and answer-grading code.

```bash
git clone https://github.com/mathllm/MATH-V
cd MATH-V
# Follow the README to download MathLLMs/MathVision and run the official grader on model outputs.
```

## Known Issues, Leakage & Gaming Risks

- **Answer-format variance:** multiple-choice and free-form items need different extraction and grading. Plain string matching penalizes equivalent LaTeX forms; use the official grader.
- **Split mismatch:** testmini is small and balanced for iteration. Comparing testmini to full-test numbers is a common reporting error.
- **Contamination:** competition problems, diagrams, and solutions are public. Models may have seen similar or identical items during training; check outliers and keep a private internal set.
- **Subject imbalance:** some subjects have fewer items. A single overall accuracy can hide a model that fails geometry diagrams or counting problems.

## How to Interpret Scores

- Always state testmini or full test, plus the grader version, when reporting accuracy.
- Read subject and difficulty breakdowns; a model strong on algebra but weak on geometry needs different prompting or tooling.
- Inspect incorrect answers to separate image-reading errors from algebra or arithmetic errors.
- Use confidence intervals or paired comparisons for small differences, especially on testmini.

## Recommended Usage

- Use MATH-Vision for tutoring, scientific assistants, or agents that solve problems from diagrams and figures.
- Use the official grader and report the answer-extraction method.
- Report overall accuracy with subject and difficulty breakdowns, and use testmini only for iteration.
- Pair with [MathVista](./mathvista.md) for broader visual math coverage and [CharXiv](./charxiv.md) for chart reasoning.

## Related Benchmarks

- [MathVista](./mathvista.md) — visual math reasoning across varied contexts
- [MMMU](./mmmu.md) — college-level multimodal reasoning across disciplines
- [CharXiv](./charxiv.md) — scientific chart understanding
- [MMStar](./mmstar.md) — vision-critical multimodal evaluation

## Relation to the Arsenal

MATH-Vision is the competition-math benchmark in the multimodal set. It complements [MathVista](./mathvista.md) by widening subject coverage and difficulty, and it pairs naturally with visual-reasoning work in math-focused agents. Use it to decide whether a model needs stronger vision encoding, better answer extraction, or a calculation tool.

## Resources

- [MATH-Vision project page and leaderboard](https://mathllm.github.io/mathvision/)
- [MATH-V GitHub repository](https://github.com/mathllm/MATH-V)
- [Dataset on Hugging Face](https://huggingface.co/datasets/MathLLMs/MathVision)
- [MATH-Vision paper (arXiv:2402.14804)](https://arxiv.org/abs/2402.14804)
- [NeurIPS 2024 Datasets & Benchmarks paper (PDF)](https://proceedings.neurips.cc/paper_files/paper/2024/file/ad0edc7d5fa1a783f063646968b7315b-Paper-Datasets_and_Benchmarks_Track.pdf)
