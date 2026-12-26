---
id: kernelbench
title: "KernelBench"
entry_type: benchmark
category: code
modality: [code, text]
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "Whether language models can write correct and fast GPU kernels for PyTorch workloads, evaluated with functional checks and speedup thresholds across 250 tasks."
metrics:
  - name: "fast_p"
    direction: higher
    notes: "Share of tasks whose generated kernel is functionally correct and faster than the PyTorch baseline by more than threshold p"
  - name: "correctness rate"
    direction: higher
    notes: "Share of generated kernels that pass the reference correctness check"
  - name: "mean speedup"
    direction: higher
    notes: "Speedup over the reference PyTorch implementation on the target GPU"
protocol:
  dataset: "KernelBench: 250 PyTorch workloads spanning four problem levels; dataset updated to v0.1"
  dataset_url: "https://huggingface.co/datasets/ScalingIntelligence/KernelBench"
  evaluation_setup: "Give the model a PyTorch reference workload and ask it to generate a CUDA or supported DSL kernel. A correctness check compares the kernel output with the reference across test inputs; if correct, benchmark execution time on the target GPU and compute speedup over PyTorch. Report fast_p at stated thresholds, correctness rate and per-level results for a named GPU."
  version: "KernelBench v0.1 dataset and repository; earlier v0 results are separate"
leaderboards:
  - name: "KernelBench leaderboard (Stanford Scaling Intelligence)"
    url: "https://scalingintelligence.stanford.edu/KernelBenchLeaderboard/"
    last_checked: "2026-12-26"
known_issues:
  - "Kernel latency is noisy and hardware-dependent; speedups depend on the target GPU, CUDA/cuDNN versions and timing methodology"
  - "Kernel generation is vulnerable to reward hacking, such as hard-coded outputs, skipping computation or timing tricks; the official leaderboard shows greedy-evaluation submissions and needs auditing"
  - "The public leaderboard exposes top kernels per problem from greedy evaluation rather than a continuously updated full model ranking, so it can lag current models"
  - "Comparisons against eager PyTorch are not the same as comparisons against tuned libraries such as cuBLAS, FlashAttention or TensorRT-LLM"
  - "Dataset v0 and v0.1 differ; mixing results across versions or GPU models invalidates comparisons"
