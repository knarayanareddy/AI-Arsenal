---
id: claw-eval
name: Claw-Eval
version_tracked: null
artifact_type: framework
category: evaluation
subcategory: evaluation
description: "Human-verified agent benchmark and harness with 300 tasks, 2,159 rubrics, and Pass^3 scoring across completion, safety, and robustness"
github_url: "https://github.com/claw-eval/claw-eval"
license: MIT
primary_language: Python
org_or_maintainer: claw-eval
tags: [evaluation, agents, benchmark, tool-use, security]
maturity: beta
cost_model: open-source
github_stars: 981
github_stars_last_30d: 2
trending_score: 30
last_commit: "2026-12-28"
docs_url: "https://claw-eval.github.io/"
demo_url: null
paper_url: "https://arxiv.org/abs/2604.06132"
paper_id: null
phase: benchmark-and-eval
domain: [language, reasoning, safety-and-alignment]
relation_to_stack: [study-and-reference, build-on-top]
health_signals: [actively-maintained, research-origin, community-driven]
ecosystem_role:
  - "A rubric-based autonomous-agent benchmark that grades completion, safety, and robustness over repeated trials, using Pass^3 to penalise lucky single-run successes."
best_for:
  - "You want an agent benchmark that scores completion, safety, and robustness with human-verified tasks and rubrics rather than a single pass/fail test."
  - "You need repetition-aware scoring: Pass^3 requires success across three independent trials before a task counts."
  - "You are willing to run sandboxed agents with API keys for OpenRouter and, where needed, real web search."
avoid_if:
  - "You need a fully offline or zero-cost evaluation; the README quick start expects an OpenRouter key and a web-search key for tasks that need live search."
  - "You want a pure static question-answering benchmark; Claw-Eval targets autonomous agents with tools, sandboxes, and multi-turn tasks."
  - "You need a long-established benchmark with years of comparability; Claw-Eval is young, and its grader models and task set are still changing."
upstream_dependencies: []
downstream_consumers: []
alternatives: [agentcompass, harbor, inspect-evals]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: 'reviewed'
enrichment_notes: "Reviewed 2026-12-26. Official: claw-eval/claw-eval README, site, arXiv:2604.06132 and dataset; 300 tasks, 2,159 rubrics, nine categories and Pass^3 confirmed. Independent: AlphaSignal summary (https://alphasignal.ai/paper/claw-eval-catches-44-of-safety-violations-that-standard-ai-benchmarks-miss) confirms findings and scope. No evaluation run."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

Claw-Eval is an evaluation harness and benchmark for autonomous agents, with 300 human-verified tasks, 2,159 rubrics, and nine task categories covering completion, safety, and robustness. The leaderboard uses Pass^3 as its primary metric: a model must satisfy a task's success criteria in all three independent trials to earn credit. The repository publishes tasks, datasets on Hugging Face and ModelScope, a paper, and a live leaderboard. It targets configured agents running in sandboxes, including tasks that use real web access and multimodal fixtures.

## Why it's in the Arsenal

Agent benchmarks often report one successful run as a pass, which rewards luck and hides flakiness. Claw-Eval makes repeated reliability part of the score and pairs completion with safety and robustness rubrics. That makes it relevant to teams testing autonomous agents that can take consequential actions. The benchmark also documents its grader and user-agent models, which is necessary context because LLM-graded benchmarks depend on judge choices. It complements pass/fail execution benchmarks by grading process quality and repeated consistency.

## Architecture

Claw-Eval packages tasks as configurations with sandboxed execution. A model configuration file selects the agent and grader settings; `claw-eval batch` runs a configuration across tasks with `--sandbox` and `--trials`. The README says the primary metric was updated in March 2026 to Pass^3, with a strict criterion that all three trials pass. The quick start uses an OpenRouter key and a SerpDev key for web-search tasks, runs `scripts/test_sandbox.sh` to prepare sandbox fixtures, and stores complete fixtures on Hugging Face because of file-size limits. The README notes that grader and user-agent models are configuration choices, for example Gemini 3 Flash for general and multimodal tasks and Claude Opus 4.6 for multi-turn tasks. Multimodal and multi-turn configurations are separate from the general config.

## Ecosystem Position

Claw-Eval overlaps with [AgentCompass](./agentcompass.md) and [Harbor](./harbor.md), which also run agents in sandboxes with configurable harnesses, and with [Inspect Evals](./inspect-evals.md) for task-level evaluation. Its differentiator is the rubric-based, repeated-trial scoring across completion, safety, and robustness. Compared with [AgentEvals](./agentevals.md), which checks a captured trajectory against expectations, Claw-Eval supplies the tasks, execution environment, rubrics, and leaderboard. It is an alternative to Harbor's terminal-task focus when a team wants broader autonomous-agent task categories and reliability-aware scoring.

## Getting Started

The README recommends `uv`, Python 3.11, an OpenRouter key, and a web-search key for tasks that need live search. After preparing the sandbox fixture script, run the batch command:

```bash
pip install uv
uv venv --python 3.11
source .venv/bin/activate
export OPENROUTER_API_KEY=sk-or-...
export SERP_DEV_KEY=...
bash scripts/test_sandbox.sh
claw-eval batch --config model_configs/claude_opus_46.yaml --sandbox --trials 3 --parallel 16
```

Use `config_general.yaml`, `config_multimodal.yaml`, or `config_user_agent.yaml` for the other task groups. Full fixtures are on Hugging Face.

## Key Use Cases

1. **Reliability testing of autonomous agents**: run three trials per task and report Pass^3 instead of a single lucky success.
2. **Safety-aware model comparison**: use completion, safety, and robustness rubrics to see where a strong agent takes unsafe shortcuts.
3. **Multimodal agent evaluation**: run the multimodal config with the documented grader model to test visual and multi-format tasks.
4. **Multi-turn user-agent scenarios**: use the multi-turn config to exercise an agent against a simulated user and grade the full interaction.

## Strengths

- 300 human-verified tasks and 2,159 rubrics across nine categories, with completion, safety, and robustness dimensions.
- Pass^3 scoring explicitly measures reliability across three independent trials rather than single-run luck.
- Provides task configs, sandbox tooling, a paper, leaderboard, and public datasets.
- Documents grader and user-agent model choices, which helps readers judge comparability.

## Limitations

- Running the full suite requires external API keys, sandbox setup, and repeated trials; cost grows quickly with models, tasks, and trials.
- Grader model changes can change scores; the README names specific judge models, and any change breaks strict comparability with earlier runs.
- The project is young and has a small team; task coverage, rubrics, and configs may change between releases.
- Complete fixtures live outside the repository because of size limits, so offline reproducibility needs the dataset download.
- Public leaderboard scores are self-reported against the current protocol and have not been independently reproduced in this entry.

## Relation to the Arsenal

Claw-Eval is the rubric- and reliability-focused agent benchmark beside [AgentCompass](./agentcompass.md), [Harbor](./harbor.md), and [Inspect Evals](./inspect-evals.md). Pair it with [AgentEvals](./agentevals.md) to inspect trajectories that fail a rubric, and with [OpenEvals](./openevals.md) for lightweight output checks before a full Claw-Eval sweep.

## Resources

- [GitHub repository](https://github.com/claw-eval/claw-eval)
- [Claw-Eval leaderboard and documentation](https://claw-eval.github.io/)
- [Claw-Eval paper](https://arxiv.org/abs/2604.06132)
- [Claw-Eval dataset](https://huggingface.co/datasets/claw-eval/Claw-Eval)

---
*Last reviewed: 2026-12-26 by @repo-maintainer — draft; source documents fetched 2026-12-26.*
