---
id: benchsage
name: BenchSage
version_tracked: "arXiv:2612.40707"
artifact_type: framework
category: evaluation
subcategory: evaluation
description: "Four-role agent pipeline that turns a plain-language request into an executable agent benchmark using 269 distilled skills"
github_url: "https://github.com/yixuantt/BenchSage"
license: "Apache-2.0"
primary_language: Python
org_or_maintainer: "Yixuan Tang and Yi Yang"
tags: [evaluation, agents, benchmark, tool-use, reasoning]
maturity: experimental
cost_model: open-source
github_stars: 2
trending_score: 0
last_commit: "2026-12-25"
docs_url: "https://github.com/yixuantt/BenchSage/blob/main/pipeline/README.md"
demo_url: null
paper_url: "https://arxiv.org/abs/2612.40707"
paper_id: null
phase: benchmark-and-eval
domain: [language, reasoning, general-purpose]
relation_to_stack: [build-on-top, deploy-as-is]
health_signals: [actively-maintained, research-origin, experimental]
ecosystem_role:
  - "Benchmark-authoring framework that separates benchmark planning, construction, and execution-based verification into specialised agent roles."
best_for:
  - "You need to build a new executable agent benchmark for a specific domain and want reusable design, construction, and verification skills instead of starting from a blank repository."
  - "You want plan review and task verification performed by agents independent of the builder, with execution checks rather than static question-answer review."
avoid_if:
  - "You need a ready-made leaderboard for comparing existing models; BenchSage is a construction pipeline and skill library, not a fixed benchmark suite."
  - "You cannot provide LLM coding-agent backends and API credentials for the four-role workflow, or your target domain has no test execution environment."
upstream_dependencies: []
downstream_consumers: []
alternatives: [agentcompass, harbor]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Paper arXiv:2612.40707 posted 2026-12-24; repo created 2026-12-23 and pushed 2026-12-25 (2 stars, Apache-2.0). Read README, pipeline docs and license on 2026-12-28; 269 skills from 1,167 benchmarks. No pipeline run."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

BenchSage is a research framework and skill library for turning a plain-language evaluation request into an executable agent benchmark. The repository accompanies the arXiv paper by Yixuan Tang and Yi Yang posted on 2026-12-24. It distils 1,167 existing benchmark papers and repositories across 15 domains into 269 reusable skills, then runs a four-role Planner, Plan Reviewer, Builder, and Verifier pipeline that constructs tasks and checks them through execution.

## Why it's in the Arsenal

Building an agent benchmark by hand requires domain scoping, environment setup, test design, and verification, and the resulting tests are often too easy or misaligned with the intended capability. BenchSage treats benchmark construction itself as an agent workflow. Its separation of planning, review, building, and verification is a useful reference for teams that need a test suite for a new agent product or an internal domain, while its skill library captures patterns from existing benchmarks instead of asking an LLM to invent tests from scratch.

## Architecture

The repository has three main layers. The `skills/` directory contains a root skill, 15 domain packages, shared contracts, and validators; installation through `npx skills add yixuantt/BenchSage@benchsage-skills` keeps relative paths intact so the role skills can reference shared contracts. The `pipeline/` directory implements a four-role state machine with backend adapters for Claude Code, DSH, Antigravity, and OpenCode; `prepare` writes a run directory, `preflight` checks the configuration, and `run` executes the roles. The Plan Reviewer is meant to run independently before construction, and the Verifier executes finished tasks rather than only reading them. The paper reports tests across 14 models and 30 benchmarks, where baseline-generated tasks were frequently too easy to separate models while reliability of rankings was low; BenchSage-built tasks are reported to improve discriminative power, ranking reliability, and implementation validity.

## Ecosystem Position

BenchSage overlaps with [AgentCompass](./agentcompass.md) in treating benchmark construction and evaluation as modular infrastructure, but it sits one step earlier: AgentCompass runs and composes existing benchmark suites, while BenchSage generates new executable tasks from a request. Compared with [Harbor](./harbor.md), which packages tasks into containers and runs agents against them, BenchSage is an authoring pipeline that can produce tasks for an execution harness. It is not a fixed leaderboard and should be paired with a stable runner and a held-out evaluation protocol before scores are compared across teams.

## Getting Started

```bash
# Install the full skill library, not an individual domain sub-skill
npx skills add yixuantt/BenchSage@benchsage-skills

# Run a benchmark-construction request through the four-role pipeline
echo "Build a runnable benchmark for evaluating coding agents on bug fixing in Python libraries." > /tmp/request.txt
python3 -m pipeline prepare --prompt /tmp/request.txt --condition with --config pipeline/config.example.json --run-dir /tmp/benchsage-run
python3 -m pipeline preflight /tmp/benchsage-run
python3 -m pipeline run /tmp/benchsage-run
```

## Key Use Cases

1. **Internal agent evaluation**: translate a product requirement into a small executable benchmark without designing task scaffolding from scratch.
2. **Domain benchmark prototyping**: reuse the 15 domain skill packages to draft tasks for coding, science, or other tool-using agent workflows.
3. **Construction-method research**: compare single-agent benchmark generation with a Planner, Plan Reviewer, Builder, and Verifier pipeline under the paper's conditions.
4. **Skill-library integration**: install the BenchSage skills into a coding-agent environment to guide benchmark design and verification work.

## Strengths

- Separates plan review and execution verification from task construction, which reduces the chance that one agent writes and silently approves its own tests.
- Compresses 1,167 benchmark sources into a reusable 269-skill library across 15 domains.
- Provides concrete backend adapters and a CLI state machine rather than only a prompt collection.
- Paper, code, and a worked scientific-discovery example are released together under Apache-2.0.

## Limitations

- The repository is very new and has a small public star count; its interfaces and skill packages are likely to change as the research code matures.
- Running the pipeline depends on external coding-agent backends and API credentials, and the pipeline itself was not executed during this catalog review.
- Validation in the paper is concentrated on coding and scientific discovery; transfer to other domains remains an empirical question.
- Some task-validity judgments still rely on LLM judges, and the paper is a preprint without independent reproduction at the time of review.

## Relation to the Arsenal

BenchSage sits beside [Harbor](./harbor.md) and [AgentCompass](./agentcompass.md) in the benchmark-and-eval phase. Use Harbor to execute tasks in reproducible containers, use AgentCompass to compose fixed benchmark modules, and consider BenchSage when the missing component is a repeatable way to author new executable tests. Its output should still pass a held-out review before it becomes a leaderboard.

## Resources

- [GitHub repository](https://github.com/yixuantt/BenchSage)
- [Pipeline documentation](https://github.com/yixuantt/BenchSage/blob/main/pipeline/README.md)
- [Paper (arXiv:2612.40707)](https://arxiv.org/abs/2612.40707)
- [Skill domain routes](https://github.com/yixuantt/BenchSage/blob/main/skills/domains/ROUTES.md)
- [Scientific-discovery example](https://github.com/yixuantt/BenchSage/tree/main/examples/scientific-discovery)

---
*Last reviewed: 2026-12-28 by @repo-maintainer — draft; source documents fetched 2026-12-28.*
