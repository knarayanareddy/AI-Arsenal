---
id: "separate-response-strategy-labels-from-quality-scores-in-conversation-evals"
title: "Separate Response-Strategy Labels From Quality Scores in Conversation Evals"
category: "agent-reliability"
tags:
  - evaluation
  - agents
  - reasoning
difficulty: "intermediate"
impact: "high"
time_to_implement: "3 hours"
phase: evaluation
effort: hours
estimated_time: "~3 hours"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - conversational-evals
  - ambiguity-handling
  - llm-judges
gotchas:
  - "LLM judges under-label non-direct answers: in the paper's 536-conversation audit, humans labeled 46.8% of responses as non-direct while individual judges labeled 5%-8%."
  - "Conditional answers are the main blind spot; judges almost always classify them as direct, so a directness check can pass while the user needed a clarification."
  - "Human agreement on fine-grained response types is low (alpha 0.16-0.29), so do not treat strategy labels as objective ground truth."
source_url: https://arxiv.org/abs/2612.26537
related_tips:
  - give-the-judge-blind-response-labels-without-model-names
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Read arXiv:2612.26537 (Knowing How to Respond, posted 2026-12-16) on 2026-12-28: abs page and abstract checked. Chatbot Arena audit figures are author-reported; no hands-on judge run."
---
## What & Why

An assistant answering an ambiguous request decides both what to say and how to respond: answer directly, ask for clarification, give a conditional answer, or decline. LLM judges are often used to audit that choice, but the paper *Knowing How to Respond* (arXiv:2612.26537, posted 2026-12-16) finds large disagreements. Across 536 Chatbot Arena conversations, humans labeled 46.8% of responses as non-direct, while individual LLM judges labeled only 5%-8%. Most disagreement involved conditional responses. For under-specified queries, human labels associated non-direct responses with higher reply quality, but LLM annotations did not. Separate the strategy label from the quality score, and calibrate the strategy label on human-rated examples.

## Before / After

**Before:**

```json
{"judge_output": {"quality": 4, "responded_directly": true}}
```

**After:**

```json
{"strategy": "clarify", "strategy_source": "human-calibrated",
 "quality_given_strategy": 4, "query_clarity": "under-specified"}
```

## Implementation

Define four or five strategy labels and examples, especially for conditional answers. Label strategy first, then score quality within each strategy stratum. Include a human-rated calibration set and report agreement per label. Compare non-direct rates for clear versus under-specified queries. Do not ask one judge call to infer strategy and quality together; split the annotation steps and inspect conditional responses separately.

## Gotchas

- Judge definitions of "direct" can differ from human definitions even when both receive the same rubric.
- Fine-grained strategy labels have low inter-annotator agreement; use broad categories and report confidence.
- A strategy match does not prove a good answer, and a quality score can hide the wrong strategy.

## When NOT to Apply

- Well-specified factual question answering where a direct answer is the only valid strategy.
- Tasks with no ambiguous requests and no clarification or conditional-answer behavior.

## Verification

Compare judge strategy labels with a human-labeled sample of at least 100 turns. Report non-direct rate and agreement per label, and check whether quality differences between strategies persist after stratifying by query clarity.

---
*Last reviewed: 2026-12-28 by repo-maintainer*
