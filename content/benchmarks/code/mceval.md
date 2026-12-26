---
id: mceval
title: "McEval"
entry_type: benchmark
category: code
modality: [code, text]
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "Massively multilingual code evaluation: 16,031 human-written samples across 40 programming languages, covering code generation, code explanation and code completion."
metrics:
  - name: "average pass@1"
    direction: higher
    notes: "Macro average of per-language scores on the primary subtask shown on the leaderboard"
  - name: "per-language score"
    direction: higher
    notes: "Pass@1 for generation, or task-specific accuracy for explanation and completion"
protocol:
  dataset: "McEval: 16,031 samples across 40 programming languages; code generation (2,007), code explanation (2,007) and code completion (12,017) across single-line, multi-line, span and light-span splits"
  dataset_url: "https://huggingface.co/datasets/Multilingual-Multimodal-NLP/McEval"
  evaluation_setup: "For code generation, run the generated program against the task's test cases and score pass@1 per language, then average across languages. For code explanation evaluate against reference explanations with the benchmark's metrics; for completion evaluate insertions against the reference. For markup languages the benchmark uses exact match. Record the prompt template and decoding settings."
  version: "McEval dataset and leaderboard (2024; ICLR 2025 paper; arXiv:2406.07436). Leaderboard tabs separate generation, explanation and completion subtasks"
leaderboards:
  - name: "McEval leaderboard"
    url: "https://mceval.github.io/leaderboard.html"
    last_checked: "2026-12-26"
known_issues:
  - "The official leaderboard appears stale: when checked on 2026-12-26 it still listed GPT-4o-240513 and other 2024 models, with no newer model rows"
  - "The benchmark mixes three task types and several completion subtasks; a generation score cannot be compared with explanation or completion results"
  - "Language-level sample counts are small in several of the 40 languages, so a single language score is noisy"
  - "Code generation and completion rely on a sandbox for execution; per-language runtime setup and prompt formatting can change results"
  - "Public, human-written samples may be present in training data, and the benchmark does not provide a rolling contamination filter"
