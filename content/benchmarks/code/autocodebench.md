---
id: autocodebench
title: "AutoCodeBench"
entry_type: benchmark
category: code
modality: [code, text]
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "Multilingual code generation across 20 programming languages, with 3,920 balanced problems generated and validated in a multilingual sandbox, plus smaller Lite, Complete and V2 variants."
metrics:
  - name: "pass@1"
    direction: higher
    notes: "Share of problems solved on one attempt; leaderboard reports overall and per-language pass@1"
  - name: "per-language pass@1"
    direction: higher
    notes: "Pass@1 broken out across the 20 programming languages"
protocol:
  dataset: "AutoCodeBench: 3,920 problems across 20 languages; AutoCodeBench-Lite (1,586) and Complete (3-shot) variants; AutoCodeBench-V2 (1,000 refined problems)"
  dataset_url: "https://huggingface.co/datasets/tencent/AutoCodeBenchmark"
  evaluation_setup: "Prompt the model with the problem statement and system prompt that asks for code in a single Markdown code block. Extract the code, execute it in the multilingual sandbox against the task tests and compute pass@1. Report the dataset version, prompt format, sandbox image and whether Lite, full or V2 is used; base-model 3-shot runs use the Complete file and prompt."
  version: "AutoCodeBench-V2 (1,000 problems, released 2025-12-04; V2 dataset file updated 2026-02-17) plus the original full (3,920), Lite (1,586) and Complete variants"
leaderboards:
  - name: "AutoCodeBench leaderboard"
    url: "https://autocodebench.github.io/leaderboard.html"
    last_checked: "2026-12-26"
known_issues:
  - "AutoCodeBench-V2 uses 1,000 refined problems and a separate leaderboard; V1 full/Lite scores and V2 scores are not directly comparable"
  - "Problems and tests are generated automatically with LLM test-input generation and sandbox execution, so test completeness and difficulty filtering are heuristic"
  - "Scores depend on the system prompt, code extraction and sandbox version; the README calls out a specific system prompt and V2 dataset bugfix on 2026-02-17"
  - "The dataset is public and synthetic; newer models may have seen it in training, and language distribution is balanced by construction rather than by real-world usage"
