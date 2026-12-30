---
id: "3dgameagentbench"
title: "3DGameAgentBench"
entry_type: benchmark
category: code
modality:
  - text
  - code
  - vision
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "Whether coding agents can turn evolving natural-language requests into playable browser 3D games and preserve earlier requirements while adding or changing features."
metrics:
  - name: "Overall Module Score (%)"
    direction: higher
    notes: "Leaderboard metric fitted over module-level behavior tests on the delivered build."
  - name: "matches final-turn behavior tests"
    direction: higher
    notes: "Share of checks for the latest request that pass on the delivered build."
  - name: "earlier-requirement regressions"
    direction: lower
    notes: "Number of previously working behaviors that fail when earlier tests are replayed."
protocol:
  dataset: "3DGameAgentBench 1.0 Preview: 65 browser-based 3D games spanning nine genres, 529 user requests, and 1,071 behavior tests."
  dataset_url: "https://github.com/suyoumo/3DGameAgentBench"
  evaluation_setup: "Run each saved game build in Chromium with scripted player inputs. Test expectations come from the request history, including earlier requirements still in force. Rank agents on the delivered build with Overall Module Score and replay selected earlier tests to find when a feature broke or whether a requested change persisted; unresolved checks remain UNKNOWN."
  version: "3DGameAgentBench 1.0 Preview (arXiv:2612.41291, posted 2026-12-24)"
leaderboards:
  - name: "3DGameAgentBench leaderboard"
    url: "https://3dgameagentbench.github.io/#leaderboard"
    last_checked: "2026-12-28"
known_issues:
  - "Final-turn tests can miss broken earlier features: among 1,525 builds checked with both suites, 25 of the 53 builds that passed every final-turn test failed at least one earlier test."
  - "The paper notes that the top two configurations switched order when earlier requirements still in force were added, so a final-turn-only leaderboard can rank agents differently."
  - "Scores depend on the browser harness, scripted input, and game implementation; a single-run pass rate is not the same quantity as the fitted Overall Module Score."
  - "The 65 games and public test definitions may enter future coding-agent training data, so report the evaluation date and avoid treating a public leaderboard row as an uncontaminated model measurement."
recommended_usage:
  - "Evaluate the delivered build with both final-turn and retained earlier-requirement suites; do not report a final-turn score as if it covered the whole request history."
  - "Record the agent harness, model version, browser, and retry budget, because the benchmark measures the full coding loop rather than a one-shot model response."
  - "Use replay results to diagnose when a regression was introduced, not only to compute a single rank."
  - "Keep a held-out set of new game requests or new games for deployment decisions; this preview release is best used as a regression suite and diagnostic."
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: []
last_reviewed: "2026-12-28"
enrichment_status: draft
enrichment_notes: "Reviewed 2026-12-28. Official: project site 3dgameagentbench.github.io, GitHub suyoumo/3DGameAgentBench, arXiv:2612.41291 (posted 2026-12-24; 65 games, 529 requests, 1,071 tests). Leaderboard, README commands, and CSV reference fetched. No hands-on run."
tags:
  - code-gen
  - agents
  - evaluation
  - benchmark
  - vision
---

## Overview

3DGameAgentBench tests coding agents over multi-turn game-building sessions rather than one-shot programming tasks. Posted on 2026-12-24, it follows 65 browser-based 3D games through 529 user requests and replays selected tests to see whether earlier features survive later changes. The benchmark is useful because a game can pass every test for the latest request while silently breaking a rule the user still expects.

## What it Measures (and what it doesn’t)

- **Measures:** final-build behavior and change persistence for coding agents, using the Overall Module Score and replayed earlier-requirement tests across 65 games.
- **Does not measure:** code readability, maintainability, security, asset originality, long-term maintainability after delivery, or general coding ability outside browser 3D games.

## Dataset & Protocol

Each game progresses through 5–11 turns on average, producing saved builds for 529 requests across nine genres. The evaluator launches a build in Chromium, sends player inputs, and checks resulting state and frames against request-specific expectations. The delivered build supplies the leaderboard score, while earlier builds are replayed for regression analysis. A scene criterion passes only when all required cases pass; incomplete evidence is recorded as UNKNOWN rather than a pass.

- **Dataset:** 3DGameAgentBench 1.0 Preview: 65 browser-based 3D games spanning nine genres, 529 user requests, and 1,071 behavior tests.
- **Dataset URL:** https://github.com/suyoumo/3DGameAgentBench
- **Evaluation setup:** Run each saved game build in Chromium with scripted player inputs. Test expectations come from the request history, including earlier requirements still in force. Rank agents on the delivered build with Overall Module Score and replay selected earlier tests to find when a feature broke or whether a requested change persisted; unresolved checks remain UNKNOWN.
- **Version:** 3DGameAgentBench 1.0 Preview (arXiv:2612.41291, posted 2026-12-24)

