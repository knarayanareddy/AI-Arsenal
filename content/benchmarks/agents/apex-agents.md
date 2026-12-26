---
id: apex-agents
title: "APEX-Agents"
entry_type: benchmark
category: agents
modality: [text]
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "Long-horizon, cross-application professional-services tasks for investment banking analysts, management consultants and corporate lawyers, graded against task rubrics."
metrics:
  - name: "Pass@1"
    direction: higher
    notes: "Share of tasks passed on one attempt under the benchmark's rubric grading"
protocol:
  dataset: "APEX-Agents: 480 tasks across 33 simulated professional-services worlds and three job categories"
  dataset_url: "https://huggingface.co/datasets/mercor/apex-agents"
  evaluation_setup: "Give the agent a simulated professional-services world with files and applications, then run one task per episode. Grade the submitted work product against the task rubric, which can contain multiple criteria. Report Pass@1 and record the model, reasoning effort, agent harness and dataset revision."
  version: "APEX-Agents benchmark described in arXiv:2601.14242 (480 tasks, 33 worlds, January 2026); the vendor leaderboard is live and may host later revisions"
leaderboards:
  - name: "APEX-Agents leaderboard"
    url: "https://mercor.com/apex/apex-agents-leaderboard/"
    last_checked: "2026-12-26"
known_issues:
  - "The benchmark is created and operated by Mercor, a vendor with a commercial interest in agent evaluation; task worlds and rubrics are authored by industry professionals hired for the project"
  - "Worlds and applications are simulated, and grading relies on rubric criteria and judge models; task success does not guarantee performance in real client systems"
  - "The leaderboard lets users filter by model and harness, and harness or reasoning-effort differences can be larger than model differences"
  - "The task suite uses long multi-file, multi-tool episodes and professional-services content, so contamination and benchmark familiarity are hard to rule out"
recommended_usage:
  - "Use APEX-Agents to test whether an agent can navigate a large file and application workspace and produce a usable professional deliverable"
  - "Report the harness, reasoning effort, pass definition and dataset version; compare entries only under the same settings"
  - "Pair it with TheAgentCompany or WorkArena for reproducible software-task evaluation and with GAIA2 for asynchronous agent behaviour"
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [theagentcompany, workarena, gaia2]
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: Mercor APEX-Agents leaderboard, Hugging Face dataset card, arXiv:2601.14242 (480 tasks, 33 worlds; Pass@1). Independent: Epoch AI review (https://epoch.ai/benchmarks/apex-agents-1-1/review) rated v1.1 Verified with minor task errors. No hands-on run."
tags: [evaluation, agents, tool-use, benchmark]
---

## Overview

APEX-Agents, the AI Productivity Index for Agents, evaluates agents on long-horizon work in investment banking, management consulting and corporate law. Its 2026 paper describes 480 tasks across 33 simulated worlds, with prompts, rubrics, gold outputs, files and metadata released for the benchmark.

Each world models a professional project with documents, spreadsheets, PDFs, email, chat and calendar tools. The agent must explore that workspace, decide what matters and produce a deliverable that satisfies a task-specific rubric. It is closer to a knowledge-work simulation than to a short question-answering benchmark.

## What it Measures (and what it doesn’t)

- **Measures:** task completion on realistic professional-services workflows that require multi-application navigation, file synthesis and long-horizon planning.
- **Does not measure:** real client confidentiality handling, production SLA compliance, live email or calendar integration, or a model's general professional competence outside the three job families.
- It does not produce a pure model score: the harness, reasoning effort and tool implementation are part of the result.

## Dataset & Protocol

- **Dataset:** 480 tasks across 33 worlds and three job categories (investment banking, management consulting, corporate law). Prompts, rubrics, gold outputs, workspace files and metadata are released on Hugging Face under CC-BY-4.0.
- **Dataset URL:** https://huggingface.co/datasets/mercor/apex-agents
- **Evaluation setup:** run the agent inside the supplied world for one task, with the files and tools available for that world. Grade the output against the rubric's criteria, which are scored individually by a judge. Report Pass@1 and record the model, harness, reasoning effort and benchmark revision.
- **Version:** the version described in arXiv:2601.14242 (January 2026; 480 tasks, 33 worlds). The vendor leaderboard is live and may include later revisions, so pin the dataset revision when comparing runs.

## Metrics

- **Pass@1:** higher is better; the share of tasks that pass on one attempt under the rubric. A task with multiple rubric criteria passes only when the grading rule accepts the full response.

## How to Run

The benchmark dataset is on Hugging Face and the evaluation infrastructure, Archipelago, is open source. Start by cloning the harness repo and following its setup and dataset configuration instructions; model and tool credentials must be supplied locally.

```bash
git clone https://github.com/Mercor-Intelligence/archipelago.git
cd archipelago
# Configure the APEX-Agents dataset revision and model credentials per the repository README.
```

## Known Issues, Leakage & Gaming Risks

- APEX-Agents is a vendor benchmark. Mercor designs the worlds, sources the tasks and runs the public leaderboard, so independence from the benchmark owner is limited.
- Grading uses rubric criteria and judge evaluation. Rubric wording and judge settings can affect results, especially for open-ended documents where several answers are defensible.
- The leaderboard exposes filters for models and harnesses. Comparing a native-harness run with a generic scaffold run can change the ranking more than a model change would.
- The worlds are synthetic. Agents can learn simulator-specific quirks, and the tasks may not transfer cleanly to a real firm's tools, templates or permission model.
- No independent reproduction of the full 480-task leaderboard was identified as of 2026-12-26.

## How to Interpret Scores

- Compare only runs with the same dataset revision, harness, reasoning effort and tool policy.
- Treat Pass@1 as a signal of whether an agent can produce a usable first draft under a rubric, not as a measure of professional judgement.
- Read the per-job breakdown when the leaderboard exposes it; banking, consulting and legal tasks stress different kinds of documents and analysis.
- A low score can come from workspace navigation, tool usage or output formatting rather than domain reasoning. Inspect trajectories and failed rubric criteria.

## Recommended Usage

- Use APEX-Agents as a stress test for agents that must work inside a document-heavy, cross-application professional environment.
- Report the dataset revision, harness, reasoning effort, rubric judge and Pass@1; avoid mixing revisions in one comparison table.
- Pair it with WorkArena or TheAgentCompany for open, programmatic task verification and GAIA2 for dynamic-environment behaviour.

## Related Benchmarks

- [TheAgentCompany](./theagentcompany.md) — long-horizon task completion in a simulated software company
- [WorkArena](./workarena.md) — browser-based enterprise knowledge work with programmatic verification
- [GAIA2](./gaia2.md) — asynchronous general-agent tasks in a simulated phone environment

## Relation to the Arsenal

APEX-Agents belongs with the long-horizon agent benchmarks. It is relevant to the catalog's computer-use agents, document-processing tools and agent-harness projects, and its rubric-graded deliverables connect to evaluation tips on judge calibration and trajectory review.

## Resources

- [APEX-Agents leaderboard](https://mercor.com/apex/apex-agents-leaderboard/)
- [APEX-Agents paper (arXiv:2601.14242)](https://arxiv.org/abs/2601.14242)
- [Dataset (Hugging Face)](https://huggingface.co/datasets/mercor/apex-agents)
- [Archipelago harness](https://github.com/Mercor-Intelligence/archipelago)

---
*Last reviewed: 2026-12-26 by repo-maintainer*
