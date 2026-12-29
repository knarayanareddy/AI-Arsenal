---
id: "separate-search-hunches-from-retrieved-evidence"
title: "Separate Search Hunches From Retrieved Evidence in the Prompt"
category: "prompting"
tags:
  - llm
  - agents
  - retrieval
difficulty: "intermediate"
impact: "medium"
time_to_implement: "30 minutes"
phase: prompting
effort: hours
estimated_time: "~30 minutes"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - search-agents
  - rag-pipelines
gotchas:
  - "A number returning in search results is weak evidence: 99% of agents' correct-answer numbers and 92% of others appeared in the first results."
  - "If the prompt asks for a hunch, the model may repeat that hunch in the evidence field; keep pre-search and post-search fields separate and score them with different rules."
  - "The study covered numeric answers in everyday questions; do not apply the page-frequency rule to non-numeric claims without re-testing it."
source_url: https://arxiv.org/abs/2612.40000
related_tips: []
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: arXiv:2612.40000 (submitted 2026-12-23), API and abs page. Observational study of 1,499 recorded sessions; no independent reproduction or hands-on run."
---

## What & Why

A search agent can arrive with a good hunch — a candidate answer before any result. The paper found a gold-answer number in the first query before any result in 34% to 61% of sessions, well above chance. When search later returned that number, it was often the hunch coming back, not new evidence. The number's persistence across pages helped: values on over half the pages shown were correct 88% of the time, versus 51% when on a quarter or fewer.

## Before / After

**Before:**

```text
Prompt: "Search the web and answer the question: {question}"
Final score: only whether the answer matches gold.
```

**After:**

```json
{
  "step_1_before_search": {"prior_hunch": "<number or null>", "first_queries": []},
  "step_2_after_search": {
    "answer": "<number or null>",
    "evidence": [{"value": "<number>", "pages_seen": 0, "pages_with_value": 0}]
  }
}
```

## Implementation

Before allowing search, ask for a candidate number and the planned first queries. After search, require each numeric claim to list how many results were shown and on how many of those the value appeared. Score pre-search hunches, retrieved-only values, and final answers as separate buckets. Prefer claims supported across a majority of pages; flag claims that only echo the hunch.

## Gotchas

- Hunches are sometimes right; do not forbid them, only keep them out of the evidence count.
- Summaries and snippets can preserve a number while dropping its context; deduplicate pages.
- Questions without a numeric answer need a different evidence schema.

## When NOT to Apply

- The task has no search step or no numeric answer.
- The agent must answer from its own knowledge without retrieval.
- You cannot observe page-level results or count pages.

## Verification

Capture pre-search state and post-search evidence in a paired evaluation. Report accuracy separately for values first proposed before search and values introduced by retrieval, and check calibration by page-support frequency. The paper's 88% versus 51% split used pages shown, not votes from one snippet. These are paper findings; this catalog did not run the study.
