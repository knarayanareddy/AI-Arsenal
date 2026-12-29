---
id: prime-intellect-2026-intellect-4
title: 'INTELLECT-4: Technical Report'
phase: training-and-alignment
venue: arxiv-preprint
year: 2026
authors:
  - 'Prime Intellect'
  - 'Dunas, K.'
  - 'Senghaas, M.'
  - 'Auras, D.'
  - 'et al.'
arxiv_id: '2612.35428'
arxiv_url: https://arxiv.org/abs/2612.35428
pdf_url: https://arxiv.org/pdf/2612.35428
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: 'INTELLECT-4 is a 284B-parameter MoE post-trained on one SFT and async RL stack; it runs as a recursive language model inside prime-agent and leads six open-weight models overall on 14 agentic suites.'
key_contribution: 'Open-sources INTELLECT-4, its model weights and post-training stack (prime-rl, verifiers, prime-agent), and a co-design recipe for long-running agentic work spanning data, environments, harness, and asynchronous RL.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - training
  - rlhf
  - agents
  - reasoning
added_date: '2026-12-28'
last_reviewed: '2026-12-28'
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: 'Fetched https://arxiv.org/abs/2612.35428 (submitted 2026-12-21) and arXiv metadata on 2026-12-28. Weights page https://huggingface.co/PrimeIntellect/INTELLECT-4 returned 200; no code URL on abs page; abstract-level check.'
---

## Overview

INTELLECT-4 is a 284B-parameter Mixture-of-Experts model post-trained from DeepSeek-V4-Flash-Base on a single stack that covers data generation, supervised fine-tuning, asynchronous reinforcement learning, and evaluation. The report argues that long-running agentic work depends on co-designing data, environments, the agent harness, and RL infrastructure rather than on model weights alone. Prime Intellect releases the weights, and says it also open-sources the core stack: prime-rl, verifiers, and prime-agent.

## Why it's in the Arsenal

- It is a detailed public account of co-training a model with an agent harness rather than evaluating a model in a neutral scaffold.
- The 14-benchmark agentic evaluation and cross-harness comparison report score versus inference cost, which matters for real deployment.
- The weights and stack are aimed at open-weight agent developers who want a reproducible starting point.

## Core Contribution

INTELLECT-4 is post-trained from DeepSeek-V4-Flash-Base through data generation, supervised fine-tuning, asynchronous RL, and evaluation in one pipeline. RL runs for 1,130 steps over 9.5 days on 456 B200 GPUs. The model is trained inside prime-agent, so it operates as a recursive language model: it writes Python in a persistent kernel, calls tools from code, compacts context beyond the window, and delegates to sub-agents. The report releases weights and names prime-rl, verifiers, and prime-agent as the open stack, then evaluates the model across agentic coding, knowledge-work, and frontier tasks.

## Key Results

Across 14 agentic benchmarks, INTELLECT-4 outperforms DeepSeek-V4-Flash-0731, post-trained from the same base, on 13 of 14 suites (2026). Among six evaluated open-weight models it ranks first overall and first on seven individual suites, and the authors position it on the overall score-versus-inference-cost Pareto frontier. Holding the weights fixed and changing the harness reduces performance relative to native execution inside prime-agent, which the report uses to argue that model-harness co-training pays off.

## Methodology

The training stack starts with generated post-training data and environments, followed by supervised fine-tuning and asynchronous RL over 1,130 steps on 456 B200 GPUs for 9.5 days. Training runs inside prime-agent, where the policy writes code in a persistent Python kernel and invokes tools from that environment. Evaluation covers 14 agentic benchmarks and also varies the external harness while keeping weights fixed. The report compares against DeepSeek-V4-Flash-0731 and five other open-weight models and tracks pass rate against inference cost.

## Practical Applicability

For labs post-training open agentic models, INTELLECT-4 is a reference recipe and an argument to evaluate the model inside the harness it was trained with. Most engineering teams cannot afford the 456-B200 training run, but the released weights are useful for testing recursive-language-model patterns, context compaction, and tool use from code. If you compare against hosted models, report cost per successful task and the exact harness, because the paper shows harness choice changes ranking.

## Limitations & Critiques

The RL run used 456 B200 GPUs for 9.5 days, which very few teams can reproduce, and the abstract does not provide ablation results isolating data, environment, harness, or algorithm effects. The evaluation is led by the model developer, and competitor models may be run under different budgets or harnesses despite the cross-harness check. The model is a 284B-parameter MoE with substantial serving requirements. The arXiv page links the weights on Hugging Face but no code repository in this check, even though the report says the core stack is open-sourced. No independent reproduction was identified as of 2026-12-28.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-28. Prime Intellect publishes weights at https://huggingface.co/PrimeIntellect/INTELLECT-4 (HTTP 200 on 2026-12-28) and states that prime-rl, verifiers, and prime-agent are open-source; this check did not locate the stack repository from the abs page or run the model.

## Relation to the Arsenal

INTELLECT-4 joins DeepSeek-V4 and agentic RL entries in the Arsenal. It is most relevant to model-harness co-design and to evaluation of long-running agents, where the surrounding scaffold is part of the capability.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.35428)
- [arXiv](https://arxiv.org/abs/2612.35428)
- [Model Weights](https://huggingface.co/PrimeIntellect/INTELLECT-4)
