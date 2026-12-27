---
id: "ask-the-model-to-critique-and-rewrite-your-prompt"
title: "Ask the Model to Critique and Rewrite Your Prompt"
category: "prompting"
tags:
  - llm
  - evaluation
difficulty: "beginner"
impact: "medium"
time_to_implement: "30 minutes"
phase: prompting
effort: minutes
estimated_time: "~30-45 minutes"
reversible: true
verification_status: "community-reported"
verified_by: "official documentation checked 2026-12-26"
applies_to:
  - prompt-drafting
  - prompt-reviews
gotchas:
  - "A model-written prompt can sound polished while hiding ambiguous variables or missing constraints, so benchmark it on real inputs before shipping"
  - "The meta-prompt sees only the task description, not your production failures, so it cannot discover edge cases that are absent from the examples you supply"
metrics: []
related_tips:
  - "version-system-prompts-like-code"
  - "store-prompts-with-release-versions"
source_url: "https://platform.claude.com/cookbook/misc-metaprompt"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
enrichment_notes: "Checked 2026-12-26. Anthropic Metaprompt cookbook (https://platform.claude.com/cookbook/misc-metaprompt) generates a prompt template as a starting point for iteration; Self-Refine (https://arxiv.org/abs/2303.17651) finds iterative self-feedback and refinement improves outputs across tasks. No benchmark run."
---

## What & Why

A model can draft a prompt template from a short task description and a list of input variables. Anthropic's Claude Cookbook calls this a metaprompt. It helps with the blank-page problem and surfaces variables or constraints the author forgot, but the output is a draft. Treat it as a structured critique of the task, not as an optimized prompt.

## Before / After

**Before:**

```text
Write a prompt that classifies support tickets by urgency.
```

**After:**

```text
You write prompt templates. Task: classify a support ticket by urgency.
Inputs: {{ticket_text}}, {{account_plan}}.
Return: (1) an XML-tagged template with explicit rules and
one edge-case example, (2) a list of ambiguities to resolve.
```

## Implementation

Provide the task, the allowed input variables, the desired output shape, and the failure cases you already know. Ask for two deliverables: a complete prompt template and a list of unresolved ambiguities. Then render the candidate template on five real inputs, review the outputs against your criteria, and edit the template before committing it. Store the final version alongside a regression test.

## Gotchas

- Generated prompts can sound polished while hiding ambiguous variables or missing constraints; evaluate on real inputs before shipping.
- The meta-prompt only sees the task description you supply, so it misses failure modes absent from your examples.
- The Anthropic metaprompt recipe is designed for single-turn question-and-response prompts, not multi-turn tool agents; adapt the output rather than applying it unchanged.
- Asking for a longer prompt can add redundant examples and warnings; trim the candidate to the constraints that affect observed outputs.

## When NOT to Apply

- Skip this when you have a small, well-understood prompt with a stable eval set; direct edits to the failing instruction produce a clearer diff than a full rewrite.
- Do not use meta-prompt output as the final prompt for a high-stakes workflow without reviewing it line by line against policy and security constraints.

## Verification

Community-reported: run the candidate and current prompts on the same held-out inputs, compare pass rates against your rubric, and record the prompt version, model ID, and date so the comparison can be repeated.
