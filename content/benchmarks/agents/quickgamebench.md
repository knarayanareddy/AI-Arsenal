---
id: "quickgamebench"
title: "QuickGameBench"
entry_type: benchmark
category: agents
modality:
  - vision
  - text
  - multimodal
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "How well AI systems play 20 short realtime browser games through the same screen, keyboard, and mouse interface as humans, without pausing the environment."
metrics:
  - name: "mean game score"
    direction: higher
    notes: "Per-game normalized score, averaged across the 20 games; the paper's human panel averaged 0.793."
  - name: "clear rate"
    direction: higher
    notes: "Share of runs that clear the game; the human panel cleared 72% and the strongest tested AI run cleared 31 of 60."
protocol:
  dataset: "QuickGameBench: 20 browser games of at most one minute each, with AI leaderboard runs, a five-person human panel, and a Harbor dataset version of the tasks."
  dataset_url: "https://hub.harborframework.com/datasets/gstar-2026-team-project/quick-game-bench"
  evaluation_setup: "Play each short game from frames to keyboard and mouse actions without pausing the environment. Give each AI system three trials per game, report mean score and clear rate per game and overall, and keep the human panel on its own leaderboard; use the Harbor tasks for reproducible solver runs and submission rows."
  version: "QuickGameBench release described in arXiv:2612.40075 (posted 2026-12-23)"
leaderboards:
  - name: "QuickGameBench AI leaderboard"
    url: "https://quickgamebench.com/leaderboard/"
    last_checked: "2026-12-28"
  - name: "QuickGameBench human leaderboard"
    url: "https://quickgamebench.com/leaderboard/humans/"
    last_checked: "2026-12-28"
known_issues:
  - "Games run on a real clock, so model latency, browser frame capture, tool calls, and network placement are part of the measured system and can change scores without a model change."
  - "The game set is small (20 one-minute games) and skewed toward short realtime control; it says little about long-horizon planning or open-ended software work."
  - "The games, recordings, exam, and leaderboard rows are public; future models may train on them, so a score is not an uncontaminated measure of general visual control."
  - "The human baseline comes from a five-person panel and a limited number of runs; use it as a directional reference rather than a precise population norm."
recommended_usage:
  - "Report per-game scores and clear rates beside the overall mean so a few easy games do not hide failures on the rest."
  - "Record the agent harness, frame rate, input latency, and trial count; compare systems only under the same realtime setup."
  - "Use the AI leaderboard for system-level comparisons and the human leaderboard as context, not as a direct equivalence claim."
  - "Reserve the public exam and recordings carefully; if you need an uncontaminated estimate, collect fresh games or holdout sessions."
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: []
last_reviewed: "2026-12-28"
enrichment_status: draft
enrichment_notes: "Reviewed 2026-12-28. Official: quickgamebench.com, GitHub gstar-2026-team-project/QuickGameBench, Harbor dataset, arXiv:2612.40075 (posted 2026-12-23; 20 games). Human and AI figures from abstract; README commands and leaderboard links fetched. No hands-on run."
tags:
  - agents
  - evaluation
  - benchmark
  - multimodal
  - vision
---

## Overview

QuickGameBench is a realtime visual-control benchmark posted on 2026-12-23. It asks AI systems to play 20 short browser games, each lasting at most one minute, through the same frames-in, keyboard-and-mouse-out loop that humans use, with no pause button while a model thinks. Across 18 AI systems and a five-person human panel, the paper reports a persistent gap between human play and the strongest tested agent.

## What it Measures (and what it doesn’t)

- **Measures:** whether an AI system can perceive a fast game screen, choose actions in real time, and clear short browser games under the same interface constraints as people.
- **Does not measure:** long-horizon strategy, software engineering ability, visual reasoning without a clock, or general computer-use capability; the games are deliberately short and arcade-like.

## Dataset & Protocol

The benchmark defines 20 browser games and records frames, keyboard, and mouse actions for each run. The README separates the AI leaderboard, the human leaderboard, the recordings, the exam, and a Harbor dataset that packages the games as tasks. For AI runs, every system plays each game three times; the paper reports per-game and aggregate results for 18 AI systems and a five-person human panel.

- **Dataset:** QuickGameBench: 20 browser games of at most one minute each, with AI leaderboard runs, a five-person human panel, and a Harbor dataset version of the tasks.
- **Dataset URL:** https://hub.harborframework.com/datasets/gstar-2026-team-project/quick-game-bench
- **Evaluation setup:** Play each short game from frames to keyboard and mouse actions without pausing the environment. Give each AI system three trials per game, report mean score and clear rate per game and overall, and keep the human panel on its own leaderboard; use the Harbor tasks for reproducible solver runs and submission rows.
- **Version:** QuickGameBench release described in arXiv:2612.40075 (posted 2026-12-23)