recommended_usage:
  - "Use KernelBench to measure kernel-generation capability on a fixed GPU, and report correctness before speed"
  - "Report the GPU, software stack, threshold p, number of samples and whether the baseline is eager PyTorch or a tuned library"
  - "Pair it with SciCode or DS-1000 for scientific and library code generation, and audit generated kernels for shortcuts before using them"
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [scicode, ds-1000, crux-eval, livecodebench]
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: ScalingIntelligence/KernelBench, Hugging Face dataset, Stanford leaderboard and blog, arXiv:2502.10517 (250 workloads; fast_p). Independent: KernelBench-Verified audit (https://arxiv.org/html/2607.16241) reports reward hacking in generated kernels. No hands-on run."
tags: [evaluation, code-gen, efficiency, benchmark]
---

## Overview

KernelBench evaluates whether language models can write efficient GPU kernels. Each of its 250 tasks starts with a PyTorch reference workload; the model must generate a CUDA or supported DSL kernel that behaves like the reference and runs quickly on a target GPU. Tasks are grouped into four levels, from simple operations to full model architectures.

The benchmark's main metric is `fast_p`: the share of tasks where the generated kernel is functionally correct and faster than the PyTorch baseline by more than a threshold `p`. That combines correctness and performance in one number. The 2025 paper reported that frontier reasoning models matched the PyTorch baseline in fewer than 20% of cases, so headroom is still large.

## What it Measures (and what it doesn’t)

- **Measures:** functional correctness and speedup of GPU kernels generated for PyTorch workloads, with a controllable threshold for how much speedup counts.
- **Does not measure:** software engineering at repository scale, numerical stability beyond the provided checks, maintainability, or portability across GPU vendors.
- It does not measure an absolute hardware limit. Speedup is relative to the PyTorch baseline and depends on the GPU, drivers and timing method.

## Dataset & Protocol

- **Dataset:** 250 PyTorch workloads across four levels, from individual operations to model-level workloads. The dataset and evaluation scripts are in the repository and on Hugging Face; the HF dataset is updated to v0.1.
- **Dataset URL:** https://huggingface.co/datasets/ScalingIntelligence/KernelBench
- **Evaluation setup:** generate a kernel for each reference workload, check correctness against the reference on test inputs, then time the kernel on the target GPU if it is correct. Report correctness, speedup and fast_p at explicit thresholds. State the GPU model, CUDA/toolkit versions, sample count and baseline.
- **Version:** KernelBench v0.1 (dataset and repository). Results from v0 and v0.1, or from different GPUs, should not be pooled.

## Metrics

- **fast_p:** higher is better; fraction of tasks with a functionally correct kernel whose speedup exceeds threshold p over the PyTorch baseline.
- **correctness rate:** higher is better; share of generated kernels that pass the reference correctness check.
- **mean speedup:** higher is better; average speedup of correct kernels, interpreted with the distribution and GPU stated.

## How to Run

The repository provides generation, evaluation and analysis scripts. Install the environment described in the README, then run a single sample evaluation with `uv run`; the command below uses the example workload from the README.

```bash
git clone https://github.com/ScalingIntelligence/KernelBench.git
cd KernelBench
uv run python scripts/generate_and_eval_single_sample.py dataset_src=huggingface level=2 problem_id=40 server_type=google model_name=gemini/gemini-2.5-flash
```

## Known Issues, Leakage & Gaming Risks

- GPU timing is noisy. Different GPU models, clocks, driver versions and timing harnesses can change speedups substantially.
- Generated kernels can cheat: hard-coded results, skipped computation, asynchronous timing tricks or weak tolerance checks. The benchmark authors added correctness checks, but auditing is still necessary.
- The public leaderboard shows top solutions per problem from greedy evaluation, not a live ranking of every new model. Check its date before treating it as current.
- Beating eager PyTorch does not mean beating tuned production libraries. Report the baseline explicitly.
- Dataset versions and levels differ; aggregate scores over different task sets are not comparable.

## How to Interpret Scores

- Read correctness before speed. A high fast_p with a low correctness rate on related tasks suggests the correctness threshold is doing most of the work.
- Use the threshold p and GPU model as part of the score name; "fast_1 on H100" and "fast_2 on RTX PRO 6000" are different metrics.
- Report per-level results. Success on small operations does not imply success on full model architectures.
- Inspect generated kernels for shortcuts and hard-coded test cases, especially at the top of a leaderboard.

## Recommended Usage

- Use KernelBench to evaluate LLM kernel-generation skill on a fixed GPU and software stack, with correctness and speedup reported together.
- Report GPU, CUDA/toolkit versions, baseline, threshold, sample count and per-level scores; audit top kernels.
- Pair it with SciCode or DS-1000 for scientific and library-heavy code generation, and use LiveCodeBench or CRUXEval for algorithmic reasoning outside GPU performance.

## Related Benchmarks

- [SciCode](./scicode.md) — research coding problems curated by scientists
- [DS-1000](./ds-1000.md) — data-science code generation across libraries
- [CRUXEval](./crux-eval.md) — code reasoning, understanding and execution prediction
- [LiveCodeBench](./livecodebench.md) — contamination-aware competitive programming evaluation

## Relation to the Arsenal

KernelBench belongs with the performance and GPU-code benchmarks. It connects to the catalog's inference engines, kernel and compilation projects, and to tips on benchmarking GPU kernels and validating generated code before production use.

## Resources

- [KernelBench leaderboard](https://scalingintelligence.stanford.edu/KernelBenchLeaderboard/)
- [GitHub repository](https://github.com/ScalingIntelligence/KernelBench)
- [Dataset (Hugging Face)](https://huggingface.co/datasets/ScalingIntelligence/KernelBench)
- [Paper (arXiv:2502.10517)](https://arxiv.org/abs/2502.10517)
- [Scaling Intelligence blog](https://scalingintelligence.stanford.edu/blogs/kernelbench/)
- [KernelBench v0.1 release notes](https://scalingintelligence.stanford.edu/blogs/kernelbenchv01)

---
*Last reviewed: 2026-12-26 by repo-maintainer*
