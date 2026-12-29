---
id: "post-training-regression-evaluation"
title: "Post-Training Regression Evaluation: Accuracy Re-run vs Continual Forgetting Suite vs Behavioral Canaries"
category: "evaluation-strategy"
decision_type: "composition"
decision_summary: "Evaluate post-training updates with held-out accuracy, continual forgetting and plasticity tests, and behavioral canaries for response style, length, and safety shifts."
approaches:
  - name: "Target-Domain Accuracy Re-run"
    description: "Re-run held-out tasks from the training domain before and after an update. This catches task regressions on the capability being trained, but it can miss forgetting on earlier domains and changes to open-ended response style."
    when_to_use:
      - "You are making a single narrow update and have a clean held-out task set for that capability."
      - "You need a fast gate before spending on a broader evaluation."
    when_not_to_use:
      - "The model is updated sequentially across multiple domains, where earlier capabilities may erode."
      - "The model answers open-ended, safety, or self-report prompts whose style can shift without accuracy moving."
    tradeoffs:
      cost: "Low: a focused task set and deterministic or judged scoring."
      latency: "Fast enough for a per-checkpoint gate."
      accuracy: "High for the target task, but blind to other capabilities and response-style changes."
      complexity: "Low: one task suite and a stored baseline."
  - name: "Continual Forgetting and Plasticity Suite"
    description: "Train or update across several domains in sequence and measure backward transfer, plasticity, and forgetting on old and unseen tasks. CoLES provides six heterogeneous tasks and 520K curated examples; Layer-Wise Isothermal Policy Gradients targets cross-task entropy collapse during sequential RLVR."
    when_to_use:
      - "You perform sequential post-training or RLVR across several domains and need to know what the later updates break."
      - "You can compare update order, shared versus full fine-tuning, and joint versus sequential training on a held-out probe."
    when_not_to_use:
      - "You are doing one isolated fine-tune with no earlier capability you need to preserve."
      - "You cannot afford a multi-domain suite and should use a smaller canary set instead."
    tradeoffs:
      cost: "High: multiple task domains, sequential training runs, and evaluation across checkpoints."
      latency: "Days to weeks for a full suite, not a per-commit gate."
      accuracy: "CoLES reports that shared LoRA learns less and forgets more than full fine-tuning, while sequential full fine-tuning can yield positive backward transfer and outperform joint training by 1.31 points on Qwen3-4B."
      complexity: "Very high: reproducible training sequence, task isolation, and forgetting metrics."
      data-requirements: "Curated training and held-out data across several domains."
  - name: "Behavioral and Open-Ended Canaries"
    description: "Track response style, scale use, verbosity, refusal, and safety behaviour on prompts without a single correct answer. The Olmo 3 checkpoint study found that one RL stage nearly doubled extreme 1-5 ratings on 48 self-report items and made open-ended answers 600-800 tokens longer."
    when_to_use:
      - "The model serves open-ended chat, personality, safety, or tool-use prompts where response style matters."
      - "You are adding RLVR or judge rewards and need to detect side effects that task accuracy hides."
    when_not_to_use:
      - "The model only performs closed, verifiable tasks and no user-facing open-ended behaviour matters."
      - "You have no labelled or human-calibrated rubric to interpret the canary scores."
    tradeoffs:
      cost: "Low to medium: a compact prompt set plus automated checks and sampled human review."
      latency: "Fast per checkpoint; human calibration takes longer."
      accuracy: "Detects shifts that accuracy benchmarks miss: in the Olmo 3 study, average self-report scores moved only -0.14 while endpoint picks rose from 22% to 40%."
      complexity: "Medium: canary design, baseline distributions, and judge or human rubric calibration."
      reliability: "Sensitive to prompt wording and judge drift; compare against a pinned parent checkpoint."
  - name: "Recipe Comparison: Expert, Generalist, or Distillation"
    description: "Compare training recipes on the same planning or reasoning suite: one expert model per domain, one generalist trained across domains, or multi-teacher on-policy distillation from expert models. An open-weight study compares these three recipes on the IPC 2023 Learning Track."
    when_to_use:
      - "You are choosing how to structure post-training across several domains, not only whether a checkpoint regressed."
      - "You can train or obtain domain experts and evaluate a generalist on held-out tasks."
    when_not_to_use:
      - "You are not training a model or cannot run multi-domain comparisons."
      - "The domains differ so much that a shared generalist should not be the target."
    tradeoffs:
      cost: "High: multiple expert runs, a generalist run, and distillation data."
      latency: "High training time; evaluation is shared with the continual-learning suite."
      accuracy: "The comparison depends on the base model, domains, and recipe; the study uses Gemma 4 E4B and Ministral 3 3B Reasoning on IPC 2023."
      complexity: "Very high: expert training, generalist mixture, and on-policy distillation."
      data-requirements: "Task domains with verifiable outcomes and enough data per domain."
