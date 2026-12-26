---
id: workarena
title: "WorkArena"
entry_type: benchmark
category: agents
modality: [text, vision]
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "Knowledge-work tasks performed through the ServiceNow web interface, testing browser agents on forms, lists, dashboards, knowledge bases, and service catalogues."
metrics:
  - name: "success rate"
    direction: higher
    notes: "Share of task instances completed, scored by the environment"
  - name: "task coverage"
    direction: higher
    notes: "Reported by task family and WorkArena version because the suite spans simple and compositional tasks"
protocol:
  dataset: "WorkArena (33 task families, 19,912 instances) and WorkArena++ (682 compositional planning and reasoning tasks)"
  dataset_url: "https://github.com/ServiceNow/WorkArena"
  evaluation_setup: "Run an agent against a ServiceNow instance using BrowserGym and AgentLab, then score task completion in the environment. The unified BrowserGym leaderboard records the harness and task suite."
  version: "WorkArena (ICML 2024) and WorkArena++ (NeurIPS 2024)"
leaderboards:
  - name: "BrowserGym unified leaderboard"
    url: "https://huggingface.co/spaces/ServiceNow/browsergym-leaderboard"
    last_checked: '2026-12-25'
known_issues:
  - "Evaluation requires access to a ServiceNow instance, so setup cost and instance configuration affect reproducibility"
  - "The suite depends on a commercial platform whose UI and data model can change independently of the benchmark"
  - "WorkArena and WorkArena++ are distinct task suites; results should name which suite and version were run"
  - "BrowserGym and AgentLab versions, viewport settings, and prompt scaffolding can materially change scores"
recommended_usage:
  - "Use WorkArena when evaluating browser agents for enterprise knowledge-work workflows rather than public web shopping"
  - "Pin the ServiceNow instance image, BrowserGym version, and AgentLab configuration when reporting results"
  - "Report task-family breakdowns; aggregate success hides failures in forms, dashboards, or service-catalogue navigation"
last_reviewed: '2026-12-25'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [webarena, mind2web, theagentcompany]
enrichment_status: reviewed
enrichment_notes: "Verified against the ServiceNow/WorkArena repository, the BrowserGym leaderboard, and arXiv:2403.07718 and arXiv:2407.05291 on 2026-12-25. No hands-on run; suite sizes come from the papers.\n\nPromoted draft→reviewed on 2026-12-25 by scripts/promote-drafts.js (review record complete, third-party signal present, coupling rules passed). Batch report: docs/reports/draft-promotion-2026-12-25.md"
tags: [evaluation, agents, tool-use, benchmark]
---

## Overview

WorkArena evaluates browser agents on tasks that resemble knowledge work in an enterprise system. Built on ServiceNow and BrowserGym, it covers 33 task families and thousands of instances, from simple list filtering and form filling to dashboards and service catalogues.

WorkArena++ extends the idea with 682 compositional tasks that require planning and reasoning across multiple steps. Together they represent the enterprise-software side of browser-agent evaluation, which is closer to internal operations than to public-web navigation.

## What it Measures (and what it doesn’t)

Measures whether an agent can navigate a complex business web application, read its state, locate records, fill forms, and complete multi-step workflows under browser constraints.

Does not measure open-web research, API-only automation, or tasks outside the ServiceNow domain. It also does not measure how an agent performs on a customer's customized ServiceNow configuration, because the benchmark uses a controlled instance.

## Dataset & Protocol

- **Dataset:** WorkArena task instances and WorkArena++ compositional tasks.
- **Dataset URL:** https://github.com/ServiceNow/WorkArena
- **Evaluation setup:** start a ServiceNow instance, run the agent through BrowserGym and AgentLab, and score each task with the environment's checks. Use the unified BrowserGym leaderboard for cross-harness comparison.
- **Version:** WorkArena (ICML 2024) and WorkArena++ (NeurIPS 2024).

## Metrics

- **success rate:** share of completed task instances.
- **task-family breakdown:** results per task family and per WorkArena release.

## How to Run

The official path uses AgentLab with BrowserGym. Expect ServiceNow instance credentials and a browser environment.

```bash
git clone https://github.com/ServiceNow/WorkArena
cd WorkArena
# Follow the README to configure a ServiceNow instance and run AgentLab/BrowserGym.
```

## Known Issues, Leakage & Gaming Risks

- The commercial platform dependency is the largest reproducibility risk: UI updates and instance configuration can shift results.
- The task instances are public, so contamination through task text or screenshots is possible.
- BrowserGym defaults and viewport choices influence what the agent can see; compare only runs with similar observation settings.
- WorkArena's aggregate score spans very different task families, including simpler list operations and harder composition tasks.

## How to Interpret Scores

Read the task-family table and name whether the run used WorkArena or WorkArena++. A high aggregate with weak results on dashboards or service catalogues points to a specific browser skill gap. Treat small differences as noise unless the configuration and task suites match.

## Recommended Usage

Use WorkArena to evaluate browser agents for enterprise and internal-tool automation. It is a good companion to WebArena for public-web navigation and to TheAgentCompany for long-horizon professional workflows. Pin the instance and harness versions for repeatability.

## Related Benchmarks

- [WebArena](./webarena.md) — reproducible self-hosted web tasks
- [Mind2Web](./mind2web.md) — general web agent navigation benchmark
- [TheAgentCompany](./theagentcompany.md) — simulated workplace tasks with colleagues and tools

## Relation to the Arsenal

WorkArena is the enterprise browser benchmark in the catalog. It complements browser-agent projects, computer-use tools, and guidelines about screenshot resolution, accessibility trees, and deterministic test environments.

## Resources

- [WorkArena repository](https://github.com/ServiceNow/WorkArena)
- [WorkArena project page](https://servicenow.github.io/WorkArena)
- [BrowserGym unified leaderboard](https://huggingface.co/spaces/ServiceNow/browsergym-leaderboard)
- [WorkArena paper](https://arxiv.org/abs/2403.07718)
- [WorkArena++ paper](https://arxiv.org/abs/2407.05291)
