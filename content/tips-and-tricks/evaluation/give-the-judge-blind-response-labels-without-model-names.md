---
id: "give-the-judge-blind-response-labels-without-model-names"
title: "Give the Judge Blind Response Labels Without Model Names"
category: "debugging-llm-apps"
tags:
  - evaluation
  - llm
  - structured-output
difficulty: "beginner"
impact: "high"
time_to_implement: "20 minutes"
phase: evaluation
effort: minutes
estimated_time: "~20 minutes"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - llm-judges
  - pairwise-evals
  - model-comparisons
gotchas:
  - "Model names leak through response text, signatures, headers, code comments, and distinctive style; strip the metadata fields and add a leakage check before judging"
  - "Blinding removes one bias but not position bias; the same response can still win depending on whether it appears first or second"
  - "A judge given self-identifying system prompts or tool traces can still infer model identity; keep those fields out of the judge input and store the mapping only in the audit record"
source_url: https://arxiv.org/abs/2306.05685
related_tips:
  - run-pairwise-judge-prompts-in-both-orders
  - run-independent-judge-trials-and-report-the-flip-rate
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Checked Zheng et al. MT-Bench judge paper (arXiv:2306.05685) on 2026-12-26: self-enhancement, model-name, position and verbosity biases. Independent IJCNLP-AACL 2025 study Judging the Judges (https://aclanthology.org/2025.ijcnlp-long.18/) finds position bias varies across 15 LLM judges and tasks. No judge run."
---

## What & Why

LLM judges can favor outputs from a known model, especially themselves. The MT-Bench judge study examined self-enhancement bias and name bias: renaming an assistant changes verdicts for some judges. If the judge prompt says "Claude vs GPT", the score mixes quality with brand preference. Blind labels separate the comparison from model identity; keep the real model IDs in a private mapping and show the judge only `Response A` and `Response B`.

## Before / After

**Before:**

```json
{"question": "Summarize the incident",
 "candidate_a": {"model": "claude-opus-5.6", "text": "..."},
 "candidate_b": {"model": "gpt-6.3-astra", "text": "..."}}
```

**After:**

```json
{"question": "Summarize the incident",
 "response_a": {"text": "..."},
 "response_b": {"text": "..."}}
```

The caller stores `{"a": "model-x", "b": "model-y"}` outside the judge input and logs it with the verdict.

## Implementation

Build one judge adapter that removes model, provider, and vendor fields before serialization. Normalize obvious signatures such as "As an AI model from..." and remove hidden metadata blocks. Randomize which response becomes A or B, and combine blinding with order swapping. Add a pre-judge regex and denylist scan for vendor names in the visible text; reject or redact matches rather than assuming the model will ignore them. Keep the mapping in the experiment record so the verdict can be attributed after judging.

## Gotchas

- Removing names does not remove stylistic fingerprints; judges can still infer a familiar model.
- If both responses are from the same model, blinding wastes effort; only blind cross-model comparisons.
- Redacting vendor names can alter factual answers about those companies; limit redaction to metadata and unsolicited signature text.
- A judge that sees both the anonymized response and its own model's system prompt is not blind to itself.

## When NOT to Apply

- The task is to evaluate self-identification, persona consistency, or brand voice, where the model name is part of the input.
- A rubric requires attributing a statement to a named source; blinding the source breaks the evaluation.
- Non-model comparisons such as two prompt versions of the same model still benefit from order controls but not from model-name hiding.

## Verification

Run the same response pairs with names present and with blind labels, and compare verdict changes. Search serialized judge inputs for provider names and expect zero matches. Include a deliberately named sample and confirm the adapter strips it. Report inter-order consistency and the share of verdicts that change under blinding.
