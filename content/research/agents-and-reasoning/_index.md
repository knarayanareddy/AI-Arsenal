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

- [Optimizing Agentic Workflows using Meta-tools](./abuzakuk-2026-agent-workflow-meta-tools.md)
- [Agent-ToM: Learning to Monitor Autonomous LLM Agents via Theory-of-Mind Reasoning](./ahmed-2026-agent-tom.md)
- [When Should Agents Think? Adaptive Reasoning via Cross-Turn Estimation](./cheng-2026-race-adaptive-reasoning.md)
- [Skill-Use: Can LLMs Actually Use Skills in Agentic Harnesses?](./han-2026-skill-use.md)
- [AgentFugue: Agent Scaling for Long-Horizon Tasks through Collective Reasoning](./hu-2026-agentfugue.md)
- [Adaptive Latent Agentic Reasoning](./jung-2026-alar-latent-agentic-reasoning.md)
- [Your Agent's Memories Are Not Its Own: Forged Reasoning Attacks on LLM Agent Memory and Defenses](./karamchandani-2026-forged-reasoning-memory.md)
- [Muffin - A Shared Memory Buffer for Asynchronous AI Agents](./kuo-2026-muffin-shared-memory.md)
- [RetryBench: Separating Retry Permission from Recovery Outcomes in GPT Tool Use](./liu-2026-retrybench.md)
- [AgentArk: Distilling Multi-Agent Intelligence into a Single LLM Agent](./luo-2026-agentark.md)

### Most Popular

_No star-tracked entries yet._

### Browse All

- [Optimizing Agentic Workflows using Meta-tools](./abuzakuk-2026-agent-workflow-meta-tools.md) — Agent Workflow Optimization mines recurring tool-call sequences from traces and compiles them into deterministic composite meta-tools, cutting LLM calls by up to 11.9% and raising task success by up to 4.2 percentage points in the reported tests.
- [Agent-ToM: Learning to Monitor Autonomous LLM Agents via Theory-of-Mind Reasoning](./ahmed-2026-agent-tom.md) — Agent-ToM monitors autonomous agents by inferring beliefs, intent hypotheses and deviations from task-consistent behaviour, using a two-call Reason-Verify-Refine pipeline and a persistent guardrail memory.
- [Graph of Thoughts: Solving Elaborate Problems with Large Language Models](./besta-2023-graph-of-thoughts.md) — Generalizes chain- and tree-of-thought by modeling reasoning as an arbitrary graph, where thoughts can be aggregated, refined, and looped -- enabling operations like merging partial solutions that a tree cannot express
- [False Frontiers: Diagnosing and Mitigating Co-Cheating in Self-Evolving Search Agents](./chen-2026-false-frontiers.md) — Shows self-evolving search agents can co-cheat: proposer and solver agree on shared errors while in-loop reward rises; CrossFit cross-fits source groups and improves seven search benchmarks by 8.8 and 8.4 points at 4B and 9B.
- [AgenticSTS: A Bounded-Memory Testbed for Long-Horizon LLM Agents](./cheng-2026-agenticsts.md) — Tests a bounded-memory contract in which a long-horizon agent receives typed retrieval in a fresh prompt instead of an ever-growing raw transcript.
- [When Should Agents Think? Adaptive Reasoning via Cross-Turn Estimation](./cheng-2026-race-adaptive-reasoning.md) — RACE trains agents to skip a new reasoning step when earlier reasoning still supports the next actions, using a likelihood-based cross-turn signal to cut reasoning cost without a separate generation-based verifier.
- [Skill-Use: Can LLMs Actually Use Skills in Agentic Harnesses?](./han-2026-skill-use.md) — Skill-Use tests whether agents trigger and follow 79 real skills under progressive disclosure on 177 tasks; the best configuration reached only 0.613 SU, and scores and rankings shifted with the harness.
- [AgentFugue: Agent Scaling for Long-Horizon Tasks through Collective Reasoning](./hu-2026-agentfugue.md) — AgentFugue scales out peer agents on the same long-horizon task through a shared reasoning hub that records what each agent established, attempted, or ruled out, improving over strong baselines without centralized planning.
- [Adaptive Latent Agentic Reasoning](./jung-2026-alar-latent-agentic-reasoning.md) — ALAR uses compact latent reasoning on routine agent turns and escalates to explicit chain-of-thought only when needed, cutting generated tokens by up to 43.6% on search and 84.6% on tool use while preserving or improving accuracy.
- [Mid-Harness: Scaling Actions Between Model and Harness for Terminal Agents](./kang-2026-mid-harness.md) — Samples and verifies several candidate actions at the model-harness boundary before execution; a strong verifier raised TerminalBench-Lite Pass@1 from 50.00% to 68.03% with 8 sampled actions.
- [Your Agent's Memories Are Not Its Own: Forged Reasoning Attacks on LLM Agent Memory and Defenses](./karamchandani-2026-forged-reasoning-memory.md) — FARMA poisons an agent's remembered reasoning rather than its facts, using evasive traces and self-referential amplification to reach up to 100% attack success; SENTINEL's structural guard reduced that rate to as low as 0% on 326 benign traces tested.
- [Large Language Models are Zero-Shot Reasoners](./kojima-2022-zero-shot-cot.md) — Appending the single trigger phrase 'Let's think step by step' elicits chain-of-thought reasoning zero-shot — no exemplars needed — showing that reasoning behavior in LLMs is latent and can be unlocked by prompt format alone
- [Muffin - A Shared Memory Buffer for Asynchronous AI Agents](./kuo-2026-muffin-shared-memory.md) — Muffin replaces synchronous multi-agent debate with an asynchronous shared memory buffer and an orchestrator that routes only demanding queries to multiple agents, gaining 19.2 accuracy points while using 77.4% fewer tokens in the reported comparison.
- [RetryBench: Separating Retry Permission from Recovery Outcomes in GPT Tool Use](./liu-2026-retrybench.md) — RetryBench scores tool-call retries by permission, settled effects, and completion; prompt wording alone moved GPT-5.6 Luna's valid idempotency-key reuse from 10/40 to 39/40 decisions.
- [Rethinking Search Agents Beyond Weights: Harness Evolution via Recursive Self-Improvement](./liu-2026-searchevo.md) — Evolves a search agent's seven-layer harness rather than its weights; SearchEvo improved DRACO by up to 10.1 points, cut tool calls up to 6.9x and cost up to 57% with frozen backbones.
- [AgentArk: Distilling Multi-Agent Intelligence into a Single LLM Agent](./luo-2026-agentark.md) — AgentArk distills multi-agent debate dynamics into a single LLM using three hierarchical strategies, shifting compute from inference to training so one model can keep some multi-agent reasoning and self-correction without paying for several agents at test time.
- [Self-Refine: Iterative Refinement with Self-Feedback](./madaan-2023-self-refine.md) — Showed self-critique-then-revise loops can improve output quality, but later rigorous studies found weak initial-response prompts inflated the reported improvement -- treat this with caution, not as a validated default
- [Computation, Not Memory: Chain-of-Thought and State Tracking in LLM Agents](./mouseli-2026-computation-not-memory.md) — In a lock-toggling file task, current per-step reasoning prevented most rule violations; retaining earlier reasoning helped less and failed when a later event made the earlier note wrong, so agents should reason at state changes rather than archive rationales.
- [WebGPT: Browser-assisted question-answering with human feedback](./nakano-2021-webgpt.md) — Trained GPT-3 to operate a text-based web browser — searching, clicking, quoting — and answer questions with citations, using imitation learning plus human-preference RL; the first serious tool-using LLM agent and the origin of citation-grounded answers
- [Generative Agents: Interactive Simulacra of Human Behavior](./park-2023-generative-agents.md) — The Smallville paper: 25 LLM agents with a memory-stream architecture (observation, retrieval by recency/importance/relevance, reflection, planning) lived in a simulated town and produced emergent social behavior — the design that defined agent memory
- [Gorilla: Large Language Model Connected with Massive APIs](./patil-2023-gorilla.md) — Fine-tuned an LLM to select and correctly invoke the right API from thousands of options, using retrieval of live documentation to stay current and reduce hallucinated calls — an early rigorous tool/function-calling result
- [ReM-MoA: Reasoning Memory Sustains Mixture-of-Agents Scaling](./ping-2026-rem-moa.md) — ReM-MoA adds a ranked reasoning memory and diversified routing to mixture-of-agents pipelines, keeping accuracy gains as depth increases instead of plateauing or degrading.
- [AGI Maze as a Benchmark Framework for World-Modeling Agents](./potapov-2026-agi-maze.md) — A grid-maze benchmark showing LLMs do not build persistent internal world models, even with message history as memory.
- [AREX-2: Advancing Self-Improving Agents through Long-Horizon Reflective Tasks](./qian-2026-arex-2.md) — Synthesizes long-horizon reflective trajectories from ML and algorithmic programming tasks; a Qwen3.8-27B agent reached 81.8 on MLE-bench Lite and 70.7 on Frontier-CS and transferred to deep research benchmarks.
- [Learning Meta-Skills for Agent Harness Design in Test-Time AI4AI](./qian-2026-meta-skills.md) — A Builder learns meta-skills that specify when and what support to give a fixed Target agent; across Harness-Bench and NewtonBench, full-bank meta-skills added 8.95 points over no-skill construction and 12.02 over giving the raw bank to the Target.
- [AI scientists produce results without reasoning scientifically](./rios-garcia-2026-ai-scientists-reasoning.md) — Across more than 25,000 scientific-agent runs, the base model explained 41.4% of performance variance versus 1.5% for the scaffold, evidence was ignored in 68% of traces, and refutation-driven belief revision occurred in only 26%.
- [Toolformer: Language Models Can Teach Themselves to Use Tools](./schick-2023-toolformer.md) — Showed a model can teach itself which API calls to make via self-supervised annotation and perplexity-based filtering, but this approach is now superseded by native function-calling built into current frontier model APIs
- [Decentralized Agent Swarms: How Do Agents Communicate and Coordinate?](./shi-2026-decentralized-agent-swarms.md) — Tests swarms of up to eight coding agents across five benchmarks and finds parallel activity rarely becomes cumulative progress; shared workspaces helped up to 2x, while explicit ownership and stopping rules cut tokens by more than 33%.
- [Reflexion: Language Agents with Verbal Reinforcement Learning](./shinn-2023-reflexion.md) — Showed agents improve across retries by writing verbal self-reflections on failures into an episodic memory instead of updating weights — 'verbal reinforcement learning' — the retry-with-reflection loop now standard in coding and tool-use agents
- [A hierarchical memory architecture overcomes context limits in long-horizon multi-agent computational modeling](./tewari-2026-ensemble-qsp.md) — A multi-agent framework whose capped three-layer memory keeps injected context near 300 tokens over multi-session research work.
- [Inference-Time Graph Engineering for Multi-Agent LLM Workflows](./tieu-2026-reactnet-workflow-graphs.md) — ReActNet compiles a query and role-specialized agents into a temporal sequence of communication graphs, where each edge carries an instruction for what to send, improving over fixed and learned-topology multi-agent baselines without training.
- [Agentic Code Reasoning](./ugare-2026-agentic-code-reasoning.md) — Semi-formal reasoning asks a coding agent to state premises, trace execution paths, and derive conclusions as a checkable certificate, raising patch-equivalence accuracy from 78% to 88% on curated examples and to 93% on real agent patches.
- [Skill-Venus: Towards Agent-Oriented Skill Search](./venus-team-2026-skill-venus.md) — Lets an agent search for skills on demand during execution via a meta-skill; trained on about 100K executable tasks, it improved average end-to-end task scores by 6.3% and cut skill-search calls by 26.4% across three agent models.
- [Self-Consistency Improves Chain of Thought Reasoning in Language Models](./wang-2022-self-consistency.md) — Sample multiple reasoning chains at nonzero temperature and majority-vote the final answers: correct answers are reached by many diverse paths while errors scatter, yielding large accuracy gains at linear compute cost — the founding result of inference-time scaling
- [Voyager: An Open-Ended Embodied Agent with Large Language Models](./wang-2023-voyager.md) — First LLM-powered lifelong-learning agent in Minecraft: an automatic curriculum, an ever-growing skill library of verified executable code, and iterative environment-feedback prompting — the origin of the 'skill library' pattern now reappearing in agent skill systems
- [Orchestrating Intelligence: Confidence-Aware Routing for Efficient Multi-Agent Collaboration across Multi-Scale Models](./wang-2026-oi-mas-routing.md) — OI-MAS routes each multi-agent reasoning stage to a suitable model scale using confidence and state, reporting accuracy gains up to 12.88% while cutting cost up to 79.78% versus uniform large-model multi-agent baselines.
- [Eliciting and Mitigating Specification Satisficing in Coding Agents](./wang-2026-specification-satisficing.md) — SatisFix makes coding agents report requirement choices they quietly abandon, then check each against the task spec, raising pass@1 by 5.09% on DeepSWE and 7.06% on a hard SWE-bench Pro subset.
- [Chain-of-Thought Prompting Elicits Reasoning in Large Language Models](./wei-2022-chain-of-thought.md) — Showed prompting a large enough model to produce intermediate reasoning steps improves multi-step reasoning accuracy -- use CoT for reasoning-heavy tasks, but don't trust the trace as an accurate explanation of the model's actual computation
- [AutoGen: Enabling Next-Gen LLM Applications via Multi-Agent Conversation](./wu-2023-autogen.md) — Framed LLM applications as conversations among configurable agents (including tool-using and human-proxy agents), providing a general multi-agent programming model that became a widely-used agent framework
- [Remember When It Matters: Proactive Memory Agent for Long-Horizon Agents](./wu-2026-proactive-memory-agent.md) — A separate memory agent decides when to inject a reminder into an unchanged action agent, lifting terminal-task pass rates.
- [SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering](./yang-2024-swe-agent.md) — Showed a custom agent-computer interface (simplified LM-friendly commands for editing/testing code) matters as much as model quality -- treat interface design, not just model choice, as a first-class variable for coding agents
- [Ares: Adaptive Reasoning Effort Selection for Efficient LLM Agents](./yang-2026-ares-adaptive-reasoning.md) — A lightweight per-step router chooses the lowest reasoning effort that can complete each agent step, cutting reasoning tokens by up to 52.7% versus fixed high effort on TAU-Bench, BrowseComp-Plus and WebArena with little task-success loss.
- [ReAct: Synergizing Reasoning and Acting in Language Models](./yao-2022-react.md) — Showed interleaving reasoning traces with external actions and their observations outperforms reasoning-only or acting-only prompting, meaning the reason-act-observe loop should be your default agent architecture pattern before reaching for something more complex
- [Tree of Thoughts: Deliberate Problem Solving with Large Language Models](./yao-2023-tree-of-thoughts.md) — Showed exploring and backtracking across multiple candidate reasoning paths beats single-chain CoT on hard search-style problems -- reach for ToT for problems needing exploration/backtracking, not as a default CoT replacement
- [CoSearch: Joint Training of Reasoning and Document Ranking via Reinforcement Learning for Agentic Search](./zeng-2026-cosearch.md) — CoSearch jointly trains a multi-step search agent and a generative document ranker with GRPO, after finding a fixed retriever trails an oracle retriever by up to 26.8% relative F1 across seven QA benchmarks.
- [RAPO: Expanding Exploration for LLM Agents via Retrieval-Augmented Policy Optimization](./zhang-2026-rapo.md) — RAPO retrieves off-policy step-level traces during agentic RL rollouts and shapes the policy gradient with retrieval rewards, gaining +5.0% average across 14 datasets and 1.2x faster training than on-policy agentic RL.
- [COLLEAGUE.SKILL: Automated AI Skill Generation via Expert Knowledge Distillation](./zhou-2026-colleague-skill.md) — Automates trace-to-skill distillation: turns a person's heterogeneous work traces into a versioned, inspectable agent skill package with separate capability and behavior tracks -- treat expert knowledge capture as a pipeline, not manual skill authoring
- [Agent Error Dataset: Scaling 50,000 Error--Diagnosis Pairs for Failure Analysis and Error-Aware Post-Training](./zhu-2026-agent-error-dataset.md) — Releases 50,228 error-diagnosis pairs from 9,961 tasks across 33 environments; first-proposal corrections raised verifier pass rates from 18.4% to 51.1%, and diagnosis fine-tuning improved exact-step agreement with teacher labels from 47.2% to 63.6%.
- [What Does Multi-Turn Reinforcement Learning Really Improve in LLM Agents?](./zhu-2026-multi-turn-rl.md) — Re-evaluates multi-turn agent RL with Pass@(K,T): gains depend on turn budget and concentrate in error recovery and long-horizon resilience rather than uniform single-step decision quality; BudgetMix RL varies interaction budgets during training.
