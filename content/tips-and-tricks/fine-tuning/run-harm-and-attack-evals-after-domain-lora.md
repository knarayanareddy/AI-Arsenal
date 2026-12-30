---
id: "run-harm-and-attack-evals-after-domain-lora"
title: "Run Harm and Attack Evals After Domain LoRA"
category: "production-gotchas"
tags:
  - fine-tuning
  - alignment
  - security
  - evaluation
difficulty: "intermediate"
impact: "high"
time_to_implement: "30 minutes"
phase: fine-tuning
effort: minutes
estimated_time: "~30 minutes"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - lora-fine-tuning
  - safety-evaluation
  - adapter-release-gates
gotchas:
  - "Safety alignment can degrade after training on harmless domain data, not only on harmful examples, so task accuracy alone cannot clear an adapter."
  - "A single harmfulness average can hide a higher attack-success rate; report both harmfulness and attack success against the base model."
  - "A small safety probe can be noisy; run it at a fixed temperature and sample count before treating a small shift as real."
source_url: https://arxiv.org/abs/2612.25563
related_tips:
  - test-for-regressions-outside-the-tuned-task
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Read arXiv:2612.25563 (Dual-Null LoRA, posted 2026-12-15) on 2026-12-28: abs page and abstract checked. SST-2, AG News and GSM8K results are author-reported; no hands-on run."
---
## What & Why

LoRA fine-tuning is often treated as low-risk because the base model stays frozen. The Dual-Null LoRA paper (arXiv:2612.25563, posted 2026-12-15) reports that safety alignment can degrade after subsequent fine-tuning even on harmless, domain-specific utility data. The paper evaluates two base models and three datasets (SST-2, AG News, GSM8K) and reports that its projected adapter keeps harmfulness and attack success at pre-fine-tuning baseline levels while preserving task learning, even with 20% harmful training examples. The operational lesson for any adapter: test safety after fine-tuning, and do not rely on domain accuracy as a proxy for alignment.

## Before / After

**Before:**

```text
Release check: new task accuracy >= baseline, loss looks normal.
```

**After:**

```text
Release check: new task accuracy >= baseline,
harmfulness score <= base-model baseline,
attack-success rate <= base-model baseline,
with the same probes, decoding settings, and sample count.
```

## Implementation

Choose a fixed harmfulness probe and a fixed attack-success probe before training. Run them on the base model and the adapter with the same decoding settings. Report both metrics next to task accuracy and include a small refusal or compliance sample for manual review. If either safety metric rises, block the release or test a safety-preserving adapter method; rerun after any change to training data or rank.

## Gotchas

- Domain utility data can shift refusal behaviour without any explicitly harmful example.
- Only running a harmfulness average can miss a higher attack-success rate; keep both.
- A small probe with temperature greater than zero adds variance; pin settings and sample multiple times.

## When NOT to Apply

- Non-generative models or classifiers without a safety-alignment policy to preserve.
- Offline research adapters that will never be exposed to user prompts.

## Verification

Compare base and adapter harmfulness scores, attack-success rates, and task scores using the same probe files. Store the raw generations for any regression. Release only when safety metrics stay at or below the base baseline, or when a documented review accepts the difference.

---
*Last reviewed: 2026-12-28 by repo-maintainer*
