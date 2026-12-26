---
id: legal-agent-benchmark-2
title: "Legal Agent Benchmark 2.0 (LAB 2.0)"
entry_type: benchmark
category: agents
modality: [text]
status: active
protocol_confidence: ambiguous
score_interpretation: higher-is-better
what_it_measures: "Long-horizon legal agent work: 100 lawyer-authored tasks across litigation, transactional, in-house and regulatory practice, with realistic matter files and snapshotted web search."
metrics:
  - name: "lawyer-rated usable rate"
    direction: higher
    notes: "Share of work products rated usable (sufficiently complete, correct and well written as a helpful start)"
  - name: "lawyer-rated complete rate"
    direction: higher
    notes: "Share rated complete (usable as-is or with minimal corrections)"
  - name: "pairwise generative reward model score"
    direction: higher
    notes: "Preference-based score from a GRM calibrated on expert rankings; higher is better"
protocol:
  dataset: "LAB 2.0: 100 private tasks (40 litigation, 40 transactional, 10 in-house, 10 regulatory) plus a two-matter public sample on Hugging Face"
  dataset_url: "https://huggingface.co/datasets/harveyai/legalagentbenchmark-2.0"
  evaluation_setup: "Agents work inside a synthetic legal matter repository (roughly 4x larger than LAB 1.0 held-out files) with documents and snapshotted web search via Parallel Lookback, and produce a work product such as a DOCX outline. The private 100-task split is graded by a pairwise generative reward model calibrated on rankings from over 100 lawyers. Report the track, score type and dataset/prompt setup; do not mix LAB 1.x and LAB 2.0 results."
  version: "LAB 2.0 (announced 2026-12-17). Public sample has two matters; the full 100-task split and GRM grader are private"
leaderboards:
  - name: "Harvey LAB 2.0 reported results (announcement; no public interactive leaderboard)"
    url: "https://www.harvey.ai/blog/introducing-legal-agent-benchmark-2-0"
    last_checked: "2026-12-26"
known_issues:
  - "Harvey is a legal AI vendor and the benchmark author; LAB 2.0 is not an independent third-party evaluation"
  - "The 100-task scoring split and the generative reward model are proprietary; the public sample exposes only two matters, so outsiders cannot reproduce the main leaderboard"
  - "Pairwise GRM scoring inherits judge preferences and may not capture every quality that legal reviewers care about; report usable/complete rates and preference score together when available"
  - "LAB 1.x and LAB 2.0 use different task sets, environments and grading; cross-version comparisons are invalid. A separate public Harvey LAB leaderboard on Kaggle predates LAB 2.0"