key_factors:
  - "Whether updates happen sequentially across domains and which earlier capabilities must survive."
  - "How much of the product depends on open-ended style, refusal, safety, or verbosity rather than task accuracy."
  - "Evaluation budget available per checkpoint versus per release."
  - "Whether you are choosing a post-training recipe or checking a single update."
  - "Availability of held-out tasks, verifiable rewards, and a clean parent checkpoint."
has_decision_framework: true
decision_tree: |
  flowchart TD
      Start["A post-training update is ready"] --> Gate["Run held-out target-domain accuracy"]
      Gate --> Sequential{"Are multiple domains or repeated updates involved?"}
      Sequential -->|"Yes"| Suite["Run a continual forgetting and plasticity suite on old, new, and unseen probes"]
      Sequential -->|"No"| Style{"Does the model answer open-ended, safety, or self-report prompts?"}
      Suite --> Style
      Style -->|"Yes"| Canary["Add behavioral canaries for scale use, verbosity, refusal, and safety"]
      Style -->|"No"| Recipe{"Are you choosing between expert, generalist, or distilled training?"}
      Canary --> Recipe
      Recipe -->|"Yes"| Compare["Compare the three recipes on the same held-out tasks"]
      Recipe -->|"No"| Promote["Compare against the pinned parent checkpoint and ship only if all gates pass"]
      Compare --> Promote
confidence: "emerging-consensus"
tradeoffs_as_of: "2026-12-28"
related_decisions:
  - "choose-eval-framework"
  - "llm-as-judge-vs-human-evaluation"
  - "agent-harness-evaluation"
  - "rag-vs-fine-tuning"
common_mistakes:
  - "Gating a post-training release only on target-domain accuracy, which can hide forgetting and large response-style shifts."
  - "Assuming shared LoRA is safer for continual learning; CoLES reports that shared LoRA learns less and forgets more than full fine-tuning."
  - "Skipping old-domain and unseen-domain probes after sequential RLVR, where cross-task entropy gradients and forgetting can accumulate."
  - "Ignoring scale-endpoint use and answer length on open-ended prompts; average self-report scores can barely move while endpoint picks nearly double."
  - "Comparing a new checkpoint with a different judge, prompt template, or sampling setting instead of a pinned parent checkpoint."
  - "Choosing an expert, generalist, or distilled recipe without evaluating all three on the same held-out tasks."
tags: [evaluation, fine-tuning, training, alignment]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
status: "active"
enrichment_status: "draft"
---

## Overview

Post-training evaluation often stops at a target-domain accuracy number. Four papers posted on arXiv between 2026-12-20 and 2026-12-24 show why that is not enough. CoLES measures forgetting and plasticity across six tasks and 520K examples; an Olmo 3 checkpoint study finds that RLVR nearly doubles extreme ratings on self-report items while average scores barely move; Isothermal Policy Gradients links sequential RLVR to cross-domain entropy collapse; and a planning study compares expert, generalist, and distillation recipes on the IPC 2023 Learning Track.

## The Decision

Run held-out target-domain accuracy as a gate, then add the checks that match the risk. If the model is updated across domains in sequence, add a continual forgetting and plasticity suite that covers old, new, and unseen probes. If the product uses open-ended, personality, safety, or self-report prompts, add behavioral canaries that measure scale use, answer length, refusal, and safety alongside accuracy. If you are choosing how to train rather than checking one checkpoint, compare expert, generalist, and distillation recipes on the same held-out tasks.

## Decision Framework

Start with the update shape. A single narrow fine-tune can be gated with a held-out target-domain set, provided the parent checkpoint and scoring setup are pinned. Sequential updates across domains need a suite: CoLES trains and evaluates across six heterogeneous tasks, and its results show that the choice of shared LoRA versus full fine-tuning changes both learning and forgetting. The RLVR checkpoint study shows that one RL stage can change open-ended response style even when average self-report scores barely move; pair accuracy with canaries whenever the model answers such prompts. If you are comparing training recipes, use one held-out task set for every recipe, as the planning study does across expert, generalist, and multi-teacher on-policy distillation.

Report the scope. CoLES covers six tasks with 520K curated examples and four LLMs; the Olmo 3 finding is one RL stage on a 7B Think model; the Isothermal Policy Gradients experiments cover Qwen2.5 and Llama-3.2 models from 1.5B to 7B; the planning recipes are tested on IPC 2023 Learning Track with two open-weight models. These are specific setups, not universal thresholds.

## Approach Deep-Dives

**Target-domain accuracy re-run.** This is the minimum gate. Keep the parent checkpoint and scoring script fixed, and store the per-example outcomes so a release can be compared beyond an aggregate score. Accuracy alone is weak for continual updates and for open-ended behaviour. In the Olmo 3 study, RLVR improved checkable tasks, but on 48 self-report items it picked scale endpoints 40% of the time versus 22% for the DPO parent, a +0.18 shift, while average scores changed by only -0.14; the effect replicated on IPIP-NEO-120 and appeared on third-person items.

