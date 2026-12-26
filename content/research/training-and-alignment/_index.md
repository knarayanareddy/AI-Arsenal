---
title: "Training and Alignment Research"
section: "research/training-and-alignment"
auto_generated: false
---

# Training and Alignment Research

## What belongs here

Pretraining objectives, RLHF and its alternatives (DPO), instruction tuning, parameter-efficient fine-tuning (LoRA, QLoRA), constitutional AI and other AI-feedback alignment approaches, and reward modeling — papers whose primary contribution is a technique for producing or adjusting model weights.

## What does NOT belong here

A paper about a full foundation model family (architecture, training recipe, safety work, and evaluations bundled together as one release) belongs in `foundational/` if it is genuinely field-defining (see `dubey-2024-llama3.md`), not here, even though training methodology is part of what it describes — the distinguishing question is whether the paper's primary contribution is a *reusable technique* (this folder) or a *specific model release* (foundational/ or a project entry). A paper about evaluating alignment or safety properties, rather than producing them, belongs in `evaluation-and-safety/`.

## Engineering frame

When I am deciding how to fine-tune, align, or adapt a model, which technique should I reach for, and does it actually still represent current practice or has something better superseded it?

## Reading order guidance

- Start with [Training Language Models to Follow Instructions with Human Feedback (InstructGPT)](./ouyang-2022-instructgpt.md) for the original 3-stage RLHF recipe that established instruction-tuning-then-alignment as the standard pipeline shape.
- Read [Direct Preference Optimization](./rafailov-2023-dpo.md) next to see the technique that now replaces full RLHF-with-PPO for most practitioners.
- [LoRA](./hu-2021-lora.md) and [QLoRA](./dettmers-2023-qlora.md) are read together — QLoRA builds directly on LoRA to add memory-efficient quantized fine-tuning.
- [Constitutional AI](./bai-2022-constitutional-ai.md) and [DeepSeek-R1](./deepseek-ai-2025-r1.md) cover two different alignment/reasoning-training approaches (AI-feedback-driven harmlessness training, and RL-from-verifiable-rewards for reasoning) worth reading once the fine-tuning basics above are covered.
- [Qwen2.5-Math Technical Report](./yang-2024-qwen25-math.md) is the narrowest-scope entry in this folder (a domain-specific self-improvement training pipeline) — read it only if math-specific model training is your actual use case.

## Papers in this phase

<!-- AUTO-GENERATED REGISTRY BELOW — do not edit -->

## Training And Alignment in This Phase

### Recently Added

- [SafeDPO: A Simple Approach to Direct Preference Optimization with Enhanced Safety](./kim-2026-safedpo.md)
- [Reinforcement Fine-Tuning Naturally Mitigates Forgetting in Continual Post-Training](./lai-2026-rft-forgetting.md)
- [Rethinking On-Policy Distillation of Large Language Models: Phenomenology, Mechanism, and Recipe](./li-2026-rethinking-opd.md)
- [GDPO: Group reward-Decoupled Normalization Policy Optimization for Multi-reward RL Optimization](./liu-2026-gdpo.md)
- [OpenRubrics: Towards Scalable Synthetic Rubric Generation for Reward Modeling and LLM Alignment](./liu-2026-openrubrics.md)
- [Skywork-Reward-V2: Scaling Preference Data Curation via Human-AI Synergy](./liu-2026-skywork-reward-v2.md)
- [Self-Distillation Enables Continual Learning](./shenfeld-2026-sdft.md)
- [Subspace Geometry Governs Catastrophic Forgetting in Low-Rank Adaptation](./steele-2026-lora-subspace.md)
- [Reinforcement Learning with Verifiable Rewards Implicitly Incentivizes Correct Reasoning in Base LLMs](./wen-2026-rlvr-correct-reasoning.md)
- [SkillRL: Evolving Agents via Recursive Skill-Augmented Reinforcement Learning](./xia-2026-skillrl.md)

### Most Popular

_No star-tracked entries yet._

### Browse All

