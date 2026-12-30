---
id: "openproblembench"
title: "OpenProblemBench: Counterexample (OPB-CE)"
entry_type: benchmark
category: general-llm
modality:
  - text
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "Whether LLMs can discover valid counterexamples that refute open mathematical conjectures, scored on specification, admissibility, and violation of the claimed conclusion."
metrics:
  - name: "accepted counterexamples"
    direction: higher
    notes: "Count or share of open conjectures refuted by a witness that passes specification, admissibility, and conclusion-violation checks."
  - name: "Avg@1 on OPB-CE-30"
    direction: higher
    notes: "Mean credit over four independent attempts on the 30-task compact training metric."
  - name: "Best@4 on OPB-CE-30"
    direction: higher
    notes: "Best of four independent attempts; a stricter look at whether a valid refutation is reachable with sampling."
protocol:
  dataset: "OpenProblemBench: Counterexample (OPB-CE): OPB-CE-Open has 86 open conjectures associated with Fields Medalists and 100 randomly sampled open conjectures; OPB-CE-30 has 12 Hard tasks and 18 Medium tasks across algebra, geometry, analysis, mathematical physics, and number theory."
  dataset_url: "https://huggingface.co/datasets/ontovira/OpenProblemBench-Counterexample"
  evaluation_setup: "For OPB-CE-Open, run single-attempt counterexample discovery and accept a refutation only when the witness satisfies the conjecture's specification and admissibility conditions and violates the claimed conclusion. For OPB-CE-30, run four independent attempts per task and report Avg@1 and Best@4. Keep the split, task tier, and checking procedure with every score."
  version: "OPB-CE release (arXiv:2612.38824, posted 2026-12-23)"
leaderboards:
  - name: "OpenProblemBench dataset card and reported split results (no live leaderboard)"
    url: "https://huggingface.co/datasets/ontovira/OpenProblemBench-Counterexample"
    last_checked: "2026-12-28"
known_issues:
  - "The benchmark uses open conjectures, which can be resolved later; an item's status can change as the mathematical literature advances, so record the dataset version and evaluation date."
  - "Acceptance depends on checking a supplied witness and proof for specification, admissibility, and violation of the claimed conclusion; a weak or automated checker can pass invalid answers."
  - "OPB-CE-Open is a small, curated set (86 Fields-Medalist-linked plus 100 sampled conjectures), and OPB-CE-30 is a compact 30-task metric rather than a comprehensive measure of research mathematics."
  - "The public dataset and reported trajectories can enter training data; future models may recall accepted counterexamples rather than construct new ones."
recommended_usage:
  - "Report OPB-CE-Open discovery counts separately from OPB-CE-30 Avg@1 and Best@4; they measure different protocols."
  - "State whether the model had tools, search, code execution, and how many attempts it received; a single-attempt score is not comparable to a multi-attempt Best@k run."
  - "Inspect accepted witnesses and the checking process, and keep a human mathematical review for any claim that a new counterexample refutes a conjecture."
  - "Re-check item status before reuse, because open conjectures can be settled or modified."
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: []
last_reviewed: "2026-12-28"
enrichment_status: draft
enrichment_notes: "Reviewed 2026-12-28. Official: HF dataset ontovira/OpenProblemBench-Counterexample, arXiv:2612.38824 (posted 2026-12-23; 86+100 open conjectures and 30-task OPB-CE-30). Dataset card, split sizes, and abstract results fetched. No hands-on run."
tags:
  - llm
  - reasoning
  - evaluation
  - benchmark
  - research
---

## Overview

OpenProblemBench: Counterexample (OPB-CE) tests whether LLMs can do a bounded piece of frontier mathematics: find a valid counterexample that refutes an open conjecture. Posted on 2026-12-23, it uses open conjectures rather than known-answer problems, so an evaluator can check specification, admissibility, and violation of the claim without waiting for a specialist to grade the whole proof. The benchmark has a discovery split over open conjectures and a compact 30-task training-metric split with repeated attempts.

## What it Measures (and what it doesn’t)

- **Measures:** counterexample discovery and refutation ability on open mathematical conjectures, using accepted witnesses and repeated-attempt metrics on the compact split.
- **Does not measure:** full theorem proving, proof-writing elegance, research taste, or performance on solved textbook mathematics; a model can earn credit for a counterexample without constructing a complete human-readable proof.

## Dataset & Protocol

OPB-CE-Open contains 86 open conjectures associated with Fields Medalists and 100 randomly sampled open conjectures. Under single-attempt evaluation, the paper reports 12 accepted counterexamples (14.0%) for GPT-6.1 Sol on the Fields-Medalist set and 31 (31.0%) on the sampled set; other tested models find smaller subsets. OPB-CE-30 contains 12 Hard tasks from the Fields-Medalist set and 18 Medium tasks from the sampled set, spanning five mathematical areas, and is evaluated over four independent attempts with Avg@1 and Best@4.

