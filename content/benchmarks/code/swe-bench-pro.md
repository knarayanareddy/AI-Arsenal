---
id: swe-bench-pro
title: "SWE-bench Pro"
entry_type: benchmark
category: code
modality: [text, code]
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "Long-horizon software engineering problems from repositories that are harder and less likely to be in model training data than SWE-bench Verified."
metrics:
  - name: "resolved rate"
    direction: higher
    notes: "Share of tasks whose tests pass after applying the agent's patch"
  - name: "public Hard subset score"
    direction: higher
    notes: "Resolved rate on the 51-task Hard subset of the public v2 split"
protocol:
  dataset: "SWE-bench Pro public split: 642 tasks across 11 repositories in v2; the original release also included held-out and commercial splits"
  dataset_url: "https://github.com/scaleapi/SWE-bench_Pro-os"
  evaluation_setup: "Run an agent against the repository issue in a sandbox, produce a patch, and verify with the task tests. The v2 public protocol locks the agent phase to the model endpoint and disables web tools; the public leaderboard reports resolved rate."
  version: "SWE-bench Pro V2 (September 2026); the original release had 731 public tasks"
leaderboards:
  - name: "SWE-bench Pro V2 public leaderboard"
    url: "https://labs.scale.com/leaderboard/swe_bench_pro_public_v2"
    last_checked: '2026-12-25'
known_issues:
  - "V1 and V2 are not comparable: V2 removed 89 invalid tasks, rewrote 69 instruction-test contradictions, refreshed environments, and locked the protocol"
  - "Only the public split is open; the original held-out and commercial splits are not reproducible by outside teams"
  - "Network locking reduces one leakage path, but model training contamination and shared public code remain risks"
  - "As with all agentic coding benchmarks, the harness and model-tool configuration contribute to the score"
recommended_usage:
  - "Use SWE-bench Pro V2 when SWE-bench Verified is saturated or when you need longer, repository-scale tasks"
  - "Report the exact split (public, public Hard, held-out, or commercial), the V2 protocol, and the agent scaffold"
  - "Pair with SWE-bench Multimodal or SWE-bench Multilingual to test visual and cross-language generalization"
last_reviewed: '2026-12-25'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [swe-bench, swe-bench-multimodal, swe-bench-multilingual, terminal-bench]
enrichment_status: reviewed
enrichment_notes: "Verified against the Scale Labs V2 leaderboard and blog, the SWE-bench_Pro GitHub repository, and Scale's research page on 2026-12-25. No hands-on run; task counts and protocol changes come from the V2 release post."
tags: [evaluation, code-gen, agents, benchmark]
---

## Overview

SWE-bench Pro extends the SWE-bench pattern to longer, harder issues sourced from repositories selected to reduce training-data overlap. Agents receive a real issue and repository, edit code, and are graded by tests.

The V2 release in September 2026 cleaned up the public split: 642 tasks across 11 repositories, 51 of them in a Hard subset, with a network-locked evaluation protocol. The benchmark's commercial and held-out splits are a major part of its design, so the public leaderboard is only one slice of the full evaluation.

## What it Measures (and what it doesn’t)

Measures repository understanding, multi-file editing, and test-passing patch generation on long-horizon issues. It emphasizes harder problems than SWE-bench Verified and includes tasks from business applications, B2B services, and developer tools.

Does not measure visual UI fixes, issue triage cost, or production code quality beyond test outcomes. It also does not remove the influence of the agent scaffold: tool access, context management, and patch strategy all affect the resolved rate.

## Dataset & Protocol

- **Dataset:** public V2 split of 642 tasks across 11 repositories; the original release included 731 public, 858 held-out, and 276 commercial tasks across 41 repositories.
- **Dataset URL:** https://github.com/scaleapi/SWE-bench_Pro-os
- **Evaluation setup:** run the agent on the issue in the task environment, collect a patch, and apply the task tests. V2 disables web tools and reaches only the model endpoint during the agent phase.
- **Version:** V2 (September 2026); do not mix with V1 scores.

## Metrics

- **resolved rate:** share of tasks whose tests pass.
- **public Hard score:** score on the 51-task Hard subset, useful for separating frontier systems near the top.
- **split-specific results:** public, held-out, and commercial rows where available.

## How to Run

The official public tasks, verifier, and harness configuration are in the SWE-bench_Pro-os repository and Hugging Face dataset. Follow the V2 protocol if you want to compare with the public leaderboard.

```bash
git clone https://github.com/scaleapi/SWE-bench_Pro-os
cd SWE-bench_Pro-os
# Follow the repository and V2 protocol documentation for evaluation.
```

## Known Issues, Leakage & Gaming Risks

- V1 results and V2 results should never be merged; the task set and protocol changed.
- The held-out and commercial splits cannot be audited by outsiders and may not have the same difficulty distribution as the public split.
- Locking out web tools helps, but public repositories can still be in pretraining data and solutions can be memorized.
- Long tasks can be expensive, and the leaderboard's cost figures depend on provider pricing snapshots.

## How to Interpret Scores

Read the split and protocol first. A V2 public score is a useful comparison point, but the Hard subset and held-out results say more about frontier capability. Check whether the harness has web access; then compare only V2 runs with the same tool policy and budget.

## Recommended Usage

Use SWE-bench Pro V2 as a step up from SWE-bench Verified for coding-agent evaluation. It is a good companion to Terminal-Bench for command-line work and to BigCodeBench for function-level generation. Keep an internal task slice for regression testing because public benchmarks can leak into training.

## Related Benchmarks

- [SWE-bench](./swe-bench.md) — original repository-level issue benchmark
- [SWE-bench Multimodal](./swe-bench-multimodal.md) — visual JavaScript issues
- [SWE-bench Multilingual](./swe-bench-multilingual.md) — nine-language repository tasks
- [Terminal-Bench](../../projects/benchmarks-and-evals/terminal-bench.md) — terminal agent tasks

## Relation to the Arsenal

SWE-bench Pro is the harder coding-agent benchmark in the catalog. It complements coding-agent projects, patch-validation tips, and guidance on sandboxing and evaluation harness design.

## Resources

- [SWE-bench Pro V2 leaderboard](https://labs.scale.com/leaderboard/swe_bench_pro_public_v2)
- [SWE-bench Pro V2 announcement](https://labs.scale.com/blog/swe-bench-pro-v2)
- [GitHub repository](https://github.com/scaleapi/SWE-bench_Pro-os)
- [Dataset (Hugging Face)](https://huggingface.co/datasets/ScaleAI/SWE-bench_Pro)
- [Research page](https://scale.com/research/swe_bench_pro)
