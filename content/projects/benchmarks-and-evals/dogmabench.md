---
id: dogmabench
name: DogmaBench
version_tracked: "v0.1.0"
artifact_type: framework
category: evaluation
subcategory: evaluation
description: "Execution-grounded benchmark of 46 biomolecular research tasks across DNA, RNA, protein, and cross-modal workflows"
github_url: "https://github.com/SEEK-Bio/DogmaBench"
license: "Apache-2.0"
primary_language: Python
org_or_maintainer: "SEEK-Bio"
tags: [evaluation, benchmark, reasoning, vision, research]
maturity: experimental
cost_model: open-source
github_stars: 33
trending_score: 0
last_commit: "2026-12-25"
docs_url: "https://dogmabench.com/"
demo_url: "https://dogmabench.com/"
paper_url: "https://arxiv.org/abs/2612.40388"
paper_id: null
phase: benchmark-and-eval
domain: [language, reasoning]
relation_to_stack: [study-and-reference, deploy-as-is]
health_signals: [actively-maintained, research-origin]
ecosystem_role:
  - "Domain-specific biomolecular agent benchmark that packages expert tasks, offline verifiers, and Harbor task definitions."
best_for:
  - "You evaluate scientific agents on multi-step biomolecular workflows and need expert-authored tasks with executable, offline verification."
  - "You want to test whether terminal coding ability transfers to DNA, RNA, protein, or cross-modal research tasks under a common Harbor protocol."
avoid_if:
  - "You need a general-purpose science or coding benchmark; DogmaBench has 46 curated tasks focused on the Central Dogma and biomolecular research."
  - "Your environment cannot run Harbor task containers or provide the offline scientific tools required by the verifiers."
upstream_dependencies: []
downstream_consumers: []
alternatives: [terminal-bench, inspect-evals]
integrates_with: [harbor]
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Paper arXiv:2612.40388 and v0.1.0 release posted 2026-12-24; repo created 2026-12-02 and pushed 2026-12-25 (33 stars, Apache-2.0). Read README, tasks guide and license on 2026-12-28; 46 tasks; no Harbor run."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

DogmaBench is an execution-grounded evaluation suite for AI agents working on biomolecular research across the Central Dogma. Release v0.1.0, published with the arXiv paper on 2026-12-24, contains 46 expert-authored tasks: 10 on DNA, 11 on RNA, 12 on protein, and 13 on cross-modal molecular complexes. Each task is packaged as a Harbor container with an offline verifier that checks scientific accuracy and standalone CLI reproducibility.

## Why it's in the Arsenal

General coding and terminal benchmarks do not tell a research team whether an agent can reason about a biological mechanism and produce a reproducible analysis. DogmaBench puts both requirements in one task: the agent must interpret experimental readouts or macromolecular structures and deliver outputs that pass an isolated verifier, including held-out perturbations. The paper's comparison with Terminal-Bench and other scientific suites reports that general terminal coding explains less than half of the variance in biomolecular performance, which is a concrete reason to keep a domain-specific evaluation in the catalog.

## Architecture

DogmaBench extends the Harbor and Terminal-Bench-Science container specification. Each task pairs primary experimental data or structural inputs with an offline verifier; the task directories are grouped by modality under `tasks/DNA`, `tasks/RNA`, `tasks/Protein`, and `tasks/crossmodal`. Evaluation uses Harbor to launch a task and an agent adapter in a container, then runs trajectory auditing and scientific-completion scoring scripts. Across 15 frontier LLM agent configurations, the README reports Pass@1 between 15.2% and 67.4% and mean Scientific Completion between 70.1% and 89.2%, with the gap showing agents often finish intermediate pipeline steps while missing subtle biophysical or statistical checks. The repository also publishes agent trajectories and includes 13 archived tasks for development outside the leaderboard.

## Ecosystem Position

DogmaBench overlaps with [Terminal-Bench](./terminal-bench.md) and [Harbor](./harbor.md): it uses Harbor's task container format and shares the terminal-agent execution model. Its boundary is domain scope and verification; compared with general terminal suites, every task is reviewed by biomolecular domain experts and tested with held-out perturbations. It is also narrower than [Inspect Evals](./inspect-evals.md), which offers a broad library of evaluation tasks across many domains. Use DogmaBench when the agent's scientific reasoning in molecular biology is the object of evaluation, and pair it with a general coding benchmark to separate tool use from domain knowledge.

## Getting Started

```bash
git clone https://github.com/SEEK-Bio/DogmaBench.git
cd DogmaBench
pip install -e ".[dev]"
uv tool install harbor

# Verify a task container and offline grader with the reference oracle
harbor run \
  -p tasks/RNA/glori-singlebase-m6a-stoichiometry-deconfounding \
  -a oracle

# Run one DNA task with another agent and model
harbor run \
  -p tasks/DNA/dna-cyclizability-mechanics-nucleosome-depletion \
  -a <agent-name> \
  -m <model-name>
```

Audit completed trials with `python3 -B -m eval.trajectory_judge` and compute campaign scores with `python3 -B -m eval.scientific_completion`, as documented in `eval/README.md`.

## Key Use Cases

1. **Biomolecular agent evaluation**: measure whether a general coding agent can complete DNA, RNA, protein, or cross-modal research workflows with reproducible outputs.
2. **Scientific verifier development**: reuse the offline-verifier and held-out-perturbation pattern when building internal benchmarks for computational biology agents.
3. **Trajectory auditing**: inspect agent traces to find where an agent completes most pipeline steps yet fails a critical biophysical or statistical check.
4. **Benchmark comparison**: compare general terminal agents against domain-specialised scientific agents on a shared Harbor protocol.

## Strengths

- Tasks are authored and reviewed by domain experts and paired with executable offline verifiers, not only LLM-judged rubrics.
- Built on the Harbor container format, so teams already running Terminal-Bench-style agents can add the suite without a new runner.
- Publishes task metadata, trajectories, and separate Pass@1 and Scientific Completion metrics that expose partial progress.
- Apache-2.0 licensed repository with paper, leaderboard, and Hugging Face dataset links.

## Limitations

- The suite contains only 46 leaderboard tasks, so per-modality scores are based on small samples and have wide uncertainty.
- Domain coverage is limited to Central Dogma biomolecular workflows; results do not establish general scientific reasoning or software-engineering ability.
- Running tasks requires Harbor, container tooling, and domain-specific offline dependencies; unmet container requirements can block evaluation.
- The reported results come from the authors' runs, and the benchmark is new enough that independent reproductions and long-term leaderboard stability are not yet established.

## Relation to the Arsenal

DogmaBench is a domain benchmark beside [Harbor](./harbor.md), which supplies the execution harness, and [Terminal-Bench](./terminal-bench.md), which supplies the general terminal-agent baseline. Read it with [Inspect Evals](./inspect-evals.md) when designing a broader evaluation portfolio, and use it as a reference for building verifier-backed scientific tasks.

## Resources

- [GitHub repository](https://github.com/SEEK-Bio/DogmaBench)
- [Project page and leaderboard](https://dogmabench.com/)
- [Paper (arXiv:2612.40388)](https://arxiv.org/abs/2612.40388)
- [Hugging Face dataset](https://huggingface.co/datasets/SEEK-Bio/DogmaBench)
- [Task guide](https://github.com/SEEK-Bio/DogmaBench/blob/main/tasks/README.md)

---
*Last reviewed: 2026-12-28 by @repo-maintainer — draft; source documents fetched 2026-12-28.*