recommended_usage:
  - "Use LAB 2.0 as a signal for long-horizon legal work-product quality on realistic matter files, not as a pass/fail legal competence test"
  - "Report task track, evaluation method (human vote, usable/complete rate or GRM), and environment setup; keep the public-sample runs separate from private-split numbers"
  - "Pair it with TheAgentCompany for reproducible professional workflows and CORE-Bench for programmatic verification of long-horizon tasks"
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [theagentcompany, core-bench, workarena]
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: Harvey LAB 2.0 announcement and Hugging Face public sample; 100 tasks, larger files, lawyer-calibrated GRM. Independent: Vertesia Research evaluation (https://research.vertesiahq.com/harvey-lab) confirms public sample scope. Private grader and split keep protocol ambiguous; no hands-on run."
tags: [evaluation, agents, reasoning, benchmark]
---

## Overview

Legal Agent Benchmark 2.0, or LAB 2.0, evaluates agents on long-horizon legal assignments. Harvey announced it on 2026-12-17 with 100 tasks: 40 litigation, 40 transactional, 10 in-house and 10 regulatory. The tasks sit in synthetic client-matter repositories that are about four times larger than the LAB 1.0 held-out environments, and agents can use snapshotted web search for case law or statutes.

Grading moved away from a pure rubric total toward lawyer preference. More than 100 lawyers reviewed outputs from a dozen models across the tasks and marked work products as usable or complete. Harvey then trained a pairwise generative reward model to reproduce those expert preferences and validated it against held-out human votes.

## What it Measures (and what it doesn’t)

- **Measures:** whether an agent can navigate a large legal matter file, research supporting law and produce a work product that lawyers rate as usable or complete.
- **Does not measure:** legal ethics, billing, client confidentiality, real filing accuracy, or the full range of tasks a practising lawyer performs.
- It does not provide an open, reproducible model score: the 100-task split and GRM grader are private, and the public sample covers only two matters.

## Dataset & Protocol

- **Dataset:** the full LAB 2.0 suite has 100 tasks across four tracks, with synthetic documents of roughly 4x the LAB 1.0 held-out size. The public Hugging Face sample contains two client matters (litigation and transactional), about 121 documents and 112 criteria. A separate public Harvey LAB leaderboard exists on Kaggle for an earlier public set.
- **Dataset URL:** https://huggingface.co/datasets/harveyai/legalagentbenchmark-2.0
- **Evaluation setup:** run the agent in the matter environment with the supplied documents and snapshotted web search, then collect its deliverable. The private split is scored through a pairwise GRM calibrated on lawyer rankings; human votes measure usable and complete rates. Report the track, grading method and environment configuration.
- **Version:** LAB 2.0 (announced 2026-12-17). Results from LAB 1.0 or LAB 1.1 are not comparable; the public sample is not the full evaluation split.

## Metrics

- **lawyer-rated usable rate:** higher is better; share of outputs judged a helpful start that is sufficiently complete, correct and well written.
- **lawyer-rated complete rate:** higher is better; share judged usable as-is or with minimal corrections.
- **pairwise generative reward model score:** higher is better; preference score from the lawyer-calibrated GRM, used to rank outputs.

## How to Run

The public sample is available as a Hugging Face dataset; the full 100-task suite and GRM grader are not publicly released. Download the sample to inspect task format and build a local harness around the provided documents and rubrics.

```bash
git clone https://huggingface.co/datasets/harveyai/legalagentbenchmark-2.0
cd legalagentbenchmark-2.0
# Inspect the two public matters and task metadata; the private suite is not included.
```

## Known Issues, Leakage & Gaming Risks

- LAB 2.0 is authored and operated by a legal AI vendor. While more than 100 lawyers rated outputs, the benchmark design, task selection and GRM are controlled by Harvey.
- The 100-task set and reward model are proprietary. External teams cannot reproduce the leaderboard and must rely on the published summaries.
- The public sample covers two matters and is not representative of the 100-task split. Scores on the sample are not comparable with private-split results.
- GRM scoring learns from pairwise human preferences. It can inherit rater biases and may reward polish or style, so pair preference scores with usable/complete rates when they are released.
- A Kaggle public LAB leaderboard exists from before LAB 2.0 (evaluated in November 2026); do not present it as a LAB 2.0 leaderboard.

## How to Interpret Scores

- Check which version and grading method a number uses. LAB 1.x rubrics, Kaggle public LAB results and LAB 2.0 GRM scores are different scales.
- Treat a high usable rate as evidence of a helpful first draft, not of legal correctness or fitness for client work.
- Read results by track: litigation, transactional, in-house and regulatory tasks differ in document types and research needs.
- Ask for the model harness and tool setup; snapshotted web search and file access strongly affect work-product quality.

## Recommended Usage

- Use LAB 2.0 as a vendor-reported signal for long-horizon legal work-product quality on realistic matter files.
- Report version, task track, grading method, model harness and whether the public sample or private split was used; keep human-review votes distinct from GRM rankings.
- Pair it with TheAgentCompany or WorkArena for open, reproducible professional-service task evaluation and CORE-Bench for programmatic long-horizon checks.

## Related Benchmarks

- [TheAgentCompany](./theagentcompany.md) — open long-horizon tasks in a simulated software company
- [CORE-Bench](./core-bench.md) — reproducibility tasks with verifiable answers
- [WorkArena](./workarena.md) — browser-based enterprise knowledge work with programmatic checks

## Relation to the Arsenal

LAB 2.0 belongs with the long-horizon professional-work benchmarks. It connects to the catalog's document-processing tools, agent sandboxes and evaluation entries, and it is a useful example of preference-based grading for open-ended deliverables. Treat its vendor origin and private split as first-order caveats.

## Resources

- [LAB 2.0 announcement](https://www.harvey.ai/blog/introducing-legal-agent-benchmark-2-0)
- [Public sample (Hugging Face)](https://huggingface.co/datasets/harveyai/legalagentbenchmark-2.0)
- [Earlier public Harvey LAB leaderboard on Kaggle](https://www.kaggle.com/benchmarks/harvey-ai/harveys-legal-agent-benchmark-lab/leaderboard)

---
*Last reviewed: 2026-12-26 by repo-maintainer*
