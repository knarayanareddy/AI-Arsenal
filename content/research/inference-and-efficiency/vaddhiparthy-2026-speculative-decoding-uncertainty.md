---
id: vaddhiparthy-2026-speculative-decoding-uncertainty
title: Speculative Decoding Already Knows Where Your Model Is Unsure
phase: inference-and-efficiency
venue: arxiv-preprint
year: 2026
authors:
  - Vaddhiparthy, S. S. S.
  - Chollangi, H.
  - Vaddhiparthy, S. S. S.
arxiv_id: '2612.35041'
arxiv_url: https://arxiv.org/abs/2612.35041
pdf_url: https://arxiv.org/pdf/2612.35041
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: 'Speculative-decoding acceptance is a free uncertainty signal: an offline estimator reproduces vLLM acceptance token for token (>=0.996 for 10/11 drafters on 8B targets) and improves tool-call AUROC by +0.017 to +0.019.'
key_contribution: Shows that whether a cheap drafter agreed with the target is an already-computed uncertainty signal for agent guardrails; it is strongest on tool calls and requires no extra model pass.
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - inference
  - efficiency
  - agents
added_date: '2026-12-28'
last_reviewed: '2026-12-28'
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: 'Reviewed 2026-12-28. Official: arXiv:2612.35041 API metadata and abs page (posted 2026-12-21). No code repo linked. Abstract-level check; no full paper or hands-on run. No independent reproduction identified.'
---

## Overview

This paper asks whether speculative decoding can provide a useful uncertainty estimate without running a second model over every answer. Existing uncertainty estimators either read the generating model's own scores or use a second model at every token. In speculative decoding, a cheap drafter proposes tokens and the target verifies them, so the system already knows per token whether the drafter agreed with the target. The paper studies this discarded acceptance signal across four targets from 8B to 32B parameters, 21 drafter configurations, and six tasks covering question answering, mathematics, and BFCL tool calls.

## Why it's in the Arsenal

- Turns an existing artifact of speculative decoding into an uncertainty signal at no extra model pass for same-family drafters.
- Shows a gain specifically on agent tool calls, where detecting an unreliable output before acting is valuable.
- Also maps the limits: acceptance is not a strong uncertainty signal for question answering and mathematics, so it is not oversold as universal.

## Core Contribution

The authors build an offline estimator that reproduces live vLLM acceptance outcomes and study whether acceptance predicts errors. Across four targets from 8B to 32B, 21 drafter configurations, and six tasks, the estimator matches live vLLM acceptance token for token at 0.996 or higher for 10 of 11 drafters on the 8B targets. On BFCL tool calls, a small same-family drafter adds +0.017 to +0.019 AUROC over every free score of Qwen3-8B under both labels, and a second small model's own surprisal adds about +0.026 from either family. On question answering and mathematics, acceptance changes AUROC by at most +/-0.005 in 80% of cells; the paper attributes the difference to acceptance tracking target token entropy.

## Key Results

- An offline estimator reproduces live vLLM acceptance token for token at 0.996 or higher for 10 of 11 drafters on the 8B targets (2026).
- On BFCL tool calls (2026), a small same-family drafter adds +0.017 to +0.019 AUROC over every free score of Qwen3-8B under both labels; a second small model's own surprisal adds about +0.026 from either family.
- On question answering and mathematics (2026), acceptance changes AUROC by at most +/-0.005 in 80% of cells; cross-family drafters and a 32B target show that acceptance tracks target token entropy, with the greedy outcome logged at no extra cost.

## Methodology

The study spans four targets from 8B to 32B parameters, 21 drafter configurations, and six tasks covering QA, mathematics, and BFCL tool calls. An offline estimator reproduces how vLLM accepts tokens from the drafter and target, then acceptance outcomes are evaluated as uncertainty scores using AUROC for error detection. The authors compare acceptance against free scores from Qwen3-8B and a second small model's surprisal, and analyse how cross-family drafters and target scale affect the signal.

## Practical Applicability

If you run speculative decoding for a tool-calling agent, log per-token acceptance and use it as a cheap abstention or review signal before executing actions. It adds value on tool calls, not reliably on QA or math; calibrate thresholds on your own task and check false-positive and false-negative rates before using it as a guardrail. You need the draft-target pair and access to acceptance outcomes; no extra model pass is required for the drafter agreement itself.

## Limitations & Critiques

- No code repository is linked in the arXiv metadata and no independent reproduction was identified as of 2026-12-28; this entry checks the abstract and metadata only.
- Gains on QA and mathematics are at most +/-0.005 AUROC in 80% of cells, so acceptance is not a general uncertainty estimator; the tool-call gain is measured on BFCL and specific small drafters.
- The analysis does not establish calibration of acceptance scores into reliable probabilities or thresholds; false-positive costs and guardrail escalation rates are not reported in the abstract.
- The paper studies up to 32B targets and listed drafter families; behaviour for larger frontier targets, cross-family drafters, and production serving constraints is not established in the abstract.

## Reproductions & Follow-up Work

No code repository is linked in the arXiv metadata, and no independent reproduction was identified as of 2026-12-28. Replication requires a speculative-decoding serving environment that logs acceptance outcomes and an AUROC evaluation over QA, math, and BFCL tool-call tasks.

## Relation to the Arsenal

This entry sits in inference-and-efficiency with speculative-decoding work such as `leviathan-2022-speculative-decoding`, `kumar-2026-speculative-speculative-decoding`, `sandler-2025-disparate-speculative-decoding`, and `teoh-2026-soft-mtp`. Those entries optimize acceptance and speed; this paper reuses acceptance as an uncertainty signal. It also connects to agent reliability and tool-call evaluation work in agents-and-reasoning and evaluation-and-safety.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.35041)
- [arXiv](https://arxiv.org/abs/2612.35041) — abstract and metadata checked 2026-12-28.
