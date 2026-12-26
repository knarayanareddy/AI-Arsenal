---
id: swe-bench-multilingual
title: "SWE-bench Multilingual"
entry_type: benchmark
category: code
modality: [text, code]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "Repository-level issue resolution across nine programming languages, testing whether coding agents generalize beyond Python."
metrics:
  - name: "resolved rate"
    direction: higher
    notes: "Share of tasks whose tests pass after the agent's patch"
  - name: "per-language resolved rate"
    direction: higher
    notes: "Language breakdown is essential because the suite covers nine languages across 42 repositories"
protocol:
  dataset: "SWE-bench Multilingual: 300 curated tasks from 42 repositories across nine languages: C, C++, Go, Java, JavaScript, TypeScript, PHP, Ruby, and Rust"
  dataset_url: "https://huggingface.co/datasets/SWE-bench/SWE-bench_Multilingual"
  evaluation_setup: "Run the agent on a real repository issue in the task environment, apply its patch, and run the task's tests. Report resolved rate by language and overall."
  version: "SWE-bench Multilingual release"
leaderboards:
  - name: "SWE-bench Multilingual leaderboard"
    url: "https://www.swebench.com/multilingual.html"
    last_checked: '2026-12-25'
known_issues:
  - "With 300 tasks across nine languages, some per-language slices are small; language-level noise can be large"
  - "Build tools, dependency installation, and test runners differ by language, so environment setup contributes to failures"
  - "The task suite is derived from public GitHub pull requests, which creates normal contamination risk"
  - "It uses the SWE-bench issue-resolution format, so scaffold and patch-application differences still affect results"
recommended_usage:
  - "Use SWE-bench Multilingual when your coding agent must work outside Python or across several languages"
  - "Report per-language resolved rates and the toolchain versions used in each environment"
  - "Keep the task split and harness constant when comparing agents; do not compare a multi-language score with a Python-only SWE-bench score"
last_reviewed: '2026-12-25'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [swe-bench, swe-bench-pro, swe-bench-multimodal, ds-1000]
enrichment_status: reviewed
enrichment_notes: "Verified against https://www.swebench.com/multilingual.html and the SWE-bench Multilingual dataset card on 2026-12-25. No hands-on run; task count, repository count, and language list come from the official page."
tags: [evaluation, code-gen, agents, benchmark]
---

## Overview

SWE-bench Multilingual applies the SWE-bench issue-resolution setup to nine programming languages and 42 repositories. It contains 300 curated tasks pulled from real GitHub issues and pull requests, each graded by applying a patch and running tests.

The benchmark answers a practical question for coding-agent teams: after tuning on Python repositories, does the agent still work in Go, Rust, Java, C++, JavaScript, TypeScript, PHP, or Ruby? It is most useful as a cross-language generalization check rather than a fine-grained language ranking.

## What it Measures (and what it doesn’t)

Measures repository comprehension, multi-file edits, and test-passing patch generation in non-Python codebases. The per-language breakdown shows whether an agent's tooling and reasoning transfer across language ecosystems.

Does not measure code review quality, long-horizon design, or language-specific performance at expert depth. It also does not standardize every language's build system, so environment fragility is part of the result.

## Dataset & Protocol

- **Dataset:** 300 curated issue-resolution tasks from 42 repositories in nine languages.
- **Dataset URL:** https://huggingface.co/datasets/SWE-bench/SWE-bench_Multilingual
- **Evaluation setup:** run the agent on the issue with repository access, apply its patch, and execute the tests. Report overall and per-language resolved rates.
- **Version:** current SWE-bench Multilingual split; use the leaderboard page for the exact protocol.

## Metrics

- **resolved rate:** overall share of tasks solved.
- **per-language resolved rate:** C, C++, Go, Java, JavaScript, TypeScript, PHP, Ruby, and Rust.

## How to Run

Use the SWE-bench repository harness with the multilingual dataset. Expect to install several language toolchains or use the provided container images.

```bash
git clone https://github.com/SWE-bench/SWE-bench
cd SWE-bench
# Load SWE-bench_Multilingual and follow the multilingual leaderboard instructions.
```

## Known Issues, Leakage & Gaming Risks

- Small per-language subsets make rankings within a single language unstable.
- Some failures come from missing dependencies, compilers, or package managers rather than model reasoning; log environment errors separately.
- Public pull requests are the source material, so training contamination is possible.
- The 300-task total is small compared with SWE-bench, so confidence intervals are wider.

## How to Interpret Scores

Look at the language table before the overall number. A strong overall score driven by one or two languages may hide poor performance in the language you actually use. Compare agents on the same language subset and note the exact toolchain images. Treat small differences in a language slice as inconclusive.

## Recommended Usage

Use SWE-bench Multilingual to decide whether a coding agent is ready for a polyglot repository. It complements SWE-bench Pro for difficulty and SWE-bench Multimodal for visual tasks. For repository-specific evaluation, build a small internal set in your own language and codebase.

## Related Benchmarks

- [SWE-bench](./swe-bench.md) — original Python-focused repository issues
- [SWE-bench Pro](./swe-bench-pro.md) — harder repository-scale tasks
- [SWE-bench Multimodal](./swe-bench-multimodal.md) — visual JavaScript/TypeScript issues
- [DS-1000](./ds-1000.md) — data-science code generation

## Relation to the Arsenal

SWE-bench Multilingual is the cross-language coding-agent benchmark in the catalog. It complements language-agnostic coding agents, containerized test environments, and tips about pinning toolchains.

## Resources

- [SWE-bench Multilingual leaderboard page](https://www.swebench.com/multilingual.html)
- [Dataset (Hugging Face)](https://huggingface.co/datasets/SWE-bench/SWE-bench_Multilingual)
- [SWE-bench repository](https://github.com/SWE-bench/SWE-bench)
- [SWE-bench datasets guide](https://swebench.com/SWE-bench/guides/datasets)
