---
id: "peereval"
title: "PeerEval"
entry_type: benchmark
category: evaluation-methods
modality:
  - text
status: active
protocol_confidence: well-specified
score_interpretation: mixed
what_it_measures: "How language models rank against each other when every model answers the same questions and judges anonymous pairwise answers in both display orders, with judge weights derived from peer ratings."
metrics:
  - name: "PRD Peer Rank rating"
    direction: higher
    notes: "Peer-weighted ranking score where a judge's influence depends on how well its own answers are rated by peers."
  - name: "Elo-scale rating"
    direction: higher
    notes: "Pairwise-derived rating on an Elo-like scale, reported with bootstrap confidence intervals."
  - name: "judge self-preference gap"
    direction: lower
    notes: "Diagnostic for how much a judge favours answers from its own model; lower is better for fair judging."
  - name: "position-bias effect"
    direction: lower
    notes: "Diagnostic for how much a judge follows A/B display order; lower is better."
protocol:
  dataset: "PeerEval case study: seven models, three benchmarks, and 40,156 pairwise judgments; the toolkit can run the protocol on any model and question set."
  dataset_url: "https://github.com/peereval-ai/peer_rank_tool"
  evaluation_setup: "Every model answers the same questions, then judges anonymous pairs of answers in both display orders. Aggregate verdicts with PRD Peer Rank, which weights each judge by how well its own answers are rated by peers. Report bootstrap confidence intervals, rank upper bounds, Elo-scale ratings, and diagnostics for self-preference and position bias."
  version: "PeerEval toolkit and public leaderboard release (arXiv:2612.39779, posted 2026-12-23)"
leaderboards:
  - name: "PeerEval public leaderboard"
    url: "https://peereval-ai.github.io"
    last_checked: "2026-12-28"
known_issues:
  - "In the case study every judge favoured its own answers, by up to 36 percentage points, so unweighted LLM-judge rankings can be self-serving."
  - "The case study covers seven models, three benchmarks, and 40,156 judgments; the public leaderboard is a dated snapshot of that panel, not a universal model ranking."
  - "The protocol is expensive because every model judges anonymous pairs in both display orders; large panels multiply API cost and latency."
  - "Peer weighting reduces the influence of a judge that mostly follows display order, but correlated model families or shared training biases can still distort peer ratings."
recommended_usage:
  - "Report peer-weighted and unweighted rankings side by side, plus the self-preference and position-bias diagnostics."
  - "Include both A/B display orders and verify that a judge's verdict changes when the order is swapped."
  - "Publish sample sizes and bootstrap intervals; small judge panels produce unstable rank differences."
  - "Use PeerEval as an evaluation-method check on a judge panel, not as a replacement for task-specific correctness tests."
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: []
last_reviewed: "2026-12-28"
enrichment_status: draft
enrichment_notes: "Reviewed 2026-12-28. Official: GitHub peereval-ai/peer_rank_tool, leaderboard peereval-ai.github.io, arXiv:2612.39779 (posted 2026-12-23; seven models, three benchmarks, 40,156 judgments). README install commands and diagnostics fetched. No hands-on run."
tags:
  - evaluation
  - benchmark
  - llm
  - reasoning
---

## Overview

PeerEval is a peer-review protocol and toolkit for ranking language models when the judges are also contestants. Posted on 2026-12-23, it has every model answer the same questions, then judge anonymous pairs of answers in both display orders, and aggregates the verdicts with PRD Peer Rank. The method weights each judge by how well its own answers are rated by its peers, and reports confidence intervals, rank bounds, Elo-scale ratings, and bias diagnostics.

## What it Measures (and what it doesn’t)

- **Measures:** relative model quality through peer judging, plus the reliability of the judge pool itself: self-preference, position bias, and agreement with human votes.
- **Does not measure:** objective correctness on tasks without a reference answer, agentic tool use, latency, or cost; it measures a peer-review ranking process and the biases inside it.

## Dataset & Protocol

The toolkit generates answers from a model set, collects anonymous pairwise judgments in both display orders, and scores them with PRD Peer Rank. The release includes a pip-installable package and CLI for generating answers, judging, and scoring, plus an interactive leaderboard. In the paper's case study, seven models produce answers on three benchmarks and cast 40,156 pairwise judgments; the paper reports that peer weighting improves agreement with LMArena human votes compared with a single judge or an unweighted panel.

- **Dataset:** PeerEval case study: seven models, three benchmarks, and 40,156 pairwise judgments; the toolkit can run the protocol on any model and question set.
- **Dataset URL:** https://github.com/peereval-ai/peer_rank_tool
- **Evaluation setup:** Every model answers the same questions, then judges anonymous pairs of answers in both display orders. Aggregate verdicts with PRD Peer Rank, which weights each judge by how well its own answers are rated by peers. Report bootstrap confidence intervals, rank upper bounds, Elo-scale ratings, and diagnostics for self-preference and position bias.
- **Version:** PeerEval toolkit and public leaderboard release (arXiv:2612.39779, posted 2026-12-23)

