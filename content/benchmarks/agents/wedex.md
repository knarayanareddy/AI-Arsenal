---
id: "wedex"
title: "WEDex"
entry_type: benchmark
category: agents
modality:
  - vision
  - text
  - multimodal
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "How well frontier models control a real bimanual robot with two five-fingered hands through camera images, a text state report, and tool calls that locate points, move arms, and shape hands across 33 everyday tasks."
metrics:
  - name: "trial success rate"
    direction: higher
    notes: "Share of human-judged trials that solve the task; 4,305 trials across seven models and 33 tasks."
  - name: "step completion rate"
    direction: higher
    notes: "Share of rubric steps completed in a trial; partial credit for progress."
  - name: "tasks solved in all ten trials"
    direction: higher
    notes: "A stricter repeatability measure; the 2026-12-24 paper reports that its top model solved 22 tasks at least once but only 5 in all ten."
  - name: "cost and time per run"
    direction: lower
    notes: "Secondary operational cost; leaderboard reports USD per run and minutes per run."
protocol:
  dataset: "WEDex: 33 real-world bimanual dexterous tasks, seven frontier models, 4,305 human-judged trials, with task cards, videos, and chart data on the project site."
  dataset_url: "https://github.com/worldEngineDev/WEDex-Harness"
  evaluation_setup: "At each decision, the model receives three camera images and a text state report and returns tool calls to locate points, move the arms, and shape the hands. Each model runs ten trials per task at the provider's high reasoning setting. A human judge scores each trial against a rubric of steps; report trial success, step completion, repeatability across ten trials, and cost/time."
  version: "WEDex release (arXiv:2612.40532, posted 2026-12-24)"
leaderboards:
  - name: "WEDex leaderboard"
    url: "https://worldengine.ai/wedex/"
    last_checked: "2026-12-28"
known_issues:
  - "Experiments run on a real robot with a shared harness and physical setup; hardware state, calibration, and trial scheduling can affect reproducibility and cost."
  - "Human judges score each trial against a rubric of steps, so inter-rater consistency and rubric interpretation matter alongside the model's actions."
  - "Success varies sharply across repeated trials: in the 2026-12-24 paper, the top model solved 22 tasks at least once but only 5 in all ten, so a single trial is a weak estimate."
  - "The benchmark is maintained by the harness authors, and the leaderboard ranks runs performed with their full harness; external results need matching camera, state-report, and tool definitions."
recommended_usage:
  - "Report success over all ten trials and the stricter all-ten success count, not just a best-of run."
  - "Keep step-completion scores and task-done calibration together; a model can complete partial steps yet declare success incorrectly."
  - "Record harness version, camera setup, calibration, and reasoning setting when comparing models or reproducing a leaderboard row."
  - "Use the MuJoCo keyboard demo and simulation harness to test tool-call plumbing before spending real-robot time."
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: []
last_reviewed: "2026-12-28"
enrichment_status: draft
enrichment_notes: "Reviewed 2026-12-28. Official: worldengine.ai/wedex, GitHub worldEngineDev/WEDex-Harness, arXiv:2612.40532 (posted 2026-12-24; 33 tasks, 7 models, 4,305 trials). README harness commands and leaderboard fetched. No robot run."
tags:
  - agents
  - multimodal
  - vision
  - evaluation
  - benchmark
  - tool-use
  - reasoning
---

## Overview

WEDex evaluates frontier models on real-world bimanual dexterity: two robot arms and two five-fingered hands controlled through camera images, a text state report, and tool calls. Posted on 2026-12-24, it covers 33 everyday tasks and 4,305 human-judged trials across seven models. The paper reports that the strongest model succeeds in 45.2% of trials and the weakest in 4.8%, with large drops when trials are repeated.

## What it Measures (and what it doesn’t)

- **Measures:** real-robot manipulation success, rubric step completion, repeatability across ten trials, and operational cost for models acting through a shared tool-based harness.
- **Does not measure:** general software or web capability, natural-language conversation quality, safety under human-robot contact, or dexterity outside the 33 task setup; the score is for a controlled real-robot environment.

## Dataset & Protocol

At each decision point the model sees three camera images and a text state report. Its tool calls locate points, move the arms, and shape the hands. Seven models each ran ten trials of every task with the full harness at high reasoning effort. Human judges scored each trial against a rubric of steps. The analysis also reports ablations that remove depth perception, calibration, or the library of hand postures.

