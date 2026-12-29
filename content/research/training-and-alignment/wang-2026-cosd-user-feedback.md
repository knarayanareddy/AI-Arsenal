---
id: wang-2026-cosd-user-feedback
title: 'Contrastive Self-Distillation from User Feedback'
phase: training-and-alignment
venue: arxiv-preprint
year: 2026
authors:
  - 'Wang, C.'
  - 'Ai, Q.'
  - 'Yu, M.'
  - 'Chen, B.'
  - 'et al.'
arxiv_id: '2612.35151'
arxiv_url: https://arxiv.org/abs/2612.35151
pdf_url: https://arxiv.org/pdf/2612.35151
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: 'CoSD subtracts message-independent score shifts by contrasting real user feedback with random reference messages, improving self-distillation from production interactions without a reward model.'
key_contribution: 'Shows that SDPO score changes contain a message-independent confound, proves it cancels under contrast with reference messages, and proposes CoSD, enabling on- and off-policy self-distillation from user corrections.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - training
  - distillation
  - alignment
  - data
added_date: '2026-12-28'
last_reviewed: '2026-12-28'
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: 'Fetched https://arxiv.org/abs/2612.35151 (submitted 2026-12-21) and arXiv metadata on 2026-12-28. Abstract-level check; no code link; no hands-on run.'
---

## Overview

Deployed assistants collect a steady stream of follow-up user messages that clarify, correct, or reject an earlier answer. Self-distillation methods such as SDPO treat that message as hindsight evidence: the model re-scores its previous response after reading it, and the score change becomes a training signal. This paper shows that the raw score change contains a systematic confound, because empty templates or unrelated messages also shift scores, and proposes a contrastive correction called CoSD.

## Why it's in the Arsenal

- It uses real user corrections instead of requiring a separate reward model, preference labels, or extra generations.
- The diagnosis of a message-independent confound is directly actionable for anyone implementing hindsight or feedback-based self-distillation.
- CoSD lets cross-session user history condition the feedback branch while cancelling the shared-context normalisation effect by contrast.

## Core Contribution

CoSD treats the next user message as feedback on the preceding response but contrasts it with a few reference messages sampled from other interactions. The model scores the preceding response under the real message and under each reference message, then distils how much more the real feedback shifts the token-level scores than the references do. The authors prove that a message-independent component enters the score additively and therefore cancels in the contrast without being estimated. They also allow cross-session user history in all branches, since message-independent effects of shared context cancel as well.

## Key Results

Experiments span multiple backbone models, two real-world interaction corpora, and both on-policy and off-policy training (2026). The abstract reports that CoSD improves over the initial model and outperforms SDPO, without listing numeric scores, model sizes, or corpus names. The method requires no external reward model, no preference annotations, and no additional generation beyond rescoring the existing response under a small set of messages.

## Methodology

For each logged interaction, the next user message is treated as feedback on the preceding assistant response. After reading the message, the model scores the previous response; in CoSD, it also scores that response under several reference messages drawn from other interactions. Distillation targets the difference between the real-message score shift and the reference-message shifts at token level, rather than the raw shift. Because the analysis shows the confound is additive and message-independent, the contrast removes it without a separate estimator, and history-conditioned branches can share context without distilling user-dependent normalisation.

## Practical Applicability

If you improve a deployed assistant from follow-up user messages, replace raw hindsight score differences with a contrast against random reference messages and check that neutral or empty messages no longer produce training drift. Prototype on a logged corpus before adding user history; keep privacy review and PII filtering on the interaction logs. Evaluate on held-out conversations and a general capability set, since self-distillation on noisy corrections can overfit to particular complaint styles.

## Limitations & Critiques

The abstract reports no numeric improvement, backbone model names, corpus descriptions, or compute, so the size of the gain over SDPO is unknown here. Production follow-up messages are noisy and often ambiguous; treating every message as feedback can teach the wrong correction, and the reference-message sampling strategy may affect variance. The paper uses two real-world corpora, which may not cover code, tool use, or multilingual users. Cross-session history can introduce privacy and leakage concerns that the abstract does not evaluate. No code link appeared on the arXiv page, and no independent reproduction was identified as of 2026-12-28.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-28. No code repository was linked from the arXiv page. Repeating CoSD requires access to comparable interaction logs, an implementation of token-level rescoring under real and reference messages, and both on-policy and off-policy baselines against SDPO.

## Relation to the Arsenal

CoSD belongs with self-distillation, preference optimization, and data-feedback entries in the Arsenal. It is particularly relevant to teams that mine production conversations for post-training signals without building an explicit reward model.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.35151)
- [arXiv](https://arxiv.org/abs/2612.35151)
