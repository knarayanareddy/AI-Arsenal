---
id: "use-three-to-five-diverse-few-shot-examples"
title: "Use Three to Five Diverse Few-Shot Examples"
category: "prompting"
tags:
  - llm
  - structured-output
difficulty: "beginner"
impact: "medium"
time_to_implement: "30 minutes"
phase: prompting
effort: minutes
estimated_time: "~30-60 minutes"
reversible: true
verification_status: "community-reported"
verified_by: "official documentation checked 2026-12-26"
applies_to:
  - classification-prompts
  - extraction-prompts
  - style-guidance
gotchas:
  - "Similar examples teach the format but not the boundary; a classifier prompted with ten positive reviews may label a sarcastic complaint positive when it mirrors the example shape"
  - "Long examples pass every irrelevant field to the model on every request, increasing tokens and inviting the model to copy fields that should not appear in the output"
metrics: []
related_tips:
  - "order-few-shot-examples-by-similarity"
  - "add-output-examples-for-edge-cases"
source_url: "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
enrichment_notes: "Checked 2026-12-26: Claude prompting best practices (https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) recommends 3-5 relevant, diverse examples wrapped in example tags; GPT-3 (https://arxiv.org/abs/2005.14165) establishes few-shot in-context learning. No local benchmark."
---

## What & Why

Few-shot examples are a reliable way to show format and edge-case handling. Anthropic's prompting guide recommends three to five relevant, diverse examples wrapped in `<example>` tags. A long list of near-identical examples teaches the surface shape but not the boundaries, while irrelevant fields in each example get copied into the model's output. Curate a small set that covers normal cases and the decisions the model gets wrong.

## Before / After

**Before:**

```text
Classify each ticket. Examples:
1. "App crashes on login" -> High
2. "App crashes after update" -> High
3. "App will not start" -> High
... (12 similar examples)
Ticket: "Love the new update, it crashes every time I try to pay!"
```

**After:**

```text
Classify each ticket as High, Normal, or Low.
<examples>
<example>
<input>Payment fails after update; checkout is blocked.</input>
<output>High</output>
</example>
<example>
<input>Typo on the help page.</input>
<output>Low</output>
</example>
<example>
<input>Feature request: dark mode.</input>
<output>Normal</output>
</example>
</examples>
```

## Implementation

List the decisions you want the model to make, then choose three to five examples that cover those boundaries: a clear positive, a clear negative, and a hard edge case. Remove fields that do not affect the decision from the example inputs. Wrap each example in `<example>` with `<input>` and `<output>` tags, and keep one formatting convention across the set. If more examples are needed, test whether the additional one fixes a measured failure.

## Gotchas

- Similar examples teach the format but not the boundary; add the rare and ambiguous cases that your eval gets wrong.
- Long examples repeat irrelevant fields and waste tokens; include only the fields required to make the decision.
- Contradictory examples teach conflicting rules; remove any example whose label you cannot defend.
- Adding examples can shift token cost and cache behavior; keep examples in the stable prefix if they do not change per request.

## When NOT to Apply

- Skip few-shot examples when the task is clear and zero-shot output already meets your evaluation bar; examples add tokens without benefit.
- Do not use examples for tasks that depend on fresh, per-request data; put the data in the user turn and keep examples generic.

## Verification

Community-reported: run the example set and a zero-shot prompt on the same labeled cases. Compare per-class accuracy, edge-case accuracy, and token count, then remove examples that do not change errors.
