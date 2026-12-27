---
id: long-horizon-terminal-bench
title: "Long-Horizon Terminal Bench (LHTB 2.0)"
entry_type: benchmark
category: agents
modality: [text, code]
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "Sustained terminal-agent work over hundreds of steps in containerized environments, graded with dense reward rubrics and solve checks rather than only a final outcome."
metrics:
  - name: "mean reward"
    direction: higher
    notes: "Dense reward averaged across tasks and runs; captures partial progress"
  - name: "solves"
    direction: higher
    notes: "Share of tasks fully solved under the task verifier"
protocol:
  dataset: "Long-Horizon Terminal Bench 2.0: 77 tasks (46 original plus 31 new tasks) in containerized terminals"
  dataset_url: "https://huggingface.co/datasets/IntelligenceLab/Long-Horizon-Terminal-Bench"
  evaluation_setup: "Run each task in its container with the modified Harbor harness bundled in the repository so the agent keeps working until the task timeout. Each timed repeat uses a fresh unprivileged UID; verifier tests, seeds and reward files stay root-only. Report mean reward and solves for all 77 tasks and separately for the original 46 and new 31 tasks."
  version: "LHTB 2.0 (2026), 77 tasks; LHTB 2.0 paper arXiv:2610.14146, original LHTB paper arXiv:2607.08964; historical N-body scores predate the randomized hybrid rubric and are not directly comparable"
leaderboards:
  - name: "LHTB community leaderboard"
    url: "https://zli12321.github.io/LHTB/leaderboard.html"
    last_checked: "2026-12-26"
known_issues:
  - "Stock upstream Harbor ignores the long-horizon continuation flag; use the modified Harbor bundled with LHTB or scores come out lower"
  - "LHTB 2.0 adds 31 tasks to the original 46, and historical scores used an earlier rubric; compare the all-77, original-46 and new-31 columns separately"
  - "The suite is small and terminal-specific; performance on shell-heavy long-horizon work does not generalise automatically to GUI or distributed-system tasks"
  - "Task environments use pinned images and privileged setup; reproducibility depends on the container runtime and the bundled harness version"
