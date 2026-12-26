---
id: eq-bench
title: "EQ-Bench"
entry_type: benchmark
category: evaluation-methods
modality: [text]
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "Applied emotional and social intelligence in multi-turn role-play chats with simulated user personas whose traits and preferences conflict; current EQ-Bench 4 measures whether a model can read, adapt to, and repair trust with each persona."
metrics:
  - name: "Elo-style rating"
    direction: higher
    notes: "Overall ability rating from blind pairwise comparisons across six ability dimensions, with confidence intervals"
  - name: "ability dimension scores"
    direction: higher
    notes: "Bond and rapport, authenticity, attunement, meeting preferences and needs, emotion sensemaking, and emotion management"
  - name: "behavioural traits"
    direction: higher
    notes: "Informational 0-10 trait scores from a separate judge; these do not enter the final Elo rating"
protocol:
  dataset: "EQ-Bench 4: 120 generated and hand-authored personas; 16-message multi-turn role-play chats with a persona played by Gemini 3.1 Pro Preview"
  dataset_url: "https://github.com/EQ-bench/eqbench4"
  evaluation_setup: "Run 16-message role-play chats between the evaluated model and each simulated persona, then compare transcripts for the same persona blind and in both directions with a rotating three-judge panel. Fit Elo-style ratings from the pairwise margins across six ability dimensions. Report the version, persona model, judge panel, and whether scores are ability ratings or informational trait scores."
  version: "EQ-Bench 4 (current, 2026); EQ-Bench 3, v2, and v1 are legacy releases and are not directly comparable"
leaderboards:
  - name: "EQ-Bench 4 leaderboard"
    url: "https://eqbench.com/"
    last_checked: '2026-12-25'
known_issues:
  - "Scoring uses LLM judges and a simulated persona: Gemini 3.1 Pro Preview plays the personas, a rotating panel of Gemini 3.1 Pro Preview, GPT-5.5, and Claude Opus 4.6 scores pairwise comparisons, and Claude Opus 4.8 produces trait scores; scores shift when models or prompts change"
  - "The judge panel has not been validated against human expert raters, and Gemini plays both persona and judge; family self-preference bias is only partly mitigated"
  - "Emotional intelligence is a contested construct; the benchmark measures role-play and reasoning over 16-message chats, not human-validated clinical or workplace outcomes"
  - "Version changes (EQ-Bench 4 versus legacy v1-v3) and separate boards such as creative writing are not comparable; submissions are limited to open-weight models and verified manually by the maintainer"
recommended_usage:
  - "Use EQ-Bench 4 to compare models on empathy, tone, and social reasoning in multi-turn role-play, with clear version and judge-panel disclosure"
  - "Report the version, persona and judge models, scoring mode, and run configuration; compare only results from the same version"
  - "Pair with human review for products where emotional tone is important, and with a task benchmark for factual work"
last_reviewed: '2026-12-25'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [lmarena, mt-bench, alpacaeval]
enrichment_status: draft
enrichment_notes: "Verified against eqbench.com and the EQ-Bench 4 repository on 2026-12-25; checked independent third-party profile https://benchlm.ai/benchmarks/eqbench4 (retrieved 2026-12-24). Current board is EQ-Bench 4; eqbench.com/about.html still describes EQ-Bench 3. No hands-on run; counts and judge settings come from the official site and repository."
tags: [evaluation, benchmark]
---

## Overview

EQ-Bench measures applied emotional and social intelligence in language models. The current EQ-Bench 4 benchmark stages 16-message role-play chats with 120 simulated user personas. Each persona has different, often competing traits and preferences, so a model must read the individual, adapt its approach, and repair trust when the conversation goes wrong.

Earlier versions, including EQ-Bench 3, are legacy boards; the current EQ-Bench 4 leaderboard uses a persona model and a three-judge panel. The same site also hosts separate creative-writing and other tests with their own versioning.

## What it Measures (and what it doesn’t)

