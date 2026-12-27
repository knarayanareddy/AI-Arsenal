---
id: "require-an-explicit-abstention-branch-with-evidence"
title: "Require an Explicit Abstention Branch With Evidence"
category: "prompting"
tags:
  - llm
  - evaluation
  - structured-output
difficulty: "beginner"
impact: "high"
time_to_implement: "30 minutes"
phase: prompting
effort: minutes
estimated_time: "~30 minutes"
reversible: true
verification_status: "community-reported"
verified_by: "official documentation checked 2026-12-26"
applies_to:
  - document-qa
  - grounded-answers
  - extraction-with-sources
gotchas:
  - "A generic instruction to be careful gives no detectable output state, so downstream code cannot distinguish an unsupported guess from a supported answer"
  - "Giving permission to abstain can increase false abstentions on hard but answerable questions, so track both unsupported answers and unnecessary refusals"
metrics: []
related_tips:
  - "ask-for-quotes-before-answers-in-rag-prompts"
  - "instruct-the-model-to-answer-only-from-retrieved-context"
source_url: "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
enrichment_notes: "Checked 2026-12-26: Anthropic Reduce hallucinations docs recommend allowing 'I don't know', grounding answers in quotes, and verifying claims. Independent AbstentionBench (NeurIPS 2025, https://arxiv.org/abs/2506.09038) shows models fail to abstain on unanswerable questions. No measured test run."
---

## What & Why

A prompt that says "only answer if you are sure" leaves uncertainty inside the model's hidden judgment. The output looks the same whether the answer is grounded or guessed. Anthropic's reduce-hallucinations guide recommends giving explicit permission to say "I don't know", restricting answers to the supplied documents, and tying claims to quotes. Make the abstention a distinct, machine-checkable output value and require evidence for every non-abstention answer.

## Before / After

**Before:**

```text
Answer the customer's question using the policy below. Be accurate.
```

**After:**

```text
Return JSON matching this schema:
{"status": "answered" | "insufficient_evidence",
 "answer": string,
 "citations": [{"doc_id": string, "quote": string}]}
If the supplied policy does not contain the answer, set status to
"insufficient_evidence", leave answer empty, and list the doc_ids checked.
```

## Implementation

Define the answer object so `answered` and `insufficient_evidence` are separate states with separate validation rules. Require at least one citation per factual claim, and verify in code that each `doc_id` exists and each `quote` appears in the cited source. Detect the exact abstention state in your UI and ask a clarifying question or route to a human. Keep the list of checked documents so an abstention is diagnosable.

## Gotchas

- A vague caution has no detectable output state; code cannot tell a guess from a grounded answer.
- Permission to abstain can raise false abstentions on hard but answerable questions; measure both unsupported answers and unnecessary refusals.
- A quote field can be fabricated or paraphrased; check substring membership against the source before trusting the citation.
- If the prompt demands a fixed JSON shape, make the abstention branch satisfy that shape so the parser does not fail on empty fields.

## When NOT to Apply

- Skip an abstention branch for open-ended brainstorming or creative writing where there is no source corpus or factual support requirement.
- Do not add a mandatory citation requirement to tasks whose value is synthesis across sources without a quote-level audit; use a separate evidence field and review process instead.

## Verification

Community-reported: build a set of answerable and unanswerable questions from your corpus, then measure unsupported-answer rate, abstention correctness, and citation substring validity on both sets before and after the prompt change.
