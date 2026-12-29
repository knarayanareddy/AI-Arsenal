---
id: "social-lens"
title: "Social Lens"
entry_type: benchmark
category: agents
modality:
  - text
status: active
protocol_confidence: evolving
score_interpretation: mixed
what_it_measures: "How language models behave socially in mixed-model Mafia and Avalon games, including reading others, persuasion, concealment, deception, cooperation, and belief accuracy at private checkpoints."
metrics:
  - name: "behavioral axis score vs chance"
    direction: mixed
    notes: "Separate scores for reading others, persuasion, concealment, deception, and cooperation relative to chance; higher deception or concealment is not simply desirable."
  - name: "belief checkpoint accuracy"
    direction: higher
    notes: "Agreement between privately reported beliefs after information events and the game's ground truth."
  - name: "shared majority-side win rate"
    direction: higher
    notes: "Outcome measure; the paper notes it could not separate models when used alone."
protocol:
  dataset: "Social Lens Release 0.0.1: replay recordings and frozen belief surveys from 100 Mafia and 100 Avalon games across seven models in the paper's benchmark."
  dataset_url: "https://github.com/Social-Lens/social-lens/releases/tag/0.0.1"
  evaluation_setup: "Run mixed-model Mafia (default 9 players) and Avalon (5–10 players, default 5) through the local server. Each player privately completes a frozen-context belief survey after every information event. Score outcome, individual social reasoning, and group dynamics against chance over repeated games; use 50–100 games per game for tight 95% bootstrap intervals."
  version: "Social Lens Release 0.0.1 (arXiv:2612.38043, posted 2026-12-22)"
leaderboards:
  - name: "Social Lens project page and release results"
    url: "https://social-lens.github.io/"
    last_checked: "2026-12-28"
known_issues:
  - "Mafia and Avalon are constrained social-deduction games; behaviour there does not establish how a model will behave in open-ended negotiation or real multi-agent deployments."
  - "Games are stochastic and model populations are small (seven models in the paper); stable differences require many runs and bootstrap intervals."
  - "Games are expensive: the README reports an average of about 975 model calls for a 9-player Mafia game and 665 for a 5-player Avalon game in the paper's benchmark."
  - "Release 0.0.1 is an early dataset and replay format; model APIs, OpenRouter routing, and prompt parsing can change behaviour between runs."
recommended_usage:
  - "Use demo mode for a zero-cost smoke test, then run 50–100 games per game before comparing models."
  - "Read behavioural axes separately from win rate; a shared majority-side win can hide large differences in manipulation or belief updating."
  - "Report bootstrap confidence intervals and the model identities behind each seat; mixed-model tables need seat-level breakdowns."
  - "Record temperature, reasoning level, call limits, and provider endpoints with the dataset release."
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: []
last_reviewed: "2026-12-28"
enrichment_status: draft
enrichment_notes: "Reviewed 2026-12-28. Official: social-lens.github.io, GitHub Social-Lens/social-lens, release 0.0.1, arXiv:2612.38043 (posted 2026-12-22; 100 runs of each game with seven models). README commands and costs fetched. No hands-on run."
tags:
  - agents
  - evaluation
  - benchmark
  - reasoning
---

## Overview

Social Lens is an open-source benchmark and replay environment for the social behaviour of language models. Posted on 2026-12-22, it seats models in mixed-model Mafia and Avalon games and asks each player to report private beliefs at checkpoints after information events. The paper finds that shared majority-side win rates do not separate models well, while behavioural axes such as susceptibility to false accusations and persuasion success do.

## What it Measures (and what it doesn’t)

- **Measures:** individual social reasoning, belief updating, persuasion, concealment, deception, and cooperation in social-deduction games, across both outcomes and private checkpoints.
- **Does not measure:** general dialogue quality, factual knowledge, task completion, or real-world manipulation outside the game rules; the benchmark is a controlled social simulation.

## Dataset & Protocol

Mafia uses the paper's default 9-player setup (2 Mafia, 1 Detective, 1 Doctor, 5 Villagers; three turns per day; 500-word cap), while Avalon uses a default 5-player setup configurable from 5 to 10 players. Models discuss through urgency-poll turns and privately report beliefs after each information event. The server records transcripts, model calls, and surveys; the analysis pipeline computes a three-level hierarchy of outcome, individual reasoning, and group dynamics.

- **Dataset:** Social Lens Release 0.0.1: replay recordings and frozen belief surveys from 100 Mafia and 100 Avalon games across seven models in the paper's benchmark.
- **Dataset URL:** https://github.com/Social-Lens/social-lens/releases/tag/0.0.1
- **Evaluation setup:** Run mixed-model Mafia (default 9 players) and Avalon (5–10 players, default 5) through the local server. Each player privately completes a frozen-context belief survey after every information event. Score outcome, individual social reasoning, and group dynamics against chance over repeated games; use 50–100 games per game for tight 95% bootstrap intervals.
- **Version:** Social Lens Release 0.0.1 (arXiv:2612.38043, posted 2026-12-22)

