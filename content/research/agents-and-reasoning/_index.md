---
title: "Agents and Reasoning Research"
section: "research/agents-and-reasoning"
auto_generated: false
---

# Agents and Reasoning Research

## What belongs here

Chain-of-thought and other reasoning-elicitation prompting techniques, tool use and function calling, ReAct-style reasoning-plus-acting loops, multi-agent coordination, planning, self-reflection/self-critique loops, and agent-computer interface design for tasks like coding agents — papers whose primary contribution is how a model reasons through a problem or acts in an environment.

## What does NOT belong here

A paper about training a model to reason better (e.g. an RL-from-verifiable-rewards recipe like DeepSeek-R1) belongs in `training-and-alignment/`, since its primary contribution is a training technique, not a prompting or agent-architecture technique — this folder covers how you elicit or structure reasoning/action at inference time, not how you train a model to be better at it. A paper about evaluating agent or reasoning quality belongs in `evaluation-and-safety/`.

## Engineering frame

When I am building an agent loop or trying to improve a model's multi-step reasoning without retraining it, which prompting or orchestration technique should I reach for, and does it still hold up given how much of this is now built into model APIs directly (native function calling, reasoning-trained models)?

## Reading order guidance

- Start with [Chain-of-Thought Prompting Elicits Reasoning in Large Language Models](./wei-2022-chain-of-thought.md) — still the default technique for eliciting multi-step reasoning via prompting alone.
- Read [ReAct: Synergizing Reasoning and Acting in Language Models](./yao-2022-react.md) next — the reasoning-plus-acting loop shape underlying most agent frameworks in this catalog's tools and projects verticals.
- [Tree of Thoughts](./yao-2023-tree-of-thoughts.md) and [Self-Refine](./madaan-2023-self-refine.md) extend the reasoning-loop idea with explicit search and self-critique, respectively — read after the two above.
- [Toolformer](./schick-2023-toolformer.md) and [SWE-agent](./yang-2024-swe-agent.md) are both largely superseded-in-practice by built-in model capabilities (native function calling) and existing coding-agent tooling respectively — read them for the underlying design ideas, not as current implementation guidance.

## Papers in this phase

<!-- AUTO-GENERATED REGISTRY BELOW — do not edit -->

## Agents And Reasoning in This Phase

### Recently Added

- [False Frontiers: Diagnosing and Mitigating Co-Cheating in Self-Evolving Search Agents](./chen-2026-false-frontiers.md)
- [Mid-Harness: Scaling Actions Between Model and Harness for Terminal Agents](./kang-2026-mid-harness.md)
- [Rethinking Search Agents Beyond Weights: Harness Evolution via Recursive Self-Improvement](./liu-2026-searchevo.md)
- [AREX-2: Advancing Self-Improving Agents through Long-Horizon Reflective Tasks](./qian-2026-arex-2.md)
- [Learning Meta-Skills for Agent Harness Design in Test-Time AI4AI](./qian-2026-meta-skills.md)
- [Decentralized Agent Swarms: How Do Agents Communicate and Coordinate?](./shi-2026-decentralized-agent-swarms.md)
- [Skill-Venus: Towards Agent-Oriented Skill Search](./venus-team-2026-skill-venus.md)
- [Agent Error Dataset: Scaling 50,000 Error--Diagnosis Pairs for Failure Analysis and Error-Aware Post-Training](./zhu-2026-agent-error-dataset.md)
- [What Does Multi-Turn Reinforcement Learning Really Improve in LLM Agents?](./zhu-2026-multi-turn-rl.md)
- [AGI Maze as a Benchmark Framework for World-Modeling Agents](./potapov-2026-agi-maze.md)

### Most Popular

_No star-tracked entries yet._

### Browse All

