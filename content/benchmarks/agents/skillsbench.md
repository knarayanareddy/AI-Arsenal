---
id: skillsbench
title: "SkillsBench"
entry_type: benchmark
category: agents
modality: [text, code]
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "Whether packaged agent skills improve task completion on expert-curated, verifiable tasks, measured as paired with-Skills and without-Skills runs."
metrics:
  - name: "resolution rate"
    direction: higher
    notes: "Share of the 87 tasks solved, averaged over up to three trials"
  - name: "normalized gain"
    direction: higher
    notes: "Improvement from curated Skills relative to the no-Skills run for the same model-harness pair"
protocol:
  dataset: "SkillsBench v1.1, 87 tasks across 8 domains with curated Skills and deterministic verifiers"
  dataset_url: "https://github.com/benchflow-ai/skillsbench"
  evaluation_setup: "Run each model-harness configuration on the same task with and without the curated Skills package; grade with deterministic verifiers, track whether Skills were invoked, and report all trials. Runs use BenchFlow as the harness."
  version: "skillsbench@1.1 (87 tasks; leaderboard recomputed 2026-11-24)"
leaderboards:
  - name: "SkillsBench agent leaderboard"
    url: "https://skillsbench.ai/leaderboard"
    last_checked: '2026-12-25'
known_issues:
  - "Task count is small (87 tasks in 8 domains), and leaderboard configurations differ in timeouts and re-run settings"
  - "Paired gains depend on the harness and reasoning budget; a large gain for one model-harness pair does not imply the Skill helps every agent"
  - "With-Skills runs can ignore the Skill entirely; the leaderboard records Skill invocation rate, but an unused Skill should not be read as a skill failure or success without checking"
  - "The public task set and curated Skills are downloadable, so overfitting and contamination are open risks"
recommended_usage:
  - "Use paired no-Skills/with-Skills runs to test your own Skill packages, not only published aggregate rankings"
  - "Report the harness, timeout, reasoning effort, trial count, and Skill invocation rate with resolution rate and normalized gain"
  - "Prefer compact, focused Skills and test large bundles against a no-Skills baseline; larger bundles can add tokens without a matching gain"
last_reviewed: '2026-12-25'
reference_paper: "li-2026-skillsbench"
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [terminal-bench, harbor-index, gaia2]
enrichment_status: reviewed
enrichment_notes: "Verified against skillsbench.ai, the leaderboard page, the v1.1 release page, and arXiv:2602.12670 on 2026-12-25. No hands-on run; the task count and leaderboard configuration counts come from the v1.1 release note."
tags: [evaluation, agents, orchestration, tool-use, benchmark]
---

## Overview

SkillsBench tests the claim behind agent skills: packages of procedural knowledge loaded at inference time should help an agent solve expert tasks. It pairs each task with a curated Skill package and compares runs with and without that package under the same model and harness.

The benchmark is especially relevant to the 2026 shift toward markdown Skills, coding-agent plugins, and reusable checklists. Instead of asking whether a model knows a topic, it asks whether supplying a specific skill changes the outcome on a verifiable task.

## What it Measures (and what it doesn’t)

Measures task resolution under a deterministic verifier and, through pairing, whether curated Skills improve resolution for a given model-harness configuration. It also tracks whether the agent actually invoked the attached Skill.

Does not measure whether the Skill is well written for other models, long-term retention, or production reliability. It also does not separate the Skill's content from the quality of its packaging, description, and discovery mechanism.

## Dataset & Protocol

- **Dataset:** SkillsBench v1.1, 87 expert-curated tasks across eight domains, with curated Skills and deterministic verifiers.
- **Dataset URL:** https://github.com/benchflow-ai/skillsbench
- **Evaluation setup:** run each task in paired no-Skills and with-Skills conditions, with up to three trials per task; verify outputs and log Skill invocation. BenchFlow runs the experiments and public trajectories are released with the leaderboard.
- **Version:** v1.1; the paper reports 18 configurations while the live leaderboard tracks more configurations with differing timeouts.

## Metrics

- **resolution rate:** pass rate on the task verifier, per configuration.
- **normalized gain:** with-Skills gain normalized against the no-Skills baseline, used to compare model-harness pairs.
- **Skill invocation rate:** how often the agent read or used the attached Skill.

## How to Run

Start from the v1.1 release and the BenchFlow repository, then follow the dataset and harness instructions.

```bash
git clone https://github.com/benchflow-ai/skillsbench
cd skillsbench
git checkout v1.1
# Use the released registry, curated Skills, and verifiers with BenchFlow.
```

## Known Issues, Leakage & Gaming Risks

- A gain can come from a Skill that simply leaks the task answer or test pattern; the public release makes this an audit item.
- Non-invocation is common for some agents, so a null gain may mean the agent never opened the Skill.
- Comparing rows with different timeouts or trial counts overstates precision; each leaderboard row exposes the limits behind its scored trials.
- Task diversity is broad by domain but small in absolute count, so one or two tasks can move a configuration's rank.

## How to Interpret Scores

Read the paired columns together. The useful signal is the within-configuration gain, not the absolute rank of one model. A high with-Skills score paired with a low invocation rate suggests the result came from the base model rather than the Skill. Check task-level outcomes before generalizing a Skill pattern.

## Recommended Usage

Use SkillsBench as a template for your own Skill regression suite: pair every Skill change with a frozen no-Skill baseline and log invocation. It is also useful for choosing between small focused Skills and large exhaustive bundles. Pair with Terminal-Bench when the Skill is meant for coding or shell work.

## Related Benchmarks

- [Terminal-Bench](../../projects/benchmarks-and-evals/terminal-bench.md) — end-to-end command-line tasks
- [Harbor-Index](./harbor-index.md) — compact meta-suite across agent domains
- [GAIA2](./gaia2.md) — dynamic tool-use scenarios in simulated environments

## Relation to the Arsenal

SkillsBench gives the agent-skills and plugin-harness side of the catalog a concrete evaluation reference. It pairs well with the agent-skills guides, harness projects, and tips about context budgets and tool invocation.

## Resources

- [SkillsBench website](https://skillsbench.ai/)
- [Agent leaderboard](https://skillsbench.ai/leaderboard)
- [SkillsBench v1.1 repository](https://github.com/benchflow-ai/skillsbench)
- [Paper](https://arxiv.org/abs/2602.12670)
