---
id: swe-bench-pro-os
name: SWE-bench Pro
version_tracked: null
artifact_type: dataset
category: evaluation
subcategory: evaluation
description: "Long-horizon software-engineering benchmark with 642 validated V2 tasks across 11 repositories and containerized, locked-protocol grading"
github_url: "https://github.com/scaleapi/SWE-bench_Pro-os"
license: MIT
primary_language: Python
org_or_maintainer: Scale AI
tags: [evaluation, benchmark, code-gen, agents, docker]
maturity: beta
cost_model: open-source
github_stars: 585
github_stars_last_30d: 0
trending_score: 29
last_commit: "2026-11-25"
docs_url: null
demo_url: null
paper_url: null
paper_id: null
phase: benchmark-and-eval
domain: [language, reasoning]
relation_to_stack: [study-and-reference, build-on-top]
health_signals: [actively-maintained, org-backed, research-origin]
ecosystem_role:
  - "The harder, long-horizon successor line to SWE-bench, now shipping a validated 642-task public V2 split in Harbor format with an offline, locked grading protocol."
best_for:
  - "You need a coding-agent benchmark beyond single-repository bug fixes and want long-horizon software-engineering tasks with a hardened evaluation protocol."
  - "You want a public online split and a separate HARD-51 subset for stress-testing agent scaffolds."
  - "You already use Harbor, because the V2 tasks ship as Harbor task directories with verifiers, reference solutions, and container images."
avoid_if:
  - "You want a small, cheap smoke test; the suite runs containerised long tasks and recommends Modal or Docker plus considerable compute."
  - "You need the original v1 numbers; V2 changes tasks and protocol, and the README keeps v1 as a separate config for reproducing older results."
  - "You require a peer-reviewed paper with independent reproduction in this entry; here the code and data are verified, not an independent result audit."
upstream_dependencies: []
downstream_consumers: []
alternatives: [swe-bench-swe-bench, swe-smith, harbor]
integrates_with: [harbor, swe-bench-swe-bench]
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against scaleapi/SWE-bench_Pro-os README, V2 docs and metadata (585 stars; push 2026-11-25). Independent: Epoch AI review https://epoch.ai/benchmarks/swe-bench-pro/review rates it Flawed (30%+ tasks broken); no task run."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

SWE-Bench Pro is Scale AI's benchmark for long-horizon software engineering tasks: an agent receives a codebase and an issue and must produce a patch that resolves it. The repository released a public V2 split on 2026-09-22 with 642 validated tasks across 11 repositories, a HARD-51 subset, and a locked evaluation protocol. V2 tasks ship as self-contained Harbor task directories with a verifier, reference solution, and public container image. The original 731-task v1 pipeline remains available through a separate dataset config.

## Why it's in the Arsenal

SWE-bench established repository-level coding evaluation, but long-horizon tasks, reward hacking, and task ambiguity have become central concerns for 2026 coding agents. SWE-Bench Pro V2 responds with a refreshed, validated public split, an offline agent phase, fresh-sandbox regrading, and a HARD-51 subset. That makes it a relevant benchmark for teams that have already looked at SWE-bench and want a harder, protocol-hardened evaluation. It also connects to the Harbor ecosystem, so the catalog's Harbor entry and this benchmark form a concrete benchmark-and-harness pair.

## Architecture

The V2 release lives under `v2/` in the repository. Each task is a Harbor task directory containing an instruction, environment, verifier, reference solution, and a container image named by instance ID. The public dataset on Hugging Face defaults to V2; the `hard` config selects the 51-task HARD-51 subset, and the `v1` config selects the original 731 tasks. The locked-protocol tooling supports an offline agent phase and re-grades every diff on a pristine image. The README lists a Harbor command that runs the oracle reference patch on V2, while the older v1 pipeline uses Docker images and the `swe_bench_pro_eval.py` script. Evaluation requires Docker and recommends Modal for parallel runs.