- **Dataset:** OpenProblemBench: Counterexample (OPB-CE): OPB-CE-Open has 86 open conjectures associated with Fields Medalists and 100 randomly sampled open conjectures; OPB-CE-30 has 12 Hard tasks and 18 Medium tasks across algebra, geometry, analysis, mathematical physics, and number theory.
- **Dataset URL:** https://huggingface.co/datasets/ontovira/OpenProblemBench-Counterexample
- **Evaluation setup:** For OPB-CE-Open, run single-attempt counterexample discovery and accept a refutation only when the witness satisfies the conjecture's specification and admissibility conditions and violates the claimed conclusion. For OPB-CE-30, run four independent attempts per task and report Avg@1 and Best@4. Keep the split, task tier, and checking procedure with every score.
- **Version:** OPB-CE release (arXiv:2612.38824, posted 2026-12-23)

## Metrics

- **accepted counterexamples** — higher is better — Count or share of open conjectures refuted by a witness that passes specification, admissibility, and conclusion-violation checks.
- **Avg@1 on OPB-CE-30** — higher is better — Mean credit over four independent attempts on the 30-task compact training metric.
- **Best@4 on OPB-CE-30** — higher is better — Best of four independent attempts; a stricter look at whether a valid refutation is reachable with sampling.

Accepted counterexamples count only witnesses that pass the specification, admissibility, and conclusion-violation checks; raw answer volume earns nothing. Avg@1 averages credit over four independent attempts, while Best@4 asks whether any of four attempts succeeds. The paper reports 89.17% Avg@1 and 96.67% Best@4 for GPT-6.1 Sol on OPB-CE-30, showing how much a sampling budget changes the picture.

## How to Run

Download the public dataset from Hugging Face with the official client, then inspect the dataset card and files for the split definitions and evaluation fields. No single official evaluation harness was linked from the dataset card at review time.

```bash
pip install -U huggingface_hub
hf download ontovira/OpenProblemBench-Counterexample --repo-type dataset --local-dir opb-ce
```

Use the dataset card's split and field documentation to build a checker for witness validity. For mathematical claims, pair automated checks with human review; keep the dataset revision and model prompts in the run record.

## Known Issues, Leakage & Gaming Risks

- The benchmark uses open conjectures, which can be resolved later; an item's status can change as the mathematical literature advances, so record the dataset version and evaluation date.
- Acceptance depends on checking a supplied witness and proof for specification, admissibility, and violation of the claimed conclusion; a weak or automated checker can pass invalid answers.
- OPB-CE-Open is a small, curated set (86 Fields-Medalist-linked plus 100 sampled conjectures), and OPB-CE-30 is a compact 30-task metric rather than a comprehensive measure of research mathematics.
- The public dataset and reported trajectories can enter training data; future models may recall accepted counterexamples rather than construct new ones.

The main integrity risk is an unverified counterexample: a confident witness can look plausible while violating an admissibility condition or a hidden hypothesis. Automated checking is only as good as its formalisation. A second risk is staleness: open conjectures can become resolved, and the benchmark's description of a problem may need updating. Finally, repeated attempts and tool use can raise Best@k substantially, so report the budget alongside the metric.

## How to Interpret Scores

- A Best@4 score much higher than Avg@1 means the model can occasionally find a refutation but is unreliable on a single attempt.
- Do not compare a single-attempt discovery count with a four-attempt Avg@1 or Best@4 result; the protocols differ.
- Check whether the model was credited for a valid counterexample or only for restating the conjecture; the benchmark accepts only checked witnesses.
- Treat high scores on OPB-CE-30 as evidence on a compact subset, not as proof of broad research capability.

## Recommended Usage

- Report OPB-CE-Open discovery counts separately from OPB-CE-30 Avg@1 and Best@4; they measure different protocols.
- State whether the model had tools, search, code execution, and how many attempts it received; a single-attempt score is not comparable to a multi-attempt Best@k run.
- Inspect accepted witnesses and the checking process, and keep a human mathematical review for any claim that a new counterexample refutes a conjecture.
- Re-check item status before reuse, because open conjectures can be settled or modified.

Use OpenProblemBench to stress-test mathematical reasoning systems beyond known-answer tests. The most useful deployment signal is whether a system can propose a candidate refutation with a witness that survives formal and human checking. Pair it with a proof assistant or domain reviewer, and track whether tools, search, and extra attempts improve validity rather than just volume.

## Related Benchmarks

GPQA Diamond, FrontierMath, and HLE test advanced solved or held-out questions, while OPB-CE focuses on open conjectures and counterexample construction. MathArena tracks live competition problems; OpenProblemBench is closer to a research-discovery probe and should be read beside those general reasoning benchmarks.

## Relation to the Arsenal

OpenProblemBench belongs in the frontier reasoning evaluation lane. It connects to the catalog's research-paper and evaluation-strategy guidance on moving beyond contamination-prone known answers. Use it with formal verification and human review, and keep it separate from standard math benchmarks when reporting a model's practical capability.

## Resources

- [Hugging Face dataset](https://huggingface.co/datasets/ontovira/OpenProblemBench-Counterexample)
- [Paper (arXiv:2612.38824)](https://arxiv.org/abs/2612.38824)

---
*Last reviewed: 2026-12-28 by repo-maintainer*
