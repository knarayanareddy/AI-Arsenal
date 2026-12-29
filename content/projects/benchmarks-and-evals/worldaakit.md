---
id: worldaakit
name: WorldAAKit
version_tracked: null
artifact_type: framework
category: evaluation
subcategory: evaluation
description: "Open evaluation toolkit for world models across visual understanding, generation, interactive response and robotics tracks"
github_url: "https://github.com/MassLab-SII/WorldAAKit"
license: "Apache-2.0"
primary_language: "Python"
org_or_maintainer: "MassLab-SII"
tags: [evaluation, multimodal, vision, benchmark, research]
maturity: beta
cost_model: open-source
github_stars: 920
trending_score: 0
last_commit: "2026-12-28"
docs_url: "https://worldaa.sii.sh.cn/"
demo_url: null
paper_url: "https://arxiv.org/abs/2612.13258"
paper_id: null
phase: benchmark-and-eval
domain: [vision, multimodal, reinforcement-learning]
relation_to_stack: [build-on-top, study-and-reference]
health_signals: [actively-maintained, org-backed, research-origin]
ecosystem_role:
  - "Protocol-driven evaluation harness that matches world-model adapters to benchmark plugins across four tracks"
best_for:
  - "You need one evaluation interface for VLM, video, interactive world-model and robotics-policy checkpoints across WorldAA's four tracks."
  - "You want resumable per-sample runs with saved predictions, scoring evidence and hash-verified provenance on shared or interrupted machines."
avoid_if:
  - "You only need a text-only LLM benchmark; WorldAAKit's adapters and tracks target visual, video, interactive and robotic world models."
  - "You cannot provide the simulator, GPU or third-party benchmark assets required by closed-loop T3/T4 evaluations."
upstream_dependencies: []
downstream_consumers: []
alternatives: [lmms-eval]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: repo README, LICENSE (Apache-2.0), ungh metadata (920 stars, created 2026-12-08, pushed 2026-12-28), and arXiv:2612.13258 linked from the README. Confirmed T1-T4, C1-C8, protocol matching and CPU mock quickstart; no model or benchmark run."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

WorldAAKit is the open-source evaluation toolkit for WorldAA (World Artificial Analysis), a framework for characterizing world-model capabilities across four task categories, eight capability dimensions and five model paradigms. The repository was created on 2026-12-08 and has a technical report at arXiv:2612.13258. It connects model adapters and benchmark plugins through explicit protocols, then records per-sample predictions, scoring evidence and provenance.

## Why it's in the Arsenal

World-model evaluation is split across VLM question sets, video-generation metrics, interactive-environment tests and robotics simulators, each with its own invocation contract. WorldAAKit gives those tracks one interface while letting each benchmark keep its official simulator, evaluator or judge inside its own backend. That matters when a team wants to compare a video model, a VLM and a robot policy without building a separate harness for every pairing or trusting a single aggregate leaderboard.

## Architecture

The only contract shared by models and benchmarks is a protocol: a named specification of inputs, outputs and execution semantics, such as `generation.text_to_video` or `libero.osc_pose`. A model declares the protocols it implements and a benchmark declares those it accepts; matching checks protocol names and required capability flags instead of consulting a pairwise compatibility table. Offline benchmarks call `predict` per sample, while closed-loop evaluations call `rollout` to drive a simulator until episode termination. Benchmarks own their judges and may run inside isolated Python environments. The CLI writes predictions, scores and hash-verified evidence to a run directory, resumes interrupted runs by sample ID, and supports `--skip-score` followed by `--score-from` when generation and scoring run on different machines.

## Ecosystem Position

WorldAAKit overlaps with [LMMs-Eval](./lmms-eval.md) on multimodal benchmark plumbing, but extends the scope to world generation, interactive response and closed-loop robotics through model-benchmark protocol matching. LMMs-Eval focuses on evaluating language models on multimodal tasks; WorldAAKit includes simulators such as LIBERO, RoboTwin 2.0 and RoboDojo, where an action changes future observations. It is not a leaderboard authority or a general agent framework: the WorldAA site publishes the leaderboard, while the kit is the execution and provenance layer behind it.

## Getting Started

The README's CPU quickstart needs Python 3.10 or newer and no GPU:

```bash
git clone https://github.com/MassLab-SII/WorldAAKit.git
cd WorldAAKit
python -m pip install -e .
worldaakit run --model mock --benchmark mock --output-dir outputs/quickstart
```

The mock run checks protocol matching and output writing before any model or dataset is installed. For a real evaluation, serve a local model with `worldaakit serve`, or add a model plugin and a benchmark config from `examples/`; generation and scoring can be split across machines with `--skip-score` and `--score-from`.

## Key Use Cases

1. **Cross-paradigm comparison**: evaluate a VLM, an image-to-video model and a robot policy on compatible T1-T4 tracks with one run-record format.
2. **Resumable research runs**: keep per-sample predictions and provenance so an interrupted GPU job can resume without regenerating valid outputs.
3. **Distributed scoring**: generate samples on one machine and score them later on another with the same run directory.

## Strengths

- Protocol-based matching lets new models and benchmarks integrate independently without editing a central compatibility matrix.
- Benchmarks retain their official simulators, evaluators and judges, and alternative judge routes are marked in metadata instead of silently substituted.
- Per-sample caching, hash-verified evidence and explicit `checkpoint` options make long runs easier to audit and compare.
- The project covers a rare combination of visual understanding, generation, interactive world response and robotics tracks in one Python package.

## Limitations

WorldAAKit is a research evaluation toolkit with a 0.x-style workflow and 920 stars on 2026-12-28; it has not been independently validated in this entry. Closed-loop T3/T4 tracks depend on simulators, benchmark assets, Linux hosts and GPUs, and third-party models, datasets and code keep their own licenses. Protocol matching requires explicit capability flags, and the built-in catalog does not cover every world-model benchmark or model family. Judges supplied by alternative routes can change comparability, so teams must report which judge and protocol variant produced a score.

## Relation to the Arsenal

Use WorldAAKit beside [LMMs-Eval](./lmms-eval.md) when a project spans both language-model benchmarks and world-model or robotics evaluation. Its arXiv report is a useful reference for designing protocol boundaries and provenance records, and its closed-loop tracks connect to the catalog's robotics and multimodal work. Pair it with the catalog's evaluation-strategy guidance when deciding which tracks are meaningful for a given product decision.

## Resources

- [GitHub repository](https://github.com/MassLab-SII/WorldAAKit)
- [WorldAA leaderboard](https://worldaa.sii.sh.cn/)
- [Technical report (arXiv:2612.13258)](https://arxiv.org/abs/2612.13258)
- [Documentation](https://github.com/MassLab-SII/WorldAAKit/tree/main/docs/en)
- [Built-in catalog](https://github.com/MassLab-SII/WorldAAKit/blob/main/docs/en/catalog.md)
- [CPU quickstart](https://github.com/MassLab-SII/WorldAAKit/blob/main/docs/en/quickstart.md)
