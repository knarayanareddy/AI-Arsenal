---
id: gaia2
title: "GAIA2"
entry_type: benchmark
category: agents
modality: [text, code]
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "General agent behaviour in dynamic, asynchronous environments: search, execution, adaptability, temporal reasoning, ambiguity handling, and collaboration while events change independently of the agent."
metrics:
  - name: "overall accuracy"
    direction: higher
    notes: "Equal-weight average across the benchmark's capability dimensions"
  - name: "per-capability accuracy"
    direction: higher
    notes: "Reported for execution, search, adaptability, temporal reasoning, ambiguity handling, and collaboration"
protocol:
  dataset: "GAIA2 scenarios in the Meta Agents Research Environments (ARE) mobile universe"
  dataset_url: "https://huggingface.co/datasets/meta-agents-research-environments/gaia2"
  evaluation_setup: "Run an agent through ARE against smartphone-like apps and 101 tools, with a write-action verifier checking state changes. The validation set has 800 standard scenarios plus a 160-scenario mini subset and 320 augmentation scenarios."
  version: "GAIA2 / ARE release; private test set held by Meta and Hugging Face"
leaderboards:
  - name: "GAIA2 research leaderboard"
    url: "https://huggingface.co/spaces/meta-agents-research-environments/leaderboard"
    last_checked: '2026-12-25'
known_issues:
  - "The test set is private and leaderboard entries use the public validation set on a voluntary, non-controlled basis, so contamination and selective submission remain risks"
  - "The environment is simulated and app behaviour is defined by ARE; success does not transfer automatically to real mobile operating systems"
  - "Voluntary submissions can differ in harness, trial count, and tool permissions, which makes plain score comparisons fragile"
  - "GAIA2 is a successor to GAIA with write actions and time pressure; GAIA and GAIA2 scores are not comparable"
recommended_usage:
  - "Use GAIA2 to test whether an agent can handle asynchronous events, ambiguity, and multi-app workflows, not just static question answering"
  - "Report capability-level scores, the harness, trial count, and whether the mini or full validation set was used"
  - "Inspect trajectories for temporal mistakes and state corruption; aggregate accuracy hides which capability failed"
last_reviewed: '2026-12-25'
reference_paper: "froger-2026-gaia2"
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [gaia, appworld, tau-bench, tau2-bench]
enrichment_status: reviewed
enrichment_notes: "Verified against the Hugging Face dataset card, the Meta ARE evaluation guide, the GAIA2 leaderboard, and the ICLR 2026 paper (arXiv:2602.11964) on 2026-12-25. No hands-on run.\n\nPromoted draft→reviewed on 2026-12-25 by scripts/promote-drafts.js (review record complete, third-party signal present, coupling rules passed). Batch report: docs/reports/draft-promotion-2026-12-25.md"
tags: [evaluation, agents, tool-use, benchmark]
---

## Overview

GAIA2 extends the general-assistant idea of GAIA into a simulated, time-aware environment built on Meta's Agents Research Environments. Agents operate a phone-like set of apps with email, messaging, calendars, contacts, and other tools while the world continues to change.

The benchmark shifts evaluation from read-only search toward read-and-write behaviour. Scenarios include failing tools, ambiguous instructions, time constraints, and collaboration, which makes it closer to an operations or personal-assistant workload than a static QA task.

## What it Measures (and what it doesn’t)

Measures the ability to execute multi-step tasks, search for missing information, adapt when events or tool results change, respect deadlines, resolve ambiguous requests, and coordinate with other agents. The write-action verifier checks the state left behind rather than only the final text answer.

Does not measure open-ended assistant helpfulness, production reliability, long-term memory beyond a scenario, or GUI skill on real devices. It also does not isolate a model from the ARE harness that provides tools and time.

## Dataset & Protocol

- **Dataset:** 800 standard validation scenarios and 320 augmentation scenarios across ten universes, with 101 tools per universe; a 160-scenario mini set exists for cheaper iteration.
- **Dataset URL:** https://huggingface.co/datasets/meta-agents-research-environments/gaia2
- **Evaluation setup:** run the agent in ARE against the scenario, then verify state changes and task outcomes with the benchmark verifier. Report each capability separately and an equal-weight overall score.
- **Version:** GAIA2 public validation release; private test set is not distributed.

## Metrics

- **overall accuracy:** equal-weight aggregate across seven capability groups.
- **per-capability accuracy:** execution, search, adaptability, temporal reasoning, ambiguity handling, and collaboration breakdowns.

## How to Run

Use the Meta ARE framework and the evaluation guide for Gaia2, then submit validation-set results to the Hugging Face leaderboard.

```bash
git clone https://github.com/facebookresearch/meta-agents-research-environments
cd meta-agents-research-environments
# Follow the Gaia2 evaluation guide and link an agent to the ARE tools.
```

## Known Issues, Leakage & Gaming Risks

- The public validation set is the basis for leaderboard submissions; the private test set limits leaderboard verification.
- Submission is voluntary and not centrally run, so different agent scaffolds and trial counts can mix on one board.
- ARE is a simulator. Tool failures and app semantics are representative by design, but not identical to any real phone OS.
- Scenarios with time pressure can fail for harness scheduling reasons as well as reasoning reasons; inspect traces before blaming the model.

## How to Interpret Scores

Look at the capability table before the overall number. A high search score with weak temporal reasoning means the agent is not ready for scheduling or operations work. Treat small overall deltas as noise, because the test set is private and submissions are self-run.

## Recommended Usage

Use GAIA2 for agent evaluation that involves side effects, deadlines, and noisy tool output. It is a good companion to AppWorld for API-heavy coding agents and to tau2-bench for conversational tool use. Do not compare GAIA2 numbers with GAIA numbers.

## Related Benchmarks

- [GAIA](./gaia.md) — static general-assistant questions with tool use
- [AppWorld](./appworld.md) — app APIs and state-based verification
- [TAU-bench](./tau-bench.md) — customer-service tool-agent conversations
- [tau2-bench](./tau2-bench.md) — dual-control tool-agent-user tasks

## Relation to the Arsenal

GAIA2 is a current-generation agent benchmark for environments that change while the agent works. It fits the catalog's agent projects, observability playbooks, and tips about checkpoints, idempotent tools, and wall-clock budgets.

## Resources

- [Dataset (Hugging Face)](https://huggingface.co/datasets/meta-agents-research-environments/gaia2)
- [Leaderboard (Hugging Face)](https://huggingface.co/spaces/meta-agents-research-environments/leaderboard)
- [ARE evaluation guide](https://facebookresearch.github.io/meta-agents-research-environments/user_guide/gaia2_evaluation.html)
- [Paper (ICLR 2026)](https://arxiv.org/abs/2602.11964)