## Metrics

- **mean game score** — higher is better — Per-game normalized score, averaged across the 20 games; the paper's human panel averaged 0.793.
- **clear rate** — higher is better — Share of runs that clear the game; the human panel cleared 72% and the strongest tested AI run cleared 31 of 60.

The mean game score normalizes each game's result and averages across the 20 games; higher is better. Clear rate counts runs that finish the game's objective. Because the tasks are realtime, the score captures both perception and reaction speed; a system that pauses or takes long per-frame reasoning will lose turns even if its final action would be correct.

## How to Run

Clone the official repository to inspect the games and leaderboard pipeline, install the local environment with uv, and run the local server or tests. To submit a solver to the public leaderboard, follow the Harbor and solvers README files rather than uploading raw scores.

```bash
git clone https://github.com/gstar-2026-team-project/QuickGameBench.git
cd QuickGameBench
uv run pytest
uv run python -m framework.server
# Then follow harbor/README.md and solvers/README.md for a Harbor dataset run.
```

The leaderboard rows live in the repository's leaderboard directory and on the public site. Use the Harbor dataset URL for a packaged copy of the games; the site also exposes the final technical report.

## Known Issues, Leakage & Gaming Risks

- Games run on a real clock, so model latency, browser frame capture, tool calls, and network placement are part of the measured system and can change scores without a model change.
- The game set is small (20 one-minute games) and skewed toward short realtime control; it says little about long-horizon planning or open-ended software work.
- The games, recordings, exam, and leaderboard rows are public; future models may train on them, so a score is not an uncontaminated measure of general visual control.
- The human baseline comes from a five-person panel and a limited number of runs; use it as a directional reference rather than a precise population norm.

Because the games are short, a single dropped frame or an extra model round-trip can dominate a run. The benchmark tests a combined system of visual encoder, prompt, planner, and input harness, so a model comparison is only meaningful when those parts are held similar. The public exam and recordings also make memorization possible; watch for unusually strong results on familiar games and check the evaluation date.

## How to Interpret Scores

- A system close to the human mean on aggregate may still fail many individual games; inspect the per-game leaderboard before drawing a capability conclusion.
- Low clear rate with a moderate mean score usually means the agent makes partial progress but cannot finish tasks under time pressure.
- Rerun the evaluation on the same machine and network placement when comparing latency-sensitive agents; a distant model endpoint can erase an architectural advantage.
- Treat the human panel as a small reference sample, not a universal human ceiling; read the raw trial count before quoting a gap.

## Recommended Usage

- Report per-game scores and clear rates beside the overall mean so a few easy games do not hide failures on the rest.
- Record the agent harness, frame rate, input latency, and trial count; compare systems only under the same realtime setup.
- Use the AI leaderboard for system-level comparisons and the human leaderboard as context, not as a direct equivalence claim.
- Reserve the public exam and recordings carefully; if you need an uncontaminated estimate, collect fresh games or holdout sessions.

Use QuickGameBench as a stress test for realtime perception and action loops, especially when a team wants evidence beyond static screenshots or turn-based browser tasks. Pair it with longer-horizon agent benchmarks and with your own latency instrumentation; a loss here may reflect the serving path rather than visual reasoning.

## Related Benchmarks

OSWorld and WebArena test longer computer-use tasks, while QuickGameBench isolates sub-minute realtime game control. BrowserGym-style environments and 3DGameAgentBench cover adjacent interactive coding or browsing work; this benchmark is the better fit when reaction speed and continuous visual feedback are the core capability.

## Relation to the Arsenal

QuickGameBench belongs in the agent evaluation lane for realtime visual control. It complements computer-use, browser, and coding-agent benchmarks by putting the clock inside the task. Combine its scores with tracing of frame latency, action latency, and retry behaviour to distinguish a perception failure from a serving bottleneck.

## Resources

- [Official site](https://quickgamebench.com/)
- [AI leaderboard](https://quickgamebench.com/leaderboard/)
- [GitHub repository](https://github.com/gstar-2026-team-project/QuickGameBench)
- [Harbor dataset](https://hub.harborframework.com/datasets/gstar-2026-team-project/quick-game-bench)
- [Paper (arXiv:2612.40075)](https://arxiv.org/abs/2612.40075)

---
*Last reviewed: 2026-12-28 by repo-maintainer*