## Metrics

- **Overall Module Score (%)** — higher is better — Leaderboard metric fitted over module-level behavior tests on the delivered build.
- **matches final-turn behavior tests** — higher is better — Share of checks for the latest request that pass on the delivered build.
- **earlier-requirement regressions** — lower is better — Number of previously working behaviors that fail when earlier tests are replayed.

The headline Overall Module Score is a fitted aggregate over module-level behavior tests, not a raw pass rate on one run. Final-turn test matches measure whether the latest request was implemented. Regression counts capture features that worked earlier and broke later; lower is better. The README notes that a single run's pass rate and the optional IRT-DW2 report measure different quantities.

## How to Run

The repository uses Python 3.12 or newer and uv. From the checkout root, install Chromium for Playwright, scan the example tasks, and import a run before inspecting the scoring specification.

```bash
git clone https://github.com/suyoumo/3DGameAgentBench.git
cd 3DGameAgentBench
uv run playwright install chromium
uv run arena-batch scan examples/tasks
uv run arena-batch import examples/tasks --game T001 --harness builtin-python --concurrency 1
```

The repository README documents the two-round example, the preflight and scoring steps, and the optional earlier-test suite. Keep the generated results pack and its launch plan so a reported score can be traced back to the inputs and harness configuration.

## Known Issues, Leakage & Gaming Risks

- Final-turn tests can miss broken earlier features: among 1,525 builds checked with both suites, 25 of the 53 builds that passed every final-turn test failed at least one earlier test.
- The paper notes that the top two configurations switched order when earlier requirements still in force were added, so a final-turn-only leaderboard can rank agents differently.
- Scores depend on the browser harness, scripted input, and game implementation; a single-run pass rate is not the same quantity as the fitted Overall Module Score.
- The 65 games and public test definitions may enter future coding-agent training data, so report the evaluation date and avoid treating a public leaderboard row as an uncontaminated model measurement.

Regression detection depends on test coverage: if an earlier requirement was never converted into a behavior test, breaking it will not lower the replay score. Game bugs and browser timing can also create unresolved or flaky checks, which is why the format separates UNKNOWN from failure. Public recordings and test definitions make contamination plausible for models trained after the release; report the evaluation date and version with every score.

## How to Interpret Scores

- A high Overall Module Score on a delivered build does not prove that the agent preserved earlier requirements; read the replay results beside it.
- Compare configurations only on the same benchmark version, game set, and harness; the preview label signals that the test suite and ranking method may still change.
- Do not translate a single-run pass rate directly into a leaderboard Module Score; the fitted score and raw run metric answer different questions.
- Human player-preference comparisons are a separate signal: the README reports a 0.891 Spearman correlation between Module Score and human Elo across 11 configurations, not an identity.

## Recommended Usage

- Evaluate the delivered build with both final-turn and retained earlier-requirement suites; do not report a final-turn score as if it covered the whole request history.
- Record the agent harness, model version, browser, and retry budget, because the benchmark measures the full coding loop rather than a one-shot model response.
- Use replay results to diagnose when a regression was introduced, not only to compute a single rank.
- Keep a held-out set of new game requests or new games for deployment decisions; this preview release is best used as a regression suite and diagnostic.

Use the benchmark as a regression harness for a coding-agent product, with new games and request histories held outside the public set. When selecting a model, inspect which subsystems fail most often, especially core mechanics and controls, because aggregate scores can hide a cluster of failures in one module.

## Related Benchmarks

SWE-bench and SWE-bench Pro measure repository-level issue repair, while this benchmark targets multi-turn generative coding inside a running game. Terminal-Bench and OSWorld cover different computer-use environments; 3DGameAgentBench is the closer fit when requirements change during development and earlier features must remain intact.

## Relation to the Arsenal

This benchmark supports the coding-agent and agent-harness evaluation lane in the Arsenal. Use it with trace and harness tooling to connect a failed behavior test to the agent action that caused it, and with evaluation tips on regression suites and replayable test fixtures. Its multi-turn structure makes it a useful complement to one-shot code benchmarks.

## Resources

- [Project site](https://3dgameagentbench.github.io/)
- [Leaderboard](https://3dgameagentbench.github.io/#leaderboard)
- [GitHub repository](https://github.com/suyoumo/3DGameAgentBench)
- [Paper (arXiv:2612.41291)](https://arxiv.org/abs/2612.41291)

---
*Last reviewed: 2026-12-28 by repo-maintainer*
