---
id: version-the-judge-prompt-and-rubric-in-scores
title: "Version the Judge Prompt and Rubric on Every Eval Score"
category: "debugging-llm-apps"
tags:
  - evaluation
  - observability
  - llm
difficulty: "beginner"
impact: "high"
time_to_implement: "30 minutes"
phase: "debugging-and-observability"
effort: minutes
estimated_time: "~30 minutes"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - evaluation-pipelines
gotchas:
  - "Changing the judge model, temperature, or rubric wording changes the score scale even when the name stays `groundedness`; include all of them in the version or hash."
  - "Do not overwrite old scores when a rubric changes. Keep both versions and compare them on the same fixed examples before trusting a new trend."
metrics: []
source_url: "https://langfuse.com/docs/evaluation/evaluation-methods/llm-as-a-judge"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: Langfuse LLM-as-a-Judge docs (rubric-guided evals). Independent: David Dominguez guide https://www.daviddominguez.dev/learn/en/judge-failure-modes-and-calibration/versioning-the-judge-prompt confirms hashing judge prompts and rubrics onto every score. No hands-on calibration run."
---

## What & Why

An LLM judge is an instrument, and its readings change when the rubric wording, judge model, or decoding settings change. An unversioned score named `groundedness` can drop after a judge edit, prompting a product rollback for a measurement change. Store a judge version and a config hash on every score so dashboards and regressions can separate product changes from evaluator changes.

## Before / After

**Before:** A chart shows `groundedness` dropping from 0.86 to 0.71 overnight. Investigation finds someone tightened the definition of "supported" in the judge prompt with no recorded release.

**After:** Each score carries `judge.version=groundedness-v4`, `judge.model=...`, and `judge.config_hash=1f8c...`. The version panel shows the change at the same timestamp, and an offline comparison on a fixed set explains the shift.

## Implementation

Keep the judge prompt and rubric in version control. Compute a hash over the exact judge configuration and attach it to the score metadata.

```python
import hashlib, json

JUDGE_PROMPT = open("evals/groundedness_v4.txt").read()
JUDGE_CONFIG = {
    "prompt": JUDGE_PROMPT,
    "model": "judge-model-id",
    "temperature": 0,
    "rubric_version": "v4",
}

def judge_metadata():
    blob = json.dumps(JUDGE_CONFIG, sort_keys=True, separators=(",", ":"))
    return {
        "eval_version": "groundedness-v4",
        "judge_model": JUDGE_CONFIG["model"],
        "judge_config_hash": hashlib.sha256(blob.encode()).hexdigest()[:16],
    }
```

## Gotchas

- A version label alone drifts if someone edits the prompt file without bumping it. Derive the hash from the content and alert when the hash changes without a label change.
- Scores from different judge versions are not directly comparable. Re-score a fixed anchor set with both versions before switching the dashboard.
- Changing the sample population at the same time as the judge makes attribution impossible. Hold the samples fixed for the comparison run.

## When NOT to Apply

- One-off offline experiments with no trend tracking and no shared score name do not need persistent judge versioning.
- Human-only ratings have no judge prompt; version the rating rubric instead.

## Verification

Edit one word in the rubric without changing the label and confirm the config hash changes. Score a fixed set of examples with the old and new judge, record both scores, and confirm the dashboard can segment by `eval_version`. Community-reported evaluation-hygiene pattern; no judge reliability experiment was run.