recommended_usage:
  - "Use AutoCodeBench to check multilingual code-generation breadth across 20 languages with a consistent prompt and sandbox"
  - "Report the exact dataset variant, version, prompt, sandbox image and per-language scores; do not mix V1 and V2 leaderboards"
  - "Pair it with McEval for human-authored multilingual text and BigCodeBench or FullStackBench for English practical-programming and full-stack coverage"
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [bigcodebench-eval, mceval, humaneval, livecodebench]
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: autocodebench.github.io, Tencent-Hunyuan/AutoCodeBenchmark, Hugging Face dataset, arXiv:2508.09101 (3,920 problems, 20 languages; Lite 1,586). Independent: Sublime Coding analysis (https://sublimecoding.com/blog/elixir-ai-codes-best) covers the Lite subset and filter limits. No hands-on run."
tags: [evaluation, code-gen, benchmark]
---

## Overview

AutoCodeBench is a multilingual code-generation benchmark from Tencent's Hunyuan team. The original release contains 3,920 problems distributed across 20 programming languages, with an AutoCodeBench-Lite subset of 1,586 problems and a 3-shot Complete file for base models. It was built with AutoCodeGen, an automated pipeline that generates problems in reverse order from sandbox-verified tests and filters them.

The benchmark explicitly targets balanced language coverage and high difficulty. The repository later released AutoCodeBench-V2, 1,000 refined problems, with its own leaderboard and evaluation tutorial; the V2 dataset file was updated on 2026-02-17 to fix bugs.

## What it Measures (and what it doesn’t)

- **Measures:** whether a model can solve practical programming problems in each of 20 languages under a fixed prompt and sandbox, and how evenly that ability is distributed across languages.
- **Does not measure:** repository-level software engineering, test-writing ability, tool use or performance optimisation.
- It does not measure a language's real-world importance by frequency; the 20-language balance is a design choice. Environment, prompt and sandbox are part of the result.

## Dataset & Protocol

- **Dataset:** AutoCodeBench full (3,920 problems, 20 languages), Lite (1,586), Complete (3-shot base-model file) and V2 (1,000 refined problems). Problems include task tests used by the sandbox for execution.
- **Dataset URL:** https://huggingface.co/datasets/tencent/AutoCodeBenchmark
- **Evaluation setup:** generate `model_output.jsonl` from the `question` field using the repository's system prompt, start the multilingual sandbox, execute the outputs with `call_sandbox.py`, then compute pass@1. Report the dataset variant and version, prompt, sandbox image and per-language breakdown.
- **Version:** AutoCodeBench-V2 released 2025-12-04 with 1,000 problems and a V2 leaderboard; the V2 dataset file was updated 2026-02-17. Original full/Lite/Complete releases remain available.

## Metrics

- **pass@1:** higher is better; share of problems whose extracted code passes the sandbox tests on one attempt.
- **per-language pass@1:** higher is better; the same metric broken out across the 20 languages, revealing low-resource language gaps.

## How to Run

The README documents a Docker sandbox and `call_sandbox.py` evaluator. First prepare `model_output.jsonl` with `question` and `output` fields using the specified system prompt, then start the sandbox and run the script.

```bash
docker pull hunyuansandbox/multi-language-sandbox:v1
docker run -d --name sandbox-service -p 8080:8080 --cap-add=NET_ADMIN hunyuansandbox/multi-language-sandbox:v1
python3 call_sandbox.py --input_file model_output.jsonl --output model_output.exec.jsonl --server_ip localhost --server_port 8080 --concurrency 32 --solution_key output
```

## Known Issues, Leakage & Gaming Risks

- V1 and V2 are different task sets with separate leaderboards. A V2 score is not comparable with the original 3,920-problem or Lite scores.
- AutoCodeGen creates tests with LLM-generated inputs and sandbox execution. Automated filtering reduces bad tests but cannot prove that every test covers all edge cases.
- The evaluation is sensitive to the system prompt, code-block extraction, sandbox image and timeout settings. Use the documented prompt and pin the sandbox version.
- The dataset was updated on 2026-02-17 to fix bugs; results from before that update may differ from the current file.
- Synthetic prompts and tests are public and may enter training data, which can inflate scores over time.

## How to Interpret Scores

- State the variant: full, Lite, Complete or V2. Compare only within the same variant and leaderboard.
- Read per-language results. Strong average performance can still hide failures in low-resource languages.
- Check the prompt and sandbox version; code extraction or timeout differences can outweigh small model improvements.
- Treat pass@1 as a sandbox execution score, not as proof that the generated code is secure, efficient or maintainable.

## Recommended Usage

- Use AutoCodeBench to evaluate multilingual code generation across a balanced 20-language suite, especially when choosing models for polyglot coding work.
- Report dataset variant, version, prompt, sandbox image and per-language scores; include the model output format and concurrency settings.
- Pair it with McEval for human-authored multilingual tasks, BigCodeBench for practical Python library use and FullStackBench for full-stack multi-language tasks.

## Related Benchmarks

- [BigCodeBench](./bigcodebench-eval.md) — practical Python tasks that combine multiple library calls
- [McEval](./mceval.md) — human-written multilingual code tasks across 40 languages
- [HumanEval](./humaneval.md) — original Python function-level code-generation benchmark
- [LiveCodeBench](./livecodebench.md) — contamination-aware competitive programming benchmark

## Relation to the Arsenal

AutoCodeBench is the synthetic multilingual member of the code-generation benchmark set. It complements McEval and BigCodeBench and connects to catalog entries for sandbox execution, code models and evaluation harnesses.

## Resources

- [Official site](https://autocodebench.github.io/)
- [Leaderboard](https://autocodebench.github.io/leaderboard.html)
- [GitHub repository](https://github.com/Tencent-Hunyuan/AutoCodeBenchmark)
- [Dataset (Hugging Face)](https://huggingface.co/datasets/tencent/AutoCodeBenchmark)
- [Paper (arXiv:2508.09101)](https://arxiv.org/abs/2508.09101)

---
*Last reviewed: 2026-12-26 by repo-maintainer*
