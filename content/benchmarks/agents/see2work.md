---
id: "see2work"
title: "See2Work"
entry_type: benchmark
category: agents
modality:
  - vision
  - text
  - multimodal
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "Whether visual working agents can reconcile images and videos, carry professional judgments across stages, and deliver usable work products across 120 tasks in nine occupational domains and 24 scenarios."
metrics:
  - name: "rubric-item pass rate"
    direction: higher
    notes: "Share of task rubric items passed; the paper reports 68.9% for the highest-scoring tested configuration."
  - name: "full requirements met"
    direction: higher
    notes: "Share of tasks where every requirement is met; the highest configuration met all requirements on 14 of 120 tasks."
  - name: "artifact validity checks"
    direction: higher
    notes: "Whether the deliverable opens, parses, and satisfies structural checks before content grading."
protocol:
  dataset: "See2Work: 120 visual working tasks across nine occupational domains and 24 scenarios, each with visual source materials, a deliverable format, and grading rubrics."
  dataset_url: "https://huggingface.co/datasets/CostaliyA/See2Work"
  evaluation_setup: "Give the agent the task workspace and visual materials. Score the final artifacts with validity checks, content-rubric assessment, and dual-agent verification of functional requirements. Report the rubric-item pass rate and the stricter full-task completion rate, and pin the evaluator or judge configuration."
  version: "See2Work release described in arXiv:2612.39200 (posted 2026-12-23)"
leaderboards:
  - name: "See2Work leaderboard"
    url: "https://see2work.github.io/#leaderboard"
    last_checked: "2026-12-28"
known_issues:
  - "Evaluation combines rubric grading with dual-agent verification, so changes in verifier model, prompt, or rubric version can move scores without a change to the agent."
  - "Deliverables span 3D scenes, interactive prototypes, videos, and other artifacts; validity checks and file-format handling can fail before content quality is judged."
  - "The benchmark has 120 tasks in nine occupational domains; it is not a representative sample of all knowledge work, and public tasks may enter future training data."
  - "The repository notes that each task includes a production skill tailored to its workflow, so a strong score may depend on that scaffold, not only the underlying model."
recommended_usage:
  - "Report both rubric-item pass rate and full-task completion; a high rubric average with few fully completed tasks indicates partial output."
  - "Inspect failed validity checks first, because an unreadable or broken artifact should not be scored as a content-quality failure."
  - "Keep the evaluator and verifier versions fixed across compared runs, and review a sample of dual-agent judgments for false passes."
  - "Use the provided production skills deliberately and document whether each run used them, so scaffold effects are visible."
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: []
last_reviewed: "2026-12-28"
enrichment_status: draft
enrichment_notes: "Reviewed 2026-12-28. Official: see2work.github.io, GitHub CostaliyA/See2Work, HF dataset CostaliyA/See2Work, arXiv:2612.39200 (posted 2026-12-23; 120 tasks, 9 domains, 24 scenarios). README commands and results fetched. No hands-on run."
tags:
  - agents
  - multimodal
  - vision
  - evaluation
  - benchmark
---

## Overview

See2Work is a benchmark for agents that must turn visual source materials into finished professional work. Posted on 2026-12-23, it contains 120 tasks across nine occupational domains and 24 scenarios, with deliverables ranging from editable 3D scenes and interactive prototypes to videos. The tasks are built from occupational demands and evidence maps, and evaluation focuses on the final artifacts rather than a single answer string.

## What it Measures (and what it doesn’t)

- **Measures:** whether a visual working agent can assemble evidence from images and videos, make stage-by-stage decisions, and produce a deliverable that passes validity, content, and functional checks.
- **Does not measure:** speed of execution, cost of tool use, subjective aesthetics, or open-ended collaboration with a human manager; the benchmark grades artifacts against predefined rubrics and evidence maps.

## Dataset & Protocol

Each of the 120 tasks has a realistic workspace, a public query, an evidence map, a production skill, and grading criteria. The construction pipeline starts from occupational demands and includes human review of evidence, assignments, and assessment criteria. Final artifacts are checked in three layers: validity checks, content assessment, and dual-agent verification of functional requirements. The repository supplies the evaluator and a Harbor path for running tasks.

- **Dataset:** See2Work: 120 visual working tasks across nine occupational domains and 24 scenarios, each with visual source materials, a deliverable format, and grading rubrics.
- **Dataset URL:** https://huggingface.co/datasets/CostaliyA/See2Work
- **Evaluation setup:** Give the agent the task workspace and visual materials. Score the final artifacts with validity checks, content-rubric assessment, and dual-agent verification of functional requirements. Report the rubric-item pass rate and the stricter full-task completion rate, and pin the evaluator or judge configuration.
- **Version:** See2Work release described in arXiv:2612.39200 (posted 2026-12-23)