recommended_usage:
  - "Use McEval to measure multilingual breadth across many languages and to spot low-resource language failures, not as a current model leaderboard"
  - "Report task type, prompt template, per-language metrics and the macro average; treat the official board as a 2024-era snapshot unless updated"
  - "Pair it with AutoCodeBench for a balanced synthetic 20-language suite and HumanEval or MBPP for Python function-level baselines"
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [autocodebench, humaneval, mbpp, bigcodebench-eval]
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: mceval.github.io and leaderboard, McEval/McEval, Hugging Face dataset, arXiv:2406.07436 (40 languages, 16,031 samples). Independent: Benchmark Almanac record (https://www.benchmarkalmanac.com/benchmarks/mceval) confirms size and reported scores. No hands-on run."
tags: [evaluation, code-gen, benchmark]
---

## Overview

McEval is a multilingual code benchmark covering 40 programming languages and 16,031 human-written samples. It evaluates three capabilities: code generation (2,007 samples), code explanation (2,007 samples) and code completion (12,017 samples across single-line, multi-line, span and light-span splits). The collection was annotated by human contributors following a structured protocol rather than translated from Python tasks.

The benchmark's value is breadth. Many code models are tuned heavily on Python and perform unevenly in languages such as Lisp, AWK, Fortran or COBOL. McEval exposes those gaps and includes a separate McEval-Instruct corpus for training. Its leaderboard reports an average score and per-language columns across the task tabs.

## What it Measures (and what it doesn’t)

- **Measures:** code generation, explanation and completion ability across 40 programming languages, including low-resource ones.
- **Does not measure:** repository-level software engineering, tool use, runtime efficiency or code-review quality.
- It does not measure current model rankings reliably: the public leaderboard has not kept pace with model releases and still shows 2024-era entries when checked in December 2026.

## Dataset & Protocol

- **Dataset:** 16,031 samples across 40 languages: generation 2,007, explanation 2,007 and completion 12,017 (single-line 2,998, multi-line 2,998, span 4,014, span-light 2,007). The evaluation dataset is on Hugging Face; McEval-Instruct is a separate training corpus.
- **Dataset URL:** https://huggingface.co/datasets/Multilingual-Multimodal-NLP/McEval
- **Evaluation setup:** for generation, run generated code with the provided tests and compute pass@1 per language. For explanation and completion, use the benchmark's task-specific evaluators; markup languages use exact match. Report the current subtask, macro average and per-language scores, with prompt and decoding settings.
- **Version:** McEval (2024; ICLR 2025 paper; arXiv:2406.07436). The leaderboard has tabs for generation, explanation and four completion subtasks; the visible entries when checked on 2026-12-26 are from 2024-era models.

## Metrics

- **average pass@1:** higher is better; the leaderboard's macro average across languages for the selected subtask.
- **per-language score:** higher is better; pass@1 for generation or task-specific accuracy for explanation and completion.

## How to Run

The repository ships a Docker image with the sandbox environment and scripts for vLLM generation and evaluation. Pull the image, start a container, then run the example inference and evaluation scripts inside it.

```bash
docker pull multilingualnlp/mceval
docker run -it -d --restart=always --name mceval_dev --workdir / multilingualnlp/mceval /bin/bash
docker attach mceval_dev
# Inside the container:
bash scripts/run_generation_vllm.sh
```

## Known Issues, Leakage & Gaming Risks

- The official leaderboard is stale. As of 2026-12-26 the visible ranking lists GPT-4o-240513 and other 2024 models, so it should not be used to compare 2025–2026 systems.
- McEval reports generation, explanation and completion on separate tabs. Combining them into one score or comparing across tabs is invalid.
- Several languages have small test sets. Per-language scores can swing on a few samples, and the macro average gives each language equal weight.
- Execution-based scoring depends on a working per-language sandbox; the Docker image and environment version matter.
- The dataset is public and human-written; newer models may have seen examples during pretraining.

## How to Interpret Scores

- Read per-language scores and the macro average together. Strong Python-family results can mask failures in low-resource languages.
- State the subtask and prompt format. Generation, explanation and completion are different abilities.
- Do not treat the official leaderboard as a live ranking; use it as a historical reference and label the date.
- Inspect low-language outliers for tokenisation, syntax or runtime-support problems rather than assuming a general model weakness.

## Recommended Usage

- Use McEval to assess multilingual breadth and low-resource language performance, not to rank 2026 models against each other through the stale board.
- Report subtask, prompt, decoding settings, sandbox version and per-language scores; run your own comparison if you need current models.
- Pair it with AutoCodeBench for a balanced synthetic 20-language suite and HumanEval or BigCodeBench for Python-focused evaluation.

## Related Benchmarks

- [AutoCodeBench](./autocodebench.md) — balanced 20-language synthetic code-generation benchmark
- [HumanEval](./humaneval.md) — original Python function-level code-generation benchmark
- [MBPP](./mbpp.md) — short Python programming problems
- [BigCodeBench](./bigcodebench-eval.md) — practical Python tasks combining multiple library calls

## Relation to the Arsenal

McEval belongs with the multilingual code benchmarks. It complements AutoCodeBench and connects to catalog entries for code models, multilingual evaluation and sandboxed execution.

## Resources

- [Official site](https://mceval.github.io/)
- [Leaderboard](https://mceval.github.io/leaderboard.html)
- [GitHub repository](https://github.com/McEval/McEval)
- [Dataset (Hugging Face)](https://huggingface.co/datasets/Multilingual-Multimodal-NLP/McEval)
- [McEval-Instruct (Hugging Face)](https://huggingface.co/datasets/Multilingual-Multimodal-NLP/McEval-Instruct)
- [Paper (arXiv:2406.07436)](https://arxiv.org/abs/2406.07436)

---
*Last reviewed: 2026-12-26 by repo-maintainer*