**Continual forgetting and plasticity suite.** CoLES provides six heterogeneous tasks and 520K curated training examples. Its findings include shared LoRA learning less and forgetting more than full fine-tuning, and sequential full fine-tuning yielding positive backward transfer and beating joint training by 1.31 points on Qwen3-4B. The Isothermal Policy Gradients paper adds a mechanism: fixed-prefix token-level entropy gradients align across maths, science, and coding tasks, with mean cross-domain cosine similarity 1.05 to 2.63 times higher in late layers than early layers and reaching 0.668 in the final RMSNorm of Qwen2.5-1.5B. Its L-IPG method projects the policy gradient orthogonal to the entropy gradient and reports final mean Pass@1 gains over GRPO of 9.44 points on Qwen2.5-1.5B, 9.77 on Qwen2.5-3B, and 5.24 on Llama-3.2-3B. Use the suite to see whether a sequential update preserves exploration and earlier tasks.

**Behavioral and open-ended canaries.** Design canaries around behaviours that accuracy does not capture: endpoint picking on rating scales, answer length on questions without a fixed answer, refusal rates, formatting, and safety refusals. The Olmo 3 study reports that RLVR answers were 600 to 800 tokens longer on open-ended questions and that prefix swaps traced the effect to the continuing model, not the prompt alone. Track these distributions against the parent checkpoint, and calibrate any LLM judge on a human-labelled sample before trusting a trend.

**Recipe comparison.** An open-weight planning study compares three recipes: one expert per domain, one generalist over multiple domains, and multi-teacher on-policy distillation from experts, on the IPC 2023 Learning Track with Gemma 4 E4B and Ministral 3 3B Reasoning. The architecture implication is to treat the training recipe as an evaluated choice rather than a default. Hold the evaluation tasks fixed, include a joint-training baseline, and check whether distillation recovers generalist performance with fewer failures.

## Common Mistakes

- **Stopping at target accuracy.** It misses earlier-domain forgetting and style changes on open-ended prompts.
- **Assuming shared LoRA is the safe choice.** CoLES reports the opposite for learning and forgetting relative to full fine-tuning in its setting.
- **Evaluating only the newest domain.** Use old, new, and unseen probes after sequential training.
- **Ignoring response length and scale use.** Average scores can stay flat while the distribution of answers shifts.
- **Using a different judge or prompt template for the new checkpoint.** That confounds the model change with an evaluation change.
- **Choosing a recipe from reputation.** Compare experts, generalists, and distillation on the same held-out tasks.

## When This Guidance Might Be Outdated

This page is marked emerging-consensus because the individual results are early and model-specific. CoLES is a new suite of six tasks; the Olmo 3 observation is from one 7B model after one RL stage; the Isothermal Policy Gradients gains are measured on 1.5B to 7B models; the planning recipe comparison uses two open-weight models on one benchmark. As more teams publish continual post-training evaluations, the specific thresholds and recipe rankings may shift. Re-check the canary distributions and the forgetting suite whenever the base model, reward mix, or training sequence changes.

## Related Decisions

- [Choosing an Evaluation Strategy: Golden Datasets, Model-Graded Evals, and Human Review](./choose-eval-framework.md) covers the broader evaluation stack.
- [LLM-as-Judge vs Human Evaluation vs Reference-Based Metrics](./llm-as-judge-vs-human-evaluation.md) applies to canary scoring and open-ended grading.
- [Agent Harness Evaluation: Model-Only Benchmarks vs Harness Differential Testing vs End-to-End Tasks](./agent-harness-evaluation.md) covers harness-level evaluation when post-training changes an agent scaffold.
- [RAG vs Fine-Tuning: Knowledge Injection vs Behavior Adaptation](../system-design/rag-vs-fine-tuning.md) decides whether fine-tuning is the right tool before evaluation begins.

## Resources

- [CoLES: A Continual Learning Evaluation Suite for Forgetting and Plasticity in LLM Post-Training](https://arxiv.org/abs/2612.40958) — arXiv:2612.40958, posted 2026-12-24; six-task continual evaluation suite.
- [A Checkpoint Study, Beyond the Reward: How RLVR Drives Extreme Ratings and Longer Reasoning in Olmo 3](https://arxiv.org/abs/2612.33300) — arXiv:2612.33300, posted 2026-12-20; self-report and response-length shifts.
- [Isothermal Policy Gradients: Eliminating Cross-Task Mode-Sharpening Collapse in Continual LLM Self-Improvement](https://arxiv.org/abs/2612.34288) — arXiv:2612.34288, posted 2026-12-21; cross-task entropy alignment and L-IPG.
- [Experts, Generalists, or Distillation? Reinforcement Learning Post-Training Recipes for Planning](https://arxiv.org/abs/2612.36734) — arXiv:2612.36734, posted 2026-12-22; three RL post-training recipes.
- [Choosing an Evaluation Strategy](./choose-eval-framework.md)

---
*Last reviewed: 2026-12-28 by repo-maintainer*
