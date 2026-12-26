---
id: multi-if
title: Multi-IF
entry_type: benchmark
category: general-llm
modality:
  - text
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: 'Instruction following across three-turn conversations in eight languages: 4,501 multilingual dialogues built by extending IFEval with multi-turn sequences.'
metrics:
  - name: prompt-level strict accuracy
    direction: higher
    notes: Share of turns where every instruction in the prompt is followed under strict checking
  - name: instruction-level strict accuracy
    direction: higher
    notes: Share of individual instructions followed under strict checking
  - name: prompt-level loose accuracy
    direction: higher
    notes: Share of turns where all instructions pass the loose checker
  - name: instruction-level loose accuracy
    direction: higher
    notes: Share of individual instructions passing the loose checker
protocol:
  dataset: 'Multi-IF: 4,501 conversations of three turns each in eight languages (English, French, Russian, Hindi, Italian, Portuguese, Spanish and Chinese)'
  dataset_url: https://huggingface.co/datasets/facebook/Multi-IF
  evaluation_setup: Send the conversation turn by turn and keep the prior turns in context. Score every turn with the official IFEval-style checkers and report prompt-level and instruction-level accuracy in strict and loose modes, averaged across turns and languages. State whether later-turn instructions are cumulative and whether turns are scored independently or as a conversation.
  version: Multi-IF (2024); 4,501 three-turn conversations in 8 languages
leaderboards:
  - name: Multi-IF paper results tables (no maintained public leaderboard)
    url: https://arxiv.org/abs/2410.15553
    last_checked: '2026-12-26'
known_issues:
  - English prompts were translated into seven other languages by an LLM and then audited by humans; some instructions do not translate naturally, such as letter-case rules in non-Latin scripts.
  - The benchmark has only eight languages and three turns per conversation, so it does not cover longer chats or many low-resource languages.
  - Strict and loose checkers, and prompt-level versus instruction-level scoring, produce different numbers; they are not interchangeable.
  - The dataset is public and static, so answer patterns or instruction templates can enter training data, and there is no maintained public leaderboard.
recommended_usage:
  - Use Multi-IF to measure whether instruction following survives additional turns and a language switch, not as a general conversational-quality score.
  - Report all four accuracy variants plus per-language and per-turn breakdowns; a single average hides the turn-over-turn drop.
  - Pair it with IFEval for single-turn English control and with FollowBench or ComplexBench for harder composed constraints.
last_reviewed: '2026-12-26'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks:
  - ifeval
  - ifbench
  - followbench
  - complexbench
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: facebook/Multi-IF dataset card and repo, Hugging Face viewer, arXiv:2410.15553 and ACL/PMLR metadata. Independent: Benchmark Almanac profile (https://www.benchmarkalmanac.com/benchmarks/multi-if). No hands-on run."
tags:
  - evaluation
  - llm
  - benchmark
---

## Overview

Multi-IF extends IFEval in two directions: more turns and more languages. Every conversation has three user turns, and each turn adds verifiable constraints while earlier instructions remain in the dialogue history. The same prompts are translated into seven languages besides English.

## What it Measures (and what it doesn’t)

Measures whether a model keeps following programmatically checkable instructions as a conversation continues and as the language changes.

Does not measure open-ended helpfulness, factual correctness, safety or tool use. It also does not measure how well a model handles ambiguous instructions, because the constraints are checkable rules.

## Dataset & Protocol

- **Dataset:** Multi-IF: 4,501 conversations of three turns each in eight languages (English, French, Russian, Hindi, Italian, Portuguese, Spanish and Chinese)
- **Dataset URL:** https://huggingface.co/datasets/facebook/Multi-IF
- **Evaluation setup:** Send the conversation turn by turn and keep the prior turns in context. Score every turn with the official IFEval-style checkers and report prompt-level and instruction-level accuracy in strict and loose modes, averaged across turns and languages. State whether later-turn instructions are cumulative and whether turns are scored independently or as a conversation.
- **Version:** Multi-IF (2024); 4,501 three-turn conversations in 8 languages

## Metrics

- **prompt-level strict accuracy** — higher is better — Share of turns where every instruction in the prompt is followed under strict checking
- **instruction-level strict accuracy** — higher is better — Share of individual instructions followed under strict checking
- **prompt-level loose accuracy** — higher is better — Share of turns where all instructions pass the loose checker
- **instruction-level loose accuracy** — higher is better — Share of individual instructions passing the loose checker

## How to Run

```bash
pip install datasets
python -c "from datasets import load_dataset; d = load_dataset('facebook/Multi-IF'); print(d)"
```

The official GitHub repository contains the evaluation code and instructions for downloading the data.

## Known Issues, Leakage & Gaming Risks

- English prompts were translated into seven other languages by an LLM and then audited by humans; some instructions do not translate naturally, such as letter-case rules in non-Latin scripts.
- The benchmark has only eight languages and three turns per conversation, so it does not cover longer chats or many low-resource languages.
- Strict and loose checkers, and prompt-level versus instruction-level scoring, produce different numbers; they are not interchangeable.
- The dataset is public and static, so answer patterns or instruction templates can enter training data, and there is no maintained public leaderboard.

## How to Interpret Scores

- Compare the same metric: prompt-level strict, instruction-level strict, prompt-level loose and instruction-level loose answer different questions.
- The paper reports that every tested model fails more instructions in later turns; look at turn-level scores instead of only the average.
- Check language-specific failures separately; translation quality and script-specific checker behavior can drive part of the gap.
- Report the exact model version and decoding settings, because instruction-following scores are sensitive to sampling temperature and stop conditions.

## Recommended Usage

- Use Multi-IF to measure whether instruction following survives additional turns and a language switch, not as a general conversational-quality score.
- Report all four accuracy variants plus per-language and per-turn breakdowns; a single average hides the turn-over-turn drop.
- Pair it with IFEval for single-turn English control and with FollowBench or ComplexBench for harder composed constraints.

## Related Benchmarks

- [IFEval](./ifeval.md) — single-turn English verifiable-instruction benchmark
- [IFBench](../evaluation-methods/ifbench.md) — out-of-domain instruction-following benchmark
- [FollowBench](./followbench.md) — multi-level constraint-following benchmark
- [ComplexBench](./complexbench.md) — composed-constraint instruction benchmark

## Relation to the Arsenal

Multi-IF is the multilingual multi-turn instruction-following benchmark in the general-LLM group. It connects to IFEval, IFBench, FollowBench and ComplexBench, and to prompting tips in content/tips-and-tricks/prompting.

## Resources

- [Dataset (Hugging Face)](https://huggingface.co/datasets/facebook/Multi-IF)
- [GitHub repository](https://github.com/facebookresearch/Multi-IF)
- [arXiv paper](https://arxiv.org/abs/2410.15553)