## Metrics

- **rubric-item pass rate** — higher is better — Share of task rubric items passed; the paper reports 68.9% for the highest-scoring tested configuration.
- **full requirements met** — higher is better — Share of tasks where every requirement is met; the highest configuration met all requirements on 14 of 120 tasks.
- **artifact validity checks** — higher is better — Whether the deliverable opens, parses, and satisfies structural checks before content grading.

Rubric-item pass rate gives partial credit across criteria. Full requirements met is stricter and counts tasks where every criterion passes. Validity checks are a gate: a broken file should fail before content grading. The paper reports 68.9% rubric-item pass rate for Opus-5.5 with Claude Code, and all requirements met on only 14 of 120 tasks, showing how far partial credit can diverge from finished work.

## How to Run

Clone the repository, install the evaluation dependencies in a Python 3.10+ environment, and download a task from Hugging Face. The repository README documents scoring existing outputs and running a task through Harbor.

```bash
git clone https://github.com/CostaliyA/See2Work.git
cd See2Work
python -m pip install -r evaluation/requirements.txt huggingface_hub
# Download a task from https://huggingface.co/datasets/CostaliyA/See2Work
# Then follow evaluation/README.md to score the deliverable or use Harbor.
```

Each task has two rubric versions on Hugging Face; record which one you scored. Use the project leaderboard only with the same task version and evaluator, and keep the generated artifact files for audit.

## Known Issues, Leakage & Gaming Risks

- Evaluation combines rubric grading with dual-agent verification, so changes in verifier model, prompt, or rubric version can move scores without a change to the agent.
- Deliverables span 3D scenes, interactive prototypes, videos, and other artifacts; validity checks and file-format handling can fail before content quality is judged.
- The benchmark has 120 tasks in nine occupational domains; it is not a representative sample of all knowledge work, and public tasks may enter future training data.
- The repository notes that each task includes a production skill tailored to its workflow, so a strong score may depend on that scaffold, not only the underlying model.

Artifact grading is inherently more subjective than multiple-choice scoring. Two verifier agents can disagree on whether an interactive prototype satisfies a requirement, and a rendered video may pass structural checks while missing a key detail. The production skill attached to each task also acts as a scaffold; teams that test a bare model against a leaderboard row built with skills are not comparing like with like.

## How to Interpret Scores

- A large gap between rubric pass rate and full-task completion means the agent produces partial work that looks respectable in an average.
- Read the validity-check failure count before comparing content scores across systems.
- Occupational domains differ sharply in artifact type and tool requirements; report per-domain results when choosing a model or harness.
- Treat the leaderboard as a dated snapshot and re-score a local artifact sample with your own reviewer when the deliverable is high-stakes.

## Recommended Usage

- Report both rubric-item pass rate and full-task completion; a high rubric average with few fully completed tasks indicates partial output.
- Inspect failed validity checks first, because an unreadable or broken artifact should not be scored as a content-quality failure.
- Keep the evaluator and verifier versions fixed across compared runs, and review a sample of dual-agent judgments for false passes.
- Use the provided production skills deliberately and document whether each run used them, so scaffold effects are visible.

Use See2Work to evaluate agents that produce real files from visual evidence, such as design, media, or operations assistants. Inspect the artifact bundle, not only the score. Pair it with task-specific acceptance tests and a human reviewer for final deliverables, and add held-out scenarios from your own workflows.

## Related Benchmarks

OSWorld and WebArena measure interactive computer tasks, while See2Work grades multi-stage professional artifacts from visual inputs. General multimodal benchmarks test perception or question answering; this benchmark is closer to an agent deliverables suite, so it should be paired with validity checks and artifact review.

## Relation to the Arsenal

See2Work fills a gap in the agent evaluation lane for artifact-producing visual work. It connects to the catalog's multimodal and agent-harness guidance: perception, tool use, and file output all contribute to the final score. Use it when a product's value depends on a finished document, prototype, or media asset rather than a chat answer.

## Resources

- [Project site and leaderboard](https://see2work.github.io/)
- [GitHub repository](https://github.com/CostaliyA/See2Work)
- [Hugging Face dataset](https://huggingface.co/datasets/CostaliyA/See2Work)
- [Paper (arXiv:2612.39200)](https://arxiv.org/abs/2612.39200)

---
*Last reviewed: 2026-12-28 by repo-maintainer*