## Ecosystem Position

SWE-Bench Pro overlaps with [SWE-bench](./swe-bench-swe-bench.md), which it explicitly builds on, and with [Terminal-Bench](./terminal-bench.md) and [Harbor](./harbor.md) as execution-based coding-agent evaluations. Compared with SWE-bench Verified, it emphasises longer tasks and a refreshed protocol rather than the original repositories and tests. It is an alternative to [SWE-smith](./swe-smith.md), which synthesises training tasks from arbitrary repositories rather than curating a fixed evaluation set. It complements Harbor because the V2 tasks use Harbor's task format, and it complements trace-level evaluators that inspect how an agent worked.

## Getting Started

Load the V2 dataset, then run the bundled tasks through Harbor; the README's V2 oracle command runs against the task directories after you install Harbor (`uv tool install harbor`):

```python
from datasets import load_dataset
v2 = load_dataset("ScaleAI/SWE-bench_Pro", split="test")          # 642 V2 tasks
hard = load_dataset("ScaleAI/SWE-bench_Pro", "hard", split="test")  # HARD-51
```

```bash
harbor run -p v2/tasks -e modal -n 50 -a oracle
```

Use `v1` in `load_dataset` only when reproducing the original 731-task split. Read `v2/README.md` for protocol and container requirements.

## Key Use Cases

1. **Evaluating long-horizon coding agents**: run Claude Code, Codex-style agents, or a custom scaffold against V2 and record the agent, model, and protocol.
2. **HARD-51 stress testing**: use the 51 hardest tasks to expose failures that average resolution rate hides.
3. **Reproducing older results**: switch to the v1 config and v1 pipeline when comparing with pre-V2 published numbers.
4. **Harbor integration**: run the task directories through Harbor and Modal to compare agents under one harness.

## Strengths

- 642 validated V2 tasks across 11 repositories, with a separate HARD-51 subset for targeted stress testing.
- Ships tasks, verifiers, reference solutions, and container images in the Harbor format rather than only a CSV of prompts.
- Locked protocol includes an offline agent phase and fresh-sandbox regrading, reducing several obvious cheating paths.
- The original v1 config and pipeline remain available for reproducing earlier numbers.
- MIT license, Scale AI backing, dataset cards, and a public leaderboard.

## Limitations

- V2 and v1 scores are not comparable; the task set and protocol changed, so published results must state the version.
- The suite is compute-heavy: Docker or Modal, container images, and long agent runs are required, and 50-way Modal runs add cost.
- The README's oracle 642/642 result is a harness sanity check reported by the maintainers, not an independent evaluation of a frontier agent.
- Task validity and reward-hacking resistance are active research problems; a higher score does not prove an agent writes maintainable code.
- SWE-bench Pro covers Python-heavy repository work and does not measure shell administration, greenfield product work, or safety behaviour.

## Relation to the Arsenal

SWE-Bench Pro is the long-horizon coding benchmark beside [SWE-bench](./swe-bench-swe-bench.md), [SWE-smith](./swe-smith.md), and [Terminal-Bench](./terminal-bench.md). Run it with [Harbor](./harbor.md); for agent trajectory evaluation, pair it with [AgentEvals](./agentevals.md).

## Resources

- [GitHub repository](https://github.com/scaleapi/SWE-bench_Pro-os)
- [V2 README](https://github.com/scaleapi/SWE-bench_Pro-os/blob/main/v2/README.md)
- [Hugging Face dataset](https://huggingface.co/datasets/ScaleAI/SWE-bench_Pro)
- [Public leaderboard](https://labs.scale.com/leaderboard/swe_bench_pro_public_v2)
- [SWE-bench Pro results site](https://scaleapi.github.io/SWE-bench_Pro-os/)

---
*Last reviewed: 2026-12-26 by @repo-maintainer — draft; source documents fetched 2026-12-26.*