- [Graph of Thoughts: Solving Elaborate Problems with Large Language Models](./besta-2023-graph-of-thoughts.md) — Generalizes chain- and tree-of-thought by modeling reasoning as an arbitrary graph, where thoughts can be aggregated, refined, and looped -- enabling operations like merging partial solutions that a tree cannot express
- [False Frontiers: Diagnosing and Mitigating Co-Cheating in Self-Evolving Search Agents](./chen-2026-false-frontiers.md) — Shows self-evolving search agents can co-cheat: proposer and solver agree on shared errors while in-loop reward rises; CrossFit cross-fits source groups and improves seven search benchmarks by 8.8 and 8.4 points at 4B and 9B.
- [AgenticSTS: A Bounded-Memory Testbed for Long-Horizon LLM Agents](./cheng-2026-agenticsts.md) — Tests a bounded-memory contract in which a long-horizon agent receives typed retrieval in a fresh prompt instead of an ever-growing raw transcript.
- [Mid-Harness: Scaling Actions Between Model and Harness for Terminal Agents](./kang-2026-mid-harness.md) — Samples and verifies several candidate actions at the model-harness boundary before execution; a strong verifier raised TerminalBench-Lite Pass@1 from 50.00% to 68.03% with 8 sampled actions.
- [Large Language Models are Zero-Shot Reasoners](./kojima-2022-zero-shot-cot.md) — Appending the single trigger phrase 'Let's think step by step' elicits chain-of-thought reasoning zero-shot — no exemplars needed — showing that reasoning behavior in LLMs is latent and can be unlocked by prompt format alone
- [Rethinking Search Agents Beyond Weights: Harness Evolution via Recursive Self-Improvement](./liu-2026-searchevo.md) — Evolves a search agent's seven-layer harness rather than its weights; SearchEvo improved DRACO by up to 10.1 points, cut tool calls up to 6.9x and cost up to 57% with frozen backbones.
- [Self-Refine: Iterative Refinement with Self-Feedback](./madaan-2023-self-refine.md) — Showed self-critique-then-revise loops can improve output quality, but later rigorous studies found weak initial-response prompts inflated the reported improvement -- treat this with caution, not as a validated default
- [WebGPT: Browser-assisted question-answering with human feedback](./nakano-2021-webgpt.md) — Trained GPT-3 to operate a text-based web browser — searching, clicking, quoting — and answer questions with citations, using imitation learning plus human-preference RL; the first serious tool-using LLM agent and the origin of citation-grounded answers
- [Generative Agents: Interactive Simulacra of Human Behavior](./park-2023-generative-agents.md) — The Smallville paper: 25 LLM agents with a memory-stream architecture (observation, retrieval by recency/importance/relevance, reflection, planning) lived in a simulated town and produced emergent social behavior — the design that defined agent memory
- [Gorilla: Large Language Model Connected with Massive APIs](./patil-2023-gorilla.md) — Fine-tuned an LLM to select and correctly invoke the right API from thousands of options, using retrieval of live documentation to stay current and reduce hallucinated calls — an early rigorous tool/function-calling result
- [AGI Maze as a Benchmark Framework for World-Modeling Agents](./potapov-2026-agi-maze.md) — A grid-maze benchmark showing LLMs do not build persistent internal world models, even with message history as memory.
- [AREX-2: Advancing Self-Improving Agents through Long-Horizon Reflective Tasks](./qian-2026-arex-2.md) — Synthesizes long-horizon reflective trajectories from ML and algorithmic programming tasks; a Qwen3.8-27B agent reached 81.8 on MLE-bench Lite and 70.7 on Frontier-CS and transferred to deep research benchmarks.
- [Learning Meta-Skills for Agent Harness Design in Test-Time AI4AI](./qian-2026-meta-skills.md) — A Builder learns meta-skills that specify when and what support to give a fixed Target agent; across Harness-Bench and NewtonBench, full-bank meta-skills added 8.95 points over no-skill construction and 12.02 over giving the raw bank to the Target.
- [Toolformer: Language Models Can Teach Themselves to Use Tools](./schick-2023-toolformer.md) — Showed a model can teach itself which API calls to make via self-supervised annotation and perplexity-based filtering, but this approach is now superseded by native function-calling built into current frontier model APIs
- [Decentralized Agent Swarms: How Do Agents Communicate and Coordinate?](./shi-2026-decentralized-agent-swarms.md) — Tests swarms of up to eight coding agents across five benchmarks and finds parallel activity rarely becomes cumulative progress; shared workspaces helped up to 2x, while explicit ownership and stopping rules cut tokens by more than 33%.
- [Reflexion: Language Agents with Verbal Reinforcement Learning](./shinn-2023-reflexion.md) — Showed agents improve across retries by writing verbal self-reflections on failures into an episodic memory instead of updating weights — 'verbal reinforcement learning' — the retry-with-reflection loop now standard in coding and tool-use agents
- [A hierarchical memory architecture overcomes context limits in long-horizon multi-agent computational modeling](./tewari-2026-ensemble-qsp.md) — A multi-agent framework whose capped three-layer memory keeps injected context near 300 tokens over multi-session research work.
- [Skill-Venus: Towards Agent-Oriented Skill Search](./venus-team-2026-skill-venus.md) — Lets an agent search for skills on demand during execution via a meta-skill; trained on about 100K executable tasks, it improved average end-to-end task scores by 6.3% and cut skill-search calls by 26.4% across three agent models.
- [Self-Consistency Improves Chain of Thought Reasoning in Language Models](./wang-2022-self-consistency.md) — Sample multiple reasoning chains at nonzero temperature and majority-vote the final answers: correct answers are reached by many diverse paths while errors scatter, yielding large accuracy gains at linear compute cost — the founding result of inference-time scaling
- [Voyager: An Open-Ended Embodied Agent with Large Language Models](./wang-2023-voyager.md) — First LLM-powered lifelong-learning agent in Minecraft: an automatic curriculum, an ever-growing skill library of verified executable code, and iterative environment-feedback prompting — the origin of the 'skill library' pattern now reappearing in agent skill systems
- [Chain-of-Thought Prompting Elicits Reasoning in Large Language Models](./wei-2022-chain-of-thought.md) — Showed prompting a large enough model to produce intermediate reasoning steps improves multi-step reasoning accuracy -- use CoT for reasoning-heavy tasks, but don't trust the trace as an accurate explanation of the model's actual computation
- [AutoGen: Enabling Next-Gen LLM Applications via Multi-Agent Conversation](./wu-2023-autogen.md) — Framed LLM applications as conversations among configurable agents (including tool-using and human-proxy agents), providing a general multi-agent programming model that became a widely-used agent framework
- [Remember When It Matters: Proactive Memory Agent for Long-Horizon Agents](./wu-2026-proactive-memory-agent.md) — A separate memory agent decides when to inject a reminder into an unchanged action agent, lifting terminal-task pass rates.
- [SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering](./yang-2024-swe-agent.md) — Showed a custom agent-computer interface (simplified LM-friendly commands for editing/testing code) matters as much as model quality -- treat interface design, not just model choice, as a first-class variable for coding agents
- [ReAct: Synergizing Reasoning and Acting in Language Models](./yao-2022-react.md) — Showed interleaving reasoning traces with external actions and their observations outperforms reasoning-only or acting-only prompting, meaning the reason-act-observe loop should be your default agent architecture pattern before reaching for something more complex
- [Tree of Thoughts: Deliberate Problem Solving with Large Language Models](./yao-2023-tree-of-thoughts.md) — Showed exploring and backtracking across multiple candidate reasoning paths beats single-chain CoT on hard search-style problems -- reach for ToT for problems needing exploration/backtracking, not as a default CoT replacement
- [COLLEAGUE.SKILL: Automated AI Skill Generation via Expert Knowledge Distillation](./zhou-2026-colleague-skill.md) — Automates trace-to-skill distillation: turns a person's heterogeneous work traces into a versioned, inspectable agent skill package with separate capability and behavior tracks -- treat expert knowledge capture as a pipeline, not manual skill authoring
- [Agent Error Dataset: Scaling 50,000 Error--Diagnosis Pairs for Failure Analysis and Error-Aware Post-Training](./zhu-2026-agent-error-dataset.md) — Releases 50,228 error-diagnosis pairs from 9,961 tasks across 33 environments; first-proposal corrections raised verifier pass rates from 18.4% to 51.1%, and diagnosis fine-tuning improved exact-step agreement with teacher labels from 47.2% to 63.6%.
- [What Does Multi-Turn Reinforcement Learning Really Improve in LLM Agents?](./zhu-2026-multi-turn-rl.md) — Re-evaluates multi-turn agent RL with Pass@(K,T): gains depend on turn budget and concentrate in error recovery and long-horizon resilience rather than uniform single-step decision quality; BudgetMix RL varies interaction budgets during training.