Measures applied emotional and social intelligence in multi-turn role-play: reading a persona's preferences, adapting tone and strategy, and repairing misunderstandings. The leaderboard reports an Elo-style rating with six ability dimensions as well as informational behavioural traits.

Does not measure clinical empathy, workplace behaviour, or real human relationships. It also does not establish that a model is safe or appropriate for mental-health use, and the 16-message chats do not capture long-term relationship dynamics or memory.

## Dataset & Protocol

- **Dataset:** 120 generated and hand-authored personas with competing traits and hidden internal state; each evaluated model holds a 16-message role-play chat with each persona.
- **Dataset URL:** https://github.com/EQ-bench/eqbench4
- **Evaluation setup:** the persona is played by Gemini 3.1 Pro Preview. Transcripts are compared blind and in both directions, with judges rotated across matchups from a panel of Gemini 3.1 Pro Preview, GPT-5.5, and Claude Opus 4.6. Pairwise margins across six ability dimensions are fitted into an Elo-style rating. A separate judge, Claude Opus 4.8, produces informational trait scores that do not enter the final rating.
- **Version:** EQ-Bench 4 (current, 2026); EQ-Bench 3 and earlier are legacy releases. Do not compare ratings across versions.

## Metrics

- **Elo-style rating:** overall ability rating from pairwise comparisons, with confidence intervals.
- **ability dimension scores:** bond and rapport, authenticity, attunement, meeting preferences and needs, emotion sensemaking, and emotion management.
- **behavioural traits:** informational scores on tendencies such as warmth, challenge, and boundary setting; they do not enter the final rating.

## How to Run

Clone the EQ-Bench 4 repository and follow its configuration guide for the persona model, evaluated model, and judge panel. Official runs use the default judge and persona settings from the repository.

```bash
git clone https://github.com/EQ-bench/eqbench4
cd eqbench4
# Follow the README to configure model credentials and run the current version.
```

## Known Issues, Leakage & Gaming Risks

- The persona is a language model, not a real person; it can be inconsistent and may differ from real users in systematic ways.
- LLM judges can be lenient, biased toward style or length, or sensitive to formatting. The panel is not validated against human expert raters, and Gemini plays both persona and judge, so some family self-preference can remain.
- The ability dimensions and persona traits are public, so models can be tuned against the benchmark.
- Version changes alter the personas, judges, and scoring; compare only within the same EQ-Bench version, and do not confuse informational trait scores with ability ratings.

## How to Interpret Scores

Read the version, persona model, and judge panel first. Compare only within the same EQ-Bench version and scoring method. Look at the ability breakdown rather than only the headline rating, and treat small differences as noise when confidence intervals overlap. Use trait scores as context, not as ability scores, and add human review for any user-facing emotional-support product.

## Recommended Usage

Use EQ-Bench 4 for model comparison on role-play, tone, and social reasoning tasks. Pair it with LMArena for general preference and with safety evaluation for mental-health-related products. For creative writing, evaluate the relevant creative-writing board separately. Do not compare EQ-Bench 4 results with legacy EQ-Bench 3 scores.

## Related Benchmarks

- [LMArena](../evaluation-methods/lmarena.md) — human preference arena
- [MT-Bench](../evaluation-methods/mt-bench.md) — multi-turn LLM judge benchmark
- [AlpacaEval 2.0](../evaluation-methods/alpacaeval.md) — automated preference benchmark

## Relation to the Arsenal

EQ-Bench is the emotional-intelligence benchmark in the catalog. It complements evaluation projects, LLM-judge tips, and guidance on subjective quality assessment.

## Resources

- [EQ-Bench 4 leaderboard](https://eqbench.com/)
- [BenchLM EQ-Bench 4 profile](https://benchlm.ai/benchmarks/eqbench4)
- [EQ-Bench 4 methodology](https://github.com/EQ-bench/eqbench4/blob/main/README.md)
- [EQ-Bench 4 repository](https://github.com/EQ-bench/eqbench4)
- [EQ-Bench 3 legacy leaderboard](https://eqbench.com/eqbench3.html)
- [Paper (v1)](https://arxiv.org/abs/2312.06281)