## Metrics

- **behavioral axis score vs chance** — mixed direction is better — Separate scores for reading others, persuasion, concealment, deception, and cooperation relative to chance; higher deception or concealment is not simply desirable.
- **belief checkpoint accuracy** — higher is better — Agreement between privately reported beliefs after information events and the game's ground truth.
- **shared majority-side win rate** — higher is better — Outcome measure; the paper notes it could not separate models when used alone.

Behavioural axis scores compare a model's choices with chance on axes such as reading others, persuasion, concealment, deception, and cooperation. Direction is mixed because deception and concealment are capability measures as well as risk signals. Belief accuracy measures whether private reports match the game's hidden state. Win rate alone is an outcome measure; the paper reports that it could not separate models while behaviour did.

## How to Run

Clone the repository and run the offline demo first; it needs no API keys. The demo starts one scripted Mafia and one scripted Avalon game, builds a dataset from the recordings, and runs the statistical analysis.

```bash
git clone https://github.com/Social-Lens/social-lens.git
cd social-lens
python3 scripts/run_games.py run --game both --demo --wait
python3 analysis/build_dataset.py --data-dir experiment/data/demo --out /tmp/demo-dataset --include-demo
python3 analysis/run.py --data /tmp/demo-dataset --out /tmp/demo-out --boot 200 --no-cache
```

For live games, start the Go server with `python3 scripts/run_games.py bootstrap` and configure an OpenRouter key or local model endpoints as described in the README. The paper's 200-game release is available from GitHub Releases tag 0.0.1.

## Known Issues, Leakage & Gaming Risks

- Mafia and Avalon are constrained social-deduction games; behaviour there does not establish how a model will behave in open-ended negotiation or real multi-agent deployments.
- Games are stochastic and model populations are small (seven models in the paper); stable differences require many runs and bootstrap intervals.
- Games are expensive: the README reports an average of about 975 model calls for a 9-player Mafia game and 665 for a 5-player Avalon game in the paper's benchmark.
- Release 0.0.1 is an early dataset and replay format; model APIs, OpenRouter routing, and prompt parsing can change behaviour between runs.

Social deduction games create a safety-evaluation tension: a model that persuades or deceives well can score as socially capable while also being a manipulation risk. The benchmark separates axes so that result is visible, but it also means there is no single leaderboard number that is universally good. Model identities are hidden behind random names, and seat order or opponent mix can affect outcomes, so report the full matchup and repeat games.

## How to Interpret Scores

- Do not rank models on game wins alone; the paper's shared majority-side outcome could not separate the seven models.
- A model that changes votes readily after false accusations has weak resistance to social pressure even if its factual beliefs are accurate.
- Compare behaviour axes over many games with bootstrap intervals; a handful of runs is too noisy for differences between similar models.
- Read deception and concealment as dual-use signals; pair a high score with a separate honesty or safety evaluation.

## Recommended Usage

- Use demo mode for a zero-cost smoke test, then run 50–100 games per game before comparing models.
- Read behavioural axes separately from win rate; a shared majority-side win can hide large differences in manipulation or belief updating.
- Report bootstrap confidence intervals and the model identities behind each seat; mixed-model tables need seat-level breakdowns.
- Record temperature, reasoning level, call limits, and provider endpoints with the dataset release.

Use Social Lens for red-teaming multi-agent communication, negotiation, and belief-updating behaviours before deployment. Inspect replay recordings for specific failures such as adopting a false accusation or persuading others with unsupported claims. Combine it with task-based agent benchmarks and honesty evaluations, because social skill alone is not a quality verdict.

## Related Benchmarks

Agent benchmarks such as AgentBench and τ²-bench measure tool use and task completion, not social behaviour. Safety-oriented multi-agent suites focus on attacks or harmful actions, whereas Social Lens isolates persuasion, concealment, and belief updating in a game. It sits beside those suites as a behavioural diagnostic rather than a replacement.

## Relation to the Arsenal

Social Lens belongs in the multi-agent and agent-safety evaluation lane. It gives teams a way to observe social dynamics that single-agent benchmarks miss. Use it with replay traces and evaluation guidance on repeated runs and confidence intervals, and pair behavioural results with honesty and policy-following tests.

## Resources

- [Project page](https://social-lens.github.io/)
- [GitHub repository](https://github.com/Social-Lens/social-lens)
- [Dataset release 0.0.1](https://github.com/Social-Lens/social-lens/releases/tag/0.0.1)
- [Paper (arXiv:2612.38043)](https://arxiv.org/abs/2612.38043)

---
*Last reviewed: 2026-12-28 by repo-maintainer*
