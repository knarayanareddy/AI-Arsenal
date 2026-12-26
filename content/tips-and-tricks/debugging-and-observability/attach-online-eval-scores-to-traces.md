---
id: attach-online-eval-scores-to-traces
title: "Store Online Eval Scores on the Trace That Produced Them"
category: "debugging-llm-apps"
tags:
  - evaluation
  - observability
  - tracing
difficulty: "intermediate"
impact: "high"
time_to_implement: "1-2 hours"
phase: "debugging-and-observability"
effort: hours
estimated_time: "~1-2 hours"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - evaluation-pipelines
  - production-llm-systems
gotchas:
  - "A score written with a wrong or missing trace ID becomes an orphan record; validate the ID against an exported trace before writing, and alert on orphan counts."
  - "A delayed evaluator can finish after trace retention has expired, so either shorten the eval delay or retain trace metadata longer than trace payloads."
metrics: []
source_url: "https://langfuse.com/docs/evaluation/evaluation-methods/scores-via-sdk"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: Langfuse scores-via-SDK docs (score linked by trace_id). Independent: Arize docs https://arize.com/docs/ax/evaluate/online-evals/log-evals-to-traces confirm attaching eval label, score, explanation and span_id to traces. No hands-on test."
---

## What & Why

Online evaluators judge production outputs minutes or hours after the request finishes. If those scores live only in a CSV or separate table, finding the prompt behind a low score means copying IDs by hand. Attaching each score to its trace makes low-quality outputs filterable beside the exact prompt, retrieved chunks, and tool calls. The Langfuse docs state that a manually ingested score links to a trace through `trace_id`, even if the score arrives before the trace.

## Before / After

**Before:** A nightly judge writes `results.csv` with `request_id, groundedness, reason`. A low score points to an opaque ID, and engineers search trace storage manually.

**After:** The judge writes `trace_id=7f3c...`, `name=groundedness`, `value=0.2`, `comment=...`, and `metadata.eval_version=v3`. A query for `groundedness < 0.5` opens the matching trace.

## Implementation

Sample traces with their IDs, run the evaluator, and write the score keyed by the original trace ID. Keep the evaluator name stable and put rubric changes in metadata.

```python
for sample in sampled_traces:
    verdict = judge(sample.output, sample.context)  # returns score + reason
    langfuse.create_score(
        trace_id=sample.trace_id,
        name="groundedness",
        value=verdict.score,
        comment=verdict.reason,
        metadata={"eval_version": "groundedness-v3", "judge_model": "judge-model-id"},
    )
```

## Gotchas

- Reusing one score name across incompatible rubrics makes trend charts lie. Bump `eval_version` and keep the old scores.
- If a trace has several attempts or child spans, decide whether the score belongs to the root trace or one observation; the Langfuse API takes an optional `observation_id`.
- Evaluator failures should not silently look like passing scores. Emit an evaluator-error record or leave the trace unscored and monitor coverage.

## When NOT to Apply

- Offline benchmarks on a fixed, non-production dataset have no production trace to join; store the dataset item ID instead.
- Avoid this when trace data is deleted before the evaluator can run, unless the evaluator carries its own copy of the needed fields.

## Verification

Choose one scored trace and confirm the trace view lists the same score, evaluator name, and version. Count scores whose `trace_id` has no matching trace; that orphan count should stay near zero. Community-reported pattern based on documented score APIs; no controlled judge-accuracy test was run.