## Metrics

- **PRD Peer Rank rating** — higher is better — Peer-weighted ranking score where a judge's influence depends on how well its own answers are rated by peers.
- **Elo-scale rating** — higher is better — Pairwise-derived rating on an Elo-like scale, reported with bootstrap confidence intervals.
- **judge self-preference gap** — lower is better — Diagnostic for how much a judge favours answers from its own model; lower is better for fair judging.
- **position-bias effect** — lower is better — Diagnostic for how much a judge follows A/B display order; lower is better.

The PRD Peer Rank score aggregates weighted pairwise verdicts; higher means a stronger peer-rated position. Elo-scale ratings offer an interpretable relative scale. The self-preference gap and position-bias effect are diagnostics, where lower is better: a judge that prefers its own answers or follows display order adds systematic error, even if the final ranking looks plausible.

## How to Run

Install the scoring package, with the judge extra if you want the toolkit to generate judgments through an API, then clone the repository to inspect the examples and CLI.

```bash
pip install peereval
pip install "peereval[judge]"
git clone https://github.com/peereval-ai/peer_rank_tool.git
cd peer_rank_tool && pip install -e ".[judge]"
# The README shows the CLI flow for answers -> pairwise judgments -> leaderboard.
```

The scoring-only install has no dependencies; the judge extra adds API generation. A minimal scoring call uses `board = peereval.score("examples/judgments.jsonl")`. Keep the judge model names, prompts, temperatures, and display-order handling with the resulting board.

## Known Issues, Leakage & Gaming Risks

- In the case study every judge favoured its own answers, by up to 36 percentage points, so unweighted LLM-judge rankings can be self-serving.
- The case study covers seven models, three benchmarks, and 40,156 judgments; the public leaderboard is a dated snapshot of that panel, not a universal model ranking.
- The protocol is expensive because every model judges anonymous pairs in both display orders; large panels multiply API cost and latency.
- Peer weighting reduces the influence of a judge that mostly follows display order, but correlated model families or shared training biases can still distort peer ratings.

LLM judges carry model-family preferences, verbosity bias, and position bias even when they never see model names. PeerEval directly measures self-preference and position effects, which is a stronger design than asking whether judges are unbiased. The remaining risk is correlated judges: if the panel shares training data or style preferences, peer weighting cannot create independence. The public leaderboard also ranks a fixed set of models; a new model needs its own answer and judgment runs before it can be placed fairly.

## How to Interpret Scores

- A large self-preference gap means the raw judge panel is not neutral; use the peer-weighted score and inspect the judge-level diagnostics.
- An Elo-style confidence interval that overlaps another model's interval is not evidence of a real rank difference.
- Improvement over a single judge in agreement with human votes is evidence for this panel and benchmark mix, not a guarantee for every task.
- Check the number of judgments and display orders; a board with few judgments or single-order prompts is fragile.

## Recommended Usage

- Report peer-weighted and unweighted rankings side by side, plus the self-preference and position-bias diagnostics.
- Include both A/B display orders and verify that a judge's verdict changes when the order is swapped.
- Publish sample sizes and bootstrap intervals; small judge panels produce unstable rank differences.
- Use PeerEval as an evaluation-method check on a judge panel, not as a replacement for task-specific correctness tests.

Use PeerEval when an evaluation pipeline depends on LLM judges, especially open-ended tasks where no single answer key exists. Treat it as a calibration layer: measure self-preference and position bias, then choose a weighted panel or add human review. Pair it with deterministic correctness tests and task-specific rubrics for high-stakes decisions.

## Related Benchmarks

Existing evaluation-methods benchmarks such as MT-Bench, JudgeBench, and RewardBench test judge accuracy or reward quality against reference labels. PeerEval differs by ranking the models through peer review and reporting judge-bias diagnostics, so it complements reference-based judge benchmarks.

## Relation to the Arsenal

PeerEval belongs in the judge-reliability and evaluation-tooling lane. It gives teams a way to audit whether an LLM judge panel is self-serving or order-sensitive before trusting an automatic leaderboard. Use it with the catalog's LLM-as-judge guidance and with versioned judge prompts and traces, because the same judge model can behave differently across providers and system prompts.

## Resources

- [GitHub repository](https://github.com/peereval-ai/peer_rank_tool)
- [Public leaderboard](https://peereval-ai.github.io)
- [Paper (arXiv:2612.39779)](https://arxiv.org/abs/2612.39779)

---
*Last reviewed: 2026-12-28 by repo-maintainer*
