---
id: cadflow-bench
name: CADFlow
version_tracked: null
artifact_type: framework
category: evaluation
subcategory: evaluation
description: "Multimodal agent benchmark of 130 professional FreeCAD and KiCad assignments graded against 5,173 functional, engineering, and visual criteria"
github_url: "https://github.com/wangyuchi369/CADFlow_Bench"
license: "MIT"
primary_language: Python
org_or_maintainer: "MMLab CUHK / Alibaba Token Foundry"
tags: [evaluation, benchmark, multimodal, vision, reasoning]
maturity: experimental
cost_model: open-source
github_stars: 14
trending_score: 0
last_commit: "2026-12-25"
docs_url: "https://cadflowbench.github.io/"
demo_url: "https://cadflowbench.github.io/"
paper_url: "https://arxiv.org/abs/2612.41332"
paper_id: null
phase: benchmark-and-eval
domain: [multimodal, vision, reasoning]
relation_to_stack: [study-and-reference, deploy-as-is]
health_signals: [actively-maintained, research-origin, experimental]
ecosystem_role:
  - "Professional CAD workflow benchmark that grades editable FreeCAD and KiCad deliverables with native checks and independent visual inspection."
best_for:
  - "You evaluate multimodal computer-use or coding agents on realistic CAD and PCB design workflows that end in editable engineering files."
  - "You need separate functional, engineering-quality, and visual-quality scores instead of a single image-similarity or text-answer metric."
avoid_if:
  - "You need a lightweight question-answering benchmark; CADFlow requires Linux x86-64, Docker, FreeCAD or KiCad containers, and a separate vision judge."
  - "Your agents only work with cloud APIs and cannot run local CAD applications or accept file-based deliverables."
upstream_dependencies: []
downstream_consumers: []
alternatives: [harbor, terminal-bench, swe-bench-pro-os]
integrates_with: [harbor]
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Paper arXiv:2612.41332 and repo created 2026-12-24 (14 stars, MIT); pushed 2026-12-25. Read README, project page and license on 2026-12-28; 130 tasks, 5,173 criteria, FreeCAD/KiCad verifier; no benchmark run."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

CADFlow is a multimodal agent benchmark from MMLab CUHK and Alibaba Token Foundry that evaluates professional CAD and electronics design workflows. The repository and paper were released on 2026-12-24. It contains 130 assignments across five domains, split evenly between 65 English and 65 Chinese briefs, and requires agents to deliver editable FreeCAD or KiCad projects plus requested exports. Native software checks and an independent inspection step grade the result against 5,173 criteria covering functional correctness, engineering quality, and visual quality.

## Why it's in the Arsenal

Text-only and screenshot-only benchmarks do not capture the hard parts of professional design work: maintaining an editable model, satisfying geometric and manufacturing constraints, and producing coherent multi-part assemblies. CADFlow requires the agent to work inside native CAD environments and hand over files that can be reopened, measured, and verified. That makes it a stronger reference for evaluating multimodal computer-use agents on productivity tasks than benchmarks that stop at a generated description or an image.

## Architecture

Each task pairs an engineering brief with heterogeneous inputs such as drawings, specifications, or an existing native project. The agent must produce an editable FreeCAD or KiCad project and the requested evidence views, tables, and exports. The evaluation separates 3,867 functional correctness checks from 638 engineering-quality criteria and 668 visual-quality criteria. Of the functional checks, 340 are fixed checks and the remaining 4,833 criteria across all components are assessed with an independent judge. Components are normalised to 0-100; a critical functional failure or a critical engineering or visual grade below 2 caps the affected component at 60. A confirmed missing or unreadable primary project scores zero, while an unresolved admission or a wholly unassessed component leaves the score null. The example runner uses Harbor 0.23.0 with a Codex agent in a fresh generation container, then runs a separate vision-capable judge. The repository also supports preparing a workspace for a custom harness and judging existing submissions.

## Ecosystem Position

CADFlow overlaps with [Harbor](./harbor.md) and [Terminal-Bench](./terminal-bench.md) on containerised agent execution, and with [SWE-Bench Pro](./swe-bench-pro-os.md) on long-horizon professional deliverables. Its boundary is the output modality and verifier: instead of repository tests or a text rubric, it checks native FreeCAD and KiCad files, measurements, and rendered evidence. Compared with general coding benchmarks, CADFlow is narrower and heavier to run, but it tests spatial reasoning, tool coordination, and design coherence that repository-only suites cannot observe.

## Getting Started

```bash
git clone https://github.com/wangyuchi369/CADFlow_Bench.git CADFlow
cd CADFlow
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -e '.[harbor]' huggingface_hub

# Download and verify the 130 tasks and 5,173 criteria
hf download YuchiWang/CADFlow_Bench --repo-type dataset --local-dir ../CADFlow-Dataset
cadflow verify ../CADFlow-Dataset

# Dry-run one task, then evaluate with a model and vision judge
python examples/evaluate.py --model "$MODEL" --judge-model "$JUDGE" --task-id cf_0001 --output runs/plan --dry-run
```

## Key Use Cases

1. **CAD agent evaluation**: test whether a multimodal agent can interpret engineering briefs and deliver editable FreeCAD or KiCad projects.
2. **Computer-use benchmark design**: reuse the split between native deterministic checks and independent visual inspection when designing evaluations for other design tools.
3. **Bilingual agent testing**: compare performance on the 65 English and 65 Chinese briefs to detect language-dependent tool use or specification parsing.
4. **Submission grading**: judge existing CAD deliverables with the separate inspection path even when generation ran in a different agent harness.

## Strengths

- Grades editable native CAD and PCB files with both software checks and independent visual review, not just rendered-image similarity.
- Separates functional, engineering, and visual quality, with critical-failure caps that prevent a visually polished but non-functional design from scoring well.
- Provides bilingual briefs, a versioned Hugging Face dataset, and an evaluation runner built on Harbor.
- Paper, code, dataset, and project page are published together under MIT for the code.

## Limitations

- Evaluation requires Linux x86-64, Docker, Python 3.12+, FreeCAD or KiCad containers, and a separate vision-capable judge, so setup and per-task cost are substantial.
- The benchmark covers five CAD and PCB domains and 130 assignments; results do not establish general computer-use ability or transfer to other engineering software.
- The independent judge assesses most of the 5,173 criteria, which introduces judge-model bias and adds cost and latency compared with fully deterministic verification.
- The repository is new with a small star count, and the paper-reported results have not been independently reproduced here; missing or unreadable submissions also complicate score aggregation.

## Relation to the Arsenal

CADFlow belongs beside [Harbor](./harbor.md) and [Terminal-Bench](./terminal-bench.md) in the benchmark-and-eval phase. Harbor provides the container runner used by the example evaluator, while Terminal-Bench and [SWE-Bench Pro](./swe-bench-pro-os.md) cover software-engineering deliverables; CADFlow extends that evaluation pattern to native CAD and electronics workflows.

## Resources

- [GitHub repository](https://github.com/wangyuchi369/CADFlow_Bench)
- [Project page](https://cadflowbench.github.io/)
- [Paper (arXiv:2612.41332)](https://arxiv.org/abs/2612.41332)
- [Hugging Face dataset](https://huggingface.co/datasets/YuchiWang/CADFlow_Bench)
- [Scoring protocol](https://github.com/wangyuchi369/CADFlow_Bench/blob/main/docs/scoring.md)

---
*Last reviewed: 2026-12-28 by @repo-maintainer — draft; source documents fetched 2026-12-28.*
