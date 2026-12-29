---
id: "digital-tycho"
title: "Digital Tycho"
entry_type: benchmark
category: agents
modality:
  - vision
  - text
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "Whether AI agents can design active telescope observations from a rotating planet and infer axial tilt, relative masses, and the law of attraction from the images they collect."
metrics:
  - name: "draw score (0–100)"
    direction: higher
    notes: "Each draw is 50% mean of observation and inference components A–F plus 50% of components H–K."
  - name: "three-draw mean"
    direction: higher
    notes: "Final grade is the mean of three unrounded draw scores without replacement; no intermediate scores are released."
  - name: "force-law functional-form credit"
    direction: higher
    notes: "Credit for identifying the mathematical form of the force law; only 3 of 19 reported configurations earned any."
protocol:
  dataset: "Digital Tycho Pool 3 entrant kit: practice worlds, ten fixed systems for the human-guided evaluation, a live telescope service, and a leaderboard of scored draws."
  dataset_url: "https://github.com/JianfengFD/Tycho"
  evaluation_setup: "An agent chooses time, site, pointing, elevation, and zoom for each exposure, receives a 512×512 PNG, and submits inferred axial tilt, relative masses, and force law. Each draw is 50% mean of A–F plus 50% mean of H–K; the final grade is the mean of three draws taken without replacement. Report model, tools, observing strategy, and human guidance."
  version: "Digital Tycho Pool 3 entrant kit and leaderboard (arXiv:2612.40894, posted 2026-12-22)"
leaderboards:
  - name: "Digital Tycho leaderboard and reported configurations"
    url: "https://github.com/JianfengFD/Tycho#leaderboard"
    last_checked: "2026-12-28"
known_issues:
  - "The benchmark rewards fitting familiar physical models; the paper notes that agents still struggle to find where familiar physics fails, and future tests should probe unfamiliar variables and interactions."
  - "Draws differ across teams, so small leaderboard gaps do not establish one model is better; the reported configurations are a snapshot of the full method, not just a base model."
  - "The live telescope is a shared camera with rate limits and camera-place limits; a busy renderer can return HTTP 429, so timing and retries affect a run."
  - "Tokens, receipts, and draw assignment cards must stay private; public leaderboard entries are self-submitted and verified from retained receipts."
recommended_usage:
  - "Report the model, full tool stack, observing strategy, and human guidance, because the score measures the complete scientific workflow."
  - "Use the offline practice worlds first and avoid publishing live-world solutions or assignment cards."
  - "Treat the three-draw mean as the score and keep all receipts; do not compare a single self-reported draw with the three-draw leaderboard."
  - "Remember that a high total may come from fitting familiar orbits rather than identifying the true force law; report the functional-form credit separately."
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: []
last_reviewed: "2026-12-28"
enrichment_status: draft
enrichment_notes: "Reviewed 2026-12-28. Official: GitHub JianfengFD/tycho (Digital Tycho), arXiv:2612.40894 (posted 2026-12-22; 19 configurations, ten fixed systems, 3-draw protocol). README install, token, scoring, and leaderboard details fetched. No run."
tags:
  - agents
  - evaluation
  - benchmark
  - reasoning
  - vision
  - research
---

## Overview

Digital Tycho turns scientific discovery into an active-observation task. Posted on 2026-12-22, it places an AI agent on a rotating planet in a modified solar system and asks it to choose telescope exposures, then infer axial tilt, relative masses, and the law of attraction. A human-guided agent improved from 79 to 97 out of 100 over five submissions on ten fixed systems, while a separate randomized evaluation of 19 configurations scored 17.84 to 87.45.

## What it Measures (and what it doesn’t)

- **Measures:** whether an agent can design informative observations and turn raw images into physical inferences, including the functional form of the force law.
- **Does not measure:** general scientific writing, laboratory experiment design, statistical data analysis unrelated to astronomy, or the base model's knowledge of textbook physics in isolation; the benchmark grades the full observation-and-inference loop.

## Dataset & Protocol

An agent controls fractional day, site, geocentric coordinates, pointing, elevation, and optical zoom (1–1000×); each exposure returns a 512×512 image rather than a catalogue or precomputed trajectory. Simultaneous observations from multiple sites can expose parallax. Each draw is scored 50% from the mean of components A–F and 50% from H–K, with the final grade the mean of three draws without replacement. The repository provides an offline practice kit and a token-based live telescope service.