- **Dataset:** WEDex: 33 real-world bimanual dexterous tasks, seven frontier models, 4,305 human-judged trials, with task cards, videos, and chart data on the project site.
- **Dataset URL:** https://github.com/worldEngineDev/WEDex-Harness
- **Evaluation setup:** At each decision, the model receives three camera images and a text state report and returns tool calls to locate points, move the arms, and shape the hands. Each model runs ten trials per task at the provider's high reasoning setting. A human judge scores each trial against a rubric of steps; report trial success, step completion, repeatability across ten trials, and cost/time.
- **Version:** WEDex release (arXiv:2612.40532, posted 2026-12-24)

## Metrics

- **trial success rate** — higher is better — Share of human-judged trials that solve the task; 4,305 trials across seven models and 33 tasks.
- **step completion rate** — higher is better — Share of rubric steps completed in a trial; partial credit for progress.
- **tasks solved in all ten trials** — higher is better — A stricter repeatability measure; the 2026-12-24 paper reports that its top model solved 22 tasks at least once but only 5 in all ten.
- **cost and time per run** — lower is better — Secondary operational cost; leaderboard reports USD per run and minutes per run.

Trial success rate is the share of trials that complete the task under the rubric. Step completion gives partial credit for rubric progress and separates near misses from no-progress runs. Tasks solved in all ten trials measures repeatability; the 2026-12-24 paper reports that its top model solved 22 tasks at least once but only 5 in all ten. Cost and time per run are operational measures, not capability scores.

## How to Run

Clone the harness repository, download and assemble the robot model, and run the MuJoCo keyboard demo first; it needs no robot and no API key. The commands below are the official quickstart.

```bash
git clone https://github.com/worldEngineDev/WEDex-Harness.git
cd WEDex-Harness
uv run --locked python scripts/download_assets.py
uv run --locked python -m we_harness sim --video --out outputs/keys
```

For hardware runs, connect the controller and follow the repository documentation for real-robot setup and evaluation. The project site hosts task cards, trial videos, and the data behind each chart; the leaderboard lists results with the full harness.

## Known Issues, Leakage & Gaming Risks

- Experiments run on a real robot with a shared harness and physical setup; hardware state, calibration, and trial scheduling can affect reproducibility and cost.
- Human judges score each trial against a rubric of steps, so inter-rater consistency and rubric interpretation matter alongside the model's actions.
- Success varies sharply across repeated trials: in the 2026-12-24 paper, the top model solved 22 tasks at least once but only 5 in all ten, so a single trial is a weak estimate.
- The benchmark is maintained by the harness authors, and the leaderboard ranks runs performed with their full harness; external results need matching camera, state-report, and tool definitions.

The harness and physical setup are inseparable from the score: a tool-call schema, camera placement, or state-report change can change success as much as a model upgrade. Trial variance is another major factor, with top models solving some tasks once but not repeatedly. The paper also finds that models can declare a task done incorrectly, so success claims should be checked against the rubric rather than trusted from the agent's own status message.

## How to Interpret Scores

- A high best-of success rate with low all-ten repeatability signals an unreliable policy under physical variation.
- Read step completion with trial success: a model can make progress on many trials while completing few.
- Do not compare a simulation-only or modified-harness run directly with the full-harness leaderboard; note which components were removed.
- Use cost per success, not cost per run alone, when comparing models with different success rates.

## Recommended Usage

- Report success over all ten trials and the stricter all-ten success count, not just a best-of run.
- Keep step-completion scores and task-done calibration together; a model can complete partial steps yet declare success incorrectly.
- Record harness version, camera setup, calibration, and reasoning setting when comparing models or reproducing a leaderboard row.
- Use the MuJoCo keyboard demo and simulation harness to test tool-call plumbing before spending real-robot time.

Use WEDex as a reference for evaluating embodied agents that act through tools on physical hardware. It shows why real-world evaluation needs repeated trials, human rubrics, and cost accounting. For a new robot platform, rebuild the task cards and rubric, and add safety checks for contact and emergency stop behaviour that the benchmark does not score.

## Related Benchmarks

Existing embodied and computer-use benchmarks such as OSWorld, WebArena, and AgentBench evaluate digital environments, while WEDex evaluates real bimanual manipulation. Robotics tasks in VSI-Bench and similar suites test perception or planning; WEDex is distinguished by a shared real-robot harness and human-judged trial scores.

## Relation to the Arsenal

WEDex belongs in the embodied-agent and tool-use evaluation lane. It connects multimodal perception, tool-call interfaces, and repeatable physical execution. Use it with the catalog's agent-harness and safety guidance, and keep harness versions and hardware state in every result record.

## Resources

- [Project site and leaderboard](https://worldengine.ai/wedex/)
- [GitHub harness repository](https://github.com/worldEngineDev/WEDex-Harness)
- [Paper (arXiv:2612.40532)](https://arxiv.org/abs/2612.40532)

---
*Last reviewed: 2026-12-28 by repo-maintainer*
