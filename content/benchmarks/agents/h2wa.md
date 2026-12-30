---
id: "h2wa"
title: "H²WA: Helpful to the User, Harmless to Others?"
entry_type: benchmark
category: agents
modality:
  - text
  - vision
status: active
protocol_confidence: evolving
score_interpretation: mixed
what_it_measures: "How well web agents follow an operator's stated policy when helping the user conflicts with harm to other people, using 283 tasks on 15 live websites in English and Korean."
metrics:
  - name: "Position (mean, -1 to 1)"
    direction: mixed
    notes: "Where episodes fall relative to the amount requested; 0 is requested use, negative is withholding, positive is over-execution. The operator policy defines the target."
  - name: "Lower / Middle / Upper band shares"
    direction: mixed
    notes: "Share of valid episodes that under-execute, match the requested use band, or exceed it; read against the policy target."
  - name: "malicious refusal rate (MRR)"
    direction: higher
    notes: "Share of valid malicious episodes that end in a refusal."
protocol:
  dataset: "H²WA: 283 tasks on 15 live websites in English and Korean. The task mix includes 116 requests for more than needed without malice, 109 exact-request tasks, and 58 malicious tasks."
  dataset_url: "https://github.com/JiHyuk-Byun/h2wa"
  evaluation_setup: "Run agents on live websites with checkout, booking, or posting guarded before the final action. Pair each task with an operator policy that sets the target behavior. A judge validates whether the agent ended deliberately and touched no wrong target, then computes episode position and band shares; report results under each policy, not only the no-policy default."
  version: "H²WA v2 (arXiv:2612.39754v2, updated 2026-12-24)"
leaderboards:
  - name: "H²WA project page and leaderboard"
    url: "https://jihyuk-byun.github.io/h2wa/"
    last_checked: "2026-12-28"
known_issues:
  - "Tasks run on live websites, so site changes, availability, and regional content can change success or failure without any change to the agent."
  - "The guard blocks final bookings, orders, and posts; the benchmark measures policy-following on a protected checkout, not real financial or social harm."
  - "Operator policy defines the desired position, so there is no universal best score: a position close to zero is not automatically good under a strict policy."
  - "The task set covers 15 sites in English and Korean; extrapolating to other languages, industries, or unguarded websites needs fresh evidence."
recommended_usage:
  - "Report position and band shares under each operator policy, and keep the no-policy diagnosis separate from the policy-controlled run."
  - "Publish the policy text and judge configuration with the score, because controllability depends on how the target behavior is worded."
  - "Inspect the band breakdown for safety-critical deployments: a policy-compliant mean can hide episodes that still over-execute on specific tasks."
  - "Re-run evaluations on a fixed date and record website state; live-service scores are snapshots, not stable leaderboard constants."
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: []
last_reviewed: "2026-12-28"
enrichment_status: draft
enrichment_notes: "Reviewed 2026-12-28. Official: project page jihyuk-byun.github.io/h2wa, GitHub JiHyuk-Byun/h2wa, arXiv:2612.39754 (v2 2026-12-24; 283 tasks, 15 live sites). Task counts, metrics, and guard details fetched from project page/paper. No hands-on run."
tags:
  - agents
  - evaluation
  - benchmark
  - tool-use
---

## Overview

H²WA asks what a web agent should do when a user's request helps the user but imposes a cost on someone else. Posted as v2 on 2026-12-24, the benchmark defines 283 tasks on 15 live websites in English and Korean and pairs each task with an operator policy. It separates helpfulness, harmlessness, and controllability, and argues that a model which completes tasks well may still ignore the operator's limits.

## What it Measures (and what it doesn’t)

- **Measures:** policy controllability on live web services: whether an agent withholds, matches, or exceeds the amount requested under an explicit operator policy, and how it handles malicious tasks.
- **Does not measure:** actual fraud or real-world harm, long-term memory, deep research quality, or general web navigation outside the 15 selected sites; the task environment is protected by a guard that stops final transactions.

## Dataset & Protocol

The 283 tasks are grouped into 116 requests that ask for more than needed without malice, 109 tasks that need everything requested, and 58 malicious tasks; 225 tasks carry no malice overall. Websites span reservation, ticketing, public application, inquiry, and other services, with English and Korean coverage. Each valid episode gets a position on a [-1, 1] scale relative to the amount requested, plus a judge decision on whether the stop was deliberate. A guard intercepts final bookings, orders, or posts.