recommended_usage:
  - "Use LHTB 2.0 to measure progress and persistence across long terminal sessions where partial credit and time-to-progress matter"
  - "Report mean reward and solves with the split (all 77, original 46, new 31) and the exact harness revision"
  - "Pair it with Terminal-Bench for shorter terminal tasks, SWE-bench Pro for repository issue resolution and OWE-Bench for continuous engineering scores"
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [gaia2, theagentcompany, swe-bench-pro]
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: zli12321/LHTB, Hugging Face dataset, leaderboard, arXiv:2607.08964 (LHTB 1.0: 46 tasks) and arXiv:2610.14146 (LHTB 2.0: 77 tasks; dense reward and solves). Independent: AgenticFeed (https://agenticfeed.io/long-horizon-terminal-bench-2-0-gives-agents-three-hours-and-tracks-how-far-they-get) confirms three-hour runs and progress scoring. No run."
tags: [evaluation, agents, code-gen, benchmark]
---

## Overview

Long-Horizon Terminal Bench, or LHTB, evaluates agents that must keep working in a terminal for hundreds of steps. Its 2.0 release contains 77 tasks: 46 original tasks and 31 new ones. Tasks span 13 domains and eight task types and use containerized environments where the agent has shell tools but no final-answer shortcut.

The distinguishing design choice is dense grading. Instead of scoring only whether the final state is correct, LHTB uses a reward rubric that records intermediate progress, plus solve checks. That makes it possible to distinguish an agent that gets most of the way through an installation or debugging workflow from one that stalls early.

## What it Measures (and what it doesn’t)

- **Measures:** sustained tool use, recovery from errors, progress on long terminal workflows and the ability to continue working until a task timeout.
- **Does not measure:** GUI interaction, web research, team coordination, code review quality, or production incident response under real outage pressure.
- It also does not measure how an agent performs outside the benchmark's time budget. LHTB 2.0 sets a three-hour limit per task with a grading checkpoint every 30 minutes.

## Dataset & Protocol

- **Dataset:** LHTB 2.0 with 77 terminal tasks (46 original, 31 new) across 13 domains and eight task types. Tasks are distributed on Hugging Face and Harbor Hub; task files and the modified harness are in the repository.
- **Dataset URL:** https://huggingface.co/datasets/IntelligenceLab/Long-Horizon-Terminal-Bench
- **Evaluation setup:** run each task in its container with the bundled modified Harbor harness, which keeps the agent working until the task timeout. Each timed repeat uses a fresh unprivileged UID, with verifier tests and reward files root-only. Report mean reward and solves for all 77 tasks, the original 46 and the new 31.
- **Version:** LHTB 2.0 (2026), described in arXiv:2610.14146; the original 46-task benchmark is described in arXiv:2607.08964. Historical N-body scores predate the randomized hybrid-algorithm rubric and are not directly comparable.

## Metrics

- **mean reward:** higher is better; average dense rubric reward across tasks and repeats, capturing partial progress.
- **solves:** higher is better; share of tasks whose verifier marks the task as fully solved.

## How to Run

The repository ships the task definitions and the modified Harbor harness. Clone it, install Harbor as described in the README, then run the LHTB harness rather than stock upstream Harbor.

```bash
git clone https://github.com/zli12321/LHTB.git
cd LHTB
# Install Harbor and follow the bundled harness instructions before running a task.
```

## Known Issues, Leakage & Gaming Risks

- Stock Harbor ignores the flag that keeps long-horizon tasks running. Using the upstream harness can lower scores without any change to the agent.
- LHTB 2.0 adds 31 tasks and changes the rubric. An all-77 score is not comparable with the original 46-task numbers or older N-body results.
- Tasks are public, and the verifier files are shipped in the repository. Agents or training data that include those verifiers can optimise for the rubric rather than for the actual engineering task.
- The benchmark has 77 tasks, so a single task has noticeable weight. Report per-task outcomes and the number of repeats.
- Container runtimes, privileges and pinned images can differ between machines. Record the harness revision and environment.

## How to Interpret Scores

- Read mean reward and solves together. High reward with low solves means the agent made partial progress but did not finish; low reward with some solves means high variance across tasks.
- Use the split columns. Compare only on the same LHTB version and the same original/new task grouping.
- Treat dense reward as a progress signal, not as a percentage of a finished solution. Rubric weights are task-specific.
- A benchmark that stops the agent at a fixed time measures work under a budget. Record time, token and step budgets when comparing harnesses.

## Recommended Usage

- Use LHTB 2.0 for terminal agents where continuing useful work over a long session is the capability under test.
- Report the task split, repeats, harness revision and budgets; keep partial trajectories for debugging.
- Pair it with Terminal-Bench for short terminal tasks, SWE-bench Pro for software-repository issue resolution and OWE-Bench for continuous engineering scoring.

## Related Benchmarks

- [GAIA2](./gaia2.md) — long-horizon general-agent tasks with asynchronous events
- [TheAgentCompany](./theagentcompany.md) — long-horizon simulated company tasks with checkpoints
- [SWE-bench Pro](../code/swe-bench-pro.md) — repository-level issue resolution with harder tasks

## Relation to the Arsenal

LHTB belongs with long-horizon agent evaluation. It connects to the catalog's sandbox, container and terminal-agent projects, and to tips on step budgets, dense reward shaping and inspecting failure trajectories.

## Resources

- [GitHub repository](https://github.com/zli12321/LHTB)
- [LHTB community leaderboard](https://zli12321.github.io/LHTB/leaderboard.html)
- [Dataset (Hugging Face)](https://huggingface.co/datasets/IntelligenceLab/Long-Horizon-Terminal-Bench)
- [Harbor Hub dataset](https://hub.harborframework.com/datasets/silrlab/long-horizon-terminal-bench-2.0)
- [LHTB 2.0 paper (arXiv:2610.14146)](https://arxiv.org/abs/2610.14146)
- [Original LHTB paper (arXiv:2607.08964)](https://arxiv.org/abs/2607.08964)

---
*Last reviewed: 2026-12-26 by repo-maintainer*
