---
id: xia-2026-skillrl
title: 'SkillRL: Evolving Agents via Recursive Skill-Augmented Reinforcement Learning'
phase: training-and-alignment
venue: neurips
year: 2026
authors:
  - 'Xia, P.'
  - 'Chen, J.'
  - 'Wang, H.'
  - 'Liu, J.'
  - 'et al.'
arxiv_id: '2602.08234'
arxiv_url: https://arxiv.org/abs/2602.08234
pdf_url: https://arxiv.org/pdf/2602.08234
code_url: https://github.com/aiming-lab/SkillRL
venue_url: null
practical_applicability: medium
reproduction_status: code-available
result_status: current
has_code: true
tldr: 'SkillRL distills noisy agent trajectories into a hierarchical SkillBank, retrieves relevant general and task-specific heuristics, and lets the skill library co-evolve with the policy during reinforcement learning.'
key_contribution: 'Introduces experience-based distillation into a hierarchical skill library, adaptive retrieval of general and task-specific heuristics, and a recursive evolution loop that updates skills alongside the RL policy while reducing token footprint.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - agents
  - training
  - rlhf
  - reasoning
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: 'Reviewed 2026-12-26: https://arxiv.org/abs/2602.08234 record (title, authors, abstract). Independent: OpenAlex citation record https://openalex.org/W7128545450 (450 citations; NeurIPS 2026); Hugging Face Papers (https://huggingface.co/papers/2602.08234). Code https://github.com/aiming-lab/SkillRL resolved. Abstract/metadata check; no reproduction.'
---

## Overview

SkillRL targets a weakness of memory-based LLM agents: storing raw past trajectories is redundant and noisy, so agents struggle to extract reusable behaviour that generalizes to new tasks. The framework uses experience-based distillation to build a hierarchical skill library called SkillBank, retrieves general and task-specific heuristics adaptively, and lets the library co-evolve with the agent's policy during reinforcement learning. The authors report gains on ALFWorld, WebShop and seven search-augmented tasks.

## Why it's in the Arsenal

- It turns raw agent experience into structured skills rather than retrieving long trajectory transcripts, addressing token cost and noise together.
- The skill library evolves with the policy, so the agent's behavioural abstractions are not frozen at the start of RL training.
- Evaluation spans embodied household tasks, shopping and search-augmented tasks, giving a broader view than one environment.

## Core Contribution

SkillRL connects experience distillation with reinforcement learning. An experience-based distillation mechanism converts raw trajectories into a hierarchy of skills in SkillBank. At decision time, an adaptive retrieval strategy selects general heuristics or task-specific skills depending on the situation. During RL, a recursive evolution mechanism updates the skill library as the policy improves, so skills and behaviour change together. The paper reports lower token footprint alongside better task performance.

## Key Results

- SkillRL builds a hierarchical SkillBank through experience-based distillation, uses adaptive retrieval for general and task-specific heuristics, and co-evolves the library with the agent policy during reinforcement learning (2026).
- On ALFWorld, WebShop and seven search-augmented tasks, the paper reports state-of-the-art performance with gains over strong baselines exceeding 15.3%, while reducing the agent's token footprint (2026).
- The method maintains robustness as task complexity increases in the reported experiments, and a public code repository is linked from the arXiv record (2026).

## Methodology

The framework collects trajectories from the agent, distills them into higher-level reusable skills, and organizes those skills hierarchically in SkillBank. A retrieval policy decides which general or task-specific heuristics to inject into the agent's context for the current task. During RL, skill discovery and policy optimization alternate: the updated policy produces new experiences, and the skill library evolves to reflect improved behaviour. Evaluations run on ALFWorld, WebShop and seven search-augmented tasks, comparing success and robustness against strong baselines while tracking token use.

## Practical Applicability

If your agent stores full past trajectories and spends many tokens replaying them, distil those experiences into compact, retrievable skills with scope labels such as general versus task-specific. Let the skill library update after policy changes, otherwise stale skills can mislead the improved agent. Measure success and prompt tokens together, as SkillRL does, and test on tasks of increasing complexity to check whether the hierarchy generalizes beyond the scenarios used to discover skills.

## Limitations & Critiques

The abstract reports an aggregate gain over baselines exceeding 15.3% but does not give per-environment scores, model backbones, baseline names or token-count figures, so the magnitude and consistency across tasks cannot be checked here. All reported tasks are simulated agent environments; transfer to open-ended computer use or enterprise workflows is untested. Skill extraction can encode spurious shortcuts if experience is noisy, and recursive co-evolution could reinforce those shortcuts; the abstract does not analyze this failure mode. No independent reproduction was identified as of 2026-12-26; the linked repository resolved but was not run.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-26. The arXiv page links the aiming-lab/SkillRL repository, which resolved on 2026-12-26; code and environments were not exercised here. Follow-up work may test skill evolution with other RL objectives or stronger safety filtering; no such results are recorded here.

## Relation to the Arsenal

SkillRL sits beside agent-memory entries such as MemoryAgentBench and adaptive retrieval work, and beside reinforcement-learning post-training papers. It is relevant when an agentic RL loop needs compact experience reuse instead of raw trajectory memory.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2602.08234)
- [arXiv](https://arxiv.org/abs/2602.08234)
- [Official Code](https://github.com/aiming-lab/SkillRL)
