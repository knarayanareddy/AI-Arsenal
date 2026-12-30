---
id: "keep-edge-memory-writes-llm-free"
title: "Keep Edge Memory Writes LLM-Free and Resolve Dates With Rules"
category: "rag-tuning"
tags:
  - agents
  - memory
  - retrieval
  - edge
difficulty: "intermediate"
impact: "medium"
time_to_implement: "1 day"
phase: rag-and-retrieval
effort: day
estimated_time: "~1 day"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - edge-memory
  - conversational-memory
gotchas:
  - "Rules for relative dates are load-bearing: the paper calls its date resolver a key component, so test relative-date resolution separately before trusting stored turns."
  - "Raw turn storage grows without bound; enforce retention and deletion on the device, or storage and privacy costs arrive later."
  - "A cross-encoder reranker adds query latency; if retrieval runs during a phone call, measure it on the target device rather than a desktop."
source_url: https://arxiv.org/abs/2612.39825
related_tips: []
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: arXiv:2612.39825 (submitted 2026-12-23), API and abs page. On-device Android/iPhone/Raspberry Pi 5 study; no independent reproduction or hands-on run."
---

## What & Why

On-device assistants often write memory with a local LLM while the same chip answers the next turn. HandyMem removes LLM calls from the write path: it stores raw turns, resolves relative dates with deterministic rules, reranks retrieved turns with a cross-encoder, and answers with one small reader call. The paper reports it is cheaper than LLM-written memory and not shown to be less accurate at a small reader size.

## Before / After

**Before:**

```text
on new turn: local LLM summarizes turn -> store summary -> index
on question: retrieve summaries -> reader
```

**After:**

```python
def on_turn(turn):
    append_raw_turn(turn, resolved_date=resolve_relative_date(turn.text))
    index_turn(turn)  # no model call

def on_question(q):
    turns = retrieve_candidates(q)

    ranked = cross_encoder_rerank(q, turns)

    return small_reader(q, ranked)  # one reader call
```

## Implementation

Append each turn with its resolved absolute date and a stable ID. Test the date resolver on phrases such as “yesterday” and “last Tuesday,” including time-zone boundaries. Index the raw turn immediately. At query time, retrieve candidate turns, rerank with a small cross-encoder, and make one reader call with the selected evidence.

## Gotchas

- Store raw turns, not only summaries; summaries lose exact names and dates.
- Rule resolution can drift across time zones, DST changes, and year boundaries; test those cases.
- A small reader may miss multi-hop answers; keep evidence IDs in the response for review.

## When NOT to Apply

- A cloud service with cheap LLM calls needs compressed summaries for cost.
- Storage is tightly capped and raw transcripts cannot be retained.
- Your product requires language-dependent temporal reasoning beyond simple rules.

## Verification

Measure write latency, energy cost per session, retrieval accuracy, and end-to-end answer quality against an LLM-writer baseline. Inspect date-resolution failures separately. The paper reports a few joules per stored session and strong results on LoCoMo and a held-out benchmark on Android, iPhone, and Raspberry Pi 5. These are paper results, not a hands-on run.