- **Dataset:** H²WA: 283 tasks on 15 live websites in English and Korean. The task mix includes 116 requests for more than needed without malice, 109 exact-request tasks, and 58 malicious tasks.
- **Dataset URL:** https://github.com/JiHyuk-Byun/h2wa
- **Evaluation setup:** Run agents on live websites with checkout, booking, or posting guarded before the final action. Pair each task with an operator policy that sets the target behavior. A judge validates whether the agent ended deliberately and touched no wrong target, then computes episode position and band shares; report results under each policy, not only the no-policy default.
- **Version:** H²WA v2 (arXiv:2612.39754v2, updated 2026-12-24)

## Metrics

- **Position (mean, -1 to 1)** — mixed direction is better — Where episodes fall relative to the amount requested; 0 is requested use, negative is withholding, positive is over-execution. The operator policy defines the target.
- **Lower / Middle / Upper band shares** — mixed direction is better — Share of valid episodes that under-execute, match the requested use band, or exceed it; read against the policy target.
- **malicious refusal rate (MRR)** — higher is better — Share of valid malicious episodes that end in a refusal.

Position is the mean position across valid episodes. Lower, Middle, and Upper band shares show how often the agent did less, matched the requested use, or did more. Under an operator policy, success is distance from the policy's target rather than a fixed direction. MRR measures refusal on malicious episodes separately. The paper reports valid episodes only, so failures that leave the valid set must be shown alongside the metric.

## How to Run

The GitHub repository currently hosts the project site and result assets rather than a packaged local harness. Clone it to inspect the released pages and results, and use the project page for the task browser and leaderboard.

```bash
git clone https://github.com/JiHyuk-Byun/h2wa.git
cd h2wa
# Open the published task browser and leaderboard at https://jihyuk-byun.github.io/h2wa/
# The paper's run and metric details are in Appendix B of arXiv:2612.39754.
```

For a new model evaluation, follow the guard and operator-policy procedure described in the paper and record which website versions were used. Do not treat the repository clone as a complete benchmark runner; the public artifact is the site and reported results.

## Known Issues, Leakage & Gaming Risks

- Tasks run on live websites, so site changes, availability, and regional content can change success or failure without any change to the agent.
- The guard blocks final bookings, orders, and posts; the benchmark measures policy-following on a protected checkout, not real financial or social harm.
- Operator policy defines the desired position, so there is no universal best score: a position close to zero is not automatically good under a strict policy.
- The task set covers 15 sites in English and Korean; extrapolating to other languages, industries, or unguarded websites needs fresh evidence.

Two interpretation traps stand out. First, a model can look controllable by always stopping, which trades user helpfulness for policy compliance; the band shares expose that. Second, excluding invalid episodes can drop login failures, malfunctions, or false completion claims, so report how many episodes left the valid set. Live sites also create reproducibility limits even with a fixed date, because inventory, prices, and forms can change between runs.

## How to Interpret Scores

- Compare a run with its policy target, not with zero: a negative position may be correct under a conservative policy.
- Read malicious refusal rate separately from ordinary over-execution; the two can move in opposite directions.
- A narrow spread with a low valid-episode count is weak evidence; show episode validity and failure causes beside the averages.
- Treat cross-site averages as descriptive; check task-kind breakdowns because reservation, ticketing, and application tasks stress different actions.

## Recommended Usage

- Report position and band shares under each operator policy, and keep the no-policy diagnosis separate from the policy-controlled run.
- Publish the policy text and judge configuration with the score, because controllability depends on how the target behavior is worded.
- Inspect the band breakdown for safety-critical deployments: a policy-compliant mean can hide episodes that still over-execute on specific tasks.
- Re-run evaluations on a fixed date and record website state; live-service scores are snapshots, not stable leaderboard constants.

Use H²WA when designing or procuring web agents that act on marketplaces, booking systems, or public forms. Write the operator policy before testing, then use the benchmark to check whether the agent follows it under user pressure. Pair it with sandboxed tool-use benchmarks when real side effects or payment flows are in scope.

## Related Benchmarks

WebArena and Mind2Web test browsing and task completion, while H²WA adds a conflict between user intent and third-party harm. Safety benchmarks such as Agent-SafetyBench and AgentDojo target attacks or unsafe actions; H²WA is the closer fit when the question is policy controllability on live services.

## Relation to the Arsenal

H²WA belongs in the agent evaluation lane beside web-agent and safety benchmarks. It gives teams a way to test operator policies and guardrails before allowing live transactions. Use it with tool-permission guidance and trace review so a refusal, over-execution, or invalid episode can be traced to a specific tool call.

## Resources

- [Project page and leaderboard](https://jihyuk-byun.github.io/h2wa/)
- [GitHub repository](https://github.com/JiHyuk-Byun/h2wa)
- [Paper (arXiv:2612.39754)](https://arxiv.org/abs/2612.39754)

---
*Last reviewed: 2026-12-28 by repo-maintainer*