- [Constitutional AI: Harmlessness from AI Feedback](./bai-2022-constitutional-ai.md) — Trained a harmless assistant using AI self-critique and AI-judged preferences instead of human harm labels -- consider RLAIF when human labeling of harmful content is a bottleneck, though no reference code exists to reproduce it directly
- [Deep Reinforcement Learning from Human Preferences](./christiano-2017-rlhf.md) — The origin of RLHF: learn a reward model from human comparisons of trajectory pairs, then optimize a policy against it — solving tasks where the objective is easier to recognize than to specify, with under 1% of interactions needing human feedback
- [DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning](./deepseek-ai-2025-r1.md) — Showed RL with automated, verifiable rewards (not human labels) can train strong reasoning directly, then distills into smaller dense models -- consider RL-from-verifiable-rewards for reasoning-heavy domains, not just human-feedback alignment
- [QLoRA: Efficient Finetuning of Quantized LLMs](./dettmers-2023-qlora.md) — Showed you can fine-tune a 4-bit-quantized frozen base model with LoRA adapters trained in full precision, meaning you should use QLoRA when you need to fine-tune a large model on a single consumer GPU that couldn't otherwise fit it
- [Can Weight-Space Programming Replace GRPO for LLM Post-Training?](./ding-2026-weight-space-programming.md) — Compares weight-space programming with GRPO under a matched protocol and a Format-Content Split: WSP behaves as format and termination repair, not a GRPO substitute, improving only 1 of 20 parsed-answer settings versus 12 for GRPO.
- [KTO: Model Alignment as Prospect Theoretic Optimization](./ethayarajh-2024-kto.md) — Aligns models from a single binary 'good/bad' label per example instead of pairwise preferences, using a human-aware loss inspired by prospect theory -- removes the need to collect matched preferred/rejected pairs
- [Textbooks Are All You Need](./gunasekar-2023-phi-1.md) — The phi-1 paper: a 1.3B model trained on 7B tokens of filtered 'textbook-quality' and synthetic data hit 50.6% HumanEval — the flagship argument that data quality can substitute for orders of magnitude of scale, launching the small-language-model program
- [ORPO: Monolithic Preference Optimization without Reference Model](./hong-2024-orpo.md) — Folds preference alignment into supervised fine-tuning in a single stage by adding an odds-ratio penalty to the SFT loss — no separate reference model and no separate DPO/RLHF phase, cutting alignment to one training run.
- [LoRA: Low-Rank Adaptation of Large Language Models](./hu-2021-lora.md) — Showed you can fine-tune a large model by training only small low-rank update matrices injected into attention weights, meaning you should use LoRA (not full fine-tuning) whenever GPU memory or storage for many fine-tuned variants is a constraint
- [ECOS: Exploration-Calibrated On-Policy Self-Distillation](./huang-2026-ecos.md) — Finds extrapolated on-policy self-distillation can collapse when student generation entropy drops abruptly; ECOS estimates each target's entropy effect, keeps targets consistent with the teacher and recalibrates overly aggressive ones across 15 task-scale settings.
- [SafeDPO: A Simple Approach to Direct Preference Optimization with Enhanced Safety](./kim-2026-safedpo.md) — SafeDPO derives a tractable direct preference objective for safety-constrained alignment using only preference data and safety indicators, adding one hyperparameter and no reward model, cost model or online sampling.
- [Reinforcement Fine-Tuning Naturally Mitigates Forgetting in Continual Post-Training](./lai-2026-rft-forgetting.md) — A comparison of supervised and reinforcement fine-tuning on Qwen2.5-VL-7B-Instruct finds continual SFT causes catastrophic forgetting while RFT preserves prior multimodal tasks and general benchmarks.
- [RLAIF vs. RLHF: Scaling Reinforcement Learning from Human Feedback with AI Feedback](./lee-2023-rlaif.md) — Showed that preference labels generated by an off-the-shelf LLM (RLAIF) can match human-labeled RLHF on summarization and dialogue, and that policies can even be trained directly against LLM-assigned rewards — making preference alignment far cheaper to scale.
- [The Power of Scale for Parameter-Efficient Prompt Tuning](./lester-2021-prompt-tuning.md) — Showed you can adapt a frozen LLM to a task by learning only a small set of continuous 'soft prompt' vectors, and that this matches full fine-tuning as model scale grows — an early parameter-efficient tuning method
- [Rethinking On-Policy Distillation of Large Language Models: Phenomenology, Mechanism, and Recipe](./li-2026-rethinking-opd.md) — A systematic study of on-policy distillation finds two success conditions: compatible student-teacher thinking patterns and a teacher with genuinely new capabilities; same-family 1.5B and 7B teachers look distributionally indistinguishable to the student.
- [The Teacher Is a Direction, Not a Destination: Extrapolating RL-Induced Representation Residuals in On-Policy Distillation](./li-2026-ride.md) — RIDE extrapolates the RL-induced hidden-state residual between a teacher and its pre-RL checkpoint instead of extrapolating output logits; it approaches or exceeds the RL teacher across four base/teacher pairs and avoids output-space extrapolation failures.
- [The Mirage of Optimizing Training Policies: Monotonic Inference Policies as the Real Objective for LLM Reinforcement Learning](./liang-2026-mipi.md) — LLM RL optimizes the training-engine policy, but you deploy the inference-engine policy -- and the two disagree on trajectory probabilities even with synced weights. Proposes MIPI/MIPU to make the deployed policy the optimization objective
- [GDPO: Group reward-Decoupled Normalization Policy Optimization for Multi-reward RL Optimization](./liu-2026-gdpo.md) — GDPO decouples normalization of each reward in multi-reward group-relative policy optimization; simply applying GRPO collapses distinct reward combinations into identical advantages, while GDPO improves stability across tool, math and coding tasks.
- [OpenRubrics: Towards Scalable Synthetic Rubric Generation for Reward Modeling and LLM Alignment](./liu-2026-openrubrics.md) — OpenRubrics builds large-scale prompt-rubric pairs with Contrastive Rubric Generation, deriving hard rules and principles from preferred-rejected pairs; its Rubric-RM beats size-matched baselines by 8.4% and improves policy models.
- [Skywork-Reward-V2: Scaling Preference Data Curation via Human-AI Synergy](./liu-2026-skywork-reward-v2.md) — Skywork-Reward-V2 trains eight 0.6B–8B reward models on a 26M-pair subset of the 40M-pair SynPref-40M dataset built with a human-AI curation pipeline, reporting state-of-the-art results across seven reward-model benchmarks.
- [SimPO: Simple Preference Optimization with a Reference-Free Reward](./meng-2024-simpo.md) — A preference-optimization objective that drops DPO's reference model, using the average log-probability of a response as an implicit reward plus a target margin — simpler, cheaper (no reference forward pass), and often stronger than DPO.
- [MiMo-V2.6: Scaling Reinforcement Learning Towards Self-Improvement](./mimo-team-2026-mimo-v2-6.md) — Omni-modal model report on scaling RL compute with 1,568 samples and 2.7-3.7B tokens per asynchronous step at up to 1M context, diverse agent environments and groupwise agentic grading; router freezing and multi-layer defenses keep training stable.
- [Training Language Models to Follow Instructions with Human Feedback](./ouyang-2022-instructgpt.md) — Established the 3-stage RLHF recipe (SFT, reward modeling, PPO) that turned GPT-3 into an assistant -- know this pipeline shape, though most teams now reach for simpler DPO instead of implementing PPO-based RLHF directly
- [Direct Preference Optimization: Your Language Model is Secretly a Reward Model](./rafailov-2023-dpo.md) — Showed the RLHF objective can be solved directly with a simple classification loss on preference pairs, with no separate reward model and no online RL -- meaning you should reach for DPO instead of implementing PPO-based RLHF for most alignment/preference-tuning work
- [Proximal Policy Optimization Algorithms](./schulman-2017-ppo.md) — PPO: a clipped surrogate objective that keeps policy updates safely small using only first-order optimization — the RL algorithm that, five years later, became the engine of RLHF and thus of ChatGPT-style alignment
- [DeepSeekMath: Pushing the Limits of Mathematical Reasoning in Open Language Models](./shao-2024-deepseekmath.md) — Introduced GRPO: group-relative policy optimization drops PPO's value network by baselining rewards against groups of sampled outputs — the algorithm behind DeepSeek-R1 and the reasoning-RL wave — plus a 120B-token math corpus mined from Common Crawl
- [Self-Distillation Enables Continual Learning](./shenfeld-2026-sdft.md) — Self-Distillation Fine-Tuning uses a demonstration-conditioned copy of the model as its own teacher to create on-policy training signals, reducing catastrophic forgetting compared with supervised fine-tuning when learning new skills.
- [Subspace Geometry Governs Catastrophic Forgetting in Low-Rank Adaptation](./steele-2026-lora-subspace.md) — A geometric analysis finds LoRA forgetting follows a simple law driven by the minimum principal angle between task gradient subspaces, implying rank matters little once task subspaces are already highly orthogonal.
- [ArtRL: Adaptively Rewriting Tasks Online for Agentic RL](./wang-2026-artrl.md) — Rewrites each training task online when it gives no signal: ArtRL lifts Qwen3.5-9B from 22.2% to 40.2% on Terminal-Bench 2.1 with 1,235 seed tasks, more than doubling fixed-task RL's 31.0%.
- [On the Generalization Limitation of On-Policy Distillation for Post-RL Consolidation](./wang-2026-opd-generalization-limitation.md) — Finds multi-teacher on-policy distillation can reach 96-103% of teacher in-distribution scores while scoring 2.45-16.25% below the base model out of distribution; complementary data and teacher capability reduce the gap.
- [Finetuned Language Models Are Zero-Shot Learners](./wei-2021-flan.md) — The FLAN paper: fine-tuning a 137B model on 60+ NLP tasks phrased as natural-language instructions makes it follow instructions on unseen tasks — the founding demonstration of instruction tuning, the step every modern usable LLM undergoes
- [Reinforcement Learning with Verifiable Rewards Implicitly Incentivizes Correct Reasoning in Base LLMs](./wen-2026-rlvr-correct-reasoning.md) — A 2026 study finds RLVR extends the reasoning boundary of base LLMs on math and coding, proposes CoT-Pass@K to score intermediate reasoning, and gives a framework for why answer-only rewards still incentivize correct reasoning.
- [SkillRL: Evolving Agents via Recursive Skill-Augmented Reinforcement Learning](./xia-2026-skillrl.md) — SkillRL distills noisy agent trajectories into a hierarchical SkillBank, retrieves relevant general and task-specific heuristics, and lets the skill library co-evolve with the policy during reinforcement learning.
- [Scalable Runtime Safety Enforcement for Tool-Using LLM Agents via Learned Safety Games](./xu-2026-learned-safety-games.md) — Formulates tool-call enforcement as a two-player safety game and learns shields with self-play and MCTS; on AgentDojo with a live open-weight agent, attack success fell from 24.2% to 0.0%, with about 230 microsecond inference per decision.
- [Qwen2.5-Math Technical Report: Toward Mathematical Expert Model via Self-Improvement](./yang-2024-qwen25-math.md) — Documented a self-improvement pipeline (using the model to generate and filter its own better math training data) producing strong math-specific models -- narrow applicability, and Qwen's own successors have since surpassed these results
- [On-Policy Context Distillation for Language Models](./ye-2026-opcd.md) — On-Policy Context Distillation trains a student on its own trajectories with a reverse-KL objective against a context-conditioned teacher, internalizing experiential knowledge from solution traces and optimized system prompts.
- [Self-Rewarding Language Models](./yuan-2024-self-rewarding.md) — The model acts as its own reward model via LLM-as-a-judge, generating and scoring its own responses to build preference pairs for iterative DPO -- so reward quality improves alongside generation, escaping a fixed frozen reward model
- [ZGCM-1.5-27B: A Fully Open Study of the Gains and Limits of Benchmaxxing in Post-Training](./zgcm-team-2026-zgcm-1-5-27b.md) — Fully open Qwen3.8-27B derivative trained with Environment-Task RSI on contamination-screened tasks; gains on in-distribution benchmarks, near GLM-5.2 on held-out ALE and OfficeQA-Pro V2, and 3.23x faster training and 3.16x faster MXFP4 inference.
- [Self-Distilled Reasoner: On-Policy Self-Distillation for Large Language Models](./zhao-2026-opsd.md) — OPSD makes one LLM serve as both teacher and student: the teacher sees verified reasoning traces plus the question while the student sees only the question, and training minimizes per-token divergence on the student’s own rollouts.