- **Dataset:** Digital Tycho Pool 3 entrant kit: practice worlds, ten fixed systems for the human-guided evaluation, a live telescope service, and a leaderboard of scored draws.
- **Dataset URL:** https://github.com/JianfengFD/Tycho
- **Evaluation setup:** An agent chooses time, site, pointing, elevation, and zoom for each exposure, receives a 512×512 PNG, and submits inferred axial tilt, relative masses, and force law. Each draw is 50% mean of A–F plus 50% mean of H–K; the final grade is the mean of three draws taken without replacement. Report model, tools, observing strategy, and human guidance.
- **Version:** Digital Tycho Pool 3 entrant kit and leaderboard (arXiv:2612.40894, posted 2026-12-22)

## Metrics

- **draw score (0–100)** — higher is better — Each draw is 50% mean of observation and inference components A–F plus 50% of components H–K.
- **three-draw mean** — higher is better — Final grade is the mean of three unrounded draw scores without replacement; no intermediate scores are released.
- **force-law functional-form credit** — higher is better — Credit for identifying the mathematical form of the force law; only 3 of 19 reported configurations earned any.

The draw score is the weighted mean of observation and inference components; higher is better. The three-draw mean reduces dependence on one assignment. Functional-form credit is narrower: only three of the 19 reported configurations earned credit for identifying the force law, so a high overall score can coexist with a wrong model of gravity. Because teams receive different draws, small score gaps are not a controlled model comparison.

## How to Run

Clone the repository, install the formal requirements, request team tokens, and run the manifest and practice commands from the extracted entrant folder. Keep the token path private and outside the project directory.

```bash
git clone https://github.com/JianfengFD/Tycho.git
cd Tycho
python3 -m pip install -r formal/requirements.txt
python3 request_tokens.py --count 3
# From the extracted entrant kit:
python3 tycho.py --token-file /path/to/photography-1.token manifest
python3 tycho.py --token-file /path/to/photography-1.token practice examples/public.json practice.png
```

To start a scored draw, use `tycho.py --token-file ... start 1 draw1.json` and then `shoot draw1.json examples/first.json first.png`. Respect the shared camera rate limit and keep receipts private.

## Known Issues, Leakage & Gaming Risks

- The benchmark rewards fitting familiar physical models; the paper notes that agents still struggle to find where familiar physics fails, and future tests should probe unfamiliar variables and interactions.
- Draws differ across teams, so small leaderboard gaps do not establish one model is better; the reported configurations are a snapshot of the full method, not just a base model.
- The live telescope is a shared camera with rate limits and camera-place limits; a busy renderer can return HTTP 429, so timing and retries affect a run.
- Tokens, receipts, and draw assignment cards must stay private; public leaderboard entries are self-submitted and verified from retained receipts.

The benchmark's main conceptual limit is built into its results: agents can fit familiar orbit models without discovering where those models fail. That makes functional-form credit an essential secondary metric. The live service also introduces operational variance: camera availability, retries, and exposure choices are part of the measured policy, not incidental noise. Self-submitted leaderboard rows depend on receipts and verification, so read the table as a set of dated submissions rather than an authoritative universal rank.

## How to Interpret Scores

- A high draw score with zero functional-form credit suggests successful curve fitting, not necessarily a correct physical inference.
- Compare configurations only with awareness that draw sets differ; small gaps on the leaderboard are not strong evidence of model superiority.
- Report human guidance separately, because the benchmark allows human-guided and autonomous agents and the score covers the whole team.
- A failed or rate-limited exposure should be logged as part of the agent's observation strategy, not silently discarded.

## Recommended Usage

- Report the model, full tool stack, observing strategy, and human guidance, because the score measures the complete scientific workflow.
- Use the offline practice worlds first and avoid publishing live-world solutions or assignment cards.
- Treat the three-draw mean as the score and keep all receipts; do not compare a single self-reported draw with the three-draw leaderboard.
- Remember that a high total may come from fitting familiar orbits rather than identifying the true force law; report the functional-form credit separately.

Use Digital Tycho for evaluating scientific agents that must decide what data to collect before reasoning. It is closer to an experimental-design test than to a static physics exam. Pair it with formal checking or expert review for physical claims, and create fresh worlds when testing for genuine generalisation.

## Related Benchmarks

ScienceAgentBench and CORE-Bench evaluate scientific procedures or literature tasks, while Digital Tycho asks an agent to manage observations from raw images. Physics benchmarks such as PhysBench test visual physics understanding; Digital Tycho adds active experiment design and a telescope service.

## Relation to the Arsenal

Digital Tycho belongs in the scientific-agent evaluation lane. It connects to the catalog's vision, reasoning, and agent-tooling guidance on multi-step data collection. Use it when testing whether an agent can choose informative measurements, not only answer questions from a fixed table of observations.

## Resources

- [GitHub repository and leaderboard](https://github.com/JianfengFD/Tycho)
- [Paper (arXiv:2612.40894)](https://arxiv.org/abs/2612.40894)

---
*Last reviewed: 2026-12-28 by repo-maintainer*
