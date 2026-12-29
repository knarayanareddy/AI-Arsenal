---
id: "murali-2026-editrl"
title: "EditRL: Adapting Coding Agents to Proprietary Code with Static Analysis and Execution Feedback"
phase: "agents-and-reasoning"
venue: "arxiv-preprint"
year: 2026
authors:
  - "Murali, V."
  - "Ugare, S."
  - "Yin, P."
  - "Chandra, S."
arxiv_id: "2612.39703"
arxiv_url: "https://arxiv.org/abs/2612.39703"
pdf_url: "https://arxiv.org/pdf/2612.39703"
code_url: null
venue_url: null
practical_applicability: "medium"
reproduction_status: "no-code"
result_status: "current"
has_code: false
tldr: "EditRL adapts coding agents to proprietary code with agentic RL on tasks mined from developer sessions, rewarding edits that pass both the type checker and a synthesized test; it raises joint pass rate from 71.7% to 85.4% on a large industrial monorepo."
key_contribution: "Synthesizes failing-before and passing-after tests for real developer edits and combines execution feedback with the codebase's type checker in the RL reward, so invalid API calls on unexecuted paths are penalized alongside behavioral failures."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags: ["agents", "code-gen", "training", "reasoning", "new-arrival"]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: "draft"
enrichment_notes: "Fetched 2026-12-28: arXiv:2612.39703 abs page (HTTP 200) and arXiv API; posted 2026-12-23. Industrial monorepo evaluation; no code URL. Reported gains are author-run; abstract-level review only."
---

## Overview

EditRL addresses the gap between public coding benchmarks, where each task includes a test, and proprietary codebases, where most real editing tasks have no tests. Reinforcement learning with execution feedback can help agents adapt to unfamiliar languages and frameworks, but a test only exercises the paths it covers; invalid API calls on unexecuted paths can slip through. EditRL mines tasks from real developer-agent sessions, synthesizes a test for each task, and verifies through execution that the test fails before the reference edit and passes afterward. Its reward requires an edit to pass both the codebase's type checker and the synthesized test. Evaluation uses held-out editing tasks from a large industrial monorepo.

## Why it's in the Arsenal

- It targets a real enterprise bottleneck: adapting coding agents to private code where tests are missing but a static type checker exists.
- The reward combines two complementary signals, static analysis and execution, rather than relying on either alone; ablations show each improves mainly the check it rewards.
- It reports results on a large industrial monorepo, including gains that grow with edit size, rather than only on public benchmark tasks.

## Core Contribution

EditRL contributes a task-mining and reward-design pipeline for adapting coding agents to proprietary repositories. Tasks come from real developer-agent sessions. For each task, the method synthesizes a test and verifies through execution that it fails before the reference edit and passes after it. The reinforcement-learning reward then requires both a static check using the repository's type checker and a dynamic check using the synthesized test. This combination matters because the static check catches invalid API calls on paths the test never executes, while the dynamic check evaluates intended behavior on the paths it does execute. Either signal alone can reward an incorrect edit, so the contribution is the joint reward and the task-construction process.

## Key Results

On held-out editing tasks from a large industrial monorepo, EditRL raises the share of edits that pass both the static type check and the synthesized test from 71.7% to 85.4%, which the authors report as 8.9 points above Muse Spark 1.3, while using fewer tokens. Gains over the starting model grow with edit size, reaching 17.4 points on the largest edits. Ablations show that static feedback alone improves primarily the static check and execution feedback alone improves primarily the dynamic check. Combining the signals yields roughly twice the pass@1 gain of static feedback alone and about four times that of execution feedback alone. The abstract does not name the monorepo or the base model.

## Methodology

EditRL mines editing tasks from real developer-agent sessions in a proprietary codebase. For each task, it synthesizes a test and validates the test with execution: failing before the reference edit and passing afterward. The agent is trained with reinforcement learning where reward requires passing both the type checker and the synthesized test. Evaluation compares held-out tasks against starting models and baselines, with ablations isolating static feedback, execution feedback, and their combination. The abstract does not give the RL algorithm, task count, model sizes, or how synthesized tests are filtered for flakiness or leakage.

## Practical Applicability

For teams adapting coding agents to an internal monorepo, EditRL suggests using the type checker as a dense, cheap signal alongside synthesized tests rather than waiting for full test coverage. The practical steps are: mine real edits with reference diffs, synthesize a test only when it can be shown to fail before and pass after, and reward edits that satisfy both static and dynamic checks. This is most useful for strongly typed codebases with a fast type checker. Watch for reward hacking against the synthesized tests and for tests that overfit the reference patch. Because type checking catches API misuse on unexecuted paths, it is especially valuable for languages and frameworks underrepresented in the agent's training data.

## Limitations & Critiques

The evaluation is on one unnamed industrial monorepo, so results may not transfer to other languages, build systems, or repositories with weaker type coverage. Synthesized tests can be incomplete, flaky, or biased toward the reference patch; the abstract does not describe test filtering or how many synthesized tests were rejected. The reward uses the same codebase's type checker, which can be slow or unavailable for some edits, and the abstract does not report compute or wall-clock training cost. Outcomes such as 85.4% joint pass rate still leave 14.6% of edits failing at least one check. No code URL is linked, and no independent reproduction was identified as of 2026-12-28.

## Reproductions & Follow-up Work

The industrial monorepo and EditRL training code are not public in the arXiv record. No independent reproduction of the static-plus-execution reward results was identified as of 2026-12-28.

## Relation to the Arsenal

EditRL belongs with coding-agent and training work in agents-and-reasoning. It complements DiffScope, which tests coding-agent harness behavior rather than model edits, and Task Compilers, which uses coding agents offline to build visual-control specialists. EditRL focuses on adapting the editing agent itself with static and dynamic reward signals.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.39703)
- [arXiv](https://arxiv.org/abs/2612.39703) — record and abstract checked 2026-12-28
