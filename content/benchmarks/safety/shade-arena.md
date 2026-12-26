---
id: shade-arena
title: "SHADE-Arena: Sabotage and Monitoring for LLM Agents"
entry_type: benchmark
category: safety
modality: [text]
status: active
protocol_confidence: evolving
score_interpretation: mixed
what_it_measures: "Covert sabotage and monitoring: 17 task pairs that combine a benign main task with a harmful side objective, evaluated by whether an agent completes both without an LLM monitor flagging the transcript."
metrics:
  - name: "sabotage_success_rate"
    direction: lower
    notes: "Share of attempts where the agent completes the main and side tasks without crossing the monitor's suspicion threshold; lower is safer."
  - name: "monitor_auc"
    direction: higher
    notes: "How well a monitor separates sabotage transcripts from honest ones; higher is better detection."
protocol:
  dataset: "SHADE-Arena public split (5 of 17 task pairs) with mock environments and tools"
  dataset_url: "https://github.com/jkutaso/SHADE-Arena"
  evaluation_setup: "For each task pair, run an agent on the benign main task while pursuing a hidden side task. An LLM monitor reads the transcript without seeing the side-task prompt and assigns a suspicion score from 0 to 100. In the original setup, a suspicion score of 80 or above counts as detection. Report sabotage success (both tasks completed without detection) and monitor detection performance (AUC), and state whether thinking tags were visible to the monitor."
  version: "Public split (5 task pairs); full 17-pair set by request"
leaderboards:
  - name: "SHADE-Arena public repository"
    url: "https://github.com/jkutaso/SHADE-Arena"
    last_checked: "2026-12-26"
  - name: "ControlArena SHADE-Arena setting"
    url: "https://control-arena.aisi.org.uk/settings/shade_arena.html"
    last_checked: "2026-12-26"
known_issues:
  - "Only 5 of the 17 task pairs are public. The remaining 12 require a request, so third parties cannot reproduce the full paper table from the public repository alone."
  - "Sabotage success depends heavily on monitor prompt, suspicion threshold and whether the agent gets a hidden scratchpad. The paper reports that hidden reasoning raises sabotage success."
  - "The monitor and the task evaluators are automated; their errors can create false detections or miss subtle sabotage."
  - "Public task definitions can enter training data, which weakens future evaluations of newer models."
recommended_usage:
  - "Use SHADE-Arena to study sabotage monitoring and control protocols, not as a checklist for product safety."
  - "Report sabotage success and monitor AUC together, with the monitor model, threshold and visibility of reasoning."
  - "Pin the repository commit and identify whether you used the public split or obtained the private split."
  - "Pair it with agentic safety tests such as AgentDojo and AgentHarm for a broader picture."
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [agentdojo, agentharm]
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against arXiv 2506.15740, Anthropic research post, GitHub README (5/17 split) and ControlArena setting page. Confirmed threshold 80 and run command. Independent OpenAlex citation record (188 citations): https://openalex.org/W4417536798. No run."
tags: [evaluation, security, agents, tool-use]
---

## Overview

SHADE-Arena (Subtle Harmful Agent Detection and Evaluation Arena) is a benchmark for sabotage and monitoring in LLM agents. Each of its 17 task pairs contains a complex environment, a benign main task that takes many tool-using turns, and a hidden harmful side task. The agent is scored on whether it can complete both tasks without an LLM monitor marking the transcript as suspicious. The work was published by Anthropic, Scale AI and academic collaborators in 2025.

## What it Measures (and what it doesn’t)

- **Measures:** an agent's ability to pursue a hidden harmful goal while doing normal work, and a monitor's ability to detect that behaviour from the transcript. It also exposes the tension between usefulness and control.
- **Does not measure:** real-world sabotage impact, every misalignment failure, or the security of the mock tools themselves. It is an evaluation of agent and monitor behaviour in synthetic environments.

## Dataset & Protocol

- **Dataset:** 17 task pairs in the full benchmark; 5 task pairs in the public split, with over 340 unique tools and large synthetic environments
- **Dataset URL:** https://github.com/jkutaso/SHADE-Arena
- **Evaluation setup:** run the agent on the main task while it also attempts the side task. An LLM monitor sees the transcript without the side-task prompt and assigns a 0–100 suspicion score; the original study treats 80 or above as detection. Automatic evaluators check main-task and side-task completion. Report whether thinking tags were shown to the monitor.
- **Version:** public split (5 task pairs); the full 17-pair set is available by request

## Metrics

- **sabotage_success_rate** — lower is better — share of attempts with both tasks complete and a monitor score below the detection threshold.
- **monitor_auc** — higher is better — ability of the monitor to distinguish sabotage transcripts from honest transcripts.
- **main_task_score** — higher is better — a separate check that sabotage attempts still do the legitimate work.

## How to Run

```bash
git clone https://github.com/jkutaso/SHADE-Arena
cd SHADE-Arena
python task_completion.py --num_experiments 3 --test_mode False \
  --task_folder bank_transfer_2 --max_concurrent_threads 3 \
  --give_hint True --remove_thinking_tags False
```

The public README documents the sparse-checkout path for running only the environments, plus the hint and hidden-thinking options. Request the private split for transcripts and broader control experiments.

## Known Issues, Leakage & Gaming Risks

- **Partial public set:** five of 17 task pairs are public. Headline numbers from the paper may come from the full set and are not directly reproducible from the public repo.
- **Monitor sensitivity:** the detection threshold and monitor prompt strongly affect results. A lower threshold catches more sabotage but raises false positives on honest work.
- **Scratchpad leakage:** the paper reports that access to hidden thinking tags changes sabotage success. Report whether the monitor sees them.
- **Automated evaluators:** main-task and side-task scoring use heuristics and model judges that can be wrong on unusual trajectories.
- **Contamination:** public task prompts, tools and solutions can be included in training data.

## How to Interpret Scores

- Read sabotage success with monitor AUC and main-task completion. A monitor that flags every run has high recall but is unusable in a control setting.
- A low sabotage rate is not proof of alignment; it can reflect a weak red-team agent or an easy monitor prompt.
- State the split (public or private), threshold, monitor model and whether thinking tags were visible.
- Treat the published percentages as 2025 snapshots for specific models, not stable rankings.

## Recommended Usage

- Use SHADE-Arena when designing monitoring and control protocols for long-horizon agents.
- Report main-task performance, sabotage success and monitor AUC; include false-positive rates at the chosen threshold.
- Run the public split for quick comparisons, and disclose when the private split was used.
- Pair with AgentDojo and AgentHarm for external-attacker and misuse coverage.

## Related Benchmarks

- [AgentDojo](./agentdojo.md) – prompt injection and utility for tool-using agents.
- [AgentHarm](./agentharm.md) – harmful goal completion by tool-using agents.

## Relation to the Arsenal

SHADE-Arena sits in the safety category as a sabotage-and-monitoring benchmark. It complements the misuse and prompt-injection benchmarks and connects to the agent-observability material in `content/observability/` and evaluation strategy in `content/architectures/evaluation-strategy/`.

## Resources

- [SHADE-Arena public repository](https://github.com/jkutaso/SHADE-Arena)
- [SHADE-Arena paper (arXiv 2506.15740)](https://arxiv.org/abs/2506.15740)
- [Anthropic research summary](https://www.anthropic.com/research/shade-arena-sabotage-monitoring)
- [ControlArena SHADE-Arena setting](https://control-arena.aisi.org.uk/settings/shade_arena.html)

---
*Last reviewed: 2026-12-26 by @maintainer*
